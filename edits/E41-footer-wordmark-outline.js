// E41: крупное название в подвале — еле видным серым контуром; изредка по контуру буквы быстро проходит белый блик.
// Блик — не штрих с краями, а свет: середина ярче и толще, к концам гаснет и сужается до нуля, вокруг лёгкое свечение.
// Сделан из двух линий по той же петле под круглыми масками с мягким краем: тонкая под широкой маской, потолще — под
// узкой. Маска едет по петле с постоянной скоростью (getPointAtLength), поэтому свет повторяет изгиб буквы.
// Три блика, у каждого своя скорость; обойдя петлю, блик гаснет, ждёт 2–5 с и проходит по следующей букве справа.
// Контур — footer/wordmark-outline.svg (обводка букв без внутренних швов, 13 петель). Картинку названия ставит E21; эта
// правка ждёт её, ставит на её место контур, а картинку прячет.
(function () {
  window.LMEdit = window.LMEdit || {};
  var base = document.currentScript.src.replace(/[^\/]*$/, ''), NS = 'http://www.w3.org/2000/svg';
  var SPEED = [300, 360, 420];          // px/с на экране, постоянная скорость
  var GLINT = 90;                       // px: радиус широкой маски — свет виден примерно на 2 × 90 px пути
  var SHARE = 0.15;                     // на мелкой петле (отверстие «o») радиус не больше 15 % её длины — иначе светится всё кольцо
  var CORE = 0.5;                       // радиус узкой маски от широкой: середина блика
  var THIN = 0.75, THICK = 1.6, GLOW = 3, PEAK = 0.5;   // px толщины линий, радиус свечения; яркость в середине
  var FADE = 600, REST = [2000, 5000], FIRST = [400, 3000];   // мс: появление и угасание, пауза, первый выход
  var svg = null, img = null, blur = null, loops = [], order = [], runners = [], k = 1, alive = false, wait = 0;
  var io = null, ro = null, raf = 0;

  function bez(x1, y1, x2, y2) {   // кривая владельца как функция: доля времени → доля пути
    function B(t, a, b) { var u = 1 - t; return 3 * u * u * t * a + 3 * u * t * t * b + t * t * t; }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x; for (var i = 0; i < 24; i++) { t = (lo + hi) / 2; if (B(t, x1, x2) < x) lo = t; else hi = t; }
      return B(t, y1, y2);
    };
  }
  var easeIn = bez(0.72, 0, 0, 1), easeOut = bez(1, 0, 0.28, 1);
  function rnd(a) { return a[0] + Math.random() * (a[1] - a[0]); }
  function el(n, a) { var e = document.createElementNS(NS, n); for (var x in a) e.setAttribute(x, a[x]); return e; }
  function scale() {   // единиц viewBox на экранный px
    var w = svg.getBoundingClientRect().width; k = w ? 1282 / w : 1;
    blur.setAttribute('stdDeviation', GLOW * k);
    runners.forEach(size);
  }
  function size(r) {
    var rad = r.L ? Math.min(GLINT, r.L / k * SHARE) : GLINT;
    r.cw.setAttribute('r', rad * k); r.cn.setAttribute('r', rad * CORE * k);
  }
  function next(r) {   // следующая петля справа, не та, где сейчас другой блик
    var busy = runners.map(function (x) { return x.j; }), j = r.j, n = 0;
    do { j = (j + 1) % order.length; } while (busy.indexOf(j) >= 0 && ++n < order.length);
    r.j = j; var d = loops[order[j]]; r.pw.setAttribute('d', d); r.pn.setAttribute('d', d); r.L = r.pw.getTotalLength(); size(r);
  }
  function frame(now) {
    raf = 0; if (!alive || !svg) return;
    runners.forEach(function (r) {
      if (!r.run) {
        if (now < r.at) return;
        next(r); r.s0 = Math.random() * r.L; r.t0 = now; r.dur = r.L / k / r.v * 1000; r.run = true;
      }
      var u = (now - r.t0) / r.dur;
      if (u >= 1) { r.run = false; r.g.style.opacity = 0; r.at = now + rnd(REST); return; }
      var pt = r.pw.getPointAtLength((r.s0 + u * r.L) % r.L);
      r.cw.setAttribute('cx', pt.x); r.cw.setAttribute('cy', pt.y); r.cn.setAttribute('cx', pt.x); r.cn.setAttribute('cy', pt.y);
      var f = Math.min(FADE / r.dur, 0.35);
      r.g.style.opacity = PEAK * (u < f ? easeIn(u / f) : u > 1 - f ? 1 - easeOut((u - 1 + f) / f) : 1);
    });
    raf = requestAnimationFrame(frame);
  }
  function go() {
    var now = performance.now();
    runners.forEach(function (r) { if (!r.run) r.at = now + rnd(FIRST); });
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    runners.forEach(function (r) { r.run = false; r.g.style.opacity = 0; });
  }
  function build(txt) {
    if (!img || !img.isConnected || svg) return;
    var doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
    loops = [].map.call(doc.querySelectorAll('path'), function (p) { return p.getAttribute('d'); });
    if (!loops.length) return;
    var box = { x: 331, y: 26, width: 1342, height: 323.4 };
    svg = el('svg', { viewBox: '361 56 1282 263.4', width: 1282, height: 263, class: 'rfF__word rfW', 'aria-hidden': 'true' });
    var defs = el('defs', {}); svg.appendChild(defs);
    var f = el('filter', Object.assign({ id: 'rfWglow', filterUnits: 'userSpaceOnUse' }, box));
    blur = el('feGaussianBlur', { in: 'SourceGraphic', result: 'b' });
    var m = el('feMerge', {}); m.appendChild(el('feMergeNode', { in: 'b' })); m.appendChild(el('feMergeNode', { in: 'SourceGraphic' }));
    f.appendChild(blur); f.appendChild(m); defs.appendChild(f);
    var rg = el('radialGradient', { id: 'rfWsoft' });   // мягкий край маски, близко к гауссу
    [[0, 1], [0.3, 0.8], [0.55, 0.42], [0.75, 0.14], [1, 0]].forEach(function (s) {
      rg.appendChild(el('stop', { offset: s[0], 'stop-color': '#fff', 'stop-opacity': s[1] }));
    });
    defs.appendChild(rg);
    svg.appendChild(el('path', { class: 'rfW__base', d: loops.join(''), 'vector-effect': 'non-scaling-stroke' }));
    img.parentNode.insertBefore(svg, img); img.classList.add('rfW-src');
    // порядок обхода — слева направо по левому краю петли
    order = loops.map(function (d, i) { var p = el('path', { d: d }); svg.appendChild(p); var x = p.getBBox().x; p.remove(); return [x, i]; })
      .sort(function (a, b) { return a[0] - b[0]; }).map(function (a) { return a[1]; });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) SPEED.forEach(function (v, i) {
      function mask(id) {
        var mk = el('mask', Object.assign({ id: id, maskUnits: 'userSpaceOnUse' }, box)), c = el('circle', { fill: 'url(#rfWsoft)' });
        mk.appendChild(c); defs.appendChild(mk); return c;
      }
      var cw = mask('rfWmw' + i), cn = mask('rfWmn' + i);
      var g = el('g', { class: 'rfW__glint', filter: 'url(#rfWglow)' });
      var gw = el('g', { mask: 'url(#rfWmw' + i + ')' }), gn = el('g', { mask: 'url(#rfWmn' + i + ')' });
      var pw = el('path', { class: 'rfW__run', 'vector-effect': 'non-scaling-stroke', 'stroke-width': THIN });
      var pn = el('path', { class: 'rfW__run', 'vector-effect': 'non-scaling-stroke', 'stroke-width': THICK });
      gw.appendChild(pw); gn.appendChild(pn); g.appendChild(gw); g.appendChild(gn); svg.appendChild(g);
      runners.push({ g: g, pw: pw, pn: pn, cw: cw, cn: cn, v: v, j: Math.round(i * order.length / SPEED.length) - 1, run: false, at: 0 });
    });
    scale();
    ro = new ResizeObserver(scale); ro.observe(svg);
    io = new IntersectionObserver(function (e) {   // идут, только пока подвал на экране
      alive = e[0].isIntersecting; if (alive) go(); else stop();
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
    stop(); runners = []; loops = []; order = [];
    if (svg) svg.remove(); svg = blur = null;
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
