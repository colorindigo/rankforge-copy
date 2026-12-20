// E16: в кнопке меню две стрелки в одной ячейке, видимую выбирает aria-expanded. Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  var root = document.documentElement, items = [], active = false, timer = null;
  function span(cls, node) { var s = document.createElement('span'); s.className = cls; s.appendChild(node); return s; }
  function build(svg) {
    if (svg.closest('.rfC')) return;
    var up = svg.cloneNode(true);
    up.setAttribute('class', up.getAttribute('class').replace('lucide-chevron-down', 'lucide-chevron-up'));
    up.removeAttribute('style'); up.querySelector('path').setAttribute('d', 'm18 15-6-6-6 6');
    var box = document.createElement('span'); box.className = 'rfC'; box.setAttribute('aria-hidden', 'true');
    svg.parentNode.replaceChild(box, svg);
    box.appendChild(span('rfC__dn', svg)); box.appendChild(span('rfC__up', up));
    items.push({ svg: svg, box: box });
  }
  function scan() { document.querySelectorAll('body > header button[aria-expanded] > svg.lucide-chevron-down.transition-transform').forEach(build); }
  function on() {
    if (active || root.dataset.lmPage !== 'home') return;
    active = true; scan(); timer = setInterval(scan, 1500);
  }
  function off() {
    active = false; clearInterval(timer);
    items.forEach(function (it) { if (it.box.parentNode) it.box.parentNode.replaceChild(it.svg, it.box); });
    items = [];
  }
  window.LMEdit.E16 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off
  };
})();
