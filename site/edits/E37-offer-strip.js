// E37: разметка полосы акции под наведение — слой заливки, фиолетовая копия строки, «Claim it» по буквам, стрелка дважды.
// Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  var st = null;
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  // «Claim it →» → кнопка-подложка, буквы с копией снизу, стрелка с копией слева
  function cta(span) {
    var svg = span.querySelector('svg.lucide-arrow-right'), text = '';
    span.childNodes.forEach(function (n) { if (n.nodeType === 3) text += n.nodeValue; });
    text = text.trim(); if (!svg || !text) return;
    span.textContent = '';
    span.classList.add('rfP__cta');
    span.appendChild(el('span', 'rfP__pill'));
    var lab = el('span', 'rfP__lab'), sr = el('span', 'rfP__sr'); sr.textContent = text; lab.appendChild(sr);   // читалке — слово целиком
    Array.prototype.forEach.call(text, function (ch, i) {
      var c = el('span', 'rfP__ch'); c.style.setProperty('--i', i); c.setAttribute('aria-hidden', 'true');
      var a = el('span'), b = el('span'); a.textContent = b.textContent = ch === ' ' ? '\u00a0' : ch;
      c.appendChild(a); c.appendChild(b); lab.appendChild(c);
    });
    span.appendChild(lab);
    var ar = el('span', 'rfP__ar'); ar.setAttribute('aria-hidden', 'true');
    ar.appendChild(svg); ar.appendChild(svg.cloneNode(true)); span.appendChild(ar);
  }
  function on() {
    if (st || document.documentElement.dataset.lmPage !== 'home') return;
    var bar = document.querySelector('body > .top-banner'), a = bar && bar.querySelector(':scope > a'), row = a && a.querySelector(':scope > div');
    if (!row) return;
    var span = [].filter.call(row.children, function (s) { return /Claim/.test(s.textContent); })[0];
    st = { bar: bar, row: row, span: span, html: span ? span.innerHTML : '', cls: span ? span.className : '' };
    if (span) cta(span);
    row.classList.add('rfP__row');
    st.plate = el('div', 'rfP__plate'); st.plate.setAttribute('aria-hidden', 'true'); bar.insertBefore(st.plate, a);
    st.v = el('div', 'rfP__v'); st.v.setAttribute('aria-hidden', 'true'); st.v.appendChild(row.cloneNode(true));
    bar.insertBefore(st.v, a.nextSibling);
    bar.classList.add('rfP');
    // заливка раскрывается из точки, где курсор вошёл, и стягивается в точку, где вышел; каждый раз от того места,
    // где её края сейчас
    var mq = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    function ins(l, r) { return 'inset(0px ' + r.toFixed(1) + 'px 0px ' + l.toFixed(1) + 'px)'; }
    function edges(w) {   // текущие отступы заливки слева и справа, px
      var m = /inset\(([^)]*)\)/.exec(getComputedStyle(st.v).clipPath || ''); if (!m) return null;
      var p = m[1].replace(/round.*$/, '').trim().split(/\s+/).map(function (v) { return /%$/.test(v) ? parseFloat(v) / 100 * w : parseFloat(v); });
      var r = p.length > 1 ? p[1] : p[0]; return [p.length > 3 ? p[3] : r, r];
    }
    function go(enter, e) {
      if (!mq.matches) return;
      var w = st.v.offsetWidth, x = Math.max(0, Math.min(w, e.clientX - st.v.getBoundingClientRect().left)), c = edges(w);
      var l = c ? c[0] : x, r = c ? c[1] : w - x;
      if (l + r >= w - 0.5) { l = x; r = w - x; }   // заливки нет — начинается из точки курсора
      if (st.anim) st.anim.cancel();
      st.anim = st.v.animate([{ clipPath: ins(l, r) }, { clipPath: enter ? ins(0, 0) : ins(x, w - x) }],
        { duration: enter ? 700 : 600, easing: enter ? 'cubic-bezier(0.72, 0, 0, 1)' : 'cubic-bezier(1, 0, 0.28, 1)', fill: 'forwards' });
    }
    st.enter = function (e) { go(true, e); }; st.leave = function (e) { go(false, e); };
    a.addEventListener('mouseenter', st.enter); a.addEventListener('mouseleave', st.leave);
    st.a = a;
  }
  function off() {
    if (!st) return;
    st.a.removeEventListener('mouseenter', st.enter); st.a.removeEventListener('mouseleave', st.leave); if (st.anim) st.anim.cancel();
    st.bar.classList.remove('rfP'); st.plate.remove(); st.v.remove(); st.row.classList.remove('rfP__row');
    if (st.span) { st.span.className = st.cls; st.span.innerHTML = st.html; }
    st = null;
  }
  window.LMEdit.E37 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 600); });
      else setTimeout(on, 200);
    },
    off: off
  };
})();
