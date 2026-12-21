// E12: разметка кнопок под ховер «как на WW» (слой заливки, надпись и стрелка дважды). Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  var built = [], active = false, timer = null, mo = null, menu = null;
  var root = document.documentElement;

  // любой цвет CSS → [r, g, b, a] через холст
  var cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  function rgba(c) {
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    var d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
  }
  function lum(c) { var v = rgba(c); return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255; }
  function dark(b) {
    if (b.closest('body > header')) return !document.body.classList.contains('header-light');
    if (b.closest('.tone-dark, .ground-ink')) return true;
    for (var n = b.parentElement; n; n = n.parentElement) {
      var c = getComputedStyle(n).backgroundColor;
      if (rgba(c)[3] > 0.5) return lum(c) < 0.45;
    }
    return false;
  }
  function eligible(b) {
    if (b.closest('#lmEd')) return false;
    if (/hover:underline/.test(b.className)) return false;   // текстовые ссылки
    if (!b.offsetParent && !b.closest('body > header')) return false;
    return true;
  }
  function labelNode(b) {
    for (var i = 0; i < b.childNodes.length; i++) {
      var n = b.childNodes[i]; if (n.nodeType === 3 && n.nodeValue.trim()) return n;
    }
    return null;
  }
  // заливка и цвет надписи в покое — читаются с кнопки без правок E12
  function readRest(it) {
    var b = it.b, h = b.classList.contains('is-h');
    b.classList.add('rfB--read');
    var s = getComputedStyle(b), f = s.backgroundColor, l = s.color;
    b.classList.remove('rfB--read');
    b.style.setProperty('--rfLc', l);
    // под курсором заливка у кнопки сайта своя, её не читаем: меняется только цвет подписи и контура
    if (!h) { it.fill = f; b.style.setProperty('--rfF', f); b.classList.toggle('rfB--out', rgba(f)[3] < 0.05); }
    colors(it);
  }
  function colors(it) {
    var b = it.b, d = dark(b), f = rgba(it.fill);
    var ink = getComputedStyle(root).getPropertyValue('--color-ink-900').trim() || '#0B0B0C';
    // контур и надпись при наведении; для контурной кнопки — заливка и надпись при наведении
    b.style.setProperty('--rfHO', d ? (f[3] > 0.5 ? it.fill : '#fff') : ink);
    b.style.setProperty('--rfHF', d ? '#fff' : ink);
    b.style.setProperty('--rfHL', d ? ink : '#fff');
  }
  function build(b) {
    if (b.dataset.rfOrig != null || !eligible(b)) return;
    var t = labelNode(b); if (!t) return;
    var text = t.nodeValue.trim();
    b.dataset.rfOrig = b.innerHTML;
    var svg = b.querySelector(':scope > svg');
    var g = document.createElement('span'); g.className = 'rfB__g';
    var tw = document.createElement('span'); tw.className = 'rfB__t';
    var o = document.createElement('span'); o.className = 'rfB__o'; o.textContent = text;
    var c = document.createElement('span'); c.className = 'rfB__c'; c.setAttribute('aria-hidden', 'true'); c.textContent = text;
    tw.appendChild(o); tw.appendChild(c); g.appendChild(tw);
    b.replaceChild(g, t);
    if (svg) {   // стрелка дважды: уезжает и въезжает копия
      var ar = document.createElement('span'); ar.className = 'rfB__ar'; ar.setAttribute('aria-hidden', 'true');
      var ao = document.createElement('span'); ao.className = 'rfB__aro';
      var ac = document.createElement('span'); ac.className = 'rfB__arc';
      b.replaceChild(ar, svg); ao.appendChild(svg); ac.appendChild(svg.cloneNode(true));
      ar.appendChild(ao); ar.appendChild(ac);
    }
    var fill = document.createElement('span'); fill.className = 'rfB__fill'; b.insertBefore(fill, b.firstChild);
    b.classList.add('rfB');
    var it = { b: b };
    it.en = function () { colors(it); b.classList.add('is-h'); };
    it.lv = function () { b.classList.remove('is-h'); };
    it.fo = function () { if (b.matches(':focus-visible')) it.en(); };
    b.addEventListener('pointerenter', it.en); b.addEventListener('pointerleave', it.lv);
    b.addEventListener('focus', it.fo); b.addEventListener('blur', it.lv);
    // сборка без переходов: иначе слой заливки контурной кнопки вспыхивает белым, пока гаснет
    b.classList.add('rfB--still'); readRest(it);
    getComputedStyle(fill).opacity; getComputedStyle(b).boxShadow;
    b.classList.remove('rfB--still');
    built.push(it);
  }
  function scan() {
    if (!active || root.dataset.lmPage !== 'home') return;
    document.querySelectorAll('a.btn, button.btn').forEach(build);
    built = built.filter(function (it) { return it.b.isConnected; });
  }
  function on() {
    if (root.dataset.lmPage !== 'home' || active) return;
    active = true;
    scan();
    timer = setInterval(scan, 1500);   // React может перерисовать кнопку — разметку возвращаем
    // шапка светлеет и темнеет при прокрутке — заливка и цвета кнопок шапки читаются заново
    mo = new MutationObserver(function () { built.forEach(function (it) { if (it.b.closest('body > header')) readRest(it); }); });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    // мобильное меню рисуется при открытии — его кнопка собирается в тот же момент, а не через 1.5 с
    menu = new MutationObserver(scan); menu.observe(document.querySelector('body > header'), { childList: true, subtree: true });
  }
  function off() {
    active = false; clearInterval(timer); if (mo) mo.disconnect(); if (menu) menu.disconnect();
    built.forEach(function (it) {
      var b = it.b;
      b.removeEventListener('pointerenter', it.en); b.removeEventListener('pointerleave', it.lv);
      b.removeEventListener('focus', it.fo); b.removeEventListener('blur', it.lv);
      b.innerHTML = b.dataset.rfOrig; delete b.dataset.rfOrig;
      b.classList.remove('rfB', 'rfB--out', 'is-h');
      ['--rfF', '--rfLc', '--rfHF', '--rfHL', '--rfHO'].forEach(function (p) { b.style.removeProperty(p); });
    });
    built = [];
  }
  window.LMEdit.E12 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off
  };
})();
