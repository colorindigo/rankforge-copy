"""Статичная версия копии для GitHub Pages: https://colorindigo.github.io/rankforge-copy/

Запуск:  python3 -I tools/pages.py            — собрать в pages-dist/ (копия должна работать: tools/serve.py 4185)
         python3 -I tools/pages.py --push     — собрать и выложить в ветку gh-pages

Что делает поверх site/:
- адрес Pages живёт под /rankforge-copy/, поэтому пути от корня («/_next/…», «/mock/…», «/edits/…») получают этот
  префикс в HTML, CSS и JS; ссылки на страницы, которых в копии нет («/blog», «/demo»), ведут на прод;
- картинки оптимизатора Next («/_next/image?url=…&w=…») статичный хостинг не отдаёт: каждая скачивается с локальной
  копии и кладётся в _img/ отдельным файлом;
- сервера, который закрывал сторонние скрипты, нет: та же политика безопасности ставится в каждую страницу тегом
  meta — GTM и аналитика с копии не грузятся;
- .nojekyll: иначе Pages прячет папки, которые начинаются с «_» (_next, _img).
"""
import hashlib
import os
import re
import shutil
import subprocess
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, ".."))
SITE = os.path.join(ROOT, "site")
DIST = os.path.join(ROOT, "pages-dist")
BASE = "/rankforge-copy"
PROD = "https://rankforge.com"
LOCAL = os.environ.get("RF_LOCAL", "http://127.0.0.1:4185")
CSP = ("default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; "
       "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; "
       "frame-src 'none'")
TEXT = (".html", ".css", ".js", ".json", ".svg", ".webmanifest", ".txt")
EXT = {"image/webp": ".webp", "image/avif": ".avif", "image/png": ".png", "image/jpeg": ".jpg", "image/svg+xml": ".svg",
       "image/gif": ".gif"}


