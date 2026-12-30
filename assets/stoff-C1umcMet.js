import{E as e,Gn as t,Jn as n,Or as r,Rn as i,Tt as a,Ut as o,cr as s,f as c,hr as l,ht as u,mt as d,nn as f,qn as p,v as m,wr as h}from"./three.core-CYhj1DEn.js";import{d as g,f as _,i as v,l as y,s as b,u as x}from"./stimmung-CRwutri7.js";var S=`
float h1(float n) { return fract(sin(n * 91.345 + 4.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 h22(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float rausch(vec2 p, float w) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(mod(i, w)), h2(mod(i + vec2(1., 0.), w)), f.x), mix(h2(mod(i + vec2(0., 1.), w)), h2(mod(i + vec2(1., 1.), w)), f.x), f.y); }
float wolke(vec2 p, float w) { return rausch(p, w) * .55 + rausch(p * 2., w * 2.) * .3 + rausch(p * 4., w * 4.) * .15; }`,C=`
vec4 farbe(vec2 uv) { vec2 p = uv * vec2(8., 9.); float z = floor(p.y), n = 5. + floor(h1(z + 3.) * 3.), x = uv.x * n + h1(z) * n, i = floor(x), f = x - i;
  float l = (h1(mod(i, n) + z * 17.) - .5) * .34, re = (h1(mod(i + 1., n) + z * 17.) - .5) * .34; if (f < l) i -= 1.; else if (f > 1. + re) i += 1.;
  float id = mod(i, n) + z * 17., a = (h1(id) - .5) * .34, b = 1. + (h1(mod(i + 1., n) + z * 17.) - .5) * .34; f = x - i;
  float wx = 8. / n, wob = (rausch(uv * 32., 32.) - .5) * .11; vec2 q = vec2(f - (a + b) * .5, p.y - z - .5), hb = vec2((b - a) * .5 * wx, .5); q.x *= wx; q += wob; hb -= .04;
  float rr = .17, d = length(max(abs(q) - hb + rr, 0.)) - rr, t = h1(id + 5.); vec3 c = mix(vec3(.50), vec3(.74, .72, .70), t); c = mix(c, vec3(.46, .46, .58), step(.78, h1(id + 9.)));
  c *= mix(1., .88, step(.6, rausch(uv * 24. + id, 999.))); c = mix(c, c * 1.28 + .03, step(hb.y - .15, q.y) * step(d, -.03)); c = mix(c, c * .74, step(hb.y - .13, -q.y));
  if (h1(id + 21.) > .8) { float r = abs(q.x + (rausch(vec2(q.y * 5. + id, id), 999.) - .5) * .5); c = mix(c, c * .4, step(r, .018) * step(-.1, q.y)); }
  float innen = smoothstep(.012, -.012, d); return vec4(mix(vec3(.16, .15, .22), c, innen), innen * .4 * t); }`,w=(e,t)=>`
vec4 farbe(vec2 uv) { float N = ${e.toFixed(1)}, E = ${t.toFixed(2)}; vec2 p = uv * N, i = floor(p), f = p - i, mr, mi; float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)), o = h22(mod(i + g, N)) * E + (1. - E) * .5; o.x += mod(mod(i.y + g.y, N), 2.) * .5 * step(E, .4); vec2 r = g + o - f; float d = dot(r, r); if (d < d1) { d1 = d; mr = r; mi = mod(i + g, N); } }
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 g = vec2(float(x), float(y)), o = h22(mod(i + g, N)) * E + (1. - E) * .5; o.x += mod(mod(i.y + g.y, N), 2.) * .5 * step(E, .4); vec2 r = g + o - f; if (dot(r - mr, r - mr) > 1e-4) d2 = min(d2, dot(.5 * (mr + r), normalize(r - mr))); }
  float id = h2(mi + .3); d2 += (rausch(uv * 40., 40.) - .5) * .05; vec3 c = mix(vec3(.50, .48, .54), vec3(.78, .73, .68), id); c = mix(c, vec3(.44, .42, .56), step(.75, h2(mi + 4.)));
  c *= mix(1., .88, step(.6, rausch(uv * 27., 27.))); vec2 zu = normalize(mr + 1e-4); float kante = smoothstep(.17, .14, d2); c = mix(c, c * 1.24 + .03, kante * step(.35, zu.y)); c = mix(c, c * .72, kante * step(.35, -zu.y));
  float innen = smoothstep(.028, .044, d2); return vec4(mix(vec3(.17, .15, .22), c, innen), innen * (.35 + .65 * step(.45, id)) * (.5 + .5 * step(.35, zu.y))); }`,T=`
vec4 farbe(vec2 uv) { float n = 6., i = floor(uv.x * n), f = fract(uv.x * n), y = uv.y + h1(i) * 1., t = h1(i + 7.); vec3 c = mix(vec3(.42, .33, .28), vec3(.72, .58, .46), t);
  float m = rausch(vec2(uv.x * n * 5., uv.y * 4. + i * 3.), 999.); c *= mix(1., .78, step(.6, m)); c *= mix(1., .7, step(abs(fract(uv.x * n * 3. + (rausch(vec2(i, uv.y * 6.), 999.) - .5) * .9) - .5), .06));
  float q = min(min(f, 1. - f) / n, abs(fract(y * 1.) - .5) < .0 ? 1. : min(fract(y), 1. - fract(y))); c = mix(c, c * 1.25, step(q, .022)); return vec4(mix(vec3(.10, .07, .09), c, smoothstep(.006, .011, q)), .12); }`,E=`
vec4 farbe(vec2 uv) { float a = wolke(uv * vec2(5., 7.), 5.), b = wolke(uv * vec2(11., 13.) + 3., 11.); float s = floor(clamp(a * 1.5 - .2, 0., .999) * 4.) / 4.; vec3 c = mix(vec3(.38, .37, .44), vec3(.78, .75, .74), s); c *= mix(1., .82, step(.58, b));
  float r = abs(a - .5); c = mix(c * .45, c, smoothstep(.004, .012, r)); return vec4(c, .2 * step(.5, b)); }`,D=`
vec4 farbe(vec2 uv) { vec2 p = uv * vec2(9., 10.); float z = floor(p.y); p.x += mod(z, 2.) * .5; float i = mod(floor(p.x), 9.), f = fract(p.x), v = fract(p.y), t = h2(vec2(i, z)); float bog = .16 * (1. - pow(abs(f - .5) * 2., 2.)); float d = min(min(f, 1. - f) * .9, v - .16 + bog);
  vec3 c = mix(vec3(.42), vec3(.82), t); c *= .74 + .4 * step(.55, 1. - v); c = mix(c, c * 1.25, step(d, .13) * step(.07, d)); return vec4(mix(vec3(.12, .11, .16), c, smoothstep(.02, .055, d)), .35 * t); }`,O=`
vec4 farbe(vec2 uv) { vec3 c = mix(vec3(.20, .035, .30), vec3(.10, .015, .17), step(.5, fract(uv.x * 3. + .25))); vec3 gold = vec3(.95, .60, .16); vec2 q = (uv - vec2(.5, .60)) * vec2(1., 3.5); float x = abs(q.x), zeichen = step(x, .17) * step(abs(q.y + .06), .26); zeichen = max(zeichen, step(x, .25) * step(abs(q.y - .25), .06)); zeichen = max(zeichen, step(x, .25) * step(abs(q.y - .36), .06) * (step(x, .05) + step(.15, x))); zeichen *= 1. - step(x, .065) * step(q.y, -.10); zeichen *= 1. - step(x, .035) * step(abs(q.y - .10), .055); zeichen = max(zeichen, step(x, .30) * step(abs(q.y + .42), .035)); zeichen = max(zeichen, step(abs(uv.y - .27 - .035 * abs(uv.x - .5) * 2.), .008) * step(x, .30)); zeichen = max(zeichen, step(.43, abs(uv.x - .5)) * step(abs(uv.x - .5), .465)); zeichen = max(zeichen, step(abs(uv.y - .955), .012));
  float spitze = .10 * abs(fract(uv.x * 2.) - .5) * 2.; zeichen = max(zeichen, step(abs(uv.y - spitze - .03), .009)); c = mix(c, gold, zeichen); c *= step(spitze + .012, uv.y) * .8 + .2; return vec4(c, .1); }`,k=`
vec4 farbe(vec2 uv) { float a = wolke(uv * 6., 6.); return vec4(vec3(.72 + .12 * step(.5, a) - .10 * step(.62, wolke(uv * 9. + 4., 9.))), .25); }`,A=`
vec4 farbe(vec2 uv) { float a = wolke(uv * vec2(5., 9.), 5.), b = wolke(uv * vec2(17., 23.) + 3., 17.), c = wolke(uv * 48., 48.); float h = a * .5 + b * .32 + c * .18; return vec4(vec3(.20 + .95 * h * h * 1.5) * vec3(.96, .97, 1.05), smoothstep(.45, .7, b) * .6); }`,j=`
vec4 farbe(vec2 uv) { float a = wolke(uv * 6., 6.), b = wolke(uv * 30., 30.); return vec4(vec3(.42 + .45 * a * (.6 + .7 * b)), .35 * b); }`,M=1024;function N(e,t,r,i={}){let s=new o(2,2),l=new n({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vQ; void main() { vQ = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vQ; ${S} ${r} void main() { gl_FragColor = clamp(farbe(vQ), 0., 1.); }`}),u=new p;u.add(new a(s,l));let d=e.getRenderTarget(),f=new Uint8Array(t.width*t.height*4);e.setRenderTarget(t);for(let n=0;n<4;n++){e.render(u,new c),e.readRenderTargetPixels(t,0,0,t.width,t.height,f);let r=0;for(let e=0;e<f.length;e+=4004)r+=f[e]+f[e+1]+f[e+2];if(r>3e3)break;console.warn(`Gemaltes Bild war schwarz, Versuch`,n+1)}return e.setRenderTarget(d),s.dispose(),l.dispose(),f}var P=`
uniform sampler2D uF, uN, uR; uniform float uRelief, uNass;
vec4 farbe(vec2 uv) { vec3 c = texture2D(uF, uv).rgb, n = texture2D(uN, uv).xyz * 2. - 1.; float rau = texture2D(uR, uv).g; n.xy *= uRelief; n = normalize(n);
  float von = max(dot(n, normalize(vec3(.12, .8, .6))), 0.); c *= .30 + 1.05 * von; float g = pow(max(dot(n, normalize(vec3(.0, .62, .78))), 0.), 14.); return vec4(c, g * mix(1.25, .3, rau) * uNass); }`;async function F(n,a){let o=new Uint8Array(M*M*4*8),c=new r(M,M,{depthBuffer:!1}),p=(e,t)=>o.set(t,e*M*M*4);if(a===`gemalt`)[C,w(8,.72),w(5,.3),T,E,D,O,k].forEach((e,t)=>p(t,N(n,c,e)));else{let e=new s,t=async t=>{let n=await e.loadAsync(`./modelle/${t}.webp`);return n.wrapS=n.wrapT=i,n},r=async(e,r,i,a)=>{let[o,s,l]=await Promise.all([t(`${r}_f`),t(`${r}_n`),t(`${r}_r`)]);p(e,N(n,c,P,{uF:{value:o},uN:{value:s},uR:{value:l},uRelief:{value:i},uNass:{value:a}}));for(let e of[o,s,l])e.dispose()};await r(0,`maerchenbuch/mauer`,1.5,.5),await r(1,`maerchenbuch/pflaster`,1.7,1),await r(2,`goldstunde/quader`,1.3,.6),await r(3,`maerchenbuch/holz`,1.4,.25),p(4,N(n,c,A)),p(5,N(n,c,D)),p(6,N(n,c,O)),p(7,N(n,c,j))}c.dispose();let m=new e(o,M,M,8);return m.format=f,m.type=l,m.colorSpace=t,m.wrapS=m.wrapT=i,m.minFilter=u,m.magFilter=d,m.generateMipmaps=!0,m.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),m.needsUpdate=!0,m}var I=b(),L=I?g(I):`
uniform vec3 uNebel, uNebelSonne, uSonne; uniform float uDichte;
vec3 dunst(vec3 c, vec3 weg, float draussen) { float d = length(weg), f = 1. - exp(-pow(d * uDichte, 1.35) * draussen); return mix(c, mix(uNebel, uNebelSonne, pow(max(dot(weg / d, uSonne), 0.), 7.)), f); }`,R=`vec3 ton(vec3 c) { return 1. - exp(-c); }`,z=e=>new h(...e),B=(e,t)=>{let n={value:0};return{uNebel:{value:z(e.nebel)},uNebelSonne:{value:z(e.nebelSonne)},uSonne:{value:t},uDichte:{value:e.dichte},uZeit:n,uHell:{value:e.helligkeit},...I&&{uNebelzeit:n},...e.stimmung?.horror&&{uKorn:{value:_()}}}};function V(e,t,r,i){return new n({defines:{...e.stufen?{STUFEN:1,RAUMREST:`.05`}:{RAUMREST:`.17`},...t.uWeich?{WEICH:1}:{},...e.stimmung?{STIMMUNG:1,RAUMREST:e.stimmung.raumrest}:{},...e.stimmung?.horror?{BELAG:e.stimmung.horror.belag}:{}},uniforms:{...t,...e.stimmung&&y(e.stimmung,t),...e.stimmung?.horror&&{uPuls:t.uZeit},uBilder:{value:r},uKarte:{value:i},uMond:{value:z(e.mond)},uHimmel:{value:z(e.himmel)},uBoden:{value:z(e.boden)},uFeuer:{value:z(e.feuer)},uFluch:{value:z(e.fluch)},uGlanz:{value:e.glanz},uDunkel:{value:e.dunkel},uLinie:{value:e.linie},uLinienfarbe:{value:new m(e.linienfarbe)}},vertexShader:`attribute vec2 aKarte; attribute vec4 aLicht, aFarbe, aKante; varying vec3 vP, vN, vUv3; varying vec2 vKarte; varying vec4 vLicht, vFarbe, vKante;
      attribute float aBild;
      void main() { vP = position; vN = normal / 127.; vUv3 = vec3(uv, aBild); vKarte = aKarte; vLicht = aLicht; vFarbe = aFarbe; vKante = aKante; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`precision highp sampler2DArray; uniform sampler2DArray uBilder; uniform sampler2D uKarte; uniform vec3 uMond, uHimmel, uBoden, uFeuer, uFluch, uLinienfarbe; uniform float uGlanz, uLinie, uHell, uDunkel; varying vec3 vP, vN, vUv3; varying vec2 vKarte; varying vec4 vLicht, vFarbe, vKante; ${L} ${R}
      #ifdef STIMMUNG
        ${v}
      #endif
      #ifdef BELAG
        uniform float uPuls; ${e.stimmung?.horror?S+x:``}
      #endif
      #ifdef WEICH
        uniform vec4 uWeich; uniform float uWeichAb;
      #endif
      float stufe(float x, float n) { x *= n; float i = floor(x), f = x - i, b = clamp(fwidth(x) * .8, .02, .5); return (i + smoothstep(.5 - b, .5 + b, f)) / n; }
      void main() {
        vec4 t = texture(uBilder, vUv3), l = texture2D(uKarte, vKarte) + vLicht; vec3 n = normalize(vN), weg = vP - cameraPosition, v = normalize(weg); float zurSonne = max(dot(n, uSonne), 0.), draussen = smoothstep(.12, .45, l.y), himmel = l.y, mond = l.x, feuer = l.z, fluch = l.w;
        vec3 flaeche = t.rgb * vFarbe.rgb, eigen = vFarbe.rgb, fluchton = uFluch;
        #ifdef STIMMUNG
          // Auf dem Platz der Infizierten vor dem Tor nimmt alles Lila ihre Farbe an, sonst die der Stimmung
          float lager = amLager(vP.xz); fluchton = mix(uFluch, uMonsterlicht, lager); eigen = mix(umton(eigen, uSchein), feindton(eigen), lager); flaeche = mix(umtuch(flaeche, uTuchton), umtuch(flaeche, uMonster * .4), lager);
        #endif
        #ifdef BELAG
          vec3 klebt = vec3(0.); belag(vP, n, length(weg), lager, flaeche, eigen, t.a, klebt);
        #endif
        #ifdef STUFEN
          float sicht = mond / max(zurSonne, .06); mond = zurSonne * smoothstep(.44, .56, sicht); himmel = mix(himmel, stufe(himmel, 5.), .7); feuer = mix(feuer, stufe(feuer, 6.), .8); fluch = mix(fluch, stufe(fluch, 6.), .8);
        #endif
        #ifdef WEICH
          // Königsgruft: Das Licht fällt durch die eingestürzte Decke. Zum Rand der Öffnung hin läuft es aus, sonst endet es auf der Wand gegenüber wie abgeschnitten
          if (vP.z > uWeichAb) mond *= smoothstep(0., 9., min(vP.x - uWeich.x, uWeich.y - vP.x)) * smoothstep(0., 3.5, uWeich.z - vP.z - uSonne.z * (uWeich.w - vP.y) / uSonne.y);
        #endif
        feuer *= feuer * 4. * mix(1., mix(smoothstep(.34, 1., l.z) * .95, 1., draussen), uDunkel); fluch *= fluch * 4. * mix(1., mix(.35, 1., draussen), uDunkel); himmel *= mix(1., mix(.05, 1., draussen), uDunkel); /* Auch im dunkelsten Raum ahnt man Wände und Weg */ himmel = max(himmel, RAUMREST * uDunkel); vec3 oben = mix(uBoden, uHimmel, n.y * .5 + .5) * (.75 + .25 * n.z * -sign(uSonne.z) + .3 * abs(n.x));
        vec3 licht = uMond * mond + oben * himmel * 1.6 + uFeuer * feuer * .5 + fluchton * fluch * .5; vec3 c = flaeche * licht;
        // Nasser Glanz zur Finsternis hin, ohne Lampe gerechnet
        vec3 r = reflect(v, n); float s = pow(max(dot(r, normalize(vec3(uSonne.x, uSonne.y * .55, uSonne.z))), 0.), 9.) * t.a * uGlanz * step(.5, n.y); c += s * (fluchton * (.16 * draussen + fluch * .5) + uMond * mond * .9) + t.a * uGlanz * step(.5, n.y) * uFeuer * feuer * .10;
        c += t.rgb * eigen * vFarbe.a * 2.2;
        ${e.stimmung?.laterne?`/* Kleiner Lichtkreis um den Helden, in Stufen */ { float nah = smoothstep(11., 1.5, length(weg)); c += flaeche * vec3(${e.stimmung.laterne.join(`, `)}) * mix(nah, stufe(nah, 4.), .7) * (.55 + .45 * abs(dot(n, v))); }`:``}
        #ifdef BELAG
          c += klebt;
        #endif
        float d = min(min(vKante.x, vKante.y), min(vKante.z, vKante.w)), weit = length(weg), dick = clamp(weit * .0030, .010, .075) * uLinie, px = fwidth(d) + 1e-4; if (d < 2.) c = mix(mix(c, uLinienfarbe, .92), c, smoothstep(dick - px, dick + px * .5, d));
        gl_FragColor = vec4(ton(dunst(c, weg, draussen) * uHell), 1.);
        #include <colorspace_fragment>
      }`})}var H=(e,t)=>new n({side:1,uniforms:{...t,uLinie:{value:e.linie},uLinienfarbe:{value:new m(e.linienfarbe)}},vertexShader:`attribute vec3 aRaus; uniform float uLinie; varying vec3 vP; void main() { float d = length(position - cameraPosition); vP = position + aRaus * uLinie * clamp(d * .11, .5, 2.4); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`uniform vec3 uLinienfarbe; uniform float uHell; varying vec3 vP; ${L} ${R} void main() { gl_FragColor = vec4(ton(dunst(uLinienfarbe, vP - cameraPosition, 1.) * uHell), 1.);
#include <colorspace_fragment>
}`});export{B as a,H as i,R as n,S as o,V as r,F as s,L as t};