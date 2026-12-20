// E01: «// 01 WHY SEARCH TRAFFIC» → «WHY SEARCH TRAFFIC». Включение снимает «// » и номер, выключение возвращает.
(function () {
  window.LMEdit = window.LMEdit || {};
  var done = [];
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home') return;
    off();
    document.querySelectorAll('main span.font-mono.block.text-fg-muted[style*="uppercase"]').forEach(function (el) {
      var t = el.textContent; if (!/^\/\/\s*/.test(t)) return;
      done.push([el, t]); el.textContent = t.replace(/^\/\/\s*(\d+\s+)?/, '');
    });
  }
  function off() { done.forEach(function (p) { p[0].textContent = p[1]; }); done = []; }
  window.LMEdit.E01 = { on: function () { if (document.readyState !== "complete") window.addEventListener("load", function () { setTimeout(on, 900); }); else setTimeout(on, 300); }, off: off };
})();
