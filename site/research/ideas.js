// Наброски фона первого экрана: четыре идеи на тему «выше в поиске», одна общая рама (WebGL2, без библиотек).
// Событие у всех одно — сменилось слово в заголовке. Шейдер получает последние шесть событий: какое слово, сколько секунд назад,
// доля пути по кривой владельца «вперёд», яркость (гаснет мягко). Мышь — второй источник, действует, только пока она в кадре.
(function () {
  'use strict';
  var N = 6;
  function bez(x1, y1, x2, y2) {   // cubic-bezier → функция времени
    return function (t) {
      if (t <= 0) return 0; if (t >= 1) return 1; var a = 0, b = 1, u = t, i, x;
      for (i = 0; i < 22; i++) { x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u; if (x < t) a = u; else b = u; u = (a + b) / 2; }
      return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
    };
  }
  var ENTER = bez(0.72, 0, 0, 1), SOFT = bez(0.4, 0, 0.2, 1);

  var HEAD = `#version 300 es
precision highp float;
uniform vec2 R; uniform float D, T; uniform vec3 M; uniform vec4 B; uniform vec4 E[${N}];
out vec4 o;
const vec3 BG=vec3(.0431,.0431,.0471), V=vec3(.549,.329,.898), L=vec3(.792,.671,.992), W=vec3(.96,.93,1.);
float h11(float n){return fract(sin(n*127.1)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sat(float x){return clamp(x,0.,1.);}
// под текстом спокойнее
float calm(vec2 p,float k){vec2 q=abs(p-B.xy)-B.zw;float d=length(max(q,0.));k*=mix(.5,1.,smoothstep(500.,1000.,R.x));return mix(k,1.,smoothstep(0.,min(150.,R.x*.18),d));}
float edge(vec2 p){return smoothstep(R.y,R.y-200.,p.y)*mix(.45,1.,smoothstep(30.,190.,p.y));}
void fin(vec3 c){float g=h21(gl_FragCoord.xy+fract(T)*61.)-.5;o=vec4(BG+c+g*.012,1.);}
`;
  var P = 'vec2 p=vec2(gl_FragCoord.x/D,R.y-gl_FragCoord.y/D);';

  var IDEAS = {};

  // 1 · Рельеф: у каждого слова своя вершина; слово сменилось — свет ложится на вершину и стекает по горизонталям
  IDEAS.relief = { dur: 1.5, hold: 1.1, out: 2.4, frag: HEAD + `
const vec2 S[7]=vec2[7](vec2(.125,.33),vec2(.885,.30),vec2(.20,.80),vec2(.80,.74),vec2(.035,.62),vec2(.955,.58),vec2(.70,.16));
vec3 nd(vec2 x){vec2 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
 float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));
 return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float terr(vec2 p){float a=0.,b=.5;vec2 d=vec2(0);mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<7;i++){vec3 n=nd(p);d+=n.yz*.9;a+=b*n.x/(1.+dot(d,d));b*=.5;p=m*p;}return a;}
void main(){${P}
 vec2 w=p+46.*vec2(nd(p/120.+3.).x-.5,nd(p/120.+19.).x-.5)*2.;
 float h=terr(p/330.+vec2(T*.005,7.3))*1.05, g[7];
 for(int k=0;k<7;k++){vec2 c=S[k]*R,q=w-c;g[k]=exp(-dot(q,q)/(2.*19000.));h+=.62*g[k];}
 vec2 mq=p-M.xy;float mg=exp(-dot(mq,mq)/(2.*11000.))*M.z;h+=.34*mg;
 float f=h*25.,fw=fwidth(f),ln=abs(fract(f-.5)-.5)/fw,ln5=abs(fract(f/5.-.5)-.5)/(fw/5.);
 float thin=(1.-smoothstep(.35,1.15,ln))*smoothstep(.75,.3,fw),bold=1.-smoothstep(.7,1.6,ln5);
 float line=max(thin*.62,bold);
 float lit=mg*.75,front=0.;
 for(int i=0;i<${N};i++){if(E[i].w<=0.)continue;int k=int(E[i].x);vec2 q=w-S[k]*R;float m=exp(-dot(q,q)/(2.*52000.)),lv=mix(1.22,.36,E[i].z);
  lit+=smoothstep(lv-.02,lv+.16,h)*m*E[i].w;front+=exp(-pow((h-lv)/.022,2.))*m*E[i].w*(1.-E[i].z);}
 lit=min(lit,1.35);float hi=smoothstep(.35,1.15,h);
 vec2 n=vec2(dFdx(h),dFdy(h))*D*90.;float sh=sat(.5+dot(n,normalize(vec2(-.7,.7)))*.9);
 vec3 dim=mix(vec3(.17,.13,.31),vec3(.40,.28,.68),hi)*(.62+.38*sh);
 vec3 hot=mix(V*1.05,mix(L,W,smoothstep(.75,1.15,h)),smoothstep(.45,1.05,h));
 vec3 c=line*mix(dim,hot,sat(lit))+lit*V*(.06+.24*sh*hi)+front*L*(.18+.8*line)+vec3(.030,.018,.066)*sh*hi;
 fin(c*calm(p,.26)*edge(p));}` };

  // 2 · Поле: тысяча одинаковых штрихов медленно оседает; один идёт вверх, соседи уступают
  IDEAS.field = { dur: 2.2, hold: 0., out: .6, frag: HEAD + `
const float X[7]=float[7](.095,.90,.185,.80,.035,.955,.14);
#define NA 5
// сдвиг поля курсором в точке x: поле раздвигается вокруг курсора, к центру сдвиг сходит на нет — плавно, на 46 px:
// при крутом спаде штрих под самым курсором раздувался в каплю
vec2 cpush(vec2 x){vec2 d=x-M.xy;float l=length(d);return d/(l+.001)*exp(-l*l/15000.)*M.z*16.*smoothstep(0.,46.,l);}
void main(){${P}
 vec2 q=p;float near=0.;
 // восходящие штрихи едут вверх без остановки и уходят за верх: под слово — ярче и с разгоном, фоновые — всё время, ровно
 vec3 rp[${N}+NA];
 for(int i=0;i<${N};i++){rp[i]=vec3(-999.,0.,0.);if(E[i].w<=0.)continue;float cx=(floor(X[int(E[i].x)]*R.x/24.)+.5)*24.,a=E[i].y;
  rp[i]=vec3(cx,R.y+80.-a*(380.+130.*a),E[i].w);}
 for(int j=0;j<NA;j++){float fj=float(j),per=2.4+fj*.55,ph=(T+fj*1.37)/per,cy=floor(ph);ph=fract(ph);
  float cxj=(floor((.03+.94*h11(cy*7.31+fj*3.17))*R.x/24.)+.5)*24.;
  rp[${N}+j]=vec3(cxj,mix(R.y+80.,-80.,ph),.62*smoothstep(0.,.08,ph)*(1.-smoothstep(.9,1.,ph)));}
 // каждый раздвигает поле вокруг себя так же, как курсор; к центру сдвиг сходит на нет — иначе он перелетает центр
 // и стягивает штрихи в кольцо. Центр раздвигания — там, где палку видно: курсор сдвигает колонку, и центр едет с ней,
 // иначе палка проезжает мимо своего места в поле
 vec2 dsp[${N}+NA];
 for(int i=0;i<${N}+NA;i++){dsp[i]=vec2(0.);if(rp[i].z<=0.)continue;vec2 sc=rp[i].xy+cpush(rp[i].xy);sc=rp[i].xy+cpush(sc);sc=rp[i].xy+cpush(sc);
  // сдвиг до 26 px на расстоянии 96 px и плавно на нет к центру и вдаль (владелец 20.12.2026: «сильнее деформации от
  // палок на остальные пунктиры вокруг»); спад к центру пологий — штрихи рядом не раздуваются в капли. Свою колонку палка
  // поперёк не сдвигает: иначе штрихи над и под палкой раздуваются вширь («песочные часы»)
  vec2 d=p-sc;float v=rp[i].z,l=length(d),ra=exp(-l*l/15000.)*v,g=26.*(l/96.)*exp(.5-l*l/18432.)*v;
  vec2 u=d/(l+.001)*g;u.x*=smoothstep(0.,14.,abs(d.x));dsp[i]=u;q-=u;near+=ra*.35;}
 vec2 md=p-M.xy;float ml=length(md),ma=exp(-ml*ml/15000.)*M.z;q-=cpush(p);near+=ma*.7;
 float cx=floor(q.x/24.),yo=36.*sin(cx*.31)+22.*sin(cx*.13+1.7);
 // свет восходящих — в самих штрихах, в координатах поля: блок — штрихи своей колонки вытягиваются и белеют, свечение —
 // штрихи соседних колонок фиолетовеют, шлейф — штрихи колонки под блоком. Искажение двигает штрихи вместе со светом
 // ореол и шлейф — тоже в координатах поля: мягкий свет вокруг блока изгибается вместе со штрихами
 float sup=0.,gl=0.,tl=0.,stk=0.;vec3 hal=vec3(0.);
 for(int i=0;i<${N}+NA;i++){if(rp[i].z<=0.)continue;float v=rp[i].z,ev=i<${N}?1.:0.,k=abs((cx+.5)*24.-rp[i].x),dy=q.y-rp[i].y;
  float own=1.-smoothstep(4.,12.,k),side=exp(-k/26.);
  // на длине палки и чуть дальше штрихов своей колонки нет — только палка (свои штрихи там раздуты своим полем)
  sup=max(sup,own*sat(v*3.)*(1.-smoothstep(mix(18.,24.,ev)+6.,mix(18.,24.,ev)+34.,abs(dy))));
  gl+=side*v*exp(-dy*dy/3200.)*mix(.55,.75,ev);
  tl+=own*v*smoothstep(-30.,12.,dy)*exp(-max(dy,0.)/mix(220.,320.,ev))*mix(.8,1.,ev);
  // блок — одна сплошная палка по оси колонки. Её сдвигают курсор и другие блоки, а своё поле — нет: иначе середина
  // палки остаётся узкой, а края раздуваются («песочные часы»)
  vec2 dq=q+dsp[i]-rp[i].xy;float hl=mix(18.,24.,ev),sx=clamp(abs(dFdx(dq.x))*D,.15,3.),sy=clamp(abs(dFdy(dq.y))*D,.15,3.);
  float dd=length(vec2(dq.x/sx,max(abs(dq.y)-hl,0.)/sy));   // толщина — в экранных px: курсор и соседи палку не раздувают
  stk=max(stk,v*(1.-smoothstep(-.5/D,1./D,dd-.9)));
  // свечение — мягкое, короче палки: эллипс вдоль колонки, не выходит за её концы
  float e1=dot(dq/vec2(5.,hl*.75),dq/vec2(5.,hl*.75)),e2=dot(dq/vec2(16.,hl*.8),dq/vec2(16.,hl*.8));
  hal+=(L*exp(-e1)*mix(.42,.55,ev)+V*exp(-e2)*mix(.30,.40,ev))*v;
  hal+=(L*.16*exp(-abs(dq.x)/6.)+V*.12*exp(-abs(dq.x)/16.))*v*smoothstep(0.,hl,dq.y)*exp(-max(dq.y,0.)/mix(220.,320.,ev));}
 vec2 s=vec2(q.x,q.y+yo-T*7.);vec2 id=vec2(cx,floor(s.y/34.)),f=vec2(fract(q.x/24.)*24.-12.,fract(s.y/34.)*34.-17.);
 float wv=.5+.5*sin(length((vec2(id.x*24.,id.y*34.+T*7.)-vec2(R.x*.5,R.y*1.15))*vec2(1.,1.25))*.0155-T*.55);
 float r=h21(id),len=4.+9.*wv*wv+5.*sat(near);
 // толщина штриха — в экранных px: поле можно гнуть и тянуть сколько угодно, штрих удлиняется, но не толстеет
 // (иначе там, где сдвиги палок и курсора складываются, штрихи раздуваются в капли)
 float jx=clamp(abs(dFdx(q.x))*D,.15,3.),jy=clamp(abs(dFdy(q.y))*D,.15,3.);
 float d=length(vec2(f.x/jx,max(abs(f.y)-len,0.)/jy))-.8,a=(1.-smoothstep(-.5/D,1./D,d))*(1.-sup);
 vec3 c=a*mix(vec3(.26,.22,.40),vec3(.52,.44,.74),wv)*(.42+.66*wv+.25*r);
 vec3 lit=a*(V*(sat(near)*1.1+sat(gl)*2.2)+L*sat(tl)*1.3)+W*stk*1.5;
 // под текстом гаснут и поле, и светлые штрихи: текст должен читаться и в тот миг, когда штрих проходит под ним
 fin((c*calm(p,.22)+lit*calm(p,.05)+hal*calm(p,.04))*edge(p));}` };

  // 3 · Фокус: плитки-приложения в глубине, матовые чёрные, как на хиро appbooster.com (prototype/hero-tiles).
  // Слово сменилось — его плитка наводится на резкость, поднимается и загорается, как там плитка под курсором,
  // только лестница цветов переведена из красного в фиолетовый тон rankforge (тон 263°, светлота и насыщенность те же).
  IDEAS.focus = { dur: 1.1, hold: .8, out: 1.5, frag: HEAD + `
const vec3 Q[7]=vec3[7](vec3(.135,.36,58.),vec3(.875,.31,64.),vec3(.155,.80,46.),vec3(.865,.79,54.),vec3(.052,.60,50.),vec3(.948,.555,48.),vec3(.800,.150,38.));
// покой: как на хиро (верх #0b, стенка #0a → #13, блик фаски #35 над чёрным зазором), сдвинуто на наш фон #0b;
// тень под плиткой темнее фона и даёт тот же чёрный зазор
const vec3 TOP=vec3(.082,.082,.090),WL=vec3(.060,.060,.066),WR=vec3(.112,.112,.120),BEV=vec3(.255,.255,.266);
// наведение на хиро → фиолетовый: верх #e7d8ff, стенка #d1b5ff → #ac79ff → #834ed7 → #5f2ead, слева темнее, справа светлее
const vec3 HT=vec3(.906,.847,1.),H0=vec3(.821,.710,1.),H1=vec3(.676,.475,1.),H2=vec3(.512,.306,.843),H3=vec3(.371,.180,.678),HL=vec3(.435,.235,.757),HR=vec3(.624,.427,.941),INK=vec3(.33,.17,.62);
const float SE=.7071,CE=.7071;   // камера как на хиро appbooster.com: ортографическая, 45° по кругу и 45° над горизонтом
// верх плитки — скруглённый квадрат (скругление 0.27 стороны, как в исходнике Spline), a — полусторона
float rsq(vec2 u,float a,float rc){vec2 d=abs(u)-(a-rc);return length(max(d,0.))+min(max(d.x,d.y),0.)-rc;}
// экран → плоскость верха: поворот 45° по кругу и сжатие по высоте
vec2 iso(vec2 e){float X=e.x/.7071,Y=e.y/(.7071*SE);return vec2(X+Y,Y-X)*.5;}
float dtop(vec2 e,float a){return rsq(iso(e),a,.54*a)*.8;}
// нижняя кромка верха на экране: два прямых ребра и скруглённый ближний угол
float ybot(float x,float a){float rc=.54*a,ax=abs(x);return ax<.7071*rc?1.4142*SE*(a-rc)+.7071*SE*rc*sqrt(max(2.-ax*ax/(.5*rc*rc),0.)):SE*(1.4142*a-ax);}
float seg(vec2 q,vec2 a,vec2 b){vec2 u=q-a,v=b-a;return length(u-v*sat(dot(u,v)/dot(v,v)));}
float mark(vec2 q,int k){float d;
 if(k==0)d=min(abs(length(q-vec2(-.07,-.07))-.25)-.035,seg(q,vec2(.12,.12),vec2(.31,.31))-.035);
 else if(k==1){vec2 a=vec2(abs(q.x),q.y);d=max(abs(length(q-vec2(0.,-.06))-.17)-.035,q.y+.02);d=min(d,length(max(abs(q-vec2(0.,.13))-vec2(.17,.12),0.))-.06);d=max(d,-(length(q-vec2(0.,.13))-.05));}
 else if(k==2){d=seg(q,vec2(-.20,0.),vec2(.20,0.))-.035;vec2 a=vec2(abs(q.x),q.y);d=min(d,seg(a,vec2(.20,-.17),vec2(.20,.17))-.05);d=min(d,seg(a,vec2(.33,-.08),vec2(.33,.08))-.045);}
 else if(k==3){d=abs(length(q)-.29)-.032;d=min(d,length(q)-.12);}
 else if(k==4){d=max(length(q)-.30,-(length(q-vec2(.14,-.10))-.25));}
 else if(k==5){d=seg(q,vec2(-.22,.24),vec2(-.22,.04))-.055;d=min(d,seg(q,vec2(0.,.24),vec2(0.,-.10))-.055);d=min(d,seg(q,vec2(.22,.24),vec2(.22,-.24))-.055);}
 else{d=abs(length(q-vec2(-.11,0.))-.20)-.032;d=min(d,abs(length(q-vec2(.11,0.))-.20)-.032);}
 return d;}
// плитка в объёме: q — центр верха на экране, a — полусторона, b — размытие, lit — свет 0…1, k — знак (−1 без знака),
// lf — на сколько плитка поднята над своим местом (тень остаётся на месте)
void slab(inout vec3 c,vec2 p,vec2 q,float a,float b,float lit,int k,float dim,float lf){
 vec2 e=p-q;float H=.248*a*CE;
 if(abs(e.x)>1.5*a+2.*b+4.||e.y<-1.1*a-2.*b-4.||e.y>1.1*a+H+lf+2.*b+a*.4)return;
 float aa=.7/D,bb=max(b,aa);
 // тень на земле под местом плитки: мягкая, с подъёмом расплывается и бледнеет
 float sd=dtop(e-vec2(0.,H+lf+a*.03),a*1.02);c*=1.-(.55-.25*sat(lf/(a*.5)))*dim*(1.-smoothstep(-a*.1,a*.28+lf*.6+b*1.6,sd));
 vec2 w=e-vec2(0.,H*.5);w.y-=clamp(w.y,-H*.5,H*.5);
 float db=dtop(w,a),dt=dtop(e,a),al=1.-smoothstep(-bb,bb,db),tp=1.-smoothstep(-bb,bb,dt);
 if(al<=0.)return;
 float rc=.54*a,xr=sat(.5+.5*e.x/(.7071*rc)),t=sat((e.y-ybot(e.x,a))/max(H,1.));
 // покой: левая стенка темнее, правая и ближний угол светлее, к низу стенка гаснет
 vec3 wr=mix(WL,WR,xr)*mix(1.,.72,t);
 vec3 wl=mix(mix(H0,H1,smoothstep(0.,.45,t)),mix(H2,H3,smoothstep(.75,1.,t)),smoothstep(.45,.8,t));wl=mix(wl,mix(HL,HR,xr),.45);
 float l1=smoothstep(0.,.55,lit),l2=smoothstep(.35,1.,lit);
 vec3 wall=mix(wr,mix(H3*.55,wl,l2),l1);
 vec3 top=mix(TOP*mix(1.06,.94,sat(.5+.5*e.y/(a*SE*1.4))),mix(H2*.62,HT,l2),l1);
 // блик фаски по ближним рёбрам верха: ярче всего у ближнего угла, гаснет к боковым углам
 float bev=(1.-smoothstep(0.,1.6*aa+b,abs(dt+1.1*aa)))*smoothstep(-.1,.35,e.y/(a*SE))*exp(-abs(e.x)/(a*.75));
 top=mix(top,mix(BEV,vec3(1.),l2),bev*.9);
 // знак лежит на верхней грани: по ширине как есть, по глубине сжат камерой
 if(k>=0){vec2 gq=vec2(e.x,e.y/SE)/a;float g=mark(gq*.78,k)*a/.78*SE,gm=1.-smoothstep(-bb*.8,bb*.8,g);top=mix(top,INK,gm*smoothstep(.25,.9,lit));}
 vec3 col=mix(wall,top,tp);
 c=mix(c,col*mix(dim,1.,lit),al);}
void main(){${P}
 vec3 c=vec3(0.);vec2 m=(M.xy-R*.5)/R*M.z;
 // фон: сорок восемь плиток в глубине, от дальних к ближним (сетка 8 × 6, в каждой клетке одна, глубина вперемешку);
 // чем дальше, тем мельче, тусклее и сильнее размыта; ближние почти резкие
 for(int i=0;i<48;i++){float f=float(i),z=.08+.92*(f+.5)/48.;vec2 g=vec2(mod(f,8.),mod(floor(f/8.)+f*3.,6.));
  vec2 q=vec2((g.x+.5+(h11(f*3.1)-.5)*.9)/8.,(g.y+.5+(h11(f*5.7)-.5)*.9)/6.)*R*vec2(1.1,1.05)-R*.05;
  q+=vec2(sin(T*.11+f),cos(T*.13+f*1.7))*10.*(.4+z)-m*46.*(z*z);
  float a=mix(8.,58.,z*z);slab(c,p,q,a,mix(9.,.8,sqrt(z))*mix(.6,1.,R.x/1440.),0.,-1,mix(.4,.95,z),0.);}
 c*=calm(p,.20)*edge(p);
 // плитки запросов: без события — размытые, как фон; событие — резкая, поднимается над своей тенью и горит
 for(int k=0;k<7;k++){float on=0.;for(int i=0;i<${N};i++)if(int(E[i].x)==k&&E[i].w>0.)on=max(on,E[i].z*E[i].w);
  vec3 s=Q[k];float a=s.z*.78*mix(.97,1.04,on),lf=a*.44*on;vec2 q=s.xy*R+vec2(sin(T*.17+float(k)*2.),cos(T*.15+float(k)))*7.-m*30.*(1.+on)-vec2(0.,lf);
  float tm=calm(q,.20)*edge(q);slab(c,p,q,a,mix(9.,0.,smoothstep(0.,.9,on)),smoothstep(.15,1.,on)*tm,k,.8*tm,lf);}
 fin(c);}` };

  // 4 · Орбиты: слово — центр, кольца — места в выдаче; слово сменилось — точка с края уходит на ближнее кольцо
  IDEAS.orbit = { dur: 2.0, hold: .7, out: 1.6, max: 4.2e6, frag: HEAD + `
const float ST=34.;
#define WD smoothstep(500.,1000.,R.x)
#define K mix(.76,1.56,WD)
#define NN mix(4.4,2.9,WD)
#define R0 mix(250.,306.,WD)
vec2 at(float r,float a){vec2 d=vec2(cos(a),sin(a)),u=pow(abs(d)+1e-5,vec2(NN));return d*vec2(K,1.)*r*pow(u.x+u.y,-1./NN);}
float arc(float a,float b){float d=mod(a-b+3.14159,6.28318)-3.14159;return d;}
void main(){${P}
 vec2 c0=B.xy+vec2(0.,4.),q=p-c0;vec2 e=vec2(q.x/K,q.y);vec2 ue=pow(abs(e)+1e-3,vec2(NN));float r=pow(ue.x+ue.y,1./NN),an=atan(e.y,e.x);
 float pxr=length(vec2(dFdx(r),dFdy(r)))*D;vec3 c=vec3(0.);
 vec2 mp=p-M.xy;float ma=exp(-dot(mp,mp)/24000.)*M.z;
 float j=(r-R0)/ST,jr=max(floor(j+.5),0.);
 float rr=R0+jr*ST,dl=abs(r-rr)/pxr,fal=exp(-jr*.14);
 float ring=(1.-smoothstep(.25,1.05,dl))*step(-.5,j);
 c+=ring*mix(vec3(.22,.18,.36),vec3(.40,.31,.62),fal)*(.42+.4*fal+ma*1.3);
 float n=floor(18.+jr*5.),sp=(.050/(1.+jr*.22))*(mod(jr,2.)<.5?1.:-1.),u=(an+T*sp)/6.28318*n,iu=floor(u),hh=h21(vec2(iu,jr+3.));
 if(hh>.35&&j>-.5){float aa=(iu+.5+(hh-.5)*.6)/n*6.28318-T*sp;float d=length(q-at(rr,aa)),sz=1.1+1.5*h11(iu*3.+jr);c+=(1.-smoothstep(sz-.4,sz+.6,d))*mix(vec3(.46,.40,.66),L,ma)*(.45+.45*fal+.5*ma);}
 for(int i=0;i<${N};i++){if(E[i].w<=0.||(r<R0-70.&&E[i].z<.02))continue;float k=E[i].x,a0=k*2.399+.6,pr=E[i].z,v=E[i].w;
  float tr=0.,hd=1e5;vec2 pv=vec2(0.);
  for(int s=0;s<28;s++){float t=max(pr-float(s)*.0145*(1.+float(s)*.048),0.),rad=R0+ST*10.*(1.-t),ang=a0+t*2.5;vec2 w=at(rad,ang)-q;
   if(s==0)hd=length(w);else{vec2 ab=w-pv;float h=sat(-dot(pv,ab)/max(dot(ab,ab),1e-4));float d=length(pv+ab*h),fd=1.-float(s)/28.;tr=max(tr,fd*fd*(1.-smoothstep(.5*fd+.2,1.5*fd+.5,d)));tr+=.0095*fd*exp(-d/10.);}
   pv=w;}
  float run=smoothstep(.02,0.,1.-pr);
  c+=(W*(1.-smoothstep(3.,4.4,hd))+L*exp(-hd/13.)*.45+V*exp(-hd/60.)*.32)*v+mix(V,L,.6)*tr*v*1.15;
  float lead=a0+2.5+smoothstep(0.,1.,sat((E[i].y-1.35)/1.6))*2.6,da=abs(arc(an,lead));float g0=abs(r-R0)/pxr;
  c+=((1.-smoothstep(.5,1.5,g0))*L*1.1+V*exp(-g0/16.)*.20)*exp(-da*1.15)*v*smoothstep(1.2,1.8,E[i].y);}
 float ins=smoothstep(R0,R0-120.,r);c+=V*.035*ins;
 fin(c*mix(1.,calm(p,.5),.6)*edge(p));}` };

  // host — блок с position: relative; opt.box() — рамка текста в тех же единицах, что R; opt.size() — [ширина, высота, точек на единицу]
  function mount(host, name, opt) {
    var I = IDEAS[name], cv = host.ownerDocument.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return null; cv.setAttribute('aria-hidden', 'true'); cv.className = 'idea-canvas';
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(name + ': ' + gl.getShaderInfoLog(x)); return x; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, I.frag)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(name + ': ' + gl.getProgramInfoLog(pr));
    gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray());
    var U = {}; ['R', 'D', 'T', 'M', 'B', 'E'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k === 'E' ? 'E[0]' : k); });
    var ev = [], t = 40, last = 0, raf = 0, sz = [1, 1, 1], bx = [0, 0, 1, 1], mx = [0, 0], mt = [0, 0], ms = 0, mg = 0, dead = false, still = matchMedia('(prefers-reduced-motion: reduce)').matches, buf = new Float32Array(N * 4);
    function measure() { var s = opt.size(); s[2] = Math.min(s[2], Math.sqrt((I.max || 5.4e6) / (s[0] * s[1]))); sz = s; var w = Math.round(s[0] * s[2]), h = Math.round(s[1] * s[2]); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } bx = opt.box(); }
    function draw() {
      buf.fill(0);
      ev.forEach(function (e, i) { var a = t - e.t, o = (a - I.dur - I.hold) / I.out; buf[i * 4] = e.k; buf[i * 4 + 1] = a; buf[i * 4 + 2] = ENTER(a / I.dur); buf[i * 4 + 3] = (1 - SOFT(o)) * Math.min(1, a / 0.12); });
      gl.uniform2f(U.R, sz[0], sz[1]); gl.uniform1f(U.D, sz[2]); gl.uniform1f(U.T, t); gl.uniform3f(U.M, mx[0], mx[1], ms); gl.uniform4f(U.B, bx[0], bx[1], bx[2], bx[3]); gl.uniform4fv(U.E, buf); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function frame(now) {
      raf = 0; if (dead) return; var dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016; last = now; step(dt); draw(); raf = requestAnimationFrame(frame);
    }
    function step(dt) { t += dt; var k = 1 - Math.exp(-dt * 9), g = 1 - Math.exp(-dt * (mg ? 5 : 2.6)); mx[0] += (mt[0] - mx[0]) * k; mx[1] += (mt[1] - mx[1]) * k; ms += (mg - ms) * g; ev = ev.filter(function (e) { return t - e.t < I.dur + I.hold + I.out; }); }
    host.insertBefore(cv, host.firstChild); measure();
    return {
      cv: cv, name: name, measure: measure, idea: I,
      word: function (k) { ev.push({ k: k, t: t }); if (ev.length > N) ev.shift(); if (still) { t += I.dur + 0.2; draw(); } },
      mouse: function (x, y) { if (!mg && ms < 0.02) { mx = [x, y]; } mt = [x, y]; mg = 1; }, leave: function () { mg = 0; },
      play: function () { if (!raf && !still && !dead) { last = 0; raf = requestAnimationFrame(frame); } else if (still) draw(); }, pause: function () { cancelAnimationFrame(raf); raf = 0; }, running: function () { return !!raf; },
      tick: function (dt) { step(dt); draw(); },
      kill: function () { dead = true; cancelAnimationFrame(raf); cv.remove(); var l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); }
    };
  }
  // набросок в первом экране самой главной: вместо шаров в .hero-ink, следит за словом заголовка (его меняет E05),
  // за мышью, за видимостью; без WebGL2 вернёт null — тогда остаются шары
  var WORDS = ['your keyword', 'vpn', 'fitness', 'photo editor', 'meditation', 'budget planner', 'language learning'];
  function hero(name) {
    var sec = document.querySelector('[data-lm-page="home"] .hero-ink'); if (!sec || !IDEAS[name]) return null;
    function rect(e) { var a = e.getBoundingClientRect(), s = sec.getBoundingClientRect(); return { x: a.left - s.left, y: a.top - s.top, w: a.width, h: a.height }; }
    // холст — до верха экрана платформы и ещё 110 px под ним: дальше фон страницы
    function size() { var shot = sec.querySelector('.hero-screen'), b = shot ? rect(shot).y : 790; return [Math.round(sec.clientWidth), Math.round(b + 110), Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2))]; }
    // коробка текста: центр и половины размеров — под ней наброски гасят себя, чтобы текст читался
    function box() { var h = rect(sec.querySelector('h1')), u = rect(sec.querySelector('.hero-in ul') || sec.querySelector('h1')); return [h.x + h.w / 2, (h.y + u.y + u.h) / 2, Math.min(h.w / 2, 408), (u.y + u.h - h.y) / 2]; }
    var st; try { st = mount(sec, name, { size: size, box: box }); } catch (e) { console.error(name, e); return null; }
    if (!st) return null;
    st.cv.classList.add('rfIdea'); st.cv.style.height = size()[1] + 'px';
    var kw = sec.querySelector('h1 span.relative.block'), last = '';
    function word() {
      if (!kw) return; var w = [].slice.call(kw.querySelectorAll('.rfK__w')).pop(), t = w ? w.textContent.trim() : '';
      if (!t) { var o = [].filter.call(kw.querySelectorAll('span'), function (s) { return s.style.opacity === '1'; })[0]; t = o ? o.textContent.trim() : ''; }
      var i = WORDS.indexOf(t); if (i >= 0 && t !== last) { last = t; st.word(i); }
    }
    var mo = kw ? new MutationObserver(word) : null; if (mo) mo.observe(kw, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    var mv = function (e) { if (e.pointerType === 'touch') return; var r = sec.getBoundingClientRect(); st.mouse(e.clientX - r.left, e.clientY - r.top); };
    var lv = function () { st.leave(); };
    window.addEventListener('pointermove', mv, { passive: true }); document.documentElement.addEventListener('mouseleave', lv);
    var ro = new ResizeObserver(function () { st.measure(); st.cv.style.height = size()[1] + 'px'; }); ro.observe(sec);
    var seen = true; function vis() { if (seen && !document.hidden) st.play(); else st.pause(); }
    var io = new IntersectionObserver(function (x) { seen = x[0].isIntersecting; vis(); }); io.observe(st.cv);
    document.addEventListener('visibilitychange', vis);
    word(); vis();
    return { st: st, kill: function () {
      if (mo) mo.disconnect(); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', mv);
      document.documentElement.removeEventListener('mouseleave', lv); document.removeEventListener('visibilitychange', vis); st.kill(); } };
  }

  window.Ideas = { mount: mount, hero: hero, list: Object.keys(IDEAS), ENTER: ENTER };
})();
