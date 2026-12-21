// E30: плашка страны под мышью растёт и раздвигает соседей. Места читаются из раскладки (offset*), а не из сдвинутых плашек.
(function () {
  window.LMEdit = window.LMEdit || {};
  var GROW = 1.45, ADD = 64;      // во сколько раз растёт и прибавка ширины не больше, px
  var GAP = 5;                    // до какого промежутка плашки сжимаются, прежде чем толкнуть следующую (в покое 10)
  var IN = 15, OUT = 6;           // скорость погони за целью: 95 % пути за 0.32 с и за 0.8 с
  var U, cur = null, box = [], active = false, raf = 0, last = 0, px = window.devicePixelRatio || 1;

  function read() {
    px = window.devicePixelRatio || 1;
    box = [].map.call(U.children, function (li, i) {
      var o = box[i] || { p: [0, 0, 1], v: [0, 0, 0], t: [0, 0, 1] };
      return { li: li, x: li.offsetLeft, y: li.offsetTop, w: li.offsetWidth, h: li.offsetHeight, p: o.p, v: o.v, t: o.t, go: o.go || false };
    });
  }
  function snap(n) { return Math.round(n * px) / px; }   // в покое — целые пиксели экрана, текст резкий

  function aim(h) {
    if (h === cur) return; cur = h;
    var s = h ? Math.min(GROW, 1 + ADD / h.w) : 1;
    box.forEach(function (b) { b.t = [0, 0, b === h ? s : 1]; });
    if (h) push(h, h.w * (s - 1) / 2, h.h * (s - 1) / 2);
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  }
  // выросшая плашка толкает только соседей; сосед толкает следующего, если промежуток стал меньше GAP
  function push(h, gx, gy) {
    var row = box.filter(function (b) { return Math.abs(b.y - h.y) < h.h / 2; }), i = row.indexOf(h), k, edge;
    for (edge = h.x + h.w + gx, k = i + 1; k < row.length && row[k].x < edge + GAP; k++) { row[k].t[0] = snap(edge + GAP - row[k].x); edge = row[k].x + row[k].t[0] + row[k].w; }
    for (edge = h.x - gx, k = i - 1; k >= 0 && row[k].x + row[k].w > edge - GAP; k--) { row[k].t[0] = snap(edge - GAP - row[k].x - row[k].w); edge = row[k].x + row[k].t[0]; }
    // сверху и снизу — только плашки, над которыми она выросла
    box.forEach(function (b) {
      if (row.indexOf(b) > -1 || b.x > h.x + h.w + gx || b.x + b.w < h.x - gx) return;
      var up = b.y < h.y, d = up ? b.y + b.h - (h.y - gy - GAP) : h.y + h.h + gy + GAP - b.y;
      if (d > 0) b.t[1] = snap(up ? -d : d);
    });
  }
  // критическое затухание: точное решение на шаг времени, без перелёта и с непрерывной скоростью
  function step(now) {
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000)), w = cur ? IN : OUT, k = Math.exp(-w * dt), busy = false; last = now;
    box.forEach(function (b) {
      var go = false;
      for (var i = 0; i < 3; i++) {
        var e = b.p[i] - b.t[i], c = b.v[i] + w * e, eps = i === 2 ? 0.0004 : 0.03;
        b.p[i] = b.t[i] + (e + c * dt) * k; b.v[i] = (b.v[i] - w * c * dt) * k;
        if (Math.abs(b.p[i] - b.t[i]) < eps && Math.abs(b.v[i]) < eps * 10) { b.p[i] = b.t[i]; b.v[i] = 0; } else go = busy = true;
      }
      draw(b, go);
    });
    raf = busy ? requestAnimationFrame(step) : 0;
  }
  // в движении слой готов и только растягивается видеокартой (will-change: transform): иначе браузер каждый кадр рисует флаг и
  // подпись заново, они прилипают к пикселям и дрожат. Остановилась — слой перерисован в своём размере, текст резкий
  function draw(b, go) {
    var st = b.li.style, p = b.p;
    if (b.go !== go) { b.go = go; st.willChange = go ? 'transform' : ''; }
    st.transform = p[0] || p[1] || p[2] !== 1 ? 'translate(' + p[0].toFixed(3) + 'px,' + p[1].toFixed(3) + 'px) scale(' + p[2].toFixed(5) + ')' : '';
    st.zIndex = p[2] > 1.001 ? Math.round((p[2] - 1) * 1000) : '';   // больше размер — выше слой
  }

  function move(e) {
    if (e.pointerType === 'touch') return;
    var r = U.getBoundingClientRect(), x = e.clientX - r.left + U.offsetLeft, y = e.clientY - r.top + U.offsetTop, best = null, d = 13;
    box.forEach(function (b) {
      var q = Math.hypot(Math.max(b.x - x, 0, x - b.x - b.w), Math.max(b.y - y, 0, y - b.y - b.h));
      if (b === cur) q -= 3;   // держится за текущую на границе
      if (q < d) { d = q; best = b; }
    });
    aim(best);
  }
  function enter() { if (!cur) read(); }
  function leave() { aim(null); }
  function on() {
    var li = document.querySelector('[data-lm-page="home"] main li.country-chip');
    if (!li || active || !window.matchMedia('(hover: hover)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    active = true; U = li.parentElement; U.classList.add('rfF'); read();
    U.addEventListener('pointerenter', enter); U.addEventListener('pointermove', move); U.addEventListener('pointerleave', leave);
  }
  function off() {
    if (!active) return; active = false; cancelAnimationFrame(raf); raf = 0; cur = null;
    box.forEach(function (b) { b.p = [0, 0, 1]; draw(b, false); }); box = []; U.classList.remove('rfF');
    U.removeEventListener('pointerenter', enter); U.removeEventListener('pointermove', move); U.removeEventListener('pointerleave', leave);
  }
  window.LMEdit.E30 = { on: function () {
    if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300);
  }, off: off };
})();
