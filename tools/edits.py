"""Собирает панель правок для копии и подключает её к страницам.

Запуск:  python3 -I tools/edits.py            (из папки rankforge-copy)

- Каждый файл site/edits/E??-*.css — одна правка. Первая строка комментария — её название
  (« · » делит номер и суть), остальное — где и почему; оттуда же собирается md для Полины.
- Пишет site/edits/edits.js: подключает все правки и рисует панель в левом нижнем углу.
  Галочка включает и выключает правку, клавиша E — все сразу. Выбор помнится в браузере, пока правку не переделали:
  после новой версии она снова включена.
- Варианты одного места (VARIANTS) включаются по одному: переключатель стоит рядом с кнопкой панели.
- Подключает edits.js ко всем страницам site/ (один раз).
"""
import glob
import json
import os
import re

# варианты одного места: включён ровно один; пустой номер — как было на сайте
# default — вариант по умолчанию (владелец 20.12.2026: «по умолчанию на хиро делай тип вертикального вверх» — «Поле»)
VARIANTS = {"name": "Фон", "key": "hero-bg", "default": "E39",
            "items": [["E36", "Дым"], ["E34", "Огонь"], ["E39", "Поле"], ["E40", "Фокус"], ["", "Шары"]]}

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")

JS = r"""(function () {
  var EDITS = __EDITS__, VAR = __VARIANTS__, VKEY = 'rf-copy-' + VAR.key, VIDS = VAR.items.map(function (x) { return x[0]; }).filter(Boolean), allOff = false, pick;
  var base = document.currentScript.src.replace(/edits\.js.*$/, '');
  var KEY = 'rf-copy-edits-off';
  var off = {};
  try { off = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  // выключенная правка помнит свою версию: переделали её после этого — показывается снова (старый формат — просто true)
  Object.keys(off).forEach(function (id) {
    var ed = EDITS.filter(function (e) { return e.id === id; })[0];
    if (!ed || off[id] !== ed.v) delete off[id];
  });
  // выбор помнится вместе с умолчанием, при котором сделан: «E36@E39». Сменилось умолчание — все видят новое, пока не выберут сами
  var DEF = VAR.default != null ? VAR.default : VAR.items[0][0];
  try { pick = (localStorage.getItem(VKEY) || '').split('@'); pick = pick[1] === DEF ? pick[0] : null; } catch (e) { pick = null; }
  if (!VAR.items.some(function (x) { return x[0] === pick; })) pick = DEF;
  EDITS.forEach(function (ed) { if (VIDS.indexOf(ed.id) >= 0) off[ed.id] = ed.id === pick ? false : ed.v; });
  save();
  var links = {};
  // парный скрипт правки регистрирует window.LMEdit[id] = {on, off}: меняет разметку, которую не сделать стилем
  function js(id, state) { var h = window.LMEdit && window.LMEdit[id]; if (h) { state ? h.on() : h.off(); } }
  EDITS.forEach(function (ed) {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = base + ed.file + '?v=' + ed.v; l.disabled = !!off[ed.id];
    l.blocking = 'render';   // страница не рисуется, пока правки не загрузились: иначе при обновлении мелькает старый вид
    document.head.appendChild(l); links[ed.id] = l;
    if (ed.js) {
      var s = document.createElement('script'); s.src = base + ed.js + '?v=' + ed.v;
      s.onload = function () { js(ed.id, !off[ed.id]); };
      document.head.appendChild(s);
    }
  });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(off)); } catch (e) {} }
  var css = '#lmEd{position:fixed;left:16px;bottom:16px;z-index:2147483647;font:13px/1.35 -apple-system,system-ui,sans-serif;color:#16151D}'
    + '#lmEd button{all:unset;cursor:pointer;background:#16151D;color:#fff;border-radius:999px;padding:8px 14px}'
    + '#lmEd .p{display:none;margin-bottom:8px;background:#fff;border-radius:16px;padding:12px 14px;width:340px;max-height:60vh;overflow:auto}'
    + '#lmEd.open .p{display:block}#lmEd label{display:flex;gap:8px;padding:4px 0;cursor:pointer}'
    + '#lmEd input{all:revert;-webkit-appearance:checkbox!important;appearance:auto!important;flex:none;width:14px;height:14px;margin:2px 0 0;opacity:1!important;position:static!important;accent-color:#6535FF}'
    + '#lmEd b{font-weight:600}#lmEd .r{display:flex;gap:8px;align-items:center;flex-wrap:wrap}'
    + '#lmEd .v{position:fixed;right:16px;bottom:16px;display:flex;gap:2px;align-items:center;background:#16151D;color:#A19FB0;border-radius:999px;padding:3px 3px 3px 14px}#lmEd .v i{font-style:normal;margin-right:8px}'
    + '#lmEd .v button{background:none;color:#fff;padding:5px 12px}#lmEd .v button[aria-pressed=true]{background:#3A3748}'
    + '@media(max-width:700px){#lmEd{bottom:96px}#lmEd .v{bottom:140px;right:auto;left:16px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var box = document.createElement('div'); box.id = 'lmEd';
  var p = document.createElement('div'); p.className = 'p';
  EDITS.forEach(function (ed) {
    var lab = document.createElement('label');
    var cb = document.createElement('input'), vr = VIDS.indexOf(ed.id) >= 0; cb.type = 'checkbox'; cb.checked = !off[ed.id]; cb.dataset.id = ed.id;
    cb.onchange = function () { if (vr) return choose(cb.checked ? ed.id : ''); off[ed.id] = cb.checked ? false : ed.v; links[ed.id].disabled = !cb.checked; js(ed.id, cb.checked); save(); count(); };
    var t = document.createElement('span'); t.innerHTML = '<b>' + ed.id + '</b> ' + ed.title;
    lab.appendChild(cb); lab.appendChild(t); p.appendChild(lab);
  });
  var btn = document.createElement('button');
  function count() {
    var n = EDITS.filter(function (e) { return !off[e.id]; }).length;
    btn.textContent = 'Правки ' + n + ' / ' + (EDITS.length - VIDS.length + 1) + ' · E';
    [].forEach.call(v.children, function (b) { if (b.dataset.id != null) b.setAttribute('aria-pressed', String(!allOff && b.dataset.id === pick || allOff && !b.dataset.id)); });
  }
  // переключатель варианта: сначала гасим прежний, потом включаем новый
  function set(id, state) { var ed = EDITS.filter(function (e) { return e.id === id; })[0]; if (!ed || !off[id] === state) return; off[id] = state ? false : ed.v; links[id].disabled = !state; js(id, state); }
  function choose(id) {
    pick = id; allOff = false; try { localStorage.setItem(VKEY, id + '@' + DEF); } catch (e) {}
    VIDS.forEach(function (x) { if (x !== id) set(x, false); }); if (id) set(id, true);
    [].forEach.call(p.querySelectorAll('input'), function (cb) { cb.checked = !off[cb.dataset.id]; }); save(); count();
  }
  var v = document.createElement('div'); v.className = 'v'; v.innerHTML = '<i>' + VAR.name + '</i>';
  if (document.documentElement.dataset.lmPage !== 'home') v.style.display = 'none';
  VAR.items.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x[1]; b.dataset.id = x[0]; b.onclick = function () { choose(x[0]); }; v.appendChild(b); });
  btn.onclick = function () { box.classList.toggle('open'); };
  var row = document.createElement('div'); row.className = 'r'; row.appendChild(btn); row.appendChild(v); box.appendChild(p); box.appendChild(row); count();
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(box); });
  if (document.body) document.body.appendChild(box);
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'e' || e.key === 'E' || e.key === 'у' || e.key === 'У') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      var anyOn = EDITS.some(function (x) { return !off[x.id]; });
      allOff = anyOn; EDITS.forEach(function (x) { set(x.id, !anyOn && (VIDS.indexOf(x.id) < 0 || x.id === pick)); });
      [].forEach.call(p.querySelectorAll('input'), function (cb) { cb.checked = !off[cb.dataset.id]; });
      save(); count();
    }
  });
})();
"""


