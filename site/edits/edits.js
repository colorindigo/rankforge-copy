(function () {
  var EDITS = [{"id": "E01", "title": "Подписи над заголовками разделов: без «//» и без номера (каталог: caps-eyebrow)", "file": "E01-section-labels.css", "js": "E01-section-labels.js", "v": 1797431936}, {"id": "E02", "title": "Остальные моноширинные подписи капсом: меню, подвал, карточки кейсов, форма, баннер акции (каталог: caps-eyebrow)", "file": "E02-mono-caps-labels.css", "js": "E02-mono-caps-labels.js", "v": 1797430313}, {"id": "E03", "title": "«How a campaign runs»: номер шага дважды — в кружке и в подписи «01 / plan» (каталог: section-numbers, echo-text)", "file": "E03-step-double-numbers.css", "v": 1797235323}, {"id": "E04", "title": "Хиро: полоса свечения под скриншотом платформы (каталог: gradient-glow)", "file": "E04-hero-glow.css", "v": 1797430248}, {"id": "E05", "title": "Хиро: слово в заголовке меняется через блюр, без окошка и перелива (каталог: highlight-word, gradient-glow)", "file": "E05-hero-keyword.css", "js": "E05-hero-keyword.js", "v": 1797628568}, {"id": "E06", "title": "Белые плашки: без тени и без перелива, тень — только при наведении на карточки, которые нажимаются (каталог: gray-shadow, double-edge)", "file": "E06-tiles-no-shadow.css", "v": 1797431059}, {"id": "E07", "title": "Второй край: рамка поверх тени у баннера куки и тень у рамки скриншота в хиро (каталог: double-edge)", "file": "E07-second-edge.css", "v": 1797236095}, {"id": "E08", "title": "Бесконечное движение: чипы стран покачиваются, шевроны под финальным призывом ползут вверх (каталог: motion-for-show)", "file": "E08-endless-motion.css", "v": 1797235323}, {"id": "E09", "title": "Финальный блок: линии и бегущие точки остаются, но у краёв блока растворяются", "file": "E09-cta-canvas.css", "v": 1797434245}, {"id": "E11", "title": "Шапка и её выпадающие меню: тень в тон сайта и размытая, как на Wise Wolves и lovemobile (каталог: gray-shadow)", "file": "E11-header-shadow.css", "v": 1797434396}, {"id": "E12", "title": "Ховер кнопок как на WW: заливка ↔ контур, надпись и стрелка перекатываются (решение владельца, как на lovemobile)", "file": "E12-button-hovers.css", "js": "E12-button-hovers.js", "v": 1797433986}, {"id": "E13", "title": "Кнопка без заливки — сплошной контур, без полупрозрачных стилей (решение владельца)", "file": "E13-outline-not-translucent.css", "v": 1797433986}, {"id": "E14", "title": "Заголовки разделов собираются от прокрутки: блюр, проявление и съезжание слов", "file": "E14-headings-on-scroll.css", "js": "E14-headings-on-scroll.js", "v": 1797628023}, {"id": "E15", "title": "Текстовые ссылки со стрелкой: при наведении стрелка уезжает вбок, текст съезжает за ней", "file": "E15-arrow-links.css", "js": "E15-arrow-links.js", "v": 1797428433}, {"id": "E16", "title": "Стрелки в меню шапки: смена через фейд снизу вверх и сверху вниз вместо поворота", "file": "E16-menu-chevrons.css", "js": "E16-menu-chevrons.js", "v": 1797430019}, {"id": "E17", "title": "Вопросы: линия под каждым вопросом, при наведении остальные гаснут, плюс поворачивается в минус", "file": "E17-faq-hover.css", "v": 1797434213}, {"id": "E18", "title": "«Talk to a person»: четыре обещания в ряд, номер над текстом", "file": "E18-demo-four-blocks.css", "v": 1797434046}, {"id": "E19", "title": "Форма «Talk to a person»: тёмные поля, белая рамка активного, стрелки у списков", "file": "E19-demo-form-fields.css", "v": 1797431446}, {"id": "E20", "title": "Иконки приложений в примерах: рисунок по названию, все пять в одном стиле", "file": "E20-app-icons.css", "v": 1797431867}, {"id": "E21", "title": "Подвал: ровные колонки ссылок, внизу крупное название и знак", "file": "E21-footer.css", "js": "E21-footer.js", "v": 1797434730}, {"id": "E22", "title": "Метка «indexed»: белая с фиолетовым текстом вместо зелёной", "file": "E22-indexed-chip.css", "v": 1797432055}, {"id": "E23", "title": "Скругления — сквирклом: кнопки, поля и форма, карточки, иконки приложений", "file": "E23-squircle.css", "v": 1797434144}, {"id": "E24", "title": "Первый экран: три факта под кнопками через точку, без галочек", "file": "E24-hero-facts.css", "v": 1797432156}, {"id": "E25", "title": "Меню шапки: пункт под мышью яркий, остальные гаснут", "file": "E25-menu-hover.css", "v": 1797434213}, {"id": "E26", "title": "Текст под заголовками — на ступень спокойнее заголовка", "file": "E26-body-tone.css", "v": 1797432848}, {"id": "E27", "title": "Интерфейс платформы в примерах: без второго края, все контролы одной высоты, один вид у подписей (каталог: double-edge)", "file": "E27-platform-mock.css", "v": 1797454662}, {"id": "E28", "title": "«Get indexed»: видно поле поиска, между строками выдачи бледные линии", "file": "E28-search-results.css", "v": 1797434501}, {"id": "E29", "title": "«How a campaign runs»: плавный переход между шагами", "file": "E29-step-transition.css", "js": "E29-step-transition.js", "v": 1797624236}, {"id": "E30", "title": "Страны: плашка под мышью растёт и раздвигает соседей", "file": "E30-country-chips.css", "js": "E30-country-chips.js", "v": 1797624313}, {"id": "E31", "title": "Кейсы: понятное время чтения и кнопка по центру", "file": "E31-case-cards.css", "v": 1797433986}, {"id": "E32", "title": "«Get indexed» и «App ratings»: примеры в рамках, как у карточки «Keyword boosting» над ними", "file": "E32-example-frames.css", "v": 1797434535}, {"id": "E33", "title": "Отзывы: соседние столбцы едут навстречу", "file": "E33-reviews-columns.css", "v": 1797435154}, {"id": "E34", "title": "Хиро: фиолетовый огонь кузни (вариант фона 1, вместо дыма E36)", "file": "E34-forge-fire.css", "js": "E34-forge-fire.js", "v": 1797455711}, {"id": "E36", "title": "Хиро: фиолетовый дым за курсором (вариант фона 2, вместо огня E34)", "file": "E36-cursor-smoke.css", "js": "E36-cursor-smoke.js", "v": 1797500046}, {"id": "E37", "title": "Полоса акции сверху: при наведении растёт вниз, красится в фиолетовый, «Claim it» становится кнопкой", "file": "E37-offer-strip.css", "js": "E37-offer-strip.js", "v": 1797624307}, {"id": "E38", "title": "Таблица «Keyword / Installs» у телефона: на уровне «Your app», с тенью, шире поля внутри, без паузы", "file": "E38-track-card.css", "v": 1797623877}, {"id": "E39", "title": "Хиро: фон «Поле» — штрихи оседают, светлые всё время идут вверх по колонкам и раздвигают поле (вариант фона 3)", "file": "E39-hero-field-strokes.css", "js": "E39-hero-field-strokes.js", "v": 1797714917}, {"id": "E40", "title": "Хиро: фон «Фокус» — матовые плитки приложений, под новое слово плитка поднимается и светится (вариант фона 4)", "file": "E40-hero-focus-tiles.css", "js": "E40-hero-focus-tiles.js", "v": 1797622728}, {"id": "E41", "title": "Подвал: крупное название rankforge — еле видным серым контуром, по контуру бегают фиолетовые палочки", "file": "E41-footer-wordmark-outline.css", "js": "E41-footer-wordmark-outline.js", "v": 1797713307}, {"id": "E42", "title": "«App ratings»: описание в две строки", "file": "E42-ratings-two-lines.css", "v": 1797624600}], VAR = {"name": "Фон", "key": "hero-bg", "default": "E39", "items": [["E36", "Дым"], ["E34", "Огонь"], ["E39", "Поле"], ["E40", "Фокус"], ["", "Шары"]]}, VKEY = 'rf-copy-' + VAR.key, VIDS = VAR.items.map(function (x) { return x[0]; }).filter(Boolean), allOff = false, pick;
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
