// «Где встречается» для пакета правок: каждый селектор каждой правки считается по разметке всех снятых страниц.
// Запуск в браузере на копии (http://localhost:4185/): eval(await (await fetch('/rankforge-copy/edits/_where.js')).text())
// → JSON { E01: { "селектор": { "/": 10, "/rankforge-copy/about": 0, … } }, …, _hash: { E01: отпечаток правил } };
// сохраняется в site/edits/_where.json.
// Разметка — то, что отдал сервер (до гидрации React), поэтому то, что рисует только скрипт, сюда не попадает.
(async function () {
  var PAGES = { '/': '/rankforge-copy/index.html', '/rankforge-copy/about': '/rankforge-copy/about/index.html', '/rankforge-copy/buy-keyword-installs': '/rankforge-copy/buy-keyword-installs/index.html',
    '/rankforge-copy/case-studies': '/rankforge-copy/case-studies/index.html', '/rankforge-copy/get-indexed': '/rankforge-copy/get-indexed/index.html', '/rankforge-copy/pricing': '/rankforge-copy/pricing/index.html' };
  // правки со скриптом: что именно они трогают (тот же отбор, что в самих скриптах)
  var JS = {
    E01: ['main span.font-mono.block.text-fg-muted[style*="uppercase"]'],
    E02: ['main label.font-mono', 'body > header span.font-mono.text-eyebrow', 'footer span.font-mono.text-eyebrow'],
    E12: ['a.btn:not([class*="hover:underline"]), button.btn:not([class*="hover:underline"])'],
    E14: ['main h2', 'main p.text-balance'],
    E15: ['main a.btn[class*="hover:underline"]:has(> svg.lucide-arrow-right)'],
    E16: ['body > header button[aria-expanded] > svg.lucide-chevron-down.transition-transform'],
    E21: ['footer .grid', 'footer .grid + div'],
    E29: ['main [aria-label="Campaign steps"]', 'main #campaign-step-panel'],
    E30: ['main li.country-chip'],
    E34: ['.hero-ink .hero-field'], E36: ['.hero-ink .hero-field'], E39: ['.hero-ink .hero-field'], E41: ['footer .grid ~ div'],
    E37: ['body > .top-banner > a', 'body > .top-banner + header']
  };
  var docs = {};
  for (var p in PAGES) {
    var html = await (await fetch(PAGES[p] + '?w=' + Date.now())).text();
    docs[p] = new DOMParser().parseFromString(html, 'text/html');
  }
  var files = Array.from(document.querySelectorAll('link[href*="/rankforge-copy/edits/E"]')).map(function (l) { return l.getAttribute('href').split('?')[0]; });
  function norm(sel) {
    return sel.replace(/\[data-lm-page(?:="[\w-]+")?\](?::not\(\[data-lm-page="[\w-]+"\]\))?\s*/g, '')
      .replace(/body(\.header-light|:not\(\.header-light\)|\.header-top)/g, 'body')
      .replace(/::?(before|after|placeholder|details-content)/g, '')
      .replace(/:has\(> :hover\)/g, '')
      .replace(/:not\(:(hover|focus-visible|focus|active)\)/g, '')
      .replace(/:(hover|focus-visible|focus|active)\b/g, '')
      .trim();
  }
  function walk(rules, out) {
    Array.from(rules).forEach(function (r) {
      if (r.cssRules && !r.selectorText) return walk(r.cssRules, out);
      if (!r.selectorText) return;
      r.selectorText.split(/,(?![^(]*\))/).forEach(function (s) {
        var n = norm(s); if (!n || n === ':root' || /^html\b/.test(n)) return;
        if (/\.rf[BCFHIKLPS]|#rfHov|#lmEd/.test(n)) return;   // служебная разметка копии — в проде её нет
        if (out.indexOf(n) < 0) out.push(n);
      });
    });
    return out;
  }
  var res = {};
  for (var i = 0; i < files.length; i++) {
    var id = files[i].match(/E\d+/)[0];
    var css = await (await fetch(files[i] + '?w=' + Date.now())).text();
    var bare = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim(), h = 0;
    for (var k = 0; k < bare.length; k++) h = (h * 31 + bare.charCodeAt(k)) | 0;
    (res._hash = res._hash || {})[id] = h;   // отпечаток правил: handoff.py сверяет его с файлами
    var sh = new CSSStyleSheet(); sh.replaceSync(css);
    var sels = walk(sh.cssRules, []).concat(JS[id] || []);
    res[id] = res[id] || {};
    sels.forEach(function (s) {
      var row = {};
      for (var p in docs) { try { row[p] = docs[p].querySelectorAll(s).length; } catch (e) { row[p] = 'ошибка селектора'; } }
      res[id][s] = row;
    });
  }
  return JSON.stringify(res);
})();
