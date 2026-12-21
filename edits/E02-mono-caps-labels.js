// E02: тексты, набранные капсом и с «//» прямо в разметке. Включение меняет текст, выключение возвращает исходный.
(function () {
  window.LMEdit = window.LMEdit || {};
  var MAP = { 'NAME': 'Name', 'WORK EMAIL': 'Work email', 'APP STORE OR GOOGLE PLAY LINK': 'App Store or Google Play link',
    'MAIN STORE COUNTRY': 'Main store country', 'WHAT YOU WANT TO FIX': 'What you want to fix',
    '// SERVICES': 'Services', '// SOLUTIONS': 'Solutions', '// COMPANY': 'Company', '// LEGAL': 'Legal' };
  var done = [], mo = null;
  function targets() {
    var out = [];
    document.querySelectorAll('main label.font-mono, footer span.font-mono.text-eyebrow').forEach(function (el) {
      var t = el.textContent.trim(); if (MAP[t]) out.push([el, MAP[t]]);
    });
    // «· Crypto» после снятой ссылки «// Case studies»: точка-разделитель больше ничего не делит
    document.querySelectorAll('main p.font-mono > a[href="https://rankforge.com/blog/category/case-studies"] + span').forEach(function (el) {
      var t = el.textContent; if (/^·\s/.test(t)) out.push([el, t.replace(/^·\s+/, '')]);
    });
    document.querySelectorAll('body > header span.font-mono.text-eyebrow').forEach(function (el) {
      var t = el.textContent; if (/^\/\//.test(t)) out.push([el, t.replace(/^\/\/\s*/, '')]);
    });
    return out;
  }
  function on() {
    if (document.documentElement.dataset.lmPage !== 'home') return;
    off();
    apply();
    // мобильное меню рисуется при открытии — подпись правится в момент появления
    mo = new MutationObserver(apply); mo.observe(document.querySelector('body > header'), { childList: true, subtree: true });
  }
  function apply() { targets().forEach(function (p) { done.push([p[0], p[0].textContent]); p[0].textContent = p[1]; }); }
  function off() { if (mo) { mo.disconnect(); mo = null; } done.forEach(function (p) { p[0].textContent = p[1]; }); done = []; }
  window.LMEdit.E02 = { on: function () { if (document.readyState !== "complete") window.addEventListener("load", function () { setTimeout(on, 900); }); else setTimeout(on, 300); }, off: off };
})();
