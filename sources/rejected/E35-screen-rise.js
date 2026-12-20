// E35: экран платформы вытягивается снизу из перспективы. Картинка экрана натянута на гнущуюся сетку; угол, изгиб и размер ведёт
// прокрутка. В конце хода картинку сменяет живой интерфейс. Выключение возвращает экран на место сразу.
(function () {
  window.LMEdit = window.LMEdit || {};
  var base = document.currentScript.src.replace(/[^\/]*$/, ''), NAMES = ['campaigns', 'keywords', 'top10', 'rating'];
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), S = null, NX = 2, NY = 72;
  var VS = '#version 300 es\nprecision highp float;layout(location=0) in vec4 a;layout(location=1) in vec2 b;uniform vec2 size;out vec2 u;out float n;void main(){u=b;n=a.w;gl_Position=vec4((a.x/size.x*2.-1.)*a.z,(1.-a.y/size.y*2.)*a.z,0.,a.z);}';
  var FS = '#version 300 es\nprecision highp float;in vec2 u;in float n;out vec4 o;uniform sampler2D A,B;uniform vec2 box;uniform vec4 fr;uniform float mixT,open,alpha,crop;' +
    'float sd(vec2 p,vec2 h,float r,float k){vec2 q=abs(p)-h+r;vec2 m=max(q,0.)/r;return min(max(q.x,q.y),0.)+r*(pow(pow(m.x,k)+pow(m.y,k)+1e-9,1./k)-1.);}' +
    'void main(){vec2 p=u*box-box*.5;float d=sd(p,box*.5,fr.y,fr.w),i=sd(p,box*.5-fr.x,fr.z,fr.w),aa=fwidth(d)*.75,ai=fwidth(i)*.75;' +
    'float E=smoothstep(aa,-aa,d),I=smoothstep(ai,-ai,i);vec3 f=mix(vec3(.110,.110,.114),vec3(.062,.062,.066),clamp((u.x+u.y)*.5,0.,1.));f=mix(f,vec3(1),.11*smoothstep(1.+aa,.0,abs(d+.5)));' +
    'vec2 t=clamp((p+box*.5-fr.x)/(box-2.*fr.x),.001,.999)*vec2(1.,crop);vec3 s=mix(texture(A,t).rgb,texture(B,t).rgb,mixT);' +
    'float hot=smoothstep(.62,1.2,n)*open;s*=mix(1.,mix(.22,1.,pow(max(0.,cos(n)),.7)),open);' +   // загнутый низ темнее
    's+=vec3(.36,.17,.92)*hot*.5;f+=vec3(.40,.20,.95)*(hot*.55+open*smoothstep(22.,0.,-d)*.16);' +   // и накалён: он ещё в горне
    'o=vec4(mix(f,s,I),1.)*E*alpha;}';

  function bez(x1, y1, x2, y2) { return function (x) { var a = 0, b = 1, t = x; for (var i = 0; i < 24; i++) { var v = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t; if (v < x) a = t; else b = t; t = (a + b) / 2; } return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t; }; }
  var ENTER = bez(0.72, 0, 0, 1);
  function mix(a, b, t) { return a + (b - a) * t; }
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function ss(a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }

  // место узла без сдвига, которым он сейчас въезжает: иначе размер, снятый посреди появления, застынет с ошибкой
  function box(e, top) { var r = e.getBoundingClientRect(), y = 0, x = 0; for (var n = e; n && n !== top; n = n.parentElement) { var t = getComputedStyle(n).transform; if (t && t !== 'none') { var m = new DOMMatrix(t); x += m.e; y += m.f; } } return { left: r.left - x, right: r.right - x, top: r.top - y, bottom: r.bottom - y, width: r.width, height: r.height }; }

  function Rise(sec, scr) {
    var cv = document.createElement('canvas'); cv.className = 'rfRise'; cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl) return null;
    var dots = sec.querySelector('.plat-dots'), dead = false, raf = 0, last = 0, x = 0, intro = 0, t0 = 0, G = {}, tex = [], a = 0, b = 0, m = 1, landed = false, live = false;
    var DPR = Math.min(2, window.devicePixelRatio || 1), pos = new Float32Array((NX + 1) * (NY + 1) * 6), idx = [];
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
    var U = {}; ['size', 'box', 'fr', 'mixT', 'open', 'alpha', 'crop', 'A', 'B'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); }); gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);
    // ряды рисуются от дальнего (загнутый низ) к ближнему (верх): ближние ложатся поверх
    for (var j = NY - 1; j >= 0; j--) for (var i = 0; i < NX; i++) { var q = j * (NX + 1) + i; idx.push(q, q + 1, q + NX + 1, q + 1, q + NX + 2, q + NX + 1); }
    var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, pos.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    var an = gl.getExtension('EXT_texture_filter_anisotropic'); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    function load(n, done) {
      if (tex[n]) { if (done) done(); return; } var im = new Image(); im.onload = function () {
        if (dead) return; var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); tex[n] = t; if (done) done(); wake();
      }; im.onerror = function () { if (!n) give(); }; im.src = base + 'platform/' + NAMES[n] + '.webp';
    }
    function measure() {
      var s = sec.getBoundingClientRect(), r = box(scr, sec), vh = window.innerHeight, c = getComputedStyle(scr), inn = scr.querySelector('.hero-screen-in, .plat-shot'), li = sec.querySelectorAll('.hero-in li'), f = 0;
      [].forEach.call(li, function (e) { if (!scr.contains(e)) f = Math.max(f, box(e, sec).bottom - s.top); });
      var top = r.top - s.top, page = s.top + window.scrollY, peek = Math.max(f + 44, Math.min(top, vh - page - Math.min(120, r.height * 0.45)));   // на первом экране видно его верхнюю кромку
      var y0 = Math.round(Math.min(peek, top) - 70), sq = window.CSS && CSS.supports && CSS.supports('corner-shape', 'squircle') && c.cornerTopLeftShape !== 'round';
      G = { W: s.width, y0: y0, H: s.height - y0, l: r.left - s.left, t: top - y0, w: r.width, h: r.height, peek: peek - y0, page: page, vh: vh,
        pad: parseFloat(c.paddingLeft) || 0, ro: parseFloat(c.borderTopLeftRadius) || 0, ri: (inn && parseFloat(getComputedStyle(inn).borderTopLeftRadius)) || 14, n: sq ? 4 : 2, end: Math.max(260, page + top - vh * 0.3) };
      G.crop = Math.min(1, (G.h - 2 * G.pad) / (G.w - 2 * G.pad) * 1.8);
      cv.style.top = y0 + 'px'; cv.style.height = G.H + 'px'; cv.width = Math.round(G.W * DPR); cv.height = Math.round(G.H * DPR);
    }
    function target() { return cl(window.scrollY / G.end); }
    function shape(t, it) {   // t — насколько встал, it — насколько выехал после загрузки
      var o = 1 - t, D = Math.max(900, G.w * 1.25), cx = G.l + G.w / 2, vy = window.scrollY + G.vh * 0.4 - G.page - G.y0, th0 = o * 0.42 + (1 - it) * 0.4, bend = (1 - Math.pow(x, 1.7)) * (0.35 + 0.65 * ss(0, 0.2, o)) * 1.25 * ss(0, 0.12, o), z0 = -o * G.w * 0.4;
      var y = 0, z = 0, ds = G.h / NY, n = 0, k, i, dy = 0, top = mix(G.peek, G.t, t) + (1 - it) * 260, w0 = 1 - z0 / D;
      for (k = 0; k <= NY; k++) {   // сверху вниз: верх смотрит на нас, низ ещё загнут в глубину и вытягивается следом
        var f = th0 + bend * ss(0.1, 1.15, k / NY); if (k) { y += Math.cos(f) * ds; z -= Math.sin(f) * ds; }
        var w = 1 - (z + z0) / D, py = vy + (G.t + y - vy) / w; if (!k) dy = top - py;
        for (i = 0; i <= NX; i++) { pos[n++] = cx + (i / NX - 0.5) * G.w / w; pos[n++] = py + dy; pos[n++] = w; pos[n++] = f; pos[n++] = i / NX; pos[n++] = k / NY; }
      }
      return { top: top, w: G.w / w0 };
    }
    function draw() {
      var e = 1 - Math.pow(1 - x, 1.2), it = ENTER(intro), g = shape(e, it);
      gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[a] || tex[0]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[b] || tex[0]);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos); gl.uniform2f(U.size, G.W, G.H); gl.uniform2f(U.box, G.w, G.h); gl.uniform4f(U.fr, G.pad, Math.max(1, G.ro), Math.max(1, G.ri), G.n); gl.uniform1f(U.mixT, m); gl.uniform1f(U.open, 1 - e); gl.uniform1f(U.alpha, ss(0, 0.35, it)); gl.uniform1f(U.crop, G.crop);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      var fw = g.w;
      if (window.rfForge && window.rfForge.at) window.rfForge.at(G.l + G.w / 2 - fw / 2, g.top + G.y0, fw, G.h);
      var L = ss(0.955, 0.995, x); scr.style.opacity = L; if (dots) { dots.style.opacity = ss(0.9, 1, x); dots.style.pointerEvents = x > 0.95 ? '' : 'none'; }
      var was = live; live = L >= 1; if (live !== was) { scr.style.pointerEvents = live ? '' : 'none'; cv.style.visibility = live ? 'hidden' : ''; }
      if (x > 0.985 && !landed) { landed = true; if (window.rfForge) window.rfForge.hitAt(G.l + G.w / 2, G.y0 + G.t + 4, G.w * 0.86); } else if (x < 0.6) landed = false;
    }
    function act() { var n = [].findIndex.call(sec.querySelectorAll('.plat-dot'), function (d) { return d.getAttribute('aria-selected') === 'true'; }); return n < 0 ? 0 : n; }
    function loop(now) {
      raf = 0; if (dead || !tex[0]) return; var d = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now; if (!t0) t0 = now;
      var T = target(), n = act(); intro = cl((now - t0) / 1500); x += (T - x) * (1 - Math.exp(-d / 0.11)); if (Math.abs(T - x) < 4e-4) x = T;
      if (n !== b && tex[n]) { a = m > 0.5 ? b : a; b = n; m = live ? 1 : 0; } if (m < 1) m = Math.min(1, m + d / 0.3);
      draw(); if (x !== T || intro < 1 || m < 1) raf = requestAnimationFrame(loop); else last = 0;
    }
    function wake() { if (!raf && !dead && tex[0]) raf = requestAnimationFrame(loop); }
    function give() { scr.classList.add('rfV-live'); if (dots) dots.classList.add('rfV-live'); cv.remove(); }

    sec.insertBefore(cv, sec.querySelector('.hero-in') || null); measure();
    scr.classList.add('rfV-live', 'rfV-wait'); if (dots) dots.classList.add('rfV-live', 'rfV-wait'); scr.style.opacity = 0; if (dots) dots.style.opacity = 0; scr.style.pointerEvents = 'none';
    x = target(); if (x >= 1) { t0 = performance.now() - 1500; intro = 1; landed = true; }
    load(0, function () { [1, 2, 3].forEach(function (n) { load(n); }); });
    var re = function () { if (!dead) { measure(); wake(); } }, on = function () { wake(); }, ro = new ResizeObserver(re), mo = new MutationObserver(on);
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on); ro.observe(sec); ro.observe(scr); sec.addEventListener('animationend', re); if (dots) mo.observe(dots, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    return { info: function () { return { x: x, intro: intro, G: G }; }, kill: function () {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); sec.removeEventListener('animationend', re); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cv.remove();
      [scr, dots].forEach(function (e) { if (e) { e.classList.remove('rfV-live', 'rfV-wait'); e.style.opacity = e.style.pointerEvents = ''; } });
      var s = sec.getBoundingClientRect(), r = box(scr, sec); if (window.rfForge && window.rfForge.at) window.rfForge.at(r.left - s.left, r.top - s.top, r.width, r.height);
      var l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } };
  }
  function on() {
    var sec = document.querySelector('[data-lm-page="home"] .hero-ink'), scr = sec && sec.querySelector('.hero-screen'); if (!scr || S || calm.matches) return;
    try { S = Rise(sec, scr); } catch (e) { console.error('E35', e); S = null; }
    if (!S) [scr, sec.querySelector('.plat-dots')].forEach(function (e) { if (e) e.classList.add('rfV-live'); }); window.rfRise = S;
  }
  function off() { if (S) { S.kill(); S = window.rfRise = null; } }
  // React должен сначала оживить разметку: ждём его метку на узле, иначе чужой canvas собьёт гидрацию
  function ready(go) { var n = 0; (function f() { var e = document.querySelector('.hero-ink'); if (e && Object.keys(e).some(function (k) { return k.indexOf('__reactFiber') === 0; }) && document.querySelector('.hero-screen') || n++ > 80) setTimeout(go, 120); else setTimeout(f, 50); })(); }
  window.LMEdit.E35 = { on: function () { ready(on); }, off: off };
})();
