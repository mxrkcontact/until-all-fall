import{t as e}from"./kraft-werte-BmayqgA7.js";import{$n as t,D as n,Jn as r,Rt as i,Tr as a,W as o,er as s,lr as c,o as l,v as u,wr as d,wt as f}from"./three.core-CYhj1DEn.js";import{E as p,a as m,c as h,d as g,f as _,h as ee,m as te,n as v,o as ne,r as y,s as re,t as b,u as x}from"./rabe-regung-CAx53rOO.js";import{a as S,d as C,n as ie,o as w,r as T,s as E,t as D,u as O}from"./bau-DmNrBzMR.js";import{i as k,o as A}from"./form-CWHT7EqL.js";import{_ as j,v as M}from"./begleiter-teile-oOypO7np.js";import{c as N,i as ae,l as oe,o as P,s as se}from"./stimmung-CRwutri7.js";import{n as ce,t as F}from"./stoff-C1umcMet.js";var I={rumpf:0,kopf:1,armL:2,armR:3,beinL:4,knieL:5,beinR:6,knieR:7},L=[[0,.74,0],[0,1.36,.09],[.22,1.29,0],[-.22,1.29,0],[.11,.74,0],[.13,.4,.07],[-.11,.74,0],[-.13,.4,.07]],R=[-1,0,0,0,-1,4,-1,6];function z(){let e=new o,n=L.map(()=>new l);return n.forEach((t,r)=>{let i=R[r];t.position.set(...L[r]),i>=0?(t.position.sub(new d(...L[i])),n[i].add(t)):e.add(t)}),e.updateMatrixWorld(!0),{wurzel:e,knochen:n,skelett:new t(n)}}function B(e){let t=new D(e?407:401),n=e?0xd9c9a0:9405809,r=e?0xa8895c:6182214,a=w(n),o=w(r),s=E(e?0xff3c14:0xa050ff),l=w(e?0xf6ecce:0xc9bd9c),u=e?1.35:1,d=e?1.3:1.08,f=I.rumpf,p=(e,n,r,i=a)=>{t.hart(A(e,n.map(e=>e*u),5,1),i,r)};p([[0,.74,-.02],[0,.95,-.08],[0,1.18,-.06],[0,1.36,.07]],[.042,.03,.03,.028],f);for(let e=0;e<5;e++)t.hart(j([0,.84+e*.1,-.075+Math.max(0,e-2)*.03],[0,.88+e*.1,-.19+Math.max(0,e-2)*.03],.034*u,4),o,f);for(let e=0;e<4;e++)for(let t of[1,-1]){let n=1.23-e*.082,r=.165-Math.abs(e-1)*.016,i=t>0&&e===2||t<0&&e===3;p([[0,n+.03,-.055],[t*r,n,0],...i?[]:[[t*r*.55,n-.05,.13]]],[.016,.018,.009],f,e%2?o:a)}p([[-.21,1.3,0],[0,1.27,.12],[.21,1.3,0]],[.02,.022,.02],f),t.hart(new c(.1,.034*u,4,8),a,f,M([0,.74,0],[1.1,0,0],[1.25,.85,1])).hart(new i(.06,0),s,f,M([0,1.08,.02],[0,0,0],[.8,1.5,.8]));let m=e?4985888:1972002;for(let[e,n,r]of[[.1,.11,.42],[-.1,.13,.36]])for(let i of[1,-1])t.hart(k(3,2,(t,a)=>{let o=i*(e>0?1:-1)>0?t:1-t;return[(o-.5)*2*n*(1+a*.3),.75-a*(.75-r)*(.72+.28*(Math.round(o*3)*2%3)),e*(1+a*.35)+i*.006]}),ie(m),f);for(let e=0;e<6;e++){let n=(e/5-.5)*3.6;t.karte([Math.sin(n)*.12,1.33,-.02-Math.cos(n)*.06],[Math.sin(n)*.8,-.75,-Math.cos(n)*.5],[Math.cos(n),0,Math.sin(n)],[Math.sin(n),.4,-Math.cos(n)],.2+e%2*.05,.13,C(m),[f],[1])}let h=(e,t,n,r=1)=>O([e*d,1.36+t*d,.09+n*d],r),g=I.kopf,_=(e,t,n,r)=>({a:e,b:t,r0:n*d,r1:r*d,f:460042,an:g,loch:!0,k:.006});t.haut([{a:h(0,.14,0),b:h(0,.13,.08),r0:.1*d,r1:.09*d,f:n,an:g},{a:h(-.05,.075,.125),b:h(.05,.075,.125),r0:.03*d,r1:.03*d,f:n,an:g},{a:h(0,.06,.11),b:h(0,.015,.14),r0:.046*d,r1:.036*d,f:n,an:g},_(h(.042,.105,.185),h(.036,.1,.12),.037,.026),_(h(-.042,.1,.185),h(-.036,.1,.12),.031,.024),_(h(0,.052,.19),h(0,.05,.14),.016,.01)],.03*d,C(0),{k:.025});for(let e of[1,-1])t.hart(new i(.019*d,0),s,g,M(h(.038,.103,.138,e),[0,0,.4*e],[1.3,.8,.8]));p([h(.06,.03,.05),h(.055,-.05,.08),h(.01,-.085,.17),h(-.05,-.04,.09),h(-.062,.02,.05)],[.012,.018,.022,.017,.012],g,o);for(let e=0;e<6;e++){let n=(e-2.5)*.017;t.hart(j(h(n,-.002,.163-Math.abs(n)*.5),h(n,-.045-e%2*.014,.172-Math.abs(n)*.5),.011*d,3),l,g),e%2&&t.hart(j(h(n+.01,-.068,.163-Math.abs(n)*.6),h(n+.01,-.02,.17-Math.abs(n)*.6),.011*d,3),l,g)}t.hart(A([h(.02,.24,.04),h(.045,.2,.1),h(.035,.165,.13)],[.004,.011,.003],3,1),C(460042),g);for(let e of[1,-1]){let n=e>0?I.armL:I.armR,r=(t,n,r)=>O([t,n,r],e);if(p([r(.22,1.29,0),r(.27,.99,-.04)],[.032,.022],n),t.hart(new i(.04*u,0),o,n,M(r(.27,.98,-.04))),p([r(.27,.98,-.04),r(.25,.84,.24)],[.024,.019],n),e<0)t.hart(new i(.05*u,0),o,n,M(r(.25,.83,.27))).hart(j(r(.25,.8,.2),r(.25,1.28,.72),.05*u,4,.42),l,n).hart(j(r(.25,.97,.375),r(.25,.95,.56),.045,3,.5),l,n);else for(let e of[-1,0,1]){let i=r(.25+e*.034,.82,.27),a=r(.25+e*.062,.82,.4);p([i,a],[.014,.012],n),t.hart(j(a,r(.25+e*.05,.7,.47),.016*u,3),l,n)}let a=e>0?I.beinL:I.beinR,s=a+1;p([r(.11,.74,0),r(.13,.41,.07)],[.038,.026],a),t.hart(new i(.046*u,0),o,s,M(r(.13,.4,.07))),p([r(.13,.4,.07),r(.13,.06,-.02)],[.028,.02],s),t.hart(new i(.045*u,0),o,s,M(r(.13,.05,-.01),[0,0,0],[.8,.8,1.2]));for(let e of[-1,0,1])t.hart(j(r(.13+e*.012,.045,0),r(.13+e*.05,.012,.18),.024*u,3),o,s)}return T(t,e,{nah:e?1050:1250,fern:e?380:420,umriss:[300,90],dick:.013,bleibt:e=>e.y>1.36&&e.z>.2})}var V=e=>{let t=new u(e);return new d(t.r,t.g,t.b)},H={lila:{rand:V(0xf04dff),tief:V(9048280),kante:V(721426),kern:V(0xffc24a),schein:V(0xff2a08)},rot:{rand:V(0xff3a1c),tief:V(0xb00010),kante:V(1048833),kern:V(0xfff0a0),schein:V(0xff5a08)}},U={rand:{value:new d},tief:{value:new d},kante:{value:new d},kern:{value:new d},schein:{value:new d},dick:{value:2.2}};function W(e){if(e)for(let t of[`rand`,`tief`,`kante`,`kern`,`schein`])U[t].value.copy(V(e[t]))}{let e=H[typeof location<`u`&&new URLSearchParams(location.search).get(`schimmer`)===`rot`?`rot`:`lila`];for(let t of Object.keys(e))U[t].value.copy(e[t])}var G=e=>new d(...e),le=`
uniform sampler2D uBild, uNormal, uWerte; uniform vec3 uTon, uTuch, uMond, uHimmel, uBoden, uFeuer, uFluch, uLinienfarbe, uAder; uniform float uEcht, uHell, uZeit; uniform vec4 uLicht;
varying vec3 vN, vW, vOrt; varying vec2 vUv2; varying vec4 vFarbe; varying float vArt;
const vec3 K = vec3(.42, .50, .757), W = vec3(-.782, .12, .61);
float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float r3(vec3 p) { vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1., 0., 0.)), f.x), mix(h(i + vec3(0., 1., 0.)), h(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(h(i + vec3(0., 0., 1.)), h(i + vec3(1., 0., 1.)), f.x), mix(h(i + vec3(0., 1., 1.)), h(i + vec3(1.)), f.x), f.y), f.z); }
${F} ${ce}`,ue=`
void main() {
  vec3 weg = vW - cameraPosition, v = normalize(-weg), n = normalize(vN) * (gl_FrontFacing ? 1. : -1.), c = vFarbe.rgb; float weit = length(weg), metall = 0., draussen = smoothstep(.12, .45, uLicht.y);
  if (vArt > 2.5 && vArt < 3.5) { gl_FragColor = vec4(ton(dunst(c * 3.2, weg, draussen * .5)), 1.);
    #include <colorspace_fragment>
    return; }
  float a = r3(vOrt * 9.), b = r3(vOrt * 43.);
  if (vArt < .5) {
    vec3 t = texture2D(uBild, vUv2).rgb; float hell = dot(t, vec3(.3, .59, .11)); metall = smoothstep(.25, .6, texture2D(uWerte, vUv2).b);
    c = mix(vec3(hell), t, uEcht) * uTon * 1.5;
    #ifdef TUCH
      c = mix(uTuch * (.3 + hell * 2.4), c, metall);
    #endif
    // Unebenheiten aus dem Bild des Modells, ohne eigene Richtungen je Punkt
    if (weit < 14.) { vec3 q = texture2D(uNormal, vUv2).xyz * 2. - 1., dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv2), uy = dFdy(vUv2); vec3 T = dx * uy.y - dy * ux.y, B = dy * ux.x - dx * uy.x; float s = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); n = normalize(T * s * q.x + B * s * q.y + n * max(q.z, .3)); }
    #ifdef VERFLUCHT
      metall *= .5;
    #endif
  } else if (vArt < 1.5) { metall = 1.; c *= .72 + .22 * a + .25 * (b - .5); n = normalize(n + (b - .5) * .16); }
  else if (vArt < 2.5) { c *= .55 + .6 * a + .3 * (b - .5); }
  else c *= .5 + .7 * a;
  c *= mix(mix(.5, .72, metall), 1.05, smoothstep(.2, .65, a * .6 + b * .4)) * mix(.45, 1., smoothstep(-.05, .6, vOrt.y));
  float bl = smoothstep(BLUT, BLUT + .05, r3(vOrt * 4.3 + 21.) * .65 + r3(vOrt * 17. + 3.) * .35); c = mix(c, vec3(.085, .003, .005), bl * .85); metall *= 1. - bl * .7;
  float sonne = max(dot(n, uSonne), 0.), vorn = max(dot(n, K), 0.), seite = max(dot(n, W), 0.), feuer = uLicht.z * uLicht.z * 2., fluch = uLicht.w * uLicht.w * 2., nv = max(dot(n, v), 0.), rand = pow(1. - nv, 3.);
  vec3 licht = uMond * sonne * uLicht.x * .42 + mix(uBoden, uHimmel, n.y * .5 + .5) * uLicht.y * 1.7 + uFeuer * feuer * (.35 + .65 * max(n.y * .3 + seite, 0.)) + uFluch * fluch * (.2 + .5 * sonne);
  licht += (vec3(.62, .60, .68) * vorn * vorn + vec3(.34, .18, .08) * seite) * mix(.4, 1., draussen);
  vec3 r = reflect(-v, n), u = mix(vec3(.02, .018, .045), vec3(.13, .15, .28), r.y * .5 + .5) + pow(max(dot(r, K), 0.), 9.) * vec3(.78, .78, .95) + pow(max(dot(r, W), 0.), 5.) * vec3(.9, .45, .17) + pow(max(dot(r, uSonne), 0.), 4.) * uFluch * .35;
  vec3 aus = c * licht * mix(1., .36, metall) + c * u * metall * 1.55 + u * (bl * .015 + rand * .06) * (1. - metall);
  // Randlicht von der Finsternis: Es löst die Figur vom Hintergrund
  aus += RAND * rand * smoothstep(-.3, .7, dot(n, normalize(uSonne + vec3(0., .4, 0.)))) * mix(.35, 1., draussen);
  #ifdef VERFLUCHT
    if (vArt < .5 && weit < 12.) { float ad = abs(r3(vOrt * vec3(6., 4., 6.) + 3.) - .5), wo = smoothstep(.55, .72, r3(vOrt * 2.3 + 7.)); aus = mix(aus, aus * .3, smoothstep(.07, .02, ad) * wo * .7) + uAder * .7 * smoothstep(.02, .003, ad) * wo * (.8 + .2 * sin(uZeit * 2.4 + vOrt.y * 9.)) * smoothstep(12., 7., weit); }
  #endif
  gl_FragColor = vec4(ton(dunst(aus, weg, draussen) * uHell), 1.);
  #include <colorspace_fragment>
}`,de=`
#ifdef STIMMUNG
  ${ae}
#endif
uniform vec3 uFeindRand, uFeindTief, uFeindKante, uHautVon, uHautZu; uniform float uLebt;
float stufe(float a, float x) { float w = max(fwidth(x), .002) * .7; return smoothstep(a - w, a + w, x); }
void main() {
  vec3 weg = vW - cameraPosition; float draussen = smoothstep(.12, .45, uLicht.y);
  float weit = length(weg);
  #ifdef FEIND
    // Der Umriss glüht am Körper am stärksten und läuft nach außen in eine dunkle Kante aus. Er leuchtet selbst: Nebel und dunkle Räume nehmen ihm kaum etwas. Wer gefallen ist, hat wieder einen schwarzen
    if (vArt > 8.5) { float innen = abs(dot(normalize(vN), weg / weit)), fern = smoothstep(5., 8.5, weit), g = smoothstep(.12, .62, innen) * (1. - fern * .9); vec3 schein = mix(uFeindKante, mix(uFeindTief, uFeindRand, g), smoothstep(0., .55, g));
      gl_FragColor = vec4(mix(ton(dunst(uLinienfarbe, weg, draussen) * uHell), mix(ton(dunst(schein, weg, draussen) * uHell), schein, .85), uLebt), 1.);
      #include <colorspace_fragment>
      return; }
  #endif
  if (vArt > 8.5) { gl_FragColor = vec4(ton(dunst(uLinienfarbe, weg, draussen) * uHell), 1.);
    #include <colorspace_fragment>
    return; }
  vec3 v = normalize(-weg), n = normalize(vN), c = vFarbe.rgb;
  #if defined(STIMMUNG) && defined(FEIND)
    if (vArt > 2.5 && vArt < 3.5) c = feindton(c);
  #endif
  if (vArt > 2.5 && vArt < 3.5) { gl_FragColor = vec4(ton(c * 3.4), 1.);
    #include <colorspace_fragment>
    return; }
  float metall = 0., wob = (r3(vOrt * 11.) - .5) * .14, nv = max(dot(n, v), 0.);
  if (vArt < .5) { float hell = dot(c, vec3(.3, .59, .11)); c = mix(vec3(hell), c, uEcht) * uTon;
    #ifdef VERFLUCHT
      c *= mix(.42, 1., smoothstep(.15, .5, hell));
    #endif
  } else if (vArt < 1.5) metall = 1.;
  #ifdef FEIND
    // Nur was im Netz den Farbton der Haut hat, bekommt die neue. Hell und dunkel bleiben, wie sie gemalt sind
    { float su = c.r + c.g + c.b, sv = uHautVon.r + uHautVon.g + uHautVon.b; c = mix(c, uHautZu * min(su / sv, 1.5), (1. - smoothstep(.07, .15, distance(c / max(su, .001), uHautVon / sv))) * (1. - metall)); c *= mix(.8, 1., metall); }
  #endif
  #ifdef FARBZUG
    FARBZUG
  #endif
  c *= mix(.80, 1., stufe(.36, r3(vOrt * vec3(13., 7., 13.)))) * mix(.6, 1., smoothstep(-.1, .5, vOrt.y));
  #ifdef VERFLUCHT
    float bl = stufe(.70, r3(vOrt * 4.1 + 21.) * .7 + r3(vOrt * 13. + 3.) * .3); if (vArt < 3.) c = mix(c, vec3(.20, .008, .02), bl * .9);
  #endif
  float feuer = uLicht.z * uLicht.z * 2., fluch = uLicht.w * uLicht.w * 2., d = dot(n, K) * .5 + .5 + wob * .5;
  #ifdef FEIND
    fluch *= mix(1., .06, smoothstep(5., 8.5, weit)); c *= mix(1., .5, smoothstep(5., 8.5, weit));
  #endif
  vec3 fluchton = uFluch;
  #ifdef STIMMUNG
    fluchton = mix(uFluch, uMonsterlicht, amLager(vW.xz));
  #endif
  vec3 grund = mix(uBoden, uHimmel, stufe(.1, n.y + wob) * .7 + .3) * uLicht.y * 1.9 + uFeuer * feuer * .45 + fluchton * fluch * .4, lampe = LAMPE * mix(.72, 1., draussen); /* Auch im dunkelsten Raum bleibt jede Figur lesbar */
  vec3 aus = c * (grund + lampe * (.10 + .50 * stufe(.52, d) + .42 * stufe(.86, d)));
  float s = dot(reflect(-v, n), K); if (metall > .5) aus = mix(aus, c * 1.5 + vec3(.32, .30, .30), stufe(.84, s + wob)) + c * .16 * stufe(.1, n.y); else aus += (c * .5 + .02) * stufe(.955, s);
  // Harte Lichtkante von der Finsternis
  float gegen = dot(n, normalize(uSonne + vec3(0., .5, 0.))); aus = mix(aus, c * KANTE + RAND, stufe(.62, gegen * .34 + (1. - nv) * .8) * step(.05, gegen + (1. - nv) * .3) * mix(.4, 1., draussen));
  #ifdef VERFLUCHT
    if (vArt < .5) { float ad = abs(r3(vOrt * vec3(5., 3.4, 5.) + 3.) - .5); aus = mix(aus, uAder, (1. - stufe(.012, ad)) * stufe(.56, r3(vOrt * 2.1 + 7.)) * step(length(weg), 11.)); }
  #endif
  vec3 fertig = ton(dunst(aus, weg, draussen) * uHell);
  #ifdef FEIND
    // Schimmer: am Umriss am stärksten, nach innen weich aus. Von weitem reicht er tiefer hinein, sonst bliebe zu wenig davon übrig
    { float k = 1. - nv, fern = smoothstep(5., 8.5, weit), s1 = pow(k, mix(2., 1.4, smoothstep(5., 16., weit))), s2 = pow(k, mix(6., 2.2, fern)); fertig += (uFeindTief * s1 * mix(.95, 1.25, fern) + uFeindRand * s2 * mix(.8, .5, fern)) * uLebt * (1. - fertig * .6); }
  #endif
  gl_FragColor = vec4(fertig, 1.);
  #include <colorspace_fragment>
}`,K,q=()=>(K||(K=new n(new Uint8Array([128,128,255,255]),1,1),K.needsUpdate=!0),K);function J(e,t,n){let i={BLUT:n.verflucht?`.61`:`.745`,RAND:n.verflucht?e.stufen?`vec3(.15, .025, .17)`:`vec3(.62, .13, .55)`:e.stufen?`vec3(.13, .06, .19)`:`vec3(.40, .22, .62)`};n.verflucht&&(i.VERFLUCHT=1),n.tuch!==void 0&&(i.TUCH=1),e.stufen&&(i.UMRISS=1),e.stufen&&n.feind&&(i.FEIND=1);let o=e.stimmung,s=o&&(n.verflucht||n.feind?{kante:o.monster.lichtkante,saum:o.monster.saum}:o);return i.LAMPE=o?.lampe??`vec3(1.02, .96, 1.06)`,i.KANTE=s?.kante??`vec3(.8, .5, 1.)`,s&&(i.STIMMUNG=1,i.RAND=s.saum,i.FARBZUG=n.verflucht||n.feind?P(o.unhold)+N(o.horror?.unhold,1):P(o.held)+(n.randfarbe===void 0?N(o.horror?.held,1):``)),new r({defines:i,side:e.stufen?0:2,uniforms:{...t,...o&&oe(o,t),uBild:{value:n.bild??q()},uNormal:{value:n.normal??q()},uWerte:{value:n.werte??q()},uTon:{value:new u(n.ton)},uTuch:{value:new u(n.tuch??0)},uEcht:{value:n.echt},uAder:{value:n.glut?new d(1.7,.42,.06):new d(...o?.monster.ader??[.9,.06,.7])},uMond:{value:G(e.mond)},uHimmel:{value:G(e.himmel)},uBoden:{value:G(e.boden)},uFeuer:{value:G(e.feuer)},uFluch:{value:G(e.fluch)},uLinie:{value:e.linie},uLinienfarbe:{value:new u(e.stufen?n.randfarbe??e.linienfarbe:e.linienfarbe)},uFeindRand:U.rand,uFeindTief:U.tief,uFeindKante:U.kante,uHautVon:{value:V(n.feind?.von??0xffffff)},uHautZu:{value:V(n.feind?.zu??0xffffff)},uDick:U.dick,uLebt:{value:1},uLicht:{value:new a(.3,.7,.2,.3)}},vertexShader:`attribute vec4 aFarbe; attribute float aArt; varying vec3 vN, vW, vOrt; varying vec2 vUv2; varying vec4 vFarbe; varying float vArt; uniform float uLinie; uniform float uDick, uLebt;
      #ifdef UMRISS
        attribute vec3 aRaus;
      #endif
      #include <common>
      #include <skinning_pars_vertex>
      void main() { vec3 transformed = position, objectNormal = normal; vOrt = position; vUv2 = uv; vFarbe = aFarbe; vArt = aArt;
        #ifdef UMRISS
          float fern = length(modelMatrix[3].xyz - cameraPosition), rand = clamp(fern * .13, .6, 2.6);
          #ifdef FEIND
            rand = mix(rand, uDick * clamp(fern * .13, .95, 3.6) * (1. + .35 * smoothstep(5., 8.5, fern)), uLebt);
          #endif
          transformed += aRaus * uLinie * rand;
        #endif
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <skinning_vertex>
        #ifdef FEIND
          if (vArt > 8.5) { mat4 bm = bindMatrixInverse * (skinWeight.x * boneMatX + skinWeight.y * boneMatY + skinWeight.z * boneMatZ + skinWeight.w * boneMatW) * bindMatrix; objectNormal = mat3(bm) * aRaus; }
        #endif
        vec4 w = modelMatrix * vec4(transformed, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * objectNormal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:le+(e.stufen?de:ue)})}var et=()=>new r({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`varying vec2 vQ; void main() { vQ = position.xz; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vQ; void main() { float d = length(vQ); gl_FragColor = vec4(.004, .003, .010, ${se()===1?`.26`:`.78`} * smoothstep(1., .12, d)); }`}),tt=(e,t)=>new r({transparent:!0,depthWrite:!1,blending:2,uniforms:{uHoehe:e,uKern:U.kern,uSchein:U.schein},...t.stufen?{blending:1,premultipliedAlpha:!0}:{},vertexShader:t.stufen?`attribute vec3 aFarbe; uniform float uHoehe; varying vec2 vF; void main() { vec4 p = viewMatrix * vec4(position, 1.); vF = vec2(aFarbe.g, smoothstep(6., 9., -p.z)); p.xyz *= 1. - .14 / max(length(p.xyz), .5); gl_Position = projectionMatrix * p; gl_PointSize = clamp(mix(.15, .24, vF.y) * uHoehe * projectionMatrix[1][1] * .5 / -p.z, uHoehe * .0185, uHoehe * .16); }`:`attribute vec3 aFarbe; uniform float uHoehe; varying vec3 vF; void main() { vec4 p = viewMatrix * vec4(position, 1.); vF = aFarbe; p.xyz *= 1. - .12 / max(length(p.xyz), .5); gl_Position = projectionMatrix * p; gl_PointSize = clamp(.16 * uHoehe * projectionMatrix[1][1] * .5 / -p.z, 3., 64.); }`,fragmentShader:t.stufen?`uniform vec3 uKern, uSchein; varying vec2 vF; void main() { vec2 q = gl_PointCoord * 2. - 1.; float d = length(q); if (d > 1.) discard; q.y = (q.y + vF.x * .55 * q.x) * 2.3; float e = length(q), k = smoothstep(.52, .40, e) * vF.y, r = smoothstep(.86, .70, e) * vF.y, schein = pow(1. - d, 2.) * mix(.55, .7, vF.y); vec3 c = mix(mix(uSchein * schein, uSchein, r), uKern, k); gl_FragColor = vec4(c, max(max(k, r), schein * .2)); }`:`varying vec3 vF; void main() { float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; float a = pow(1. - d, 2.6); gl_FragColor = vec4(vF * a, a); }`}),nt=()=>({weg:0,wund:0,blitz:0,malt:1,rand:1,da:1,fein:1,licht:new a(.3,.7,.2,.3)}),Y=`gl_FragColor.rgb = ton(gl_FragColor.rgb);
#include <colorspace_fragment>
return;`,rt=0x9a6a1c;function it(e,t,n=!1,r=!1,i=!1){let a=J(e,t,{bild:null,ton:0xffffff,echt:1,verflucht:!1,feind:r?{von:0xffffff,zu:0x9a948c}:void 0,randfarbe:r?void 0:rt});return a.defines.BLUT=`.80`,n&&(a.defines.BLUTWOLF=1),i&&(a.defines.HELDENWOLF=1),Object.assign(a.uniforms,{uWeg:{value:0},uWund:{value:0},uBlitz:{value:0},uMalt:{value:1},uFein:{value:1},uDa:{value:1},uRand:{value:1}}),a.fragmentShader=a.fragmentShader.replace(`void main() {`,`uniform float uWeg, uWund, uBlitz, uMalt, uFein, uDa, uRand;
void main() {
  if (uDa < 1. && fract(dot(floor(gl_FragCoord.xy), vec2(.754877, .569840))) >= uDa) discard;
  #ifdef HELDENWOLF
    // Eine ruhige goldene Kante wandert einmal über ihn. Davor ist noch nichts, dahinter ist er fertig
    { float w = r3(vOrt * 7.) * .5 + r3(vOrt * 17.) * .2, kante = 1.; if (uMalt < .999) kante = uMalt * 1.3 - (vOrt.z + 1.4) / 2.45 - .16 * w; if (uWeg > 0.) kante = min(kante, 1. - uWeg * 1.3 - .4 * w - .3 * vOrt.y);
      if (kante < 0.) discard; if (kante < .036 && (uMalt < .999 || uWeg > 0.)) { gl_FragColor = vec4(mix(vec3(2.6, 1.7, .5), vec3(1.3, .62, .08), kante / .036), 1.); ${Y} } }
  #endif
  #ifdef BLUTWOLF
    // Vom Schweif zur Schnauze. Die Striche fahren hin und her, dazwischen bleibt Luft: Man sieht durch ihn hindurch
    float malZug = (vOrt.z + 1.15) / 2.45 + .16 * (r3(vOrt * 6.) - .5) + .05 * sin(vOrt.y * 34.), malRand = uMalt * 1.2; if (malZug > malRand) discard;
    if (vArt < 2.9 || vArt > 3.5) {
      float ruck = floor(uZeit * 9.) * 1.7, w1 = r3(vOrt * 4. + ruck), q = abs(fract((vOrt.y * .55 + vOrt.z * 1.05 + vOrt.x * .5 + .22 * w1) * 8.) - .5), q2 = abs(fract((vOrt.y * 1.1 - vOrt.z * .5 + .3 * w1 + 3.) * 5.) - .5), tief = 1. - clamp(vN.y * .5 + .5, 0., 1.), flach = 1. - abs(dot(normalize(vN), normalize(cameraPosition - vW)));
      // Läuft in Bahnen nach unten
      float bahn = r3(vec3(vOrt.x * 15., vOrt.y * 1.6 + uZeit * .85, vOrt.z * 15.)), trieft = smoothstep(.56, .66, bahn), nass = smoothstep(malRand - .14, malRand - .02, malZug) * step(uMalt, .999);
      float strich = max(max(step(q, .15 + .20 * tief), step(q2, .07 + .12 * tief)), max(max(trieft, step(.62, flach)), max(nass, step(8.5, vArt))));
      float hart = step(.5, vArt) * step(vArt, 1.5) + step(3.5, vArt) * step(vArt, 4.5); /* Eisen ist auch nur Blut, nur Gold und Zähne bleiben */ hart *= step(vFarbe.b * 1.25, vFarbe.r); if (strich < .5 && hart < .5 && r3(vOrt * 5. + 9.) > .36) discard;
      vec3 satt = vec3(.27, .0, .004), dunkel = vec3(.03, .0, .004), c = mix(dunkel, satt, strich * (1. - .55 * tief)); c = mix(c, vec3(.50, .008, .008), trieft * .6 + nass * .7);
      // Nasser Glanz, harte Kante
      float glanz = step(.975, dot(reflect(-normalize(cameraPosition - vW), normalize(vN + .35 * (w1 - .5))), K)); c = mix(c, vec3(.95, .30, .24), glanz * strich * .8); /* schwarzer Rand wie bei allen in Cartoon */ if (flach > .78 && hart < .5) c = vec3(.012, .0, .002); if (vArt > 8.5) c = vec3(.02, .0, .004); c = mix(c, vFarbe.rgb * mix(.75, 1., step(vArt, 1.5)), hart * .9);
      if (uWeg > 0. && r3(vec3(vOrt.x * 11., vOrt.y * 2.2, vOrt.z * 11.)) < uWeg * 1.15) discard; gl_FragColor = vec4(c, 1.); ${Y} }
  #endif
  #ifndef HELDENWOLF
  if (uWeg > 0.) { float k = r3(vOrt * 7. * uFein) * .65 + r3(vOrt * 19. * uFein) * .35 - uWeg * 1.25 + .12; if (k < 0.) discard; if (k < .055) { gl_FragColor = vec4(mix(vec3(3.2, 1.5, .3), vec3(1.5, .35, .04), k / .055), 1.); ${Y} } }
  #endif
  if (uBlitz > 0. && vArt < 8.5) { float k = pow(1. - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 1.6); if (k > 1.02 - uBlitz * .75) { gl_FragColor = vec4(vec3(3., 1.7, .5), 1.); ${Y} } }
  if (uWund > 0. && vArt > .5 && vArt < 2.9) { float riss = abs(r3(vOrt * vec3(4., 9., 6.) * uFein + 11.) - .5), wo = smoothstep(.62, .5, r3(vOrt * 2.6 * uFein + 5.) + .28 * (1. - uWund)); if (riss < .022 * wo) { gl_FragColor = vec4(riss < .009 * wo ? vec3(1.6, .62, .09) : vec3(.03, .008, .012), 1.); ${Y} } }`),e.stufen?a.fragmentShader=a.fragmentShader.replace(`else if (vArt < 1.5) metall = 1.;`,`else { metall = step(vArt, 1.5); c *= mix(${i?`.66, .74`:`.5, .68`}, metall); }`):(a.defines.RAND=`(vec3(.27, .14, .45) * uRand)`,a.fragmentShader=a.fragmentShader.replace(`c *= .55 + .6 * a + .3 * (b - .5);`,`c *= (.55 + .6 * a + .3 * (b - .5)) * .42;`)),i&&(a.defines.RAND=`vec3(.05, .035, .012)`,a.defines.KANTE=`vec3(1.05, .92, .72)`),n&&(a.vertexShader=a.vertexShader.replace(`vec3 transformed = position, objectNormal = normal;`,`vec3 transformed = position, objectNormal = normal; { float t = floor(uZeit * 9.); transformed += .016 * vec3(sin(position.y * 31. + t * 2.1), sin(position.z * 27. + t * 3.7), sin(position.x * 35. + position.y * 11. + t * 5.3)); if (uWeg > 0.) transformed.y -= uWeg * uWeg * position.y * .9; }`).replace(`uniform float uLinie;`,`uniform float uLinie, uZeit, uWeg;`)),a}function X(e,t){let n=e.uniforms;n.uWeg.value=t.weg,n.uWund.value=t.wund,n.uBlitz.value=t.blitz,n.uMalt.value=t.malt,n.uDa.value=t.da,n.uFein.value=t.fein,n.uRand.value=t.rand,n.uLicht.value.copy(t.licht),e.uniformsNeedUpdate=!0}var Z=(e,t,n)=>Math.min(n,Math.max(t,e)),Q=class{formen;wurzel=new o;innen=new o;netz;z=nt();grob=!1;constructor(e){this.formen=e,this.innen.rotation.y=Math.PI,this.wurzel.add(this.innen)}haenge(e){this.netz=e,e.frustumCulled=!1,e.onBeforeRender=()=>X(e.material,this.z)}fassung(e,t){this.grob=e>t-(this.grob?.7:0),this.netz.geometry=this.grob?this.formen.fern:this.formen.nah}entsorge(){this.wurzel.removeFromParent(),this.netz.skeleton.dispose()}},at=.4,ot=class extends Q{stark;hals;halsnr;radius=1.7;mitte=.8;gerippe;weg=0;kurve=0;blick;anteil=0;normal;constructor(e,t,n,r,i,a){super(t),this.stark=n,this.hals=i,this.halsnr=a,this.normal=t,this.gerippe=new p(e);let o=new s(t.nah,r);this.innen.add(this.gerippe.knochen[0],o),o.bind(this.gerippe.skelett,new f),this.haenge(o)}setze(t,n,r){let{innen:i,z:a}=this,o=Math.max(0,r.seit),s=o/e.wolf.steigt;if(this.anteil=Z(this.anteil+(r.stark&&this.stark?t:-t)/at,0,1),this.formen=this.anteil>.5&&this.stark?this.stark:this.normal,i.scale.setScalar(1+.12*this.anteil),a.blitz=Math.sin(Math.PI*this.anteil),this.weg+=r.tempo*t/i.scale.x,this.wurzel.position.set(r.x,r.y,r.z),this.wurzel.rotation.y=r.drehung,this.blick!==void 0&&t>0){let e=Math.atan2(Math.sin(r.drehung-this.blick),Math.cos(r.drehung-this.blick))/t;this.kurve+=(Z(e,-6,6)-this.kurve)*Math.min(1,t*7)}this.blick=r.drehung,this.gerippe.stelle({tat:r.bewegung,seit:r.bewegung===`steigt`?s:o,tempo:r.tempo,weg:this.weg,kurve:this.kurve},n),a.weg=r.bewegung===`steigt`&&a.malt>=1?.42*Math.max(0,1-s/.62):r.bewegung===`zerfaellt`?Math.min(1,o/e.wolf.zerfaellt):0,a.wund=r.leben===void 0?0:Z((.75-r.leben)/.6,0,1)}oese(e){let t=this.gerippe.knochen[this.halsnr];return t.updateWorldMatrix(!0,!1),e.copy(this.hals).applyMatrix4(t.matrixWorld)}strich(e){return this.innen.updateWorldMatrix(!0,!1),e.set(0,.75+.3*Math.sin(this.z.malt*34),-1.15+2.3*this.z.malt).applyMatrix4(this.innen.matrixWorld)}},st=class extends Q{art;g;radius;mitte;marken=[];feuer=0;glied;lauf;alt;steigen=0;tempo=0;kurve=0;constructor(e,t,n,r,i){super(n),this.art=e,this.g=t;let a=e===`rabe`;this.radius=a?1.1:11,this.mitte=a?.4:3.5;let o=new s(n.nah,r);o.add(t.knochen[0]),o.bind(t.skelett,new f),this.innen.add(o),this.innen.scale.setScalar(a?y:_),this.z.fein=a?.8:2.2,a&&(this.z.rand=2.6),this.haenge(o),this.glied=new ee(t,a?m:te),this.lauf=a?new v(i):new g(i)}setze(e,t,n,r,i,a,o=0){let s=this.alt,c=this.art===`rabe`,l=Math.max(0,n.seit),u=n.tat;if(s&&e>0&&Math.hypot(r-s.x,i-s.y,a-s.z)<4){let t=Math.min(1,e*(c?12:4)),o=Math.atan2(Math.sin(n.drehung-s.d),Math.cos(n.drehung-s.d))/e;this.steigen+=((i-s.y)/e-this.steigen)*t,this.tempo+=(Math.hypot(r-s.x,a-s.z)/e-this.tempo)*t,this.kurve+=(o-this.kurve)*t}this.alt={x:r,y:i,z:a,d:n.drehung};let d=u===`sitzt`||c&&u===`steigt`||u===`zerfaellt`?0:u===`landet`?1-S(0,.4,l):u===`startet`?S(.15,.5,l):1;this.wurzel.position.set(r,i,a),this.wurzel.rotation.set(Z(Math.atan2(this.steigen,Math.max(2,this.tempo))*.8,-.9,.9)*d,n.drehung,Z(this.kurve*(c?.16:.9),-1,1)*d,`YXZ`);let f=this.lauf;if(f instanceof v){let n=u===`fliegt`||u===`kratzt`||u===`hackt`?1:u===`startet`?S(.2,.55,l):u===`landet`?1-S(0,.4,l):0;this.innen.scale.setScalar(y*(1+.35*n)),f.schritt(e,u,l,t,this.tempo,this.steigen,o*57.3)}else f.schritt(e,u,l,t,this.tempo,this.steigen);this.glied.setze(f.lage,t,c?0:6),this.marken=f.marken;let p=c?{auf:.5,von:.35,ab:b.zerfaellt}:{auf:1,von:.3,ab:x.verfliegt};this.z.weg=u===`steigt`?1-S(0,p.auf,l):u===`zerfaellt`||u===`verfliegt`?Z((l-p.von)/(p.ab-p.von),0,1):0,this.feuer=+(!c&&u===`speit`&&l>x.feuerAn-.05&&l<x.feuerAus+.4),this.z.wund=c?0:Z((.75-n.leben)/.6,0,1)}maul(e){let t=this.g.b(`feuer`);return t.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(t.matrixWorld)}},ct=class extends Q{radius=2.2;mitte=1.2;marken=[];lauf;kampf;constructor(e,t,n,r,i){super(n);let a=e.erschaffe();this.haenge(a.zeige(n.nah,r)),this.innen.scale.setScalar(t),this.innen.add(a.wurzel),this.lauf=new h(a,t,i),this.lebendig=()=>this.kampf??=new ne(a,t,i)}lebendig;setze(e,t,n){let r=Math.max(0,n.seit);if(this.wurzel.position.set(n.x,n.y,n.z),this.wurzel.rotation.y=n.drehung,n.lebt){let r=this.lebendig();r.schritt(e,n,t),this.marken=r.marken}else this.lauf.schritt(e,n,n.tat,r,t),this.marken=this.lauf.marken;this.z.weg=n.tat===`steigt`?1-S(0,.9,r):n.tat===`zerfaellt`?Z((r-.6)/(re.zerfaellt-.6),0,1):0,this.z.wund=Z((.75-n.leben)/.6,0,1)}},$=e=>{let t=Z(e,0,1);return t*t*(3-2*t)},lt=class extends Q{radius=1.3;mitte=.9;k;takt=0;constructor(e,t){super(e);let{wurzel:n,knochen:r,skelett:i}=z(),a=new s(e.nah,t);this.k=r,this.innen.add(n,a),a.bind(i,new f),this.innen.scale.setScalar(1.08),this.haenge(a)}setze(t,n,r){let i=e.diener,a=Math.max(0,r.seit),o=Math.min(1,r.tempo/2.6),s=this.k;this.takt+=t*(2.6+r.tempo*2.1)*(o>.05?1:.3);let c=this.takt,l=0,u=.1*o,d=0,f=0;if(r.bewegung===`steigt`){let e=$(a/i.steigt);l=(1-e)*1.6,u=(1-e)*.35,f=(1-e)*.9}else if(r.bewegung===`greift`){let e=a/i.biss,t=$(e*1.3),n=e>=1?Math.max(0,1-(a-i.biss)/.4):0;f=e<1?t*1.15:.2*(1-n)-.1*n,u=e<1?-.12*t:.38*n,d=.3*n}let p=r.bewegung===`zerfaellt`?Math.min(1,a/(i.zerfaellt*.5)):0;this.wurzel.position.set(r.x-Math.sin(r.drehung)*d,r.y-l-p*.55+Math.abs(Math.sin(c))*.05*o,r.z-Math.cos(r.drehung)*d),this.wurzel.rotation.set(0,r.drehung,0),s[I.rumpf].rotation.set(u+.03*Math.sin(n*2)+p*.7,.12*Math.sin(c)*o,Math.sin(c)*.09*o),s[I.kopf].rotation.set(-u*.5+.06*Math.sin(n*1.7)+p*.8,.14*Math.sin(n*.9+1),.16+.07*Math.sin(c*.5)),s[I.armR].rotation.set(-f*2-.35*Math.sin(c)*o,0,-.12*f),s[I.armL].rotation.set(-.5*o-.3*f+.3*Math.sin(c)*o,0,.1);for(let[e,t,n]of[[I.beinL,I.knieL,0],[I.beinR,I.knieR,Math.PI]])s[e].rotation.x=-Math.sin(c+n)*.7*o,s[t].rotation.x=Math.max(0,Math.sin(c+n+1.25))*1.15*o+p*.6;this.z.weg=p}};export{it as a,et as c,ot as i,W as l,st as n,tt as o,ct as r,J as s,lt as t,B as u};