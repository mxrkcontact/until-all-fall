import{Jn as e,v as t,wr as n}from"./three.core-CYhj1DEn.js";var r=`
uniform vec3 uNebel, uNebelSonne, uSonne; uniform float uDichte;
vec3 dunst(vec3 c, vec3 weg, float draussen) { float d = length(weg), f = 1. - exp(-pow(d * uDichte, 1.35) * draussen); return mix(c, mix(uNebel, uNebelSonne, pow(max(dot(weg / d, uSonne), 0.), 7.)), f); }`,i=`vec3 ton(vec3 c) { return 1. - exp(-c); }`,a=e=>new n(...e),o=(e,t)=>({uNebel:{value:a(e.nebel)},uNebelSonne:{value:a(e.nebelSonne)},uSonne:{value:t},uDichte:{value:e.dichte},uZeit:{value:0},uHell:{value:e.helligkeit}});function s(n,o,s,c){return new e({defines:{...n.stufen?{STUFEN:1,RAUMREST:`.05`}:{RAUMREST:`.17`},...o.uWeich?{WEICH:1}:{}},uniforms:{...o,uBilder:{value:s},uKarte:{value:c},uMond:{value:a(n.mond)},uHimmel:{value:a(n.himmel)},uBoden:{value:a(n.boden)},uFeuer:{value:a(n.feuer)},uFluch:{value:a(n.fluch)},uGlanz:{value:n.glanz},uDunkel:{value:n.dunkel},uLinie:{value:n.linie},uLinienfarbe:{value:new t(n.linienfarbe)}},vertexShader:`attribute vec2 aKarte; attribute vec4 aLicht, aFarbe, aKante; varying vec3 vP, vN, vUv3; varying vec2 vKarte; varying vec4 vLicht, vFarbe, vKante;
      attribute float aBild;
      void main() { vP = position; vN = normal / 127.; vUv3 = vec3(uv, aBild); vKarte = aKarte; vLicht = aLicht; vFarbe = aFarbe; vKante = aKante; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`precision highp sampler2DArray; uniform sampler2DArray uBilder; uniform sampler2D uKarte; uniform vec3 uMond, uHimmel, uBoden, uFeuer, uFluch, uLinienfarbe; uniform float uGlanz, uLinie, uHell, uDunkel; varying vec3 vP, vN, vUv3; varying vec2 vKarte; varying vec4 vLicht, vFarbe, vKante; ${r} ${i}
      #ifdef WEICH
        uniform vec4 uWeich; uniform float uWeichAb;
      #endif
      float stufe(float x, float n) { x *= n; float i = floor(x), f = x - i, b = clamp(fwidth(x) * .8, .02, .5); return (i + smoothstep(.5 - b, .5 + b, f)) / n; }
      void main() {
        vec4 t = texture(uBilder, vUv3), l = texture2D(uKarte, vKarte) + vLicht; vec3 n = normalize(vN), weg = vP - cameraPosition, v = normalize(weg); float zurSonne = max(dot(n, uSonne), 0.), draussen = smoothstep(.12, .45, l.y), himmel = l.y, mond = l.x, feuer = l.z, fluch = l.w;
        #ifdef STUFEN
          float sicht = mond / max(zurSonne, .06); mond = zurSonne * smoothstep(.44, .56, sicht); himmel = mix(himmel, stufe(himmel, 5.), .7); feuer = mix(feuer, stufe(feuer, 6.), .8); fluch = mix(fluch, stufe(fluch, 6.), .8);
        #endif
        #ifdef WEICH
          // Königsgruft: Das Licht fällt durch die eingestürzte Decke. Zum Rand der Öffnung hin läuft es aus, sonst endet es auf der Wand gegenüber wie abgeschnitten
          if (vP.z > uWeichAb) mond *= smoothstep(0., 9., min(vP.x - uWeich.x, uWeich.y - vP.x)) * smoothstep(0., 3.5, uWeich.z - vP.z - uSonne.z * (uWeich.w - vP.y) / uSonne.y);
        #endif
        feuer *= feuer * 4. * mix(1., mix(smoothstep(.34, 1., l.z) * .95, 1., draussen), uDunkel); fluch *= fluch * 4. * mix(1., mix(.35, 1., draussen), uDunkel); himmel *= mix(1., mix(.05, 1., draussen), uDunkel); /* Auch im dunkelsten Raum ahnt man Wände und Weg */ himmel = max(himmel, RAUMREST * uDunkel); vec3 oben = mix(uBoden, uHimmel, n.y * .5 + .5) * (.75 + .25 * n.z * -sign(uSonne.z) + .3 * abs(n.x));
        vec3 licht = uMond * mond + oben * himmel * 1.6 + uFeuer * feuer * .5 + uFluch * fluch * .5; vec3 c = t.rgb * vFarbe.rgb * licht;
        // Nasser Glanz zur Finsternis hin, ohne Lampe gerechnet
        vec3 r = reflect(v, n); float s = pow(max(dot(r, normalize(vec3(uSonne.x, uSonne.y * .55, uSonne.z))), 0.), 9.) * t.a * uGlanz * step(.5, n.y); c += s * (uFluch * (.16 * draussen + fluch * .5) + uMond * mond * .9) + t.a * uGlanz * step(.5, n.y) * uFeuer * feuer * .10;
        c += t.rgb * vFarbe.rgb * vFarbe.a * 2.2;
        float d = min(min(vKante.x, vKante.y), min(vKante.z, vKante.w)), weit = length(weg), dick = clamp(weit * .0030, .010, .075) * uLinie, px = fwidth(d) + 1e-4; if (d < 2.) c = mix(mix(c, uLinienfarbe, .92), c, smoothstep(dick - px, dick + px * .5, d));
        gl_FragColor = vec4(ton(dunst(c, weg, draussen) * uHell), 1.);
        #include <colorspace_fragment>
      }`})}var c=(n,a)=>new e({side:1,uniforms:{...a,uLinie:{value:n.linie},uLinienfarbe:{value:new t(n.linienfarbe)}},vertexShader:`attribute vec3 aRaus; uniform float uLinie; varying vec3 vP; void main() { float d = length(position - cameraPosition); vP = position + aRaus * uLinie * clamp(d * .11, .5, 2.4); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`uniform vec3 uLinienfarbe; uniform float uHell; varying vec3 vP; ${r} ${i} void main() { gl_FragColor = vec4(ton(dunst(uLinienfarbe, vP - cameraPosition, 1.) * uHell), 1.);
#include <colorspace_fragment>
}`});export{o as a,c as i,i as n,s as r,r as t};