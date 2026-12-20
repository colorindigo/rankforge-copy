"""Собирает md с правками rankforge.com для Полины из site/edits/E*.css и архив пакета.

Запуск:  python3 -I tools/handoff.py [--off E05,E08] [--status черновик|согласовано] [--zip]

--off      правки, выключенные в панели копии (в md не попадают)
--status   пометка в шапке: «черновик» до согласования, «согласовано» — когда отдаём
--zip      рядом положить rankforge-edits-<дата>.zip: EDITS.md и файлы-образцы из списка FILES

Для каждой правки: название, где и почему (из комментария в файле), что поменять (CSS как есть) и где
встречается — счёт по разметке шести снятых страниц из site/edits/_where.json. Его пересобирает
site/edits/_where.js в браузере на копии; если правила правок изменились, а счёт нет (сверка по отпечатку
правил без комментариев), сборка останавливается.
"""
import argparse
import datetime
import glob
import json
import os
import re
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, ".."))
EDITS = os.path.join(ROOT, "site", "edits")
PAGES = ["/", "/about", "/buy-keyword-installs", "/case-studies", "/get-indexed", "/pricing"]

# файлы, которые правкам нужны кроме CSS: образцы разметки и текстов
FILES = [
    ("E01", "edits/E01-section-labels.js", "какие подписи теряют «//» и номер; стили подписей не меняются"),
    ("E02", "edits/E02-mono-caps-labels.js", "какие подписи набраны капсом прямо в тексте и как они пишутся без капса"),
    ("E05", "edits/E05-hero-keyword.js", "смена слова в заголовке первого экрана: буквы, блюр и сдвиг; библиотек не нужно"),
    ("E12", "edits/E12-button-hovers.js", "образец разметки кнопки: слой заливки, надпись и стрелка дважды; "
                                          "как выбирается цвет контура на светлом и тёмном фоне"),
    ("E14", "edits/E14-headings-on-scroll.js", "ход заголовков от прокрутки: разбивка на слова и буквы, расчёт состояния по "
                                               "месту заголовка в окне; библиотек не нужно"),
    ("E15", "edits/E15-arrow-links.js", "образец разметки текстовой ссылки: текст в своём span, стрелка дважды"),
    ("E16", "edits/E16-menu-chevrons.js", "образец разметки стрелки в меню: две стрелки в одной ячейке"),
    ("E20", "edits/icons/veil.svg", "иконка Veil вместо /mock/apps/veil.webp"),
    ("E20", "edits/icons/cloak.svg", "иконка Cloak вместо /mock/apps/cloak.webp"),
    ("E20", "edits/icons/tunnel.svg", "иконка Tunnel вместо /mock/apps/tunnel.webp"),
    ("E20", "edits/icons/relay.svg", "иконка Relay вместо /mock/apps/relay.webp"),
    ("E20", "edits/icons/you.svg", "иконка Your app вместо /mock/apps/you.webp"),
    ("E29", "edits/E29-step-transition.js", "переход между шагами: круг, линия, описание и пример справа; библиотек не нужно"),
    ("E30", "edits/E30-country-chips.js", "плашки стран под мышью: рост, толчок соседей, движение по кадрам; библиотек не нужно"),
    ("E21", "edits/E21-footer.js", "образец разметки подвала: где стоят знак и название"),
    ("E21", "edits/footer/mark.svg", "знак, белый"),
    ("E21", "edits/footer/wordmark.svg", "название rankforge, белое, без знака"),
    ("E41", "edits/E41-footer-wordmark-outline.js", "контур названия в подвале и бегущие по нему палочки: ход по контуру, "
                                                     "кривые, смена букв; библиотек не нужно"),
    ("E41", "edits/footer/wordmark-outline.svg", "контур названия rankforge без внутренних швов: 13 петель — 9 букв и 4 отверстия"),
    ("E27", "edits/E27-campaigns.webp", "картинка экрана платформы с новым видом вместо /mock/platform/campaigns.webp — её видят на телефоне"),
    ("E34", "edits/E34-forge-fire.js", "огонь первого экрана целиком: WebGL2, без библиотек; сам снижает разрешение на слабых машинах, "
                                       "останавливается вне экрана, при «уменьшить движение» — один неподвижный кадр"),
    ("E36", "edits/E36-cursor-smoke.js", "дым за курсором целиком: WebGL2, без библиотек, метод открытой WebGL Fluid Simulation (MIT); без движения мыши останавливается, "
                                         "при «уменьшить движение» и без WebGL2 остаются прежние шары"),
    ("E39", "edits/E39-hero-field-strokes.js", "включение «Поля» на главной: ждёт оживления разметки, грузит движок, без WebGL2 оставляет шары"),
    ("E39", "research/ideas.js", "движок набросков: WebGL2, без библиотек; для «Поля» нужны общая часть (HEAD, mount, hero) и IDEAS.field"),
    ("E40", "edits/E40-hero-focus-tiles.js", "включение «Фокуса» на главной: ждёт оживления разметки, грузит движок, без WebGL2 оставляет шары"),
    ("E40", "research/ideas.js", "движок набросков: WebGL2, без библиотек; для «Фокуса» нужны общая часть (HEAD, mount, hero) и IDEAS.focus"),
]
VARIANTS = ["E34", "E36", "E39", "E40"]   # варианты одного места: в согласованный пакет идёт только один


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--off", default="")
    ap.add_argument("--status", default="черновик")
    ap.add_argument("--zip", action="store_true")
    a = ap.parse_args()
    off = {x.strip() for x in a.off.split(",") if x.strip()}
    both = [v for v in VARIANTS if v not in off]
    if a.status != "черновик" and len(both) > 1:
        raise SystemExit("Фон первого экрана не выбран: в пакете вариантов " + str(len(both)) + ", а идёт один. Убрать лишние через --off: " + ", ".join(both))

    where_path = os.path.join(EDITS, "_where.json")
    where = json.load(open(where_path, encoding="utf-8"))
    css_files = sorted(glob.glob(os.path.join(EDITS, "E*.css")))

    def fingerprint(css):   # тот же отпечаток, что считает _where.js: правила без комментариев, пробелы схлопнуты
        bare = re.sub(r"\s+", " ", re.sub(r"/\*.*?\*/", "", css, flags=re.S)).strip()
        h = 0
        for ch in bare:
            h = (h * 31 + ord(ch)) & 0xFFFFFFFF
        return h - (1 << 32) if h >= (1 << 31) else h

    saved = where.get("_hash", {})
    stale = [os.path.basename(f) for f in css_files
             if saved.get(re.match(r"E\d+", os.path.basename(f)).group(0)) != fingerprint(open(f, encoding="utf-8").read())]
    if stale:
        raise SystemExit("Счёт «где встречается» устарел — пересобрать _where.js на копии. Правила изменились: "
                         + ", ".join(stale))

    parts, kept = [], []
    for f in css_files:
        text = open(f, encoding="utf-8").read()
        m = re.match(r"/\*\s*(E\d+)\s*·\s*(.+?)\n(.*?)\*/\s*(.*)", text, re.S)
        eid, title, body, rules = m.group(1), m.group(2).strip(), m.group(3), m.group(4).strip()
        if eid in off:
            continue
        kept.append(eid)
        body = "  \n".join(line.strip() for line in body.strip().splitlines())   # жёсткий перенос: строки комментария не склеиваются
        rows = []
        for sel, counts in where[eid].items():
            rows.append(f"| `{sel.replace('|', chr(92) + '|')}` | " + " | ".join(str(counts[p]) for p in PAGES) + " |")
        table = ("| селектор | главная | " + " | ".join(PAGES[1:]) + " |\n|---|" + "---|" * len(PAGES) + "\n"
                 + "\n".join(rows))
        clean = re.sub(r'\[data-lm-page="[\w-]+"\] ', "", rules)
        change = (f"**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, "
                  f"без `!important`):\n\n```css\n{clean}\n```\n" if clean else
                  "**Что поменять:** только текст, стили не трогать.\n")
        parts.append(
            f"## {eid} · {title}\n\n{body}\n\n"
            f"**Где встречается** (узлов в разметке, которую отдаёт сервер):\n\n{table}\n\n"
            + change)

    today = datetime.date.today().strftime("%d.%m.%Y")
    head = (
        f"# rankforge.com · правки оформления · главная\n\n"
        f"Статус: **{a.status}** · {today} · правок: {len(kept)} ({', '.join(kept)})\n\n"
        f"Проход — по главной странице, по каталогу признаков шаблонного оформления 0.4. Внутренние страницы пока не смотрели. "
        f"Правки примерены только на главной. Но в исходнике они правят компоненты и общие стили, поэтому заденут и "
        f"другие страницы. Насколько — видно в таблице «Где встречается» у каждой правки: шесть снятых страниц "
        f"(главная, /about, /buy-keyword-installs, /case-studies, /get-indexed, /pricing). Если правку на других "
        f"страницах пока не хочется, её можно ограничить главной.\n\n"
        f"Копия для примерки: папка `rankforge-copy`, запуск `python3 -I tools/serve.py 4185`, затем "
        f"http://localhost:4185/. Копия живая: страница прода со скриптами сайта (хиро, меню, формы работают), "
        f"недостающее докачивается с прода. В левом нижнем углу — панель «Правки»: каждая включается и выключается, "
        f"клавиша E — все сразу.\n\n"
        f"Классы ниже — из исходника как есть: Tailwind-утилиты и глобальные классы (`.nav-plate`, `.tile-light`, "
        f"`.tile-link`), их можно найти поиском по проекту. `[data-lm-page=\"home\"]` в копии ограничивает правку "
        f"главной; в «Что поменять» он уже снят.\n\n"
        f"Тексты сайта не переписывались. Где правка меняет написание (E02 — капс в обычный регистр, «// » перед "
        f"подписями; E01 — «//» и номер над заголовками) или убирает подпись (E03), это сказано в самой правке.\n\n"
        f"Кривые анимаций — пара владельца: появление `cubic-bezier(0.72, 0, 0, 1)`, уход `cubic-bezier(1, 0, 0.28, 1)`; "
        f"в проекте — две переменные, а не числа в каждом правиле. Исключения: E14 — ход ведёт прокрутка, кривая взята из "
        f"показанного образца; E06 — тень плашек, `ease` за 0.3 с, как на lovemobile.\n\n"
        f"**Файлы из копии** — правкам ниже нужно не только CSS (пути от `rankforge-copy/site/`, они же в архиве):\n\n"
        + "".join(f"- {e} · `{p}` — {d}\n" for e, p, d in FILES if e not in off) + "\n")
    notes_path = os.path.join(ROOT, "notes.md")
    notes = "\n" + open(notes_path, encoding="utf-8").read() if os.path.exists(notes_path) else ""
    out = os.path.join(ROOT, "EDITS.md")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(head + "\n".join(parts) + notes)
    print(out, "· правок", len(kept))

    if a.zip:
        z = os.path.join(ROOT, f"rankforge-edits-{datetime.date.today():%Y-%m-%d}.zip")
        with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.write(out, "EDITS.md")
            for e, p, _ in FILES:
                if e not in off:
                    zf.write(os.path.join(ROOT, "site", p), p)
        print(z)


if __name__ == "__main__":
    main()