def build():
    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    shutil.copytree(SITE, DIST, ignore=shutil.ignore_patterns("_cache", ".DS_Store", "_where.json", "_audit.js"))
    open(os.path.join(DIST, ".nojekyll"), "w").close()
    # файлы из корня прода, которых в копии нет (иконки сайта /icon.svg, /apple-icon.png): докачать в корень сборки
    extra = set()
    for d, _, files in os.walk(DIST):
        for fn in files:
            if fn.endswith(".html"):
                s = open(os.path.join(d, fn), encoding="utf-8", errors="surrogateescape").read()
                extra |= set(re.findall(r'"/([\w.-]+\.(?:svg|png|ico|webp|jpg|webmanifest))(?:\?[^"]*)?"', s))
    for fn in sorted(extra):
        if not os.path.exists(os.path.join(DIST, fn)):
            try:
                with urllib.request.urlopen(LOCAL + "/" + fn, timeout=60) as r:
                    open(os.path.join(DIST, fn), "wb").write(r.read())
            except Exception as e:  # noqa: BLE001
                print("нет файла", fn, str(e)[:60])
    top = sorted(os.listdir(DIST) + ["_img"], key=len, reverse=True)
    names = "|".join(re.escape(n) for n in top if not n.startswith("."))
    # путь от корня — свой получает префикс Pages. Где искать, зависит от типа файла: в JS только строки в кавычках
    # (иначе регулярное выражение вида /edits\.js/ читается как путь и ломает скрипт), в CSS ещё url(…), в HTML ещё
    # «=» и списки srcset
    tail = r')(?=[/"\'?#)\\\s,]|$)'
    own = {".js": re.compile(r'(["\'`])/(' + names + tail),
           ".css": re.compile(r'(\(["\']?|["\'])/(' + names + tail),
           ".html": re.compile(r'(url\(["\']?|["\'=\s,]|\\")/(' + names + tail)}
    # путь от корня к странице, которой в копии нет: на прод (только в HTML — там ссылки и данные страницы)
    other = re.compile(r'(["\'=]|\\")/([a-z0-9][a-z0-9-]*)(?=[/"\'?#\\])')
    keep = set(top) | {BASE.strip("/")}   # свои папки и уже переписанные пути не трогать
    # страницы прода, на которые ссылается копия: в скриптах сайта они зашиты в меню и подвал, и переход по ним
    # должен уйти на прод, а не в пустой корень github.io
    slugs = set()
    for d, _, files in os.walk(SITE):
        for fn in files:
            if fn.endswith(".html") and "_cache" not in d:
                s = open(os.path.join(d, fn), encoding="utf-8", errors="surrogateescape").read()
                slugs |= set(re.findall(r'(?:href=|\\"href\\":)\\?"/([a-z0-9][a-z0-9-]*)', s))
    slugs -= keep
    prod_js = re.compile(r'(["\'`])/(' + "|".join(sorted(map(re.escape, slugs), key=len, reverse=True)) + r')(?=[/"\'?#`])')
    # селекторы по адресу в стилях и скриптах правок: img[src^="/logo"], a[href="/blog/…"] — путь в них должен
    # совпасть с переписанным в разметке, иначе правило молча отваливается (логотип шапки терял белый фильтр)
    sel = re.compile(r'''(\[(?:src|href|srcset)[\^$*|~]?=\\?["'])/([^"'\\\]]*)''')

    def selector(m):
        path = m.group(2)
        seg = path.split("/")[0]
        if seg == BASE.strip("/"):
            return m.group(0)
        return m.group(1) + (PROD if seg in slugs else BASE) + "/" + path
    img = re.compile(r'/_next/image\?(?:\\u0026|[^\s"\'\\<>])+')
    os.makedirs(os.path.join(DIST, "_img"), exist_ok=True)
    got, n_img, n_files = {}, 0, 0

    def image(m):
        nonlocal n_img
        url = m.group(0).replace("\\u0026", "&").replace("&amp;", "&")
        if url not in got:
            with urllib.request.urlopen(LOCAL + url, timeout=60) as r:
                data, ctype = r.read(), r.headers.get("Content-Type", "").split(";")[0]
            # имя — по содержимому: оптимизатор часто отдаёт один и тот же файл на разные ширины (87 адресов → 16 файлов)
            name = hashlib.sha1(data).hexdigest()[:16] + EXT.get(ctype, ".bin")
            open(os.path.join(DIST, "_img", name), "wb").write(data)
            got[url] = name
            n_img += 1
        return BASE + "/_img/" + got[url]

    for d, _, files in os.walk(DIST):
        for fn in files:
            if not fn.endswith(TEXT):
                continue
            p = os.path.join(d, fn)
            s = open(p, encoding="utf-8", errors="surrogateescape").read()
            t = img.sub(image, s) if fn.endswith(".html") else s
            rx = own.get(os.path.splitext(fn)[1], own[".js"])
            t = rx.sub(lambda m: m.group(1) + BASE + "/" + m.group(2), t)
            t = sel.sub(selector, t)
            if fn.endswith(".js") and slugs:
                t = prod_js.sub(lambda m: m.group(1) + PROD + "/" + m.group(2), t)
            if fn.endswith(".html"):
                t = re.sub(r'href="/"', 'href="' + BASE + '/"', t)
                t = t.replace('\\"href\\":\\"/\\"', '\\"href\\":\\"' + BASE + '/\\"')
                t = other.sub(lambda m: m.group(0) if m.group(2) in keep else m.group(1) + PROD + "/" + m.group(2), t)
                t = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>', "", t)
                csp = CSP.replace("frame-src 'none'", "frame-src 'self'") if "/research/" in p else CSP
                t = re.sub(r"<head([^>]*)>", lambda m: "<head" + m.group(1) + '><meta http-equiv="Content-Security-Policy" '
                           'content="' + csp + '">', t, count=1)
            if t != s:
                open(p, "w", encoding="utf-8", errors="surrogateescape").write(t)
                n_files += 1
    size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(DIST) for f in fs)
    print(f"{DIST} · картинок оптимизатора {n_img} · переписано файлов {n_files} · {size / 1e6:.1f} МБ")


def push():
    url = subprocess.check_output(["git", "-C", ROOT, "remote", "get-url", "origin"], text=True).strip()
    email = subprocess.check_output(["git", "-C", ROOT, "config", "user.email"], text=True).strip()
    run = lambda *a: subprocess.check_call(["git", "-C", DIST, *a])   # noqa: E731
    run("init", "-q", "-b", "gh-pages")
    run("config", "user.name", "colorindigo")
    run("config", "user.email", email)
    run("add", "-A")
    run("commit", "-q", "-m", "Статичная копия для GitHub Pages (tools/pages.py)")
    run("push", "-q", "-f", url, "gh-pages")
    print("выложено в gh-pages:", url)


if __name__ == "__main__":
    build()
    if "--push" in sys.argv:
        push()
