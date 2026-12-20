"""Локальный сервер живой копии rankforge.com: разметка прода, скрипты сайта, правки поверх.

Запуск:  python3 -I tools/serve.py 4185            (из любой папки)

- Отдаёт файлы из site/.
- Файла нет в копии — докачивает с прода один раз и кладёт в копию: адрес без параметров — по своему пути
  (site/logo-dark.svg, site/_next/static/…), с параметрами (/_next/image?url=…) — в site/_cache/.
  После первого просмотра копия открывается без сети.
- Страницы, которой нет в копии, — переход на прод.
- Запросы роутера Next (заголовок RSC) получают 404: роутер тогда переходит обычной загрузкой страницы.
- Аналитика Vercel (/<16 hex>/…) и любые POST никуда не уходят; политика безопасности на страницах закрывает
  сторонние скрипты и запросы (GTM и прочее с копии не грузится).
"""
import hashlib
import http.server
import json
import os
import re
import sys
import threading
import urllib.parse
import urllib.request

ORIGIN = os.environ.get("LM_ORIGIN", "https://rankforge.com")
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site"))
CACHE = os.path.join(ROOT, "_cache")
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) "
                    "Chrome/130.0 Safari/537.36",
      # без этого оптимизатор картинок Next отдаёт JPEG, и прозрачный фон становится чёрным
      "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"}
CSP = ("default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; "
       "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; "
       "frame-src 'none'")
LOCK = threading.Lock()


def index():
    try:
        return json.load(open(os.path.join(CACHE, "index.json")))
    except Exception:  # noqa: BLE001
        return {}


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        p = urllib.parse.urlparse(self.path).path
        if p.endswith((".html", "/")) or not os.path.splitext(p)[1]:
            # доска с набросками показывает саму копию во фрейме; остальным страницам фреймы закрыты
            self.send_header("Content-Security-Policy", CSP.replace("frame-src 'none'", "frame-src 'self'") if p.startswith("/research") else CSP)
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(u.path)
        if self.headers.get("RSC") or re.match(r"^/[0-9a-f]{16}/", path):   # роутер Next; аналитика Vercel
            return self.send_error(404)
        local = os.path.normpath(os.path.join(ROOT, path.lstrip("/")))
        if not local.startswith(ROOT):
            return self.send_error(403)
        if os.path.isfile(local) or os.path.isfile(os.path.join(local, "index.html")):
            return super().do_GET()
        if path.startswith("/_next/") or os.path.splitext(path)[1]:
            return self.proxy(u, local)
        self.send_response(302)
        self.send_header("Location", ORIGIN + self.path)
        self.end_headers()

    def do_POST(self):   # аналитика и формы с копии никуда не уходят
        self.send_response(204)
        self.end_headers()

    def proxy(self, u, local):
        key = hashlib.sha1(self.path.encode()).hexdigest()
        idx = index()
        if u.query and not u.path.startswith("/_next/static/") and key in idx:
            data = open(os.path.join(CACHE, key), "rb").read()
            return self.reply(data, idx[key])
        try:
            with urllib.request.urlopen(urllib.request.Request(ORIGIN + self.path, headers=UA), timeout=60) as r:
                data, ctype = r.read(), r.headers.get("Content-Type", "application/octet-stream")
        except Exception as e:  # noqa: BLE001
            return self.send_error(404, str(e)[:80])
        with LOCK:
            if u.query and not u.path.startswith("/_next/static/"):
                os.makedirs(CACHE, exist_ok=True)
                open(os.path.join(CACHE, key), "wb").write(data)
                idx = index()
                idx[key] = ctype
                json.dump(idx, open(os.path.join(CACHE, "index.json"), "w"))
            else:   # статика неизменна: кладём по своему пути
                os.makedirs(os.path.dirname(local), exist_ok=True)
                open(local, "wb").write(data)
        self.reply(data, ctype)

    def reply(self, data, ctype):
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4185
    http.server.ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
