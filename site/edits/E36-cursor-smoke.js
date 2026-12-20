// E36: фиолетовый дым за курсором. Симуляция жидкости на видеокарте (WebGL2, без библиотек): мышь бьёт по потоку импульсом, поток
// несёт краску. Метод и настройки — как у открытой WebGL Fluid Simulation (Pavel Dobryakov, MIT), на ней же сделан пример genpeach.ai.
// Величины — в пикселях страницы и секундах, шаг не зависит от частоты экрана. Нет WebGL2 — остаются прежние шары.
(function () {
  window.LMEdit = window.LMEdit || {};
  var still = window.matchMedia('(prefers-reduced-motion: reduce)'), S = null, want = false;
  var K = {
    push: 5, touch: 8,                    // сила толчка от мыши и от пальца
    flow: 0.98, fade: 0.97, press: 0.8,   // сколько остаётся за кадр 1/60 с: скорость, краска, давление
    curl: 5, iter: 20,                    // закрутка вихрей, точность давления
    radius: 0.056, ink: 0.16,   // масса: радиус кисти в долях высоты окна (в примере 0.045) и густота (в примере 0.15)
    sim: 128, dye: 512, glow: 256,        // точек на короткую сторону окна: поток, краска, свечение
    glowAt: 0.6, glowKnee: 0.7, glowK: 0.8
  };
  var H = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform vec2 size,tx;uniform float dt,cell;';
  var VS = '#version 300 es\nout vec2 u;void main(){u=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(u*2.-1.,0.,1.);}';
  var NB = 'vec2 X=vec2(tx.x,0.),Y=vec2(0.,tx.y);', SUM = 'vec2 X=vec2(tx.x,0.),Y=vec2(0.,tx.y);o=(texture(a,u-X)+texture(a,u+X)+texture(a,u-Y)+texture(a,u+Y))*.25*k;';
  var P = {
    // кисть: точный след отрезка между двумя кадрами, поэтому быстрый взмах не распадается на точки
    splat: H + 'uniform sampler2D a;uniform vec4 seg;uniform vec3 add;uniform float r;float erf(float x){return sign(x)*sqrt(1.-exp(-1.2732*x*x));}' +
      'void main(){vec2 d=seg.zw-seg.xy,q=u*size-seg.xy;float l=length(d);d/=l;float t=dot(q,d),n=dot(q,vec2(-d.y,d.x));float b=exp(-n*n/(r*r))*.8862*r*(erf(t/r)-erf((t-l)/r))/l;o=vec4(texture(a,u).rgb+add*b,1.);}',
    curl: H + 'uniform sampler2D v;void main(){' + NB + 'o=vec4(.5*(texture(v,u+X).y-texture(v,u-X).y-texture(v,u+Y).x+texture(v,u-Y).x)/cell);}',
    spin: H + 'uniform sampler2D v,c;uniform float k;void main(){' + NB + 'vec2 f=.5*vec2(abs(texture(c,u+Y).x)-abs(texture(c,u-Y).x),abs(texture(c,u-X).x)-abs(texture(c,u+X).x));f/=length(f)+1e-4;o=vec4(texture(v,u).xy+f*k*texture(c,u).x*dt*cell,0.,1.);}',
    div: H + 'uniform sampler2D v;void main(){' + NB + 'vec2 C=texture(v,u).xy;float L=texture(v,u-X).x,R=texture(v,u+X).x,T=texture(v,u+Y).y,B=texture(v,u-Y).y;if(u.x<tx.x)L=-C.x;if(u.x>1.-tx.x)R=-C.x;if(u.y>1.-tx.y)T=-C.y;if(u.y<tx.y)B=-C.y;o=vec4(.5*(R-L+T-B));}',
    mul: H + 'uniform sampler2D a;uniform float k;void main(){o=texture(a,u)*k;}',
    jac: H + 'uniform sampler2D p,g;void main(){' + NB + 'o=vec4((texture(p,u-X).x+texture(p,u+X).x+texture(p,u-Y).x+texture(p,u+Y).x-texture(g,u).x)*.25);}',
    grad: H + 'uniform sampler2D p,v;void main(){' + NB + 'o=vec4(texture(v,u).xy-vec2(texture(p,u+X).x-texture(p,u-X).x,texture(p,u+Y).x-texture(p,u-Y).x),0.,1.);}',
    adv: H + 'uniform sampler2D v,a;uniform float k;void main(){o=texture(a,u-dt*texture(v,u).xy/size)*k;}',
    pre: H + 'uniform sampler2D a;uniform vec4 c;void main(){float b=texture(a,u).x,s=clamp(b-c.x,0.,c.y);o=vec4(max(c.z*s*s,b-c.w));}',
    blur: H + 'uniform sampler2D a;uniform float k;void main(){' + SUM + '}',
    // объём: перепад густоты затемняет край клуба; вокруг — мягкое свечение. Цвет — по густоте: фиолетовый, в ядре сиреневый, без белого
    out: H + 'uniform sampler2D a,b;uniform vec4 txt;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+k)*43758.5453);}' +
      'void main(){vec2 X=vec2(1./size.x,0.),Y=vec2(0.,1./size.y);vec3 n=normalize(vec3(texture(a,u+X).x-texture(a,u-X).x,texture(a,u+Y).x-texture(a,u-Y).x,.0013));' +
      'float d=texture(a,u).x*clamp(n.z+.7,.7,1.),g=pow(max(texture(b,u).x,0.),1./2.2);vec2 z=(u*size-txt.xy)/txt.zw;z*=z;z*=z;float q=(1.-.28*smoothstep(1.9,.7,sqrt(length(z))))*mix(.55,1.,smoothstep(0.,240.,(1.-u.y)*size.y));' +   // под текстом и меню чуть темнее
      'float s=(d+g*.8)*q;vec3 c=vec3(.50,.18,1.)*min(s,1.);c=mix(c,vec3(.60,.33,1.),smoothstep(.55,1.25,s));c=mix(c,vec3(.79,.67,.99),smoothstep(1.15,2.5,s)*.8);' +
      'c=max(c+(h(gl_FragCoord.xy)-.5)/160.*smoothstep(0.,.02,s),0.);o=vec4(c,min(1.,max(c.r,max(c.g,c.b))));}'
  };

  function Smoke(sec) {
    var cv = document.createElement('canvas'); cv.className = 'rfSmoke'; cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
    var W = 0, HH = 0, vh = 0, T = {}, prog = {}, raf = 0, last = 0, seen = true, dead = false, quiet = 99, time = 0, txt = [0, 0, 1, 1];
    var M = { x: 0, y: 0, px: 0, py: 0, on: false, k: K.push };

    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) + s.slice(150, 260)); return x; }
    for (var k in P) { var p = gl.createProgram(), n, i; gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, P[k])); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      prog[k] = { p: p, u: {} }; n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i); prog[k].u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; } }
    gl.bindVertexArray(gl.createVertexArray());
    function tex(w, h, f) {
      w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h)); var t = gl.createTexture(), b = gl.createFramebuffer(), F = { r: [gl.R16F, gl.RED], rg: [gl.RG16F, gl.RG] }[f];
      gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, F[0], w, h, 0, F[1], gl.HALF_FLOAT, null);
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x, gl.LINEAR); }); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x, gl.CLAMP_TO_EDGE); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t: t, b: b, w: w, h: h, tx: [1 / w, 1 / h] };
    }
    function pair(w, h, f) { return [tex(w, h, f), tex(w, h, f)]; }
    function free(o) { [].concat(o || []).forEach(function (x) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.b); }); }
    function pass(name, to, vals) {
      var q = prog[name], t = 0; gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.b : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); gl.useProgram(q.p); vals.size = [W, HH]; vals.cell = T.cell;
      for (var k in vals) { var a = q.u[k], v = vals[k]; if (!a) continue; if (a[1] === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + t); gl.bindTexture(gl.TEXTURE_2D, v.t); gl.uniform1i(a[0], t++); } else if (a[1] === gl.FLOAT) gl.uniform1f(a[0], v); else if (a[1] === gl.FLOAT_VEC2) gl.uniform2fv(a[0], v); else if (a[1] === gl.FLOAT_VEC3) gl.uniform3fv(a[0], v); else gl.uniform4fv(a[0], v); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function measure() {
      var s = sec.getBoundingClientRect(), h1 = sec.querySelector('h1'), h = h1.getBoundingClientRect(), b = (sec.querySelector('.hero-in ul') || h1).getBoundingClientRect(), w = Math.round(s.width), hh = Math.round(s.height), v = window.innerHeight, th = b.bottom - h.top;
      txt = [h.left - s.left + h.width / 2, hh - (h.top - s.top + th * 0.5), Math.min(w * 0.5, 350), th * 0.5]; if (w === W && hh === HH) return;
      W = w; HH = hh; vh = v; ['v', 'p', 'd', 'c', 'g', 'b', 'm'].forEach(function (k) { free(T[k]); }); var q = Math.min(window.innerWidth, v), c = T.cell = q / K.sim, d = q / K.dye, g = q / K.glow;
      T.v = pair(W / c, HH / c, 'rg'); T.p = pair(W / c, HH / c, 'r'); T.c = tex(W / c, HH / c, 'r'); T.g = tex(W / c, HH / c, 'r'); T.d = pair(W / d, HH / d, 'r'); T.b = tex(W / g, HH / g, 'r');
      T.m = []; for (var i = 1; i <= 8 && T.b.w >> i > 1 && T.b.h >> i > 1; i++) T.m.push(tex(T.b.w >> i, T.b.h >> i, 'r')); cv.width = W; cv.height = HH;
    }
    function splat(ax, ay, bx, by, dt) {
      var dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy), f = M.k * T.cell, r = K.radius * vh, i = dt * 60; if (l < 0.01) return; if (l < 2) { ax = bx - dx / l * 2; ay = by - dy / l * 2; }
      var seg = [ax, HH - ay, bx, HH - by]; pass('splat', T.v[1], { a: T.v[0], seg: seg, add: [dx * f, -dy * f, 0], r: r }); T.v.reverse(); pass('splat', T.d[1], { a: T.d[0], seg: seg, add: [K.ink * i, 0, 0], r: r }); T.d.reverse(); quiet = 0;
    }
    function step(dt) {
      var x = T.v[0].tx, n = dt * 60; pass('curl', T.c, { v: T.v[0], tx: x }); pass('spin', T.v[1], { v: T.v[0], c: T.c, tx: x, dt: dt, k: K.curl }); T.v.reverse(); pass('div', T.g, { v: T.v[0], tx: x });
      pass('mul', T.p[1], { a: T.p[0], k: Math.pow(K.press, n) }); T.p.reverse(); for (var i = 0; i < K.iter; i++) { pass('jac', T.p[1], { p: T.p[0], g: T.g, tx: x }); T.p.reverse(); } pass('grad', T.v[1], { p: T.p[0], v: T.v[0], tx: x }); T.v.reverse();
      pass('adv', T.v[1], { v: T.v[0], a: T.v[0], dt: dt, k: Math.pow(K.flow, n) }); T.v.reverse(); pass('adv', T.d[1], { v: T.v[0], a: T.d[0], dt: dt, k: Math.pow(K.fade, n) }); T.d.reverse(); quiet += dt; time += dt;
    }
    function draw() {
      var m = T.m, a = T.b, i, kn = K.glowAt * K.glowKnee + 1e-4; gl.disable(gl.BLEND); pass('pre', T.b, { a: T.d[0], c: [K.glowAt - kn, 2 * kn, 0.25 / kn, K.glowAt] }); for (i = 0; i < m.length; i++) { pass('blur', m[i], { a: a, tx: a.tx, k: 1 }); a = m[i]; }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (i = m.length - 2; i >= 0; i--) { pass('blur', m[i], { a: a, tx: a.tx, k: 1 }); a = m[i]; } gl.disable(gl.BLEND); pass('blur', T.b, { a: a, tx: a.tx, k: K.glowK }); pass('out', null, { a: T.d[0], b: T.b, txt: txt, k: time % 10 });
    }
    function loop(now) {
      raf = 0; if (dead || !seen || document.hidden) { last = 0; return; } var d = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60; last = now; var n = Math.max(1, Math.round(d * 60)), i, ax = M.px, ay = M.py, bx = M.x, by = M.y; M.px = bx; M.py = by;
      for (i = 0; i < n; i++) { if (M.on) splat(ax + (bx - ax) * i / n, ay + (by - ay) * i / n, ax + (bx - ax) * (i + 1) / n, ay + (by - ay) * (i + 1) / n, d / n); step(d / n); } draw();
      if (quiet < 4) raf = requestAnimationFrame(loop); else last = 0;   // дым растаял — видеокарта свободна
    }
    function wake() { if (!raf && !dead && seen) raf = requestAnimationFrame(loop); }
    function input(cx, cy, k) { var s = sec.getBoundingClientRect(), x = cx - s.left, y = cy - s.top, r = K.radius * vh * 2; if (x < -r || x > W + r || y < -r || y > HH + r) { M.on = false; return; } if (!M.on) { M.px = x; M.py = y; M.on = true; } M.x = x; M.y = y; M.k = k; quiet = Math.min(quiet, 3.9); wake(); }
    var mv = function (e) { if (e.pointerType !== 'touch') input(e.clientX, e.clientY, K.push); }, tm = function (e) { var t = e.touches[0]; if (t) input(t.clientX, t.clientY, K.touch); }, up = function () { M.on = false; }, vis = function () { if (quiet < 4) wake(); };
    sec.insertBefore(cv, sec.firstChild); measure();
    var ro = new ResizeObserver(function () { if (!dead) measure(); }); ro.observe(sec); var io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; vis(); }); io.observe(cv);
    window.addEventListener('pointermove', mv, { passive: true }); window.addEventListener('touchmove', tm, { passive: true }); window.addEventListener('touchend', up, { passive: true }); document.documentElement.addEventListener('mouseleave', up); document.addEventListener('visibilitychange', vis);
    return { cv: cv, step: step, draw: draw, input: input, K: K, info: function () { return { W: W, H: HH, cell: +T.cell.toFixed(2), quiet: +quiet.toFixed(1), running: !!raf }; },
      kill: function () { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', mv); window.removeEventListener('touchmove', tm); window.removeEventListener('touchend', up); document.documentElement.removeEventListener('mouseleave', up); document.removeEventListener('visibilitychange', vis); cv.remove(); var l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } };
  }
  function on() {
    var sec = document.querySelector('[data-lm-page="home"] .hero-ink'), old = sec && sec.querySelector('.hero-field'); if (!want || !sec || S) return;
    if (!still.matches) { try { S = Smoke(sec); } catch (e) { console.error('E36', e); S = null; } }
    if (old) old.classList.toggle('rfF-show', !S); window.rfSmoke = S;
  }
  // React должен сначала оживить разметку: ждём его метку на узле, иначе чужой canvas собьёт гидрацию
  function ready(go) { var n = 0; (function f() { var e = document.querySelector('.hero-ink'); if (e && Object.keys(e).some(function (k) { return k.indexOf('__reactFiber') === 0; }) || n++ > 80) setTimeout(go, 60); else setTimeout(f, 50); })(); }
  window.LMEdit.E36 = { on: function () { want = true; ready(on); }, off: function () { want = false; if (S) { S.kill(); S = window.rfSmoke = null; } } };
})();
