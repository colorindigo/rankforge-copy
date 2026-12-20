// E41: крупное название в подвале — еле видным серым контуром; по контуру бегают три фиолетовые палочки, у каждой своя
// скорость, ход рывками на кривых владельца. Контур — footer/wordmark-outline.svg (обводка букв без внутренних швов).
// Картинку названия ставит E21; эта правка ждёт её, ставит на её место контур, а картинку прячет. Выключение — как было.
(function () {
  window.LMEdit = window.LMEdit || {};
  var base = document.currentScript.src.replace(/[^\/]*$/, ''), NS = 'http://www.w3.org/2000/svg';
  var IN = 'cubic-bezier(0.72, 0, 0, 1)', OUT = 'cubic-bezier(1, 0, 0.28, 1)', SOFT = 'cubic-bezier(0.4, 0, 0.2, 1)';
  var EASE = [IN, OUT, SOFT];
  var SPEED = [240, 360, 520];          // px/с на экране — у каждой палочки своя
  var DASH = 30, LINE = 1, RUNW = 2;    // px на экране: длина палочки, толщина контура, толщина палочки
  var HOP = [160, 520], REST = [120, 700], STAY = [1, 4];   // ход (px), пауза (мс), ходов на одной букве
  var svg = null, img = null, loops = [], runners = [], k = 1, alive = false, wait = 0, io = null, ro = null;

  function rnd(a) { return a[0] + Math.random() * (a[1] - a[0]); }
  function el(n, a) { var e = document.createElementNS(NS, n); for (var x in a) e.setAttribute(x, a[x]); return e; }
  function dash(r) { r.p.setAttribute('stroke-dasharray', DASH * k + ' ' + Math.max(r.L - DASH * k, 0)); }
  function scale() {   // единиц viewBox на экранный px
    var w = svg.getBoundingClientRect().width; k = w ? 1282 / w : 1;
    svg.firstChild.setAttribute('stroke-width', LINE * k);
    runners.forEach(function (r) { r.p.setAttribute('stroke-width', RUNW * k); if (r.L) dash(r); });
  }
  function fade(r, on) {
    return r.p.animate([{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: on ? 260 : 300, easing: on ? IN : OUT }).finished
      .then(function () { r.p.style.opacity = on ? 1 : 0; });
  }
  function letter(r) {   // новая буква — не та, где уже бегает другая палочка
    var busy = runners.map(function (x) { return x.i; }), i;
    do { i = Math.floor(Math.random() * loops.length); } while (busy.indexOf(i) >= 0);
    r.i = i; r.p.setAttribute('d', loops[i]); r.L = r.p.getTotalLength(); dash(r);
    r.s = Math.random() * r.L; r.p.style.strokeDashoffset = -r.s; r.left = Math.round(rnd(STAY));
  }
  function step(r) {
    if (!alive || r.busy || !svg) return;
    r.busy = true;
    var fresh = !r.left; if (fresh) letter(r);
    var h = Math.min(rnd(HOP) * k, r.L * 0.6), from = r.s, to = r.s + h; r.left--;   // на мелком отверстии — не больше 0.6 петли
    if (fresh) fade(r, true);
    var a = r.p.animate([{ strokeDashoffset: -from }, { strokeDashoffset: -to }],
      { duration: h / k / r.v * 1000, easing: EASE[Math.floor(Math.random() * EASE.length)] });
    a.finished.then(function () {
      r.s = to % r.L; r.p.style.strokeDashoffset = -r.s;   // период штриха — длина петли, поэтому сдвиг по кругу без шва
      var next = function () { r.busy = false; step(r); };
      if (r.left) r.t = setTimeout(next, rnd(REST));
      else fade(r, false).then(function () { r.t = setTimeout(next, rnd(REST)); });
    }, function () { r.busy = false; });
  }
  function build(txt) {
    if (!img || !img.isConnected || svg) return;
    var doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
    loops = [].map.call(doc.querySelectorAll('path'), function (p) { return p.getAttribute('d'); });
    if (!loops.length) return;
    svg = el('svg', { viewBox: '361 56 1282 263.4', width: 1282, height: 263, class: 'rfF__word rfW', 'aria-hidden': 'true' });
    svg.appendChild(el('path', { class: 'rfW__base', d: loops.join('') }));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) SPEED.forEach(function (v) {
      var p = el('path', { class: 'rfW__run' }); svg.appendChild(p); runners.push({ p: p, v: v, i: -1, left: 0 });
    });
    img.parentNode.insertBefore(svg, img); img.classList.add('rfW-src');
    scale();
    ro = new ResizeObserver(scale); ro.observe(svg);
    io = new IntersectionObserver(function (e) {   // бегают, только пока подвал на экране
      alive = e[0].isIntersecting; if (alive) runners.forEach(step);
    });
    io.observe(svg);
  }
  function on() {
    if (svg || document.documentElement.dataset.lmPage !== 'home') return;
    var n = 0;
    (function look() {
      img = document.querySelector('footer img.rfF__word');
      if (!img) { if (n++ < 40) wait = setTimeout(look, 250); return; }
      fetch(base + 'footer/wordmark-outline.svg').then(function (r) { return r.text(); }).then(build);
    })();
  }
  function off() {
    clearTimeout(wait); alive = false;
    if (io) io.disconnect(); if (ro) ro.disconnect(); io = ro = null;
    runners.forEach(function (r) { clearTimeout(r.t); r.p.getAnimations().forEach(function (a) { a.cancel(); }); });
    runners = [];
    if (svg) svg.remove(); svg = null;
    if (img) img.classList.remove('rfW-src'); img = null;
  }
  window.LMEdit.E41 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 1200); });
      else setTimeout(on, 600);
    },
    off: off
  };
})();
