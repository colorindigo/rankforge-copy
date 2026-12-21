// E05: слово в заголовке первого экрана меняется через блюр и проявление по буквам. Какое слово показать, решает сам сайт:
// скрипт смотрит на его слова (они спрятаны стилем с первого кадра) и рисует смену своим слоем. До запуска скрипта на месте
// слова стоит надпись из стиля (::after), с неё и начинается первая смена. Выключение возвращает всё как было.
(function () {
  window.LMEdit = window.LMEdit || {};
  var IN = 'cubic-bezier(0.72, 0, 0, 1)', OUT = 'cubic-bezier(1, 0, 0.28, 1)', SOFT = 'cubic-bezier(0.4, 0, 0.2, 1)';
  // свечение букв в момент смены: светло-фиолетовый ореол и фиолетовый пошире; у нового слова вспыхивает и гаснет,
  // у старого — разгорается, пока буквы растворяются
  var G0 = '0 0 0.3em rgba(202, 171, 253, 0), 0 0 0.8em rgba(140, 84, 229, 0)';
  var G1 = '0 0 0.3em rgba(202, 171, 253, 0.6), 0 0 0.8em rgba(140, 84, 229, 0.5)';
  var GH = '0 0 0.3em rgba(202, 171, 253, 0.35), 0 0 0.8em rgba(140, 84, 229, 0.3)';
  var GLOW = 900, PEAK = 0.4;   // мс и доля: пик свечения — когда буква почти собралась
  var D_IN = 500, D_OUT = 350, LAG = 130, STEP = 16;   // мс; смена длиной до 1 с
  // цикл, мс: белое слово стоит WAIT0 (первый раз) или REST (дальше) → фиолетовое → через HOT первая смена → смены раз в EVERY →
  // после последней (снова первое слово) через HOLD белеет
  var WAIT0 = 1000, HOT = 700, EVERY = 2000, HOLD = 2000, REST = 6000, SWAP = 820;
  var WORDS = ['your keyword', 'vpn', 'fitness', 'photo editor', 'meditation', 'budget planner', 'language learning'];
  var box = null, cur = null, words = [], tm = 0;

  function make(t) {
    var w = document.createElement('span'); w.className = 'rfK__w'; w.setAttribute('aria-hidden', 'true');
    w.parts = []; w.chars = []; w.word = t;
    t.split(' ').forEach(function (p, i) {
      if (i) w.appendChild(document.createTextNode(' '));
      var ps = document.createElement('span'); ps.className = 'rfK__p';
      Array.from(p).forEach(function (c) {
        var cs = document.createElement('span'); cs.textContent = c; ps.appendChild(cs); w.chars.push(cs);
      });
      ps.at = w.chars.length - p.length; w.appendChild(ps); w.parts.push(ps);
    });
    return w;
  }
  function run(w, show) {
    var ease = show ? IN : OUT, d = show ? D_IN : D_OUT, lag = show ? LAG : 0, last = null;
    var far = { opacity: 0, filter: 'blur(0.2em)' }, near = { opacity: 1, filter: 'blur(0em)' };
    w.chars.forEach(function (c, i) {
      last = c.animate(show ? [far, near] : [near, far], { duration: d, delay: lag + i * STEP, easing: ease, fill: 'both' });
      var g = show
        ? c.animate([{ textShadow: G0, easing: IN }, { textShadow: G1, offset: PEAK, easing: SOFT }, { textShadow: G0 }],
            { duration: GLOW, delay: lag + i * STEP, fill: 'both' })
        : c.animate([{ textShadow: G0 }, { textShadow: GH }], { duration: d, delay: i * STEP, easing: IN, fill: 'both' });
      if (show) last = g;   // новое слово «успокаивается», когда погасло свечение последней буквы
    });
    w.parts.forEach(function (p) {
      p.animate(show ? [{ transform: 'translateX(0.5em)' }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'translateX(-0.25em)' }],
        { duration: d + (w.chars.length - 1) * STEP / 2, delay: lag + p.at * STEP / 2, easing: ease, fill: 'both' });
    });
    return last;
  }
  function settle(w) { w.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); }); }
  function swap(t) {
    var old = cur; cur = make(t);
    [].forEach.call(box.querySelectorAll(':scope > .rfK__w'), function (w) { if (w !== old) w.remove(); });   // смены подряд не копятся
    box.appendChild(cur);
    settle(old); run(old, false).finished.then(function () { old.remove(); }, function () {});
    var mine = cur; run(mine, true).finished.then(function () { settle(mine); }, function () {});
  }
  function later(f, ms) { tm = setTimeout(f, ms); }
  function cycle() {
    box.classList.add('rfK--hot');
    var k = 0;
    later(function next() {
      k++; swap(words[k % words.length]);
      if (k < words.length) later(next, EVERY);
      else later(function () { box.classList.remove('rfK--hot'); later(cycle, REST); }, SWAP + HOLD);
    }, HOT);
  }
  function on() {
    if (box || document.documentElement.dataset.lmPage !== 'home') return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    box = document.querySelector('.hero-ink h1 span.relative.block[aria-label]'); if (!box) return;
    // слова сайта в его порядке, первым — то, что стоит до запуска; таймер сайта больше не решает, когда менять
    var first = box.getAttribute('aria-label'), site = [].map.call(box.querySelectorAll(':scope > span.absolute'), function (s) { return s.textContent.trim(); });
    words = [first].concat(site.filter(function (t, i) { return t && t !== first && site.indexOf(t) === i; }));
    if (words.length < 3) words = WORDS.slice();
    cur = make(first); box.appendChild(cur); box.classList.add('rfK');
    later(cycle, WAIT0);
  }
  function off() {
    if (!box) return;
    clearTimeout(tm); box.classList.remove('rfK', 'rfK--hot');
    [].forEach.call(box.querySelectorAll(':scope > .rfK__w'), function (w) { w.remove(); });
    box = cur = null; words = [];
  }
  window.LMEdit.E05 = {
    on: function () {
      if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); });
      else setTimeout(on, 300);
    },
    off: off
  };
})();
