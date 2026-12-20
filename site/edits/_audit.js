// Счётный проход по каталогу нейрослопа (neuroslop/catalog, версия 0.4) на открытой странице.
// Запуск в консоли страницы копии:  eval(await (await fetch('/edits/_audit.js')).text())
// Возвращает классы с выборкой: сколько узлов просмотрено и что нашлось. Ноль без выборки — сломанная проверка.
(function () {
  const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; };
  const inPanel = e => e.closest('#lmEd');
  const all = [...document.querySelectorAll('body *')].filter(e => !inPanel(e) && vis(e));
  const own = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').replace(/\s+/g, ' ').trim();
  const texts = all.filter(e => own(e));
  const parse = c => { const m = (c || '').match(/-?[\d.]+/g); if (!m) return null; const v = m.map(Number);
    return /^color\(srgb/.test(c) ? [v[0] * 255, v[1] * 255, v[2] * 255, v.length > 3 ? v[3] : 1] : [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
  const split = s => (s || '').split(/,(?![^(]*\))/);
  const colorOf = p => parse((p.match(/(rgba?|color)\([^)]*\)/) || [''])[0]);
  const outerShadow = s => s && s !== 'none' && split(s).some(p => { if (/inset/.test(p)) return false; const c = colorOf(p);
    const n = p.replace(/(rgba?|color)\([^)]*\)/, '').match(/-?[\d.]+px/g) || []; return c && c[3] > 0.001 && n.some(x => parseFloat(x) !== 0); });
  const ring = s => s && split(s).some(p => /inset/.test(p) && /^\s*0px 0px 0px [\d.]+px/.test(p.replace(/(rgba?|color)\([^)]*\)/, '').trim()) && (colorOf(p) || [0, 0, 0, 0])[3] > 0.01);
  const fillOf = e => { const cs = getComputedStyle(e); if (/gradient/.test(cs.backgroundImage)) return 'gradient';
    const c = parse(cs.backgroundColor); return c && c[3] > 0.05 ? c.slice(0, 3).map(Math.round).join(',') : null; };
  const under = e => { for (let p = e.parentElement; p; p = p.parentElement) { const f = fillOf(p); if (f) return f; } return '255,255,255'; };
  const name = e => ((e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) || e.tagName).toString().slice(0, 60);
  const label = e => (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  const count = arr => arr.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {});
  const R = {};

  // caps-eyebrow: прописные через text-transform или набранные капсом с разрядкой
  const caps = texts.filter(e => { const t = own(e); const cs = getComputedStyle(e);
    return /[A-Za-zА-Яа-я]{2}/.test(t) && (cs.textTransform === 'uppercase' || (t === t.toUpperCase() && /[A-ZА-Я]{3}/.test(t) && parseFloat(cs.letterSpacing) > 0.5)); });
  R['caps-eyebrow'] = { sample: texts.length, found: caps.length, items: count(caps.map(e => own(e).slice(0, 36))) };

  // section-numbers и «//»-метки
  const nums = texts.filter(e => /^(\/\/\s*)?0\d(\b|\s|\/)/.test(own(e)) || /^\/\//.test(own(e)));
  R['section-numbers+slashes'] = { sample: texts.length, found: nums.length, items: nums.map(e => own(e).slice(0, 36)) };

  // double-edge: рамка (или кольцо) у плашки, у которой своя заливка отличается от фона под ней или есть тень
  let withBorder = 0; const edges = [];
  all.forEach(e => { if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) return; const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
    if (r.width <= 2 || r.height <= 2) return;
    const sides = ['Top', 'Right', 'Bottom', 'Left'].filter(s => parseFloat(cs['border' + s + 'Width']) > 0 && cs['border' + s + 'Style'] === 'solid' && (parse(cs['border' + s + 'Color']) || [0, 0, 0, 0])[3] > 0.01);
    if (!(sides.length === 4 || ring(cs.boxShadow))) return; withBorder++;
    const f = fillOf(e), u = under(e), sh = outerShadow(cs.boxShadow);
    if (f && f !== 'gradient' && (parse(cs.borderTopColor) || []).slice(0, 3).map(Math.round).join(',') === f) return;
    if ((f && f !== u) || sh) edges.push({ el: name(e), text: label(e), fill: f, under: u, shadow: sh }); });
  R['double-edge'] = { sample: withBorder, found: edges.length, items: edges };

  // тени: видимые внешние, по цвету — серая (почти нейтральная) или в оттенке
  const sh = all.filter(e => outerShadow(getComputedStyle(e).boxShadow));
  const gray = sh.filter(e => split(getComputedStyle(e).boxShadow).some(p => { const c = colorOf(p); if (!c || c[3] < 0.01) return false;
    const mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx - mn < 24; }));
  R['gray-shadow'] = { sample: all.length, withShadow: sh.length, gray: gray.length, items: count(gray.map(e => name(e).split(' ').slice(0, 3).join(' '))) };

  // градиенты и свечение; текст градиентом
  const grads = all.filter(e => /gradient/.test(getComputedStyle(e).backgroundImage));
  const gtext = all.filter(e => /text/.test(getComputedStyle(e).webkitBackgroundClip || getComputedStyle(e).backgroundClip) && /gradient/.test(getComputedStyle(e).backgroundImage));
  const glow = all.filter(e => e.tagName === 'CANVAS' || /blur\((?!0)/.test(getComputedStyle(e).filter));
  R['gradient-glow'] = { sample: all.length, gradients: grads.length, byClass: count(grads.map(e => name(e).split(' ').slice(0, 2).join(' '))), gradientText: gtext.map(label), canvasOrBlur: glow.map(name) };

  // движение: бесконечные анимации и появления
  const an = document.getAnimations().filter(a => a.effect && a.effect.target && !inPanel(a.effect.target));
  const inf = an.filter(a => a.effect.getTiming().iterations === Infinity);
  R['motion-for-show'] = { sample: an.length, infinite: inf.length, items: count(inf.map(a => (a.animationName || 'js') + ' @ ' + name(a.effect.target).split(' ')[0])),
    once: count(an.filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.animationName || a.transitionProperty || 'js')) };

  // стрелки в кнопках и ссылках
  const acts = all.filter(e => /^(A|BUTTON)$/.test(e.tagName));
  const arrows = acts.filter(e => /[→↗›»]/.test(e.innerText) || e.querySelector('svg[class*="arrow"]'));
  R['arrows-in-actions'] = { sample: acts.length, found: arrows.length, items: count(arrows.map(label)) };

  // эмодзи, восклицания, длинные тире
  const body = document.querySelector('main') ? document.querySelector('main').innerText : document.body.innerText;
  R['emoji-icons'] = { found: (body.match(/\p{Extended_Pictographic}/gu) || []).length };
  R['loud-punctuation'] = { found: (body.match(/!/g) || []).length, items: (body.match(/[^.!?\n]{0,40}!/g) || []).slice(0, 10) };
  R['em-dash'] = { found: (body.match(/—/g) || []).length, sentences: body.split(/[.!?]\s/).length };

  // цифры-доказательства
  R['invented-proof'] = { items: [...new Set((body.match(/\b\d[\d,.\s]*(K\+|k\+|\+|%|×|x\b)/g) || []).map(s => s.trim()))] };

  // type-zoo: виды текста в main
  const mainTexts = texts.filter(e => e.closest('main'));
  const kinds = count(mainTexts.map(e => { const cs = getComputedStyle(e); return Math.round(parseFloat(cs.fontSize)) + '/' + cs.fontWeight; }));
  const greys = count(mainTexts.map(e => getComputedStyle(e).color));
  R['type-zoo'] = { sample: mainTexts.length, sizeWeight: Object.keys(kinds).length, colors: Object.keys(greys).length, kinds };

  // пилюли: короткий текст в плашке-таблетке
  const pills = all.filter(e => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
    return parseFloat(cs.borderTopLeftRadius) >= r.height / 2 - 1 && r.height < 40 && r.width < 260 && fillOf(e) && label(e) && !/^(A|BUTTON)$/.test(e.tagName) && !e.closest('a,button'); });
  R['hero-pill-badge'] = { found: pills.length, items: count(pills.map(label)) };

  // карточки в карточках: плашка с заливкой внутри плашки с заливкой другого тона
  const plates = all.filter(e => { const f = fillOf(e); const r = e.getBoundingClientRect(); return f && r.width > 120 && r.height > 80 && f !== under(e); });
  const nested = plates.filter(e => plates.some(p => p !== e && p.contains(e)));
  R['nested-cards'] = { sample: plates.length, found: nested.length, items: count(nested.map(e => name(e).split(' ').slice(0, 2).join(' '))) };

  return R;
})();
