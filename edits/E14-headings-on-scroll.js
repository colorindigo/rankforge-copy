// E14: заголовки разделов собираются от прокрутки (образец — fantasy.co/work/bny-eliza). Выключение возвращает текст как был.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement;
  var SEL = 'main h2, main p.text-balance';   // h2 разделов и заголовок финального блока
  // при h2 раздела и у финального блока: надзаголовок капсом над заголовком (по буквам, как заголовок) и подпись под ним (по словам)
  var S_X = 0.4, S_BLUR = 0.25, S_DUR = 0.8, S_STEP = 0.05;
  // значения образца; сдвиг и блюр — в долях кегля, время внутри хода — в его же единицах
  var X = 0.8, BLUR = 0.2, W_DUR = 0.85, W_STEP = 0.075, C_DUR = 0.75, C_STEP = 0.035;
  var FROM = 0.9, TO = 0.5;    // верх заголовка в долях высоты окна: начало и конец хода
  var SMOOTH = 80;             // мс: сглаживает ступени колеса мыши
  var items = [], active = false, timer = null, raf = 0, last = 0;

  function clamp(v) { return v < 0 ? 0 : v > 0.9999 ? 1 : v; }   // 0.9999: в конце хода не остаётся блюра в ноль
  // cubic-bezier(0.16, 1, 0.3, 1): y по x
  function ease(x) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    var a = 0, b = 1, t = x;
    for (var i = 0; i < 24; i++) {
      t = (a + b) / 2;
      var m = 1 - t, v = 3 * m * m * t * 0.16 + 3 * m * t * t * 0.3 + t * t * t;
      if (v < x) a = t; else b = t;
    }
    return 1 - Math.pow(1 - t, 3);
  }

  function build(h, eye) {
    if (h.__rfH && h.contains(h.__rfH.wrap)) return;
    if (h.childNodes.length !== 1 || h.firstChild.nodeType !== 3) return;   // только простой текст
    var it = { h: h, node: h.firstChild, words: [], chars: [], shown: -1, eye: eye };
    var text = it.node.nodeValue;
    it.wrap = document.createElement('span'); it.wrap.className = 'rfH'; it.wrap.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach(function (w, i) {   // неразрывный пробел остаётся внутри слова
      if (i) it.wrap.appendChild(document.createTextNode(' '));
      var ws = document.createElement('span'); ws.className = 'rfH__w';
      Array.from(w).forEach(function (c) {
        var cs = document.createElement('span'); cs.className = 'rfH__c'; cs.textContent = c;
        ws.appendChild(cs); it.chars.push(cs);
      });
      it.wrap.appendChild(ws); it.words.push(ws);
    });
    it.total = Math.max(W_DUR + W_STEP * (it.words.length - 1), C_DUR + C_STEP * (it.chars.length - 1));
    if (eye) { it.sr = document.createElement('span'); it.sr.className = 'sr-only'; it.sr.textContent = text; h.insertBefore(it.sr, it.node); }   // у span нет aria-label — читалке текст отдельно
    else h.setAttribute('aria-label', text.trim());
    h.replaceChild(it.wrap, it.node);
    h.__rfH = it; items.push(it);
    draw(it, target(it));
  }
  // подпись: каждое слово — span, текст остаётся текстом (читалка читает как было); неразрывный пробел держит слова вместе
  function sub(p) {
    if (p.__rfH && p.__rfH.words.length && p.contains(p.__rfH.words[0])) return;
    var tw = document.createTreeWalker(p, 4), n, nodes = [];
    while ((n = tw.nextNode())) if (n.nodeValue) nodes.push(n);
    if (!nodes.length) return;
    var it = { h: p, sub: true, words: [], chars: [], undo: [], shown: -1 };
    nodes.forEach(function (t) {
      var f = document.createDocumentFragment(), made = [];
      t.nodeValue.split(/( +)/).forEach(function (part) {
        if (!part) return;
        var x = / +/.test(part) && !part.trim() ? document.createTextNode(part) : document.createElement('span');
        if (x.nodeType === 1) { x.className = 'rfH__w rfH__s'; x.textContent = part; it.words.push(x); }
        f.appendChild(x); made.push(x);
      });
      if (!made.length) return;
      it.undo.push([t, made]); t.parentNode.replaceChild(f, t);
    });
    it.total = S_DUR + S_STEP * (it.words.length - 1);
    p.__rfH = it; items.push(it);
    draw(it, target(it));
  }

  function target(it) {
    var vh = innerHeight, max = root.scrollHeight - vh;
    var y = it.h.getBoundingClientRect().top + scrollY, a = y - FROM * vh, b = y - TO * vh;
    if (a <= 0 || a >= max) return 1;   // виден до прокрутки или прокрутка до него не доходит — сразу собран
    if (b > max) b = max;               // конец страницы раньше конца хода
    return clamp((scrollY - a) / (b - a));
  }

  function draw(it, p) {
    if (p === it.shown) return;
    it.shown = p;
    var t = p * it.total;
    if (it.sub) {   // подпись: слово проявляется из блюра и чуть съезжает справа
      it.words.forEach(function (w, i) {
        var k = clamp((t - i * S_STEP) / S_DUR), e = ease(k);
        w.style.opacity = k >= 1 ? '' : k.toFixed(4);
        w.style.filter = k >= 1 || k <= 0 ? '' : 'blur(' + ((1 - k) * S_BLUR).toFixed(4) + 'em)';
        w.style.transform = e >= 1 ? '' : 'translate3d(' + ((1 - e) * S_X).toFixed(4) + 'em, 0, 0)';
      });
      return;
    }
    it.words.forEach(function (w, i) {
      var k = ease((t - i * W_STEP) / W_DUR);
      w.style.transform = k >= 1 ? '' : 'translate3d(' + ((1 - k) * X).toFixed(4) + 'em, 0, 0)';
    });
    it.chars.forEach(function (c, i) {
      var k = clamp((t - i * C_STEP) / C_DUR);
      c.style.opacity = k >= 1 ? '' : k.toFixed(4);
      c.style.filter = k >= 1 || k <= 0 ? '' : 'blur(' + ((1 - k) * BLUR).toFixed(4) + 'em)';
    });
  }

  function tick(now) {
    var dt = Math.min(now - last, 64), q = 1 - Math.exp(-dt / SMOOTH), busy = false;
    last = now;
    items.forEach(function (it) {
      var g = target(it), d = g - it.shown;
      if (Math.abs(d) < 0.001) draw(it, g);
      else { draw(it, it.shown + d * q); busy = true; }
    });
    raf = busy ? requestAnimationFrame(tick) : 0;
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

  function alive(it) { return it.h.isConnected && (it.sub ? it.words.length && it.h.contains(it.words[0]) : it.h.contains(it.wrap)); }
  function scan() {
    items = items.filter(alive);
    document.querySelectorAll(SEL).forEach(function (h) {
      build(h);
      // и у разделов, и у финального блока: капс над заголовком, описание под ним; у «Three ways to move up» описание
      // стоит в соседней колонке — берётся, если в колонке только оно
      var a = h.previousElementSibling, b = h.nextElementSibling, col = h.parentElement && h.parentElement.nextElementSibling;
      if (a && a.matches('span.font-mono')) build(a, true);
      if (b && b.tagName === 'P') sub(b);
      else if (col && col.children.length === 1 && col.firstElementChild.tagName === 'P') sub(col.firstElementChild);
    });
  }
  function on() {
    if (active || root.dataset.lmPage !== 'home' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    active = true; scan();
    timer = setInterval(scan, 1500);   // React может перерисовать заголовок — разметку возвращаем
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
  }
  function off() {
    active = false; clearInterval(timer); cancelAnimationFrame(raf); raf = 0;
    removeEventListener('scroll', wake); removeEventListener('resize', wake);
    items.forEach(function (it) {
      if (it.sub) it.undo.forEach(function (u) { if (u[1][0].parentNode) { u[1][0].parentNode.insertBefore(u[0], u[1][0]); u[1].forEach(function (m) { m.remove(); }); } });
      else {
        if (it.h.contains(it.wrap)) it.h.replaceChild(it.node, it.wrap);
        if (it.sr) it.sr.remove(); else it.h.removeAttribute('aria-label');
      }
      delete it.h.__rfH;
    });
    items = [];
  }
  window.LMEdit.E14 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off,
    rescan: function () { if (active) { scan(); wake(); } }   // E01 сменила текст подписи — собрать её заново сразу
  };
})();
