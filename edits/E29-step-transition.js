// E29: один жёлтый круг едет между шагами, обводка на нём показывает время до смены, пример справа сменяется с выходом
// и входом. Выключение возвращает разметку.
(function () {
  window.LMEdit = window.LMEdit || {};
  var T, P, disc, moT, moP, ro, busy = 0, MS = 800, SOFT = 'cubic-bezier(0.4, 0, 0.2, 1)', active = false;
  var ENTER = 'cubic-bezier(0.72, 0, 0, 1)', EXIT = 'cubic-bezier(1, 0, 0.28, 1)', y0 = null, hop;   // y0 — где круг стоит сейчас
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var STEP = 5000, ring, run, born = 0, picked = false;   // STEP — шаг автосмены на сайте; picked — шаг выбрали сами, автосмены больше нет

  // автосмена на сайте идёт, пока в блоке справа есть пример: он появляется вместе с таймером и пропадает вместе с ним
  function example() { return [].slice.call((document.getElementById('campaign-step-panel') || document.createElement('i')).children).filter(function (n) { return !n.classList.contains('rfS__g'); })[0]; }
  var early = new MutationObserver(function () { if (!example()) born = 0; else if (!born) born = performance.now(); });
  early.observe(document, { childList: true, subtree: true });

  function count(fresh, passed) {   // fresh — отсчёт с начала; иначе сперва гаснет замкнутая обводка прошлого шага
    if (run) run.cancel(); run = null;
    if (picked || calm.matches) return;
    var c = ring.firstChild;
    run = c.animate(fresh ? [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }] : [
      { strokeDashoffset: 0, opacity: 1, offset: 0 }, { strokeDashoffset: 0, opacity: 0, offset: 0.04 },
      { strokeDashoffset: 1, opacity: 0, offset: 0.1 }, { strokeDashoffset: 1, opacity: 1, offset: 0.1 },
      { strokeDashoffset: 0, opacity: 1, offset: 1 }], { duration: STEP, easing: 'linear', fill: 'forwards' });
    if (passed) run.currentTime = passed;
    ring.style.transition = 'none'; ring.style.opacity = 1;
  }
  function hush() { if (!ring) return; if (run) run.pause(); ring.style.transition = 'opacity 0.3s ' + SOFT; ring.style.opacity = 0; }
  function pick(e) {
    if (!e.target.closest || !e.target.closest('[aria-label="Campaign steps"] button')) return;
    if (e.type === 'keydown' && !/^(Arrow|Home$|End$)/.test(e.key)) return;
    picked = true; if (active) hush();
  }
  document.addEventListener('click', pick, true); document.addEventListener('keydown', pick, true);

  // верх активного кружка в КОНЕЧНОЙ раскладке: во время перехода строки ещё едут, их текущие места не годятся
  function target() {
    var y = 0, rows = [].slice.call(T.querySelectorAll(':scope > [role="presentation"]'));
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].querySelector('[aria-selected="true"]')) return y;
      y += rows[i].getBoundingClientRect().height - rows[i].querySelector('p').getBoundingClientRect().height;
    }
    return 0;
  }
  // смена шага: круг схлопывается в точку на старом месте (0.3 с, «назад») и раскрывается из точки на новом (0.5 с, «вперёд»)
  function place(still) {
    var y = target(), at = function (v, s) { return 'translateY(' + v + 'px) scale(' + s + ')'; };
    disc.style.transform = 'translateY(' + y + 'px)';
    if (still || y0 === null || Math.abs(y - y0) < 1 || calm.matches) { if (!hop || still) y0 = y; return; }
    if (hop) hop.cancel();
    hop = disc.animate([
      { transform: at(y0, 1), easing: EXIT }, { transform: at(y0, 0), offset: 0.375 },
      { transform: at(y, 0), offset: 0.375, easing: ENTER }, { transform: at(y, 1) }], { duration: MS });
    hop.onfinish = function () { hop = null; };
    y0 = y;
  }
  function panel(recs) {
    if (calm.matches) return;
    recs.forEach(function (r) {   // блок ушёл с экрана или вернулся: сайт остановил таймер или завёл новый
      var own = function (n) { return n.nodeType === 1 && !n.classList.contains('rfS__g'); };
      if (r.target !== P) return;
      if ([].some.call(r.removedNodes, own)) hush();
      if ([].some.call(r.addedNodes, own)) count(true);
    });
    recs = recs.filter(function (r) { return r.target === P.firstElementChild; });   // только смена примера, не правки внутри него
    recs.forEach(function (r) {
      var old = r.removedNodes[0]; if (!old || old.nodeType !== 1) return;
      [].slice.call(P.querySelectorAll('.rfS__g')).forEach(function (g) { g.remove(); });
      var g = document.createElement('div'), c = getComputedStyle(P); g.className = 'rfS__g'; g.setAttribute('aria-hidden', 'true');
      g.style.padding = c.padding; g.appendChild(old); P.appendChild(g);
      g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: SOFT, fill: 'forwards' })
        .onfinish = function () { g.remove(); };
    });
    recs.forEach(function (r) {
      var n = r.addedNodes[0]; if (!n || n.nodeType !== 1) return;
      n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 120, easing: SOFT, fill: 'backwards' });
    });
  }
  function on() {
    T = document.querySelector('[data-lm-page="home"] [aria-label="Campaign steps"]'); P = document.getElementById('campaign-step-panel');
    if (!T || !P || active) return; active = true;
    [].forEach.call(T.querySelectorAll('[role="tab"]'), function (b, i) { b.dataset.n = i + 1; if (!i) T.style.setProperty('--rfSz', getComputedStyle(b).fontSize); });
    disc = document.createElement('span'); disc.className = 'rfS__d'; disc.setAttribute('aria-hidden', 'true'); T.appendChild(disc);
    disc.innerHTML = '<svg class="rfS__r" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15.2" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/></svg>';
    ring = disc.firstChild; early.disconnect();
    T.classList.add('rfS', 'rfS--still'); busy = 0; place(true);
    moT = new MutationObserver(function () { busy = performance.now() + MS + 60; place(false); if (!picked) count(false); });
    moT.observe(T, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    moP = new MutationObserver(panel); moP.observe(P, { childList: true, subtree: true });   // обёртку примера сайт подменяет после загрузки
    ro = new ResizeObserver(function () { if (performance.now() > busy) place(true); }); ro.observe(T);
    if (born && example()) count(true, performance.now() - born);
    born = 0;
  }
  function off() {
    if (!active) return; active = false; moT.disconnect(); moP.disconnect(); ro.disconnect(); if (run) run.cancel(); run = null;
    if (hop) hop.cancel(); hop = null; y0 = null; disc.remove(); ring = null;
    T.classList.remove('rfS', 'rfS--still'); T.style.removeProperty('--rfSz');
    [].forEach.call(T.querySelectorAll('[role="tab"]'), function (b) { delete b.dataset.n; });
    [].forEach.call(P.querySelectorAll('.rfS__g'), function (g) { g.remove(); });
  }
  window.LMEdit.E29 = { on: function () {
    if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(on, 900); }); else setTimeout(on, 300);
  }, off: off };
})();
