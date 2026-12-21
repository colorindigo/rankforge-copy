// E34: фиолетовый огонь кузни. Пламя — симуляция жидкости (перенос, подъём тепла, завихрения, давление), искры летят по её
// потокам, сверху свечение. Горит только пока первый экран виден. Выключение возвращает шары.
(function () {
  window.LMEdit = window.LMEdit || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), S = null;

  var VS = '#version 300 es\nprecision highp float;out vec2 u;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);u=p;gl_Position=vec4(p*2.-1.,0.,1.);}';
  var H = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform vec2 size;uniform float dt,time;';
  var NOISE = 'float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}' +
    'float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);' +
    'return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}' +
    'float fb(vec3 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.7)*.15+ns(p*8.3+1.9)*.08;}';
  var ZONE = 'uniform vec4 calm;float zone(vec2 p){vec2 a=(p-calm.xy)/calm.zw;a.y*=a.y>0.?.92:1.;a*=a;return smoothstep(1.16,.86,length(a));}';
  // очаг: за экраном платформы, вдоль верхнего края и по бокам; в середине ниже, чтобы огонь не лез под кнопки
  var SRC = 'uniform vec4 rect;float src(vec2 p){vec2 c=rect.xy+rect.zw*.5;float nx=abs(p.x-c.x)/(rect.z*.5);' +
    'float side=smoothstep(1.06,.98,nx);float top=smoothstep(rect.y+4.,rect.y+26.,p.y)*smoothstep(rect.y+130.,rect.y+60.,p.y);' +
    'float edge=smoothstep(.9,.97,nx)*smoothstep(rect.y,rect.y+60.,p.y);' +
    'float big=ns(vec3(p.x*.0042,time*.22,3.)),n=fb(vec3(p.x*.017,p.y*.012+time*1.1,time*.9));float pr=mix(.5,1.16,smoothstep(.35,.92,abs(p.x-c.x)/max(rect.z*.5,min(420.,size.x*.5))));' +
    'return side*max(top,edge*.7)*smoothstep(.30,.56,n+(big-.5)*.26)*pr;}';

  var P = {
    adv: H + 'uniform sampler2D v;uniform float k;void main(){vec2 p=u-dt*texture(v,u).xy/size;o=vec4(texture(v,p).xy*exp(-dt*k),0.,1.);}',
    curl: H + 'uniform sampler2D v;uniform vec2 tx;uniform float cell;void main(){float l=texture(v,u-vec2(tx.x,0)).y,r=texture(v,u+vec2(tx.x,0)).y,b=texture(v,u-vec2(0,tx.y)).x,t=texture(v,u+vec2(0,tx.y)).x;o=vec4((r-l-t+b)*.5/cell,0,0,1);}',
    force: H + NOISE + 'uniform sampler2D v,c,d;uniform vec2 tx;uniform float cell;uniform vec4 ptr;' + SRC +
      'void main(){vec2 q=texture(v,u).xy;float T=texture(d,u).r;' +
      'float w=texture(c,u).x,l=abs(texture(c,u-vec2(tx.x,0)).x),r=abs(texture(c,u+vec2(tx.x,0)).x),b=abs(texture(c,u-vec2(0,tx.y)).x),t=abs(texture(c,u+vec2(0,tx.y)).x);' +
      'vec2 e=vec2(r-l,t-b);e/=length(e)+1e-3;q+=dt*cell*20.*w*vec2(e.y,-e.x)*smoothstep(0.,.25,T+.05);' +
      'vec2 p=vec2(u.x,1.-u.y)*size;' +
      'float a=6.2832*2.*ns(vec3(p*.013,time*1.1)),a2=6.2832*2.*ns(vec3(p*.034,time*2.+9.));q+=dt*(620.*vec2(cos(a),sin(a))+520.*vec2(cos(a2),sin(a2)))*smoothstep(.02,.4,T);' +
      'q.y+=dt*1350.*T;float s=src(p);q.y=mix(q.y,max(q.y,120.),s*.3);' +
      'vec2 m=p-ptr.xy;q+=vec2(ptr.z,-ptr.w)*exp(-dot(m,m)/5200.)*dt*9.;' +
      'q*=smoothstep(0.,.02,u.x)*smoothstep(1.,.98,u.x);o=vec4(clamp(q,-1600.,1600.),0.,1.);}',
    div: H + NOISE + 'uniform sampler2D v,d;uniform vec2 tx;uniform float cell;' + SRC + 'void main(){float l=texture(v,u-vec2(tx.x,0)).x,r=texture(v,u+vec2(tx.x,0)).x,b=texture(v,u-vec2(0,tx.y)).y,t=texture(v,u+vec2(0,tx.y)).y;' +
      'float s=src(vec2(u.x,1.-u.y)*size);o=vec4((r-l+t-b)*.5/cell-s*1.5,0,0,1);}',
    jac: H + 'uniform sampler2D p,g;uniform vec2 tx;uniform float cell;void main(){float l=texture(p,u-vec2(tx.x,0)).x,r=texture(p,u+vec2(tx.x,0)).x,b=texture(p,u-vec2(0,tx.y)).x,t=texture(p,u+vec2(0,tx.y)).x;o=vec4((l+r+b+t-texture(g,u).x*cell*cell)*.25,0,0,1);}',
    grad: H + 'uniform sampler2D p,v;uniform vec2 tx;uniform float cell;void main(){float l=texture(p,u-vec2(tx.x,0)).x,r=texture(p,u+vec2(tx.x,0)).x,b=texture(p,u-vec2(0,tx.y)).x,t=texture(p,u+vec2(0,tx.y)).x;o=vec4(texture(v,u).xy-vec2(r-l,t-b)*.5/cell,0.,1.);}',
    // r — жар, g — дым; перенос по Катмуллу — Рому, чтобы языки не замыливались
    dye: H + NOISE + 'uniform sampler2D v,d;uniform vec2 tx;' + ZONE + SRC +
      'vec2 cr(vec2 q){vec2 s=q/tx,c=floor(s-.5)+.5,f=s-c;vec2 a=f*(-.5+f*(1.-.5*f)),b=1.+f*f*(-2.5+1.5*f),e=f*(.5+f*(2.-1.5*f)),g=f*f*(-.5+.5*f);' +
      'vec2 m=b+e,h=(c+e/m)*tx,i=(c-1.)*tx,j=(c+2.)*tx;vec2 r=texture(d,vec2(h.x,i.y)).rg*m.x*a.y+texture(d,vec2(i.x,h.y)).rg*a.x*m.y+texture(d,h).rg*m.x*m.y+texture(d,vec2(j.x,h.y)).rg*g.x*m.y+texture(d,vec2(h.x,j.y)).rg*m.x*g.y;' +
      'float w=m.x*a.y+a.x*m.y+m.x*m.y+g.x*m.y+m.x*g.y;return max(r/w,0.);}' +
      'void main(){vec2 q=u-dt*texture(v,u).xy/size;vec2 c=cr(q);float T=c.x,k=c.y;' +
      'float z=zone(vec2(u.x,1.-u.y)*size);' +   // у текста и кнопок огонь остывает быстрее
      'float T2=max(0.,T*exp(-dt*(.78+3.5*z))-dt*(.29+1.6*z));k=k*exp(-dt*.9)+(T-T2)*.5;' +
      'float s=src(vec2(u.x,1.-u.y)*size);T2=mix(T2,max(T2,s*1.2),min(1.,dt*11.));o=vec4(min(T2,1.6),min(k,1.5),0.,1.);}',
    fire: H + NOISE + 'uniform sampler2D v,d;uniform vec2 fade;' + ZONE + 'void main(){vec2 p=vec2(u.x,1.-u.y)*size;vec2 q=texture(v,u).xy*vec2(1.,-1.);' +
      // мелкая структура пламени: шум сносится потоком в две сменяющие друг друга фазы
      'float f1=fract(time*1.5),f2=fract(time*1.5+.5);float L=.16;' +
      'float n1=fb(vec3((p-q*(f1-.5)*L)*vec2(.034,.015),floor(time*1.5)*3.1)),n2=fb(vec3((p-q*(f2-.5)*L)*vec2(.034,.015),floor(time*1.5+.5)*3.1+11.));' +
      'float n=mix(n1,n2,abs(1.-2.*f1));' +
      'vec2 w=(vec2(n,fb(vec3(p*.02,time*.7)))-.5)*vec2(16.,20.)/size;vec4 D=texture(d,u+w);float T=D.r,x=max(0.,T-smoothstep(.2,.75,n)*mix(.40,.46,smoothstep(.9,.2,T)));' +
      'vec3 c=vec3(.070,.026,.25)*smoothstep(0.,.16,x)+vec3(.22,.095,.80)*smoothstep(.07,.36,x)+vec3(.36,.25,.95)*smoothstep(.28,.66,x)+vec3(1.15,1.12,1.2)*pow(smoothstep(.55,1.02,x),1.7);' +
      'c*=.7+.6*(1.-n);c+=vec3(.020,.009,.060)*smoothstep(0.,1.1,D.g)*(.4+n);' +
      'c*=smoothstep(fade.x,fade.y,p.y)*(1.-.72*zone(p));o=vec4(c,1.);}',
    down: H + 'uniform sampler2D a;uniform vec2 tx;void main(){vec3 c=texture(a,u).rgb*4.;c+=texture(a,u+tx).rgb+texture(a,u-tx).rgb+texture(a,u+vec2(tx.x,-tx.y)).rgb+texture(a,u+vec2(-tx.x,tx.y)).rgb;o=vec4(c/8.,1.);}',
    up: H + 'uniform sampler2D a;uniform vec2 tx;uniform float k;void main(){vec3 c=(texture(a,u+vec2(tx.x,0)).rgb+texture(a,u-vec2(tx.x,0)).rgb+texture(a,u+vec2(0,tx.y)).rgb+texture(a,u-vec2(0,tx.y)).rgb)*2.;c+=texture(a,u+tx).rgb+texture(a,u-tx).rgb+texture(a,u+vec2(tx.x,-tx.y)).rgb+texture(a,u+vec2(-tx.x,tx.y)).rgb;o=vec4(c/12.*k,1.);}',
    out: H + NOISE + 'uniform sampler2D a,b;uniform vec2 fade;void main(){vec3 c=texture(a,u).rgb+texture(b,u).rgb*.62;float y=(1.-u.y)*size.y;c*=smoothstep(0.,.16,u.y);' +
      'c=1.-exp(-c*1.25);c+=(h1(vec3(gl_FragCoord.xy,fract(time)*97.))-.5)/190.*smoothstep(0.,.04,max(c.b,c.r));c=max(c,0.);o=vec4(c,min(1.,max(c.r,max(c.g,c.b))));}'   // непрозрачность = яркость: цвет при нулевой непрозрачности часть браузеров не рисует
  };
  // искры: y вниз, в пикселях страницы. s.w > 0.72 — сноп от удара, остальные — поток от огня
  var PV = '#version 300 es\nprecision highp float;precision highp sampler2D;layout(location=0) in vec4 a;layout(location=1) in vec2 b;layout(location=2) in vec4 s;out vec4 A;out vec2 B;' +
    'uniform sampler2D v;uniform vec2 size;uniform float dt,time;uniform vec4 rect,hit;' + NOISE +
    'float r(float k){return fract(sin(dot(s.xyz,vec3(12.9898,78.233,37.719))+k+floor(time*7.)*.37)*43758.5453);}' +
    'void main(){vec2 p=a.xy,q=a.zw;float age=b.x+dt,life=b.y;bool spark=s.w>.72;' +
    'if(spark&&hit.w>.5){float g=-1.5708+(r(1.)-.5)*2.5,f=mix(260.,1180.,pow(r(2.),1.7));p=vec2(hit.x+(r(3.)-.5)*hit.z,hit.y+r(4.)*8.);q=vec2(cos(g),sin(g))*f;age=-r(6.)*.08;life=mix(.45,1.7,r(5.));}' +
    'else if(age>life){if(spark){q=vec2(0);}else{float x=r(1.);x=.5+.5*sign(x-.5)*pow(abs(x-.5)*2.,.75);p=vec2(rect.x+rect.z*x,rect.y+mix(4.,70.,r(2.)));q=vec2((r(3.)-.5)*90.,-mix(120.,420.,r(4.)));age=0.;life=mix(1.1,5.2,pow(r(5.),1.6));}}' +
    'else{vec2 f=texture(v,vec2(p.x,size.y-p.y)/size).xy*vec2(1.,-1.);float n=6.2832*2.*ns(vec3(p*.009,time*.5+s.x*9.));vec2 w=vec2(cos(n),sin(n));' +
    'if(spark){q*=exp(-dt*1.25);q.y+=dt*720.;q+=w*dt*160.;}else{q+=(f*mix(.75,1.25,s.y)+vec2(0.,-38.-60.*s.z)+w*70.-q)*(1.-exp(-dt*mix(2.2,5.,s.x)));}p+=q*dt;}' +
    'A=vec4(p,q);B=vec2(age,life);gl_Position=vec4(0.);gl_PointSize=1.;}';
  var PV0 = '#version 300 es\nprecision highp float;out vec4 o;void main(){o=vec4(0);}';
  var QV = '#version 300 es\nprecision highp float;layout(location=0) in vec4 a;layout(location=1) in vec2 b;layout(location=2) in vec4 s;uniform vec2 size,fade;uniform float time,dpr;' + ZONE + 'out vec2 q;out vec4 c;flat out vec3 g;' +
    'void main(){vec2 k=vec2((gl_VertexID&1)*2-1,(gl_VertexID>>1)*2-1);float t=clamp(b.x/b.y,0.,1.);bool spark=s.w>.72;float on=(b.x<0.||b.x>=b.y)?0.:1.;' +
    'float far=step(.982,s.z)*(spark?0.:1.);float R=mix(.55,1.35,pow(s.x,3.))*(spark?.9:1.);R=mix(R,mix(4.,15.,s.y*s.y),far);R*=mix(1.,.45,t*(1.-far));' +
    'float V=length(a.zw);vec2 d=V>1.?a.zw/V:vec2(0.,-1.);float L=min(V*(spark?.030:.017),spark?44.:20.)*(1.-far);float pad=R*(far>.5?1.15:5.);' +
    'vec2 e=d*k.x*(L*.5+pad)+vec2(-d.y,d.x)*k.y*pad;vec2 p=a.xy-d*L*.5+e;q=vec2(k.x*(L*.5+pad),k.y*pad);g=vec3(R,L*.5,far);' +
    'float fl=.62+.38*sin(time*mix(9.,31.,s.y)+s.x*40.);float A=smoothstep(0.,.07,t)*pow(1.-t,.8)*fl*on;' +
    'vec3 hot=vec3(1.9,1.55,2.1),mid=vec3(.95,.48,2.0),low=vec3(.34,.08,1.05);vec3 h=mix(mix(hot,mid,smoothstep(0.,.42,t)),low,smoothstep(.4,.95,t));' +
    'A*=mix(1.,.034,far);A*=smoothstep(fade.x-120.,fade.y,a.y)*.9+.1;A*=1.-.6*zone(a.xy);c=vec4(h*A*(spark?2.3:1.7),1.);gl_Position=vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);if(A<.002)gl_Position=vec4(2.,2.,2.,1.);}';
  var QF = '#version 300 es\nprecision highp float;in vec2 q;in vec4 c;flat in vec3 g;out vec4 o;void main(){vec2 p=vec2(max(abs(q.x)-g.y,0.),q.y);float d=length(p);float k;' +
    'if(g.z>.5){k=smoothstep(g.x*1.12,g.x*.6,d);}else{float tail=mix(.25,1.,smoothstep(-g.y,g.y+.01,q.x));k=(exp(-d*d/(g.x*g.x)*1.4)*1.5+exp(-d/g.x*1.15)*.16)*(g.y>1.?tail:1.);}o=vec4(c.rgb*k,1.);}';

  // место узла без сдвига, которым он сейчас въезжает: иначе размер, снятый посреди появления, застынет с ошибкой
  function box(e, top) { var r = e.getBoundingClientRect(), y = 0, x = 0; for (var n = e; n && n !== top; n = n.parentElement) { var t = getComputedStyle(n).transform; if (t && t !== 'none') { var m = new DOMMatrix(t); x += m.e; y += m.f; } } return { left: r.left - x, right: r.right - x, top: r.top - y, bottom: r.bottom - y, width: r.width, height: r.height }; }

  function Forge(sec, shot) {
    var cv = document.createElement('canvas'); cv.className = 'rfForge'; cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
    var dead = false, W, HH, rect, fade, Q = Math.min(1.5, window.devicePixelRatio || 1), time = 7, T = {}, prog = {}, N, cur = 0, vb = [], tfs = [], va = [], vq = [], hit = [0, 0, 0, 0], calmBox = [0, 0, 1, 1], ptr = [-999, -999, 0, 0], fr = [], tune = 0, was = null, raf = 0, last = 0, seen = true;

    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + src.slice(0, 80)); return s; }
    function mk(vs, fs, tf) {
      var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
      if (tf) gl.transformFeedbackVaryings(p, tf, gl.SEPARATE_ATTRIBS); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
      return { p: p, u: u };
    }
    function use(pr, vals) {
      gl.useProgram(pr.p); var t = 0;
      for (var k in vals) { var a = pr.u[k]; if (!a) continue; var v = vals[k];
        if (a[1] === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + t); gl.bindTexture(gl.TEXTURE_2D, v.t); gl.uniform1i(a[0], t++); }
        else if (a[1] === gl.FLOAT) gl.uniform1f(a[0], v); else if (a[1] === gl.FLOAT_VEC2) gl.uniform2fv(a[0], v); else gl.uniform4fv(a[0], v); }
    }
    function tex(w, h, f) {
      w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h)); var t = gl.createTexture(), b = gl.createFramebuffer(), F = { r: [gl.R16F, gl.RED], rg: [gl.RG16F, gl.RG], c: [gl.RGBA16F, gl.RGBA] }[f];
      gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, F[0], w, h, 0, F[1], gl.HALF_FLOAT, null);
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); });
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      return { t: t, b: b, w: w, h: h };
    }
    function pair(w, h, f) { return [tex(w, h, f), tex(w, h, f)]; }
    function free(o) { [].concat(o).forEach(function (x) { if (x && x.t) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.b); } }); }
    function pass(name, target, vals) { gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.b : null); gl.viewport(0, 0, target ? target.w : cv.width, target ? target.h : cv.height); vals.size = [W, HH]; vals.time = time; vals.rect = rect; use(prog[name], vals); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function swap(k) { T[k].reverse(); }

    function W0(a, b) { return b.left - a.left + b.width / 2; }
    function measure() {
      var a = sec.getBoundingClientRect(), b = box(shot, sec);
      var w = Math.round(a.width), h = Math.round(Math.min(a.height, b.top - a.top + b.height * 0.62)), st = box(sec.querySelector('h1'), sec);
      rect = [b.left - a.left, b.top - a.top, b.width, b.height];
      var top = shot.closest('.plat-showcase') || shot, y1 = st.bottom, half = 0;   // текст, кнопки и строка фактов: здесь огонь гаснет
      [].forEach.call(sec.querySelectorAll('.hero-in h1, .hero-in p, .hero-in a, .hero-in button, .hero-in li'), function (e) {
        var q = box(e, sec); if (!q.width || top.contains(e) || q.top > b.top + 80) return; y1 = Math.max(y1, q.bottom); if (e.tagName !== 'H1') half = Math.max(half, Math.abs(q.left - b.left - b.width / 2), Math.abs(q.right - b.left - b.width / 2)); });
      calmBox = [W0(a, b), (st.top + y1) / 2 - a.top, Math.min(half + 50, W * 0.5), (y1 - st.top) / 2 + 14]; fade = [st.top - a.top + st.height * 0.4, b.top - a.top - 120];
      if (w === W && h === HH) return; W = w; HH = h; cv.style.height = h + 'px'; build();
    }
    function screenTex() {
      cv.width = Math.round(W * Q); cv.height = Math.round(HH * Q); free(T.scene); free(T.mip || []);
      T.scene = tex(cv.width, cv.height, 'c'); T.mip = []; for (var i = 1; i < 7; i++) T.mip.push(tex(cv.width >> i, cv.height >> i, 'c'));
    }
    function build() {
      ['v', 'd', 'p', 'c', 'g'].forEach(function (k) { free(T[k] || []); });
      var cv_ = W > 700 ? 5.5 : 4.5, cd = W > 700 ? 1.9 : 1.6; T.cell = cv_;
      T.v = pair(W / cv_, HH / cv_, 'rg'); T.p = pair(W / cv_, HH / cv_, 'r'); T.c = tex(W / cv_, HH / cv_, 'r'); T.g = tex(W / cv_, HH / cv_, 'r'); T.d = pair(W / cd, HH / cd, 'rg');
      screenTex(); sparks();
    }
    function sparks() {
      N = Math.round(Math.min(2400, Math.max(700, W * 1.35))); var a = new Float32Array(N * 4), b = new Float32Array(N * 2), s = new Float32Array(N * 4), i;
      for (i = 0; i < N; i++) { a[i * 4] = -99; b[i * 2] = Math.random() * 2; b[i * 2 + 1] = b[i * 2] + Math.random() * 3; for (var j = 0; j < 4; j++) s[i * 4 + j] = Math.random(); if (s[i * 4 + 3] > 0.72) b[i * 2 + 1] = 0; }
      vb.forEach(function (x) { gl.deleteBuffer(x); }); vb = [];
      function buf(d, u) { var x = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.bufferData(gl.ARRAY_BUFFER, d, u); vb.push(x); return x; }
      var B = [[buf(a, gl.DYNAMIC_COPY), buf(b, gl.DYNAMIC_COPY)], [buf(a, gl.DYNAMIC_COPY), buf(b, gl.DYNAMIC_COPY)]], sd = buf(s, gl.STATIC_DRAW);
      for (i = 0; i < 2; i++) {
        [va, vq].forEach(function (V, inst) {
          V[i] = gl.createVertexArray(); gl.bindVertexArray(V[i]);
          [[0, B[i][0], 4], [1, B[i][1], 2], [2, sd, 4]].forEach(function (x) { gl.bindBuffer(gl.ARRAY_BUFFER, x[1]); gl.enableVertexAttribArray(x[0]); gl.vertexAttribPointer(x[0], x[2], gl.FLOAT, false, 0, 0); if (inst) gl.vertexAttribDivisor(x[0], 1); });
        });
        gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, null);
        tfs[i] = gl.createTransformFeedback(); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tfs[i]); gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, B[i][0]); gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 1, B[i][1]);
        gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
      }
      cur = 0;
    }
    function step(dt) {
      time += dt; gl.disable(gl.BLEND); gl.bindVertexArray(null); var tx = [1 / T.v[0].w, 1 / T.v[0].h], c = T.cell;
      pass('adv', T.v[1], { v: T.v[0], dt: dt, k: 0.25 }); swap('v');
      pass('curl', T.c, { v: T.v[0], tx: tx, cell: c });
      pass('force', T.v[1], { v: T.v[0], c: T.c, d: T.d[0], tx: tx, cell: c, dt: dt, ptr: ptr }); swap('v');
      pass('div', T.g, { v: T.v[0], d: T.d[0], tx: tx, cell: c });
      for (var i = 0; i < 20; i++) { pass('jac', T.p[1], { p: T.p[0], g: T.g, tx: tx, cell: c }); swap('p'); }
      pass('grad', T.v[1], { p: T.p[0], v: T.v[0], tx: tx, cell: c }); swap('v');
      pass('dye', T.d[1], { v: T.v[0], d: T.d[0], tx: [1 / T.d[0].w, 1 / T.d[0].h], dt: dt, calm: calmBox }); swap('d');
      use(prog.part, { v: T.v[0], size: [W, HH], dt: dt, time: time, rect: rect, hit: hit });
      gl.bindVertexArray(va[cur]); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tfs[1 - cur]); gl.enable(gl.RASTERIZER_DISCARD); gl.beginTransformFeedback(gl.POINTS); gl.drawArrays(gl.POINTS, 0, N); gl.endTransformFeedback(); gl.disable(gl.RASTERIZER_DISCARD); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null); gl.bindVertexArray(null);
      cur = 1 - cur; hit[3] = 0; ptr[2] *= 0.86; ptr[3] *= 0.86;
    }
    function draw() {
      gl.disable(gl.BLEND); pass('fire', T.scene, { v: T.v[0], d: T.d[0], fade: fade, calm: calmBox });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); use(prog.quad, { size: [W, HH], time: time, fade: fade, dpr: Q, calm: calmBox }); gl.bindVertexArray(vq[cur]); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.bindVertexArray(null); gl.disable(gl.BLEND);
      var m = T.mip, i; for (i = 0; i < m.length; i++) { var a = i ? m[i - 1] : T.scene; pass('down', m[i], { a: a, tx: [1 / a.w, 1 / a.h] }); }
      gl.enable(gl.BLEND); for (i = m.length - 1; i > 0; i--) pass('up', m[i - 1], { a: m[i], tx: [1 / m[i].w, 1 / m[i].h], k: 0.82 }); gl.disable(gl.BLEND);
      pass('out', null, { a: T.scene, b: m[0], fade: fade });
    }
    function loop(now) {
      raf = 0; if (dead || !seen || document.hidden) { last = 0; return; } raf = requestAnimationFrame(loop);
      var d = last ? (now - last) / 1000 : 1 / 60; last = now; if (d > 0.25) d = 1 / 60;
      var n = Math.max(1, Math.min(3, Math.round(d * 60))); for (var i = 0; i < n; i++) step(Math.min(d / n, 1 / 45)); draw();
      // не успевает — рисуем мельче; но только если тормозит долго (три окна по 50 кадров подряд, загрузка страницы не в счёт) и
      // если это помогает: не стало быстрее — тормозит не огонь, возвращаем чёткость и больше не трогаем
      if (time < 11 || tune < 0) return; fr.push(d); if (fr.length < 50) return; var s = fr.sort(function (a, b) { return a - b; })[25]; fr = [];
      if (was) { if (s > was[0] * 0.8) { Q = was[1]; tune = -1; screenTex(); } was = null; return; }
      tune = s > 0.021 ? tune + 1 : 0; if (tune >= 3 && Q > 0.7) { was = [s, Q]; Q = Q > 1 ? 1 : 0.7; tune = 0; screenTex(); }
    }
    function wake() { if (!raf && !dead && seen && !calm.matches) { last = 0; raf = requestAnimationFrame(loop); } }

    for (var k in P) prog[k] = mk(VS, P[k]); prog.part = mk(PV, PV0, ['A', 'B']); prog.quad = mk(QV, QF);
    sec.insertBefore(cv, sec.firstChild); measure();
    var ro = new ResizeObserver(function () { if (!dead) { measure(); if (calm.matches) draw(); } }); ro.observe(sec); ro.observe(shot);
    var io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; wake(); }); io.observe(cv);
    var vis = function () { wake(); }, lx = 0, ly = 0, mv = function (e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (ptr[0] > -900) { ptr[2] += (x - lx) * 9; ptr[3] += (y - ly) * 9; } ptr[2] = Math.max(-900, Math.min(900, ptr[2])); ptr[3] = Math.max(-900, Math.min(900, ptr[3])); ptr[0] = lx = x; ptr[1] = ly = y; };
    document.addEventListener('visibilitychange', vis); window.addEventListener('pointermove', mv, { passive: true });
    if (calm.matches) { for (var i = 0; i < 200; i++) step(1 / 60); draw(); } else { for (i = 0; i < 4; i++) step(1 / 60); wake(); }
    requestAnimationFrame(function () { cv.classList.add('is-on'); });
    return { cv: cv, step: step, draw: draw, hitAt: function (x, y, w) { hit = [x, y, w, 1]; }, info: function () { return { W: W, H: HH, Q: Q, tune: tune, N: N, rect: rect, calm: calmBox }; },
      pause: function (p) { seen = !p; wake(); },
      kill: function () { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pointermove', mv); cv.remove(); var l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } };
  }
  function on() {
    var sec = document.querySelector('[data-lm-page="home"] .hero-ink'), shot = sec && sec.querySelector('.hero-screen'), old = sec && sec.querySelector('.hero-field');
    if (!want || !shot || S) return; try { S = Forge(sec, shot); } catch (e) { console.error('E34', e); S = null; }
    if (old) old.classList.toggle('rfF-show', !S); window.rfForge = S;
  }
  var want = false;
  function off() { want = false; if (!S) return; S.kill(); S = window.rfForge = null; }
  // React должен сначала оживить разметку: ждём его метку на узле, иначе чужой canvas собьёт гидрацию
  function ready(go) { var n = 0; (function f() { var e = document.querySelector('.hero-ink'); if (e && Object.keys(e).some(function (k) { return k.indexOf('__reactFiber') === 0; }) && document.querySelector('.hero-screen') || n++ > 80) setTimeout(go, 60); else setTimeout(f, 50); })(); }
  window.LMEdit.E34 = { on: function () { want = true; ready(on); }, off: off };
})();
