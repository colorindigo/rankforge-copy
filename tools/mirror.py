"""Статичная копия страниц сайта для примерки правок (сделано для lovemobile.com, здесь — rankforge.com).

Запуск:  python3 -I tools/mirror.py <папка-назначения> [путь ...]
         python3 -I tools/mirror.py original /          # главная
         python3 -I tools/mirror.py original / /aso     # несколько страниц

Что делает:
- берёт серверную разметку страницы (Next.js отдаёт её целиком);
- вырезает все скрипты (гидратация Next, Метрика, Cloudflare) и их предзагрузку;
- раскодирует адреса почты, спрятанные Cloudflare;
- скачивает стили, шрифты и картинки в assets/ и переписывает ссылки на локальные;
- ссылки на другие страницы сайта ведёт на прод, если этой страницы нет в копии.

Копия без скриптов: меню, аккордеоны и карусели в ней не работают — это снимок для
дизайна, а не рабочий сайт.
"""
import hashlib
import os
import re
import sys
import urllib.parse
import urllib.request

ORIGIN = os.environ.get("LM_ORIGIN", "https://rankforge.com")  # другой домен или стейдж: LM_ORIGIN=https://…
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/130.0 Safari/537.36",
      # без этого оптимизатор картинок Next отдаёт JPEG, и прозрачный фон WebP/PNG становится чёрным
      # (поймано 02.12.2026 на /cpe-campaigns: hero-hand.webp приехала на чёрном)
      "Accept": "text/html,image/avif,image/webp,image/apng,image/*,*/*;q=0.8"}

EXT_BY_TYPE = {
    "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/avif": ".avif",
    "image/svg+xml": ".svg", "image/gif": ".gif", "font/woff2": ".woff2", "font/woff": ".woff",
    "text/css": ".css", "image/x-icon": ".ico", "image/vnd.microsoft.icon": ".ico",
    "video/mp4": ".mp4", "application/json": ".json",
}


KEEP_JS = os.environ.get("KEEP_JS") == "1"
AUTH = os.environ.get("LM_AUTH")  # Basic для закрытого стейджа: задаётся при запуске, в файлы не пишется


def headers(url):
    h = dict(UA)
    if AUTH and urllib.parse.urlparse(url).netloc == urllib.parse.urlparse(ORIGIN).netloc:
        h["Authorization"] = "Basic " + AUTH
    return h


def fetch(url):
    req = urllib.request.Request(url, headers=headers(url))
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), r.headers.get("Content-Type", "").split(";")[0].strip()


class Mirror:
    def __init__(self, out):
        self.out = out
        self.assets = os.path.join(out, "assets")
        os.makedirs(self.assets, exist_ok=True)
        self.done = {}
        self.failed = []

    def local_name(self, url, ctype):
        parsed = urllib.parse.urlparse(url)
        # next/image: настоящее имя лежит в параметре url
        q = urllib.parse.parse_qs(parsed.query)
        base_path = q.get("url", [parsed.path])[0]
        stem = os.path.splitext(os.path.basename(urllib.parse.unquote(base_path)))[0] or "asset"
        stem = re.sub(r"[^A-Za-z0-9._-]", "_", stem)[:60]
        ext = EXT_BY_TYPE.get(ctype) or os.path.splitext(parsed.path)[1] or ".bin"
        h = hashlib.sha1(url.encode()).hexdigest()[:8]
        return f"{stem}.{h}{ext}"

    def get(self, url, depth_prefix):
        """Скачивает ресурс, возвращает путь относительно страницы."""
        url = urllib.parse.urljoin(ORIGIN + "/", url.replace("&amp;", "&"))
        if url in self.done:
            return depth_prefix + "assets/" + self.done[url]
        try:
            data, ctype = fetch(url)
        except Exception as e:  # noqa: BLE001 — копия должна собраться и с пропусками
            self.failed.append((url, str(e)))
            return url
        name = self.local_name(url, ctype)
        if ctype == "text/css" or name.endswith(".css"):
            data = self.rewrite_css(data.decode("utf-8", "replace"), url).encode()
        with open(os.path.join(self.assets, name), "wb") as f:
            f.write(data)
        self.done[url] = name
        return depth_prefix + "assets/" + name

    def rewrite_css(self, css, css_url):
        def repl(m):
            raw = m.group(2).strip()
            if raw.startswith("data:") or raw.startswith("#"):
                return m.group(0)
            absu = urllib.parse.urljoin(css_url, raw)
            if absu in self.done:
                return f"url({self.done[absu]})"
            try:
                data, ctype = fetch(absu)
            except Exception as e:  # noqa: BLE001
                self.failed.append((absu, str(e)))
                return m.group(0)
            name = self.local_name(absu, ctype)
            with open(os.path.join(self.assets, name), "wb") as f:
                f.write(data)
            self.done[absu] = name
            return f"url({name})"  # стили лежат в той же папке assets/
        return re.sub(r"url\((['\"]?)([^'\")]+)\1\)", repl, css)


def decode_cfemail(hexstr):
    key = int(hexstr[:2], 16)
    return "".join(chr(int(hexstr[i:i + 2], 16) ^ key) for i in range(2, len(hexstr), 2))


def mirror_page(m, path, copied_paths):
    html, _ = fetch(ORIGIN + path)
    html = html.decode("utf-8")
    depth = path.strip("/").count("/") + (1 if path.strip("/") else 0)
    prefix = "../" * depth

    # 0. KEEP_JS=1 — живая копия: разметка как на проде, со скриптами Next (на rankforge хиро, демо платформы и
    #    бегущие отзывы рисует скрипт). Адреса не переписываются: файлы и страницы отдаёт tools/serve.py — из копии,
    #    а чего нет, докачивает с прода и кладёт в копию. Селекторы вида img[src^="/logo"] так и работают.
    #    Снимаются только сторонние скрипты.
    if KEEP_JS:
        html = re.sub(r"<script\b[^>]*\bsrc=\"(?:https?:)?//(?![^\"]*" + re.escape(urllib.parse.urlparse(ORIGIN).netloc)
                      + r")[^\"]*\"[^>]*>\s*</script>", "", html)
        page_dir = os.path.join(m.out, path.strip("/"))
        os.makedirs(page_dir, exist_ok=True)
        with open(os.path.join(page_dir, "index.html"), "w", encoding="utf-8") as f:
            f.write(html)
        return os.path.join(page_dir, "index.html")

    # 1. Скрипты и их предзагрузка
    html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
    html = re.sub(r"<link\b[^>]*rel=\"(?:preload|modulepreload)\"[^>]*as=\"script\"[^>]*/?>", "", html)
    html = re.sub(r"<link\b[^>]*as=\"script\"[^>]*rel=\"(?:preload|modulepreload)\"[^>]*/?>", "", html)
    html = re.sub(r"<noscript>.*?</noscript>", "", html, flags=re.S)
    html = re.sub(r"<link\b[^>]*rel=\"(?:dns-prefetch|preconnect)\"[^>]*/?>", "", html)

    # 2. Почта, спрятанная Cloudflare
    html = re.sub(
        r"<(a|span)\b[^>]*data-cfemail=\"([0-9a-f]+)\"[^>]*>.*?</\1>",
        lambda mm: decode_cfemail(mm.group(2)) if mm.group(1) == "span"
        else f"<a href=\"mailto:{decode_cfemail(mm.group(2))}\">{decode_cfemail(mm.group(2))}</a>",
        html, flags=re.S)
    html = re.sub(r"href=\"/cdn-cgi/l/email-protection#([0-9a-f]+)\"",
                  lambda mm: f"href=\"mailto:{decode_cfemail(mm.group(1))}\"", html)

    # 3. Стили
    html = re.sub(r"(<link\b[^>]*rel=\"stylesheet\"[^>]*href=\")([^\"]+)(\")",
                  lambda mm: mm.group(1) + m.get(mm.group(2), prefix) + mm.group(3), html)
    html = re.sub(r"<link\b[^>]*rel=\"preload\"[^>]*as=\"(?:font|image|style)\"[^>]*/?>", "", html)

    # 4. Картинки: берём самый крупный вариант из srcset, srcset снимаем
    def img(mm):
        tag = mm.group(0)
        srcset = re.search(r"srcSet=\"([^\"]+)\"|srcset=\"([^\"]+)\"", tag)
        src = re.search(r"\ssrc=\"([^\"]+)\"", tag)
        best = None
        if srcset:
            cands = [c.strip().split(" ")[0] for c in (srcset.group(1) or srcset.group(2)).split(",")]
            best = cands[-1]
        elif src:
            best = src.group(1)
        if not best or best.startswith("data:"):
            return tag
        if "mc.yandex" in best:
            return ""
        local = m.get(best, prefix)
        tag = re.sub(r"\s(?:srcSet|srcset|sizes)=\"[^\"]*\"", "", tag)
        tag = re.sub(r"\ssrc=\"[^\"]*\"", f" src=\"{local}\"", tag)
        return tag
    html = re.sub(r"<img\b[^>]*>", img, html)
    html = re.sub(r"(<source\b[^>]*src=\")([^\"]+)(\")",
                  lambda mm: mm.group(1) + m.get(mm.group(2), prefix) + mm.group(3), html)
    html = re.sub(r"(poster=\")([^\"]+)(\")",
                  lambda mm: mm.group(1) + m.get(mm.group(2), prefix) + mm.group(3), html)

    # 5. Иконки сайта
    html = re.sub(r"(<link\b[^>]*rel=\"(?:icon|apple-touch-icon|shortcut icon)\"[^>]*href=\")([^\"]+)(\")",
                  lambda mm: mm.group(1) + m.get(mm.group(2), prefix) + mm.group(3), html)

    # 6. Инлайновые стили с url(...)
    html = re.sub(r"style=\"([^\"]*url\([^\"]*)\"",
                  lambda mm: "style=\"" + re.sub(
                      r"url\((?:&quot;|['\"])?([^)&'\"]+)(?:&quot;|['\"])?\)",
                      lambda u: f"url({m.get(u.group(1), prefix)})", mm.group(1)) + "\"", html)

    # 7. Ссылки на страницы: в копии — локально, остальное — на прод
    def link(mm):
        href = mm.group(1)
        clean = href.split("#")[0].split("?")[0] or "/"
        if clean in copied_paths:
            target = prefix + (clean.strip("/") + "/" if clean.strip("/") else "") + "index.html"
            frag = "#" + href.split("#", 1)[1] if "#" in href else ""
            return f"href=\"{target}{frag}\""
        return f"href=\"{ORIGIN}{href}\""
    html = re.sub(r"href=\"(/(?!/)[^\"]*)\"", link, html)

    page_dir = os.path.join(m.out, path.strip("/"))
    os.makedirs(page_dir, exist_ok=True)
    with open(os.path.join(page_dir, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    return os.path.join(page_dir, "index.html")


def main():
    out = sys.argv[1]
    paths = sys.argv[2:] or ["/"]
    m = Mirror(out)
    for p in paths:
        print("page", p, "->", mirror_page(m, p, set(paths)))
    print("assets", len(m.done), "failed", len(m.failed))
    for u, e in m.failed:
        print("  FAIL", u, e)


if __name__ == "__main__":
    main()
