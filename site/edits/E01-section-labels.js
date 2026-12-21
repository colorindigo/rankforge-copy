// E01: «// 01 WHY SEARCH TRAFFIC» → «WHY SEARCH TRAFFIC». Включение снимает «// » и номер, выключение возвращает.
// С E14 (подпись по буквам) порядок не важен: исходный текст берётся из узла, который E14 спрятала, а не из
// textContent — там лежит ещё и копия для читалки, и прочитанные вместе они давали «WHY SEARCH TRAFFIC// 01 WHY…».
(function () {
  window.LMEdit = window.LMEdit || {};
  var done = [];
  function own(el) {   // текст подписи как в разметке, даже если E14 уже разложила её на буквы
    var it = el.__rfH;
    return it && !it.sub && el.contains(it.wrap) ? it.node.nodeValue : el.textContent;
  }
  function rescan() { var e = window.LMEdit.E14; if (e && e.rescan) e.rescan(); }
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home') return;
    off();
    document.querySelectorAll('main span.font-mono.block.text-fg-muted[style*="uppercase"]').forEach(function (el) {
      var t = own(el); if (!/^\/\/\s*/.test(t)) return;
      done.push([el, t]); el.textContent = t.replace(/^\/\/\s*(\d+\s+)?/, '');
    });
    if (done.length) rescan();   // E14 собирает подпись заново уже из нового текста
  }
  function off() {
    var n = done.length;
    done.forEach(function (p) { p[0].textContent = p[1]; }); done = [];
    if (n) rescan();
  }
  window.LMEdit.E01 = { on: function () { if (document.readyState !== "complete") window.addEventListener("load", function () { setTimeout(on, 900); }); else setTimeout(on, 300); }, off: off };
})();