def main():
    edits = []
    for f in sorted(glob.glob(os.path.join(ROOT, "edits", "E*.css"))):
        first = open(f, encoding="utf-8").read().split("\n", 1)[0]
        m = re.match(r"/\*\s*(E\d+)\s*·\s*(.+?)\s*(\*/)?$", first)
        if not m:
            raise SystemExit(f"STOP: у {os.path.basename(f)} нет строки «/* E?? · название»")
        entry = {"id": m.group(1), "title": m.group(2), "file": os.path.basename(f)}
        # метка версии: локальный сервер не запрещает кэш, без неё браузер держит старую правку
        stamp = [os.path.getmtime(f)]
        if os.path.exists(f[:-4] + ".js"):
            entry["js"] = os.path.basename(f[:-4] + ".js")
            stamp.append(os.path.getmtime(f[:-4] + ".js"))
        lib = os.path.join(ROOT, "edits", "lm-tiles.js")
        if os.path.exists(lib):
            stamp.append(os.path.getmtime(lib))
        entry["v"] = int(max(stamp))
        edits.append(entry)
    with open(os.path.join(ROOT, "edits", "edits.js"), "w", encoding="utf-8") as out:
        out.write(JS.replace("__EDITS__", json.dumps(edits, ensure_ascii=False)).replace("__VARIANTS__", json.dumps(VARIANTS, ensure_ascii=False)))
    pages = glob.glob(os.path.join(ROOT, "**", "index.html"), recursive=True)
    build = int(max([e["v"] for e in edits] + [os.path.getmtime(os.path.join(ROOT, "edits", "edits.js"))]))
    added = 0
    for page in pages:
        html = open(page, encoding="utf-8").read()
        # метка страницы для правок, которые действуют не на всём сайте
        rel = os.path.dirname(os.path.relpath(page, ROOT))
        name = rel.replace(os.sep, "-") if rel else "home"
        if "data-lm-page=" not in html:
            html = re.sub(r"<html\b", f"<html data-lm-page=\"{name}\"", html, count=1)
            open(page, "w", encoding="utf-8").write(html)
        # панель подключается с меткой сборки: иначе браузер держит старый edits.js со старыми версиями правок
        depth = os.path.relpath(page, ROOT).count(os.sep)
        tag = f"<script src=\"{'../' * depth}edits/edits.js?v={build}\"></script>"
        if "edits/edits.js" in html:
            html = re.sub(r"<script src=\"[./]*edits/edits\.js(\?v=\d+)?\"></script>", tag, html)
        else:
            html = html.replace("</head>", tag + "</head>", 1)
            added += 1
        open(page, "w", encoding="utf-8").write(html)
    print("правок", len(edits), "· страниц", len(pages), "· подключено сейчас", added)


if __name__ == "__main__":
    main()
