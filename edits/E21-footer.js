// E21: подвал — крупное название и знак первыми в нижней строке. Остальное делает стиль.
(function () {
  window.LMEdit = window.LMEdit || {};
  var base = document.currentScript.src.replace(/[^\/]*$/, ''), added = [], glued = [];
  function img(name, cls, w, h) {
    var i = document.createElement('img');
    i.src = base + 'footer/' + name + '.svg'; i.className = cls; i.width = w; i.height = h; i.alt = '';
    i.setAttribute('aria-hidden', 'true'); added.push(i); return i;
  }
  // предлоги, союзы и артикли не остаются в конце строки, «App Store» и «Google Play» не рвутся: пробел после них — неразрывный, сам текст прежний
  function glue(root) {
    var w = document.createTreeWalker(root, 4), t, v;
    while ((t = w.nextNode())) {
      v = t.data.replace(/\b(a|the|for|or|and|of|in|to|App|Google) (?=\S|$)/g, '$1' + String.fromCharCode(160));
      if (v !== t.data) { glued.push([t, t.data]); t.data = v; }
    }
  }
  function on() {
    if (added.length || document.documentElement.dataset.lmPage !== 'home') return;
    var grid = document.querySelector('footer .grid'), bar = grid && grid.nextElementSibling;
    if (!bar) return;
    var first = bar.firstChild;
    bar.insertBefore(img('wordmark', 'rfF__word', 1282, 264), first);
    bar.insertBefore(img('mark', 'rfF__mark', 64, 64), first);
    glue(grid);
    // «Platform ↗»: знак из шрифта → иконка: квадрат со стрелкой, по сетке lucide square-arrow-out-up-right, углы круглее
    var ar = [].filter.call(bar.querySelectorAll('a > span'), function (s) { return s.textContent === '\u2197'; })[0];
    if (ar) {
      var t0 = document.createElement('template');
      t0.innerHTML = '<svg class="rfF__ext" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"'
        + ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 13v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6h2"/>'
        + '<path d="M20.5 3.5 12 12"/><path d="M15 3h4.5A1.5 1.5 0 0 1 21 4.5V9"/></svg>';
      var ic = t0.content.firstChild; ar.parentNode.appendChild(ic); added.push(ic);
    }
    // копирайт, если не влез в строку, переносится после «|», а не посреди названия компании
    var w = document.createTreeWalker(bar, 4), t;
    while ((t = w.nextNode())) if (/\| Mobile/.test(t.data)) {
      glued.push([t, t.data]); t.data = t.data.replace(/^ \| (.*)$/, function (m, name) {
        return String.fromCharCode(160) + '| ' + name.replace(/ /g, String.fromCharCode(160)); });
    }
  }
  window.LMEdit.E21 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: function () { added.forEach(function (i) { i.remove(); }); added = [];
      glued.forEach(function (g) { g[0].data = g[1]; }); glued = []; }
  };
})();
