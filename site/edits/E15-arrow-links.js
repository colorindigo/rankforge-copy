// E15: разметка текстовой ссылки со стрелкой — текст в своём span, стрелка дважды. Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, items = [], active = false, timer = null;
  function span(cls, node) { var s = document.createElement('span'); s.className = cls; if (node) s.appendChild(node); return s; }
  function build(a) {
    if (a.classList.contains('rfL')) return;
    var svg = a.querySelector(':scope > svg.lucide-arrow-right'), t = null;
    a.childNodes.forEach(function (n) { if (!t && n.nodeType === 3 && n.nodeValue.trim()) t = n; });
    if (!svg || !t) return;
    var it = { a: a, t: t, svg: svg };
    it.tw = span('rfL__t'); a.replaceChild(it.tw, t); it.tw.appendChild(t);
    it.out = span('rfL__out'); a.replaceChild(it.out, svg); it.out.appendChild(svg);
    it.in = span('rfL__in', svg.cloneNode(true)); it.in.setAttribute('aria-hidden', 'true'); a.appendChild(it.in);
    a.classList.add('rfL'); items.push(it);
  }
  function scan() { document.querySelectorAll('main a.btn[class*="hover:underline"]').forEach(build); }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);
  }
  function off() {
    active = false; clearInterval(timer);
    items.forEach(function (it) {
      if (!it.a.contains(it.tw)) return;
      it.a.replaceChild(it.t, it.tw); it.a.replaceChild(it.svg, it.out); it.in.remove(); it.a.classList.remove('rfL');
    });
    items = [];
  }
  window.LMEdit.E15 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off
  };
})();
