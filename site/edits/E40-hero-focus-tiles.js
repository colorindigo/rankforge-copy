// E40: фон первого экрана «Фокус» — набросок с доски /research/. Движок общий: research/ideas.js (WebGL2, без библиотек),
// он же рисует доску; здесь — только включение на главной. Нет WebGL2 — остаются прежние шары.
(function () {
  window.LMEdit = window.LMEdit || {};
  var ID = 'E40', NAME = 'focus', H = null, want = false;
  var src = (document.currentScript && document.currentScript.src || '').replace(/edits\/[^\/]*$/, '') + 'research/ideas.js';
  function load(go) {
    if (window.Ideas && window.Ideas.hero) return go();
    var s = document.querySelector('script[data-rf-ideas]');
    if (!s) { s = document.createElement('script'); s.src = src; s.dataset.rfIdeas = '1'; document.head.appendChild(s); }
    s.addEventListener('load', go); s.addEventListener('error', function () { console.error(ID, 'нет движка', src); show(true); });
  }
  function show(on) { var f = document.querySelector('[data-lm-page="home"] .hero-ink .hero-field'); if (f) f.classList.toggle('rfF-show', on); }
  function on() {
    if (!want || H || !document.querySelector('[data-lm-page="home"] .hero-ink')) return;
    load(function () { if (!want || H) return; H = window.Ideas.hero(NAME); show(!H); window.rfIdea = H; });
  }
  // React должен сначала оживить разметку: ждём его метку на узле, иначе чужой canvas собьёт гидрацию
  function ready(go) { var n = 0; (function f() { var e = document.querySelector('.hero-ink'); if (e && Object.keys(e).some(function (k) { return k.indexOf('__reactFiber') === 0; }) || n++ > 80) setTimeout(go, 60); else setTimeout(f, 50); })(); }
  window.LMEdit[ID] = { on: function () { want = true; ready(on); }, off: function () { want = false; if (H) { H.kill(); H = window.rfIdea = null; } show(false); } };
})();
