import{$n as e,Ct as t,E as n,Gn as r,In as i,N as a,R as o,Sr as s,St as c,_ as l,ft as u,kt as d,l as f,pt as p,qt as m,wt as h,xr as g}from"./three.core-EqbpVK2V.js";import{t as _}from"./three.module-fRVgaxVw.js";var v=new g(-.035,.41,-.91).normalize();function y(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function b(){let e=y(7),t=new Map,r=(n,r,i)=>{let a=t.get(n);if(!a){a=new Float32Array(n*n);for(let t=0;t<a.length;t++)a[t]=e();t.set(n,a)}let o=Math.floor(r),s=Math.floor(i),c=r-o,l=i-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(e,t)=>a[(t%n+n)%n*n+(e%n+n)%n];return(f(o,s)*(1-u)+f(o+1,s)*u)*(1-d)+(f(o,s+1)*(1-u)+f(o+1,s+1)*u)*d},a=(e,t,n,i)=>{let a=0,o=.5,s=0;for(let c=0;c<i;c++)a+=o*r(n,e*n,t*n),s+=o,o*=.53,n*=2;return a/s},o=new Float32Array(262144);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=t/512,r=e/512,i=a(n+.31,r+.17,3,4),s=a(n,r,24,3),c=Math.max(0,Math.min(1,(i-.43)*6));o[e*512+t]=.3+.5*c+(s-.5)*.42}for(let t=0;t<170;t++){let n=e()*512,r=e()*512,i=2+17*e()**6,a=.03+.09*e();for(let e=-Math.ceil(i*2.6);e<=i*2.6;e++)for(let s=-Math.ceil(i*2.6);s<=i*2.6;s++){let c=Math.hypot(s,e)/i,l=(Math.floor(r+e)+512)%512*512+(Math.floor(n+s)+512)%512;c<.85?o[l]-=.07*(1-c*.7):c<1.15?o[l]+=a*(1-Math.abs(c-1)/.15):c<2.6&&(o[l]+=a*.3*(1-(c-1.15)/1.45)*(.5+.5*Math.sin(Math.atan2(e,s)*9+t)))}}let s=new Uint8Array(1048576),c=e=>Math.max(0,Math.min(255,e*255));for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=e*512+t,r=t/512,i=e/512;s[n*4]=c((a(r,i,4,6)-.5)*1.9+.5),s[n*4+1]=c((a(r+.5,i,16,5)-.5)*1.6+.5),s[n*4+2]=c(1-Math.abs(a(r,i+.4,6,4)-.5)*9),s[n*4+3]=c(o[n])}let l=new n(s,512,512);return l.wrapS=l.wrapT=i,l.minFilter=p,l.magFilter=u,l.generateMipmaps=!0,l.needsUpdate=!0,l}var x=()=>({uZeit:{value:0},uRausch:{value:b()},uLicht:{value:Array.from({length:7},()=>new s)},uLichtF:{value:Array.from({length:7},()=>new l)}}),S=`
const vec3 MOND=${(e=>`vec3(${e.x.toFixed(5)},${e.y.toFixed(5)},${e.z.toFixed(5)})`)(v)};
const float MR=0.215;
vec3 nebelFarbe(vec3 d){
  float m=max(dot(d,MOND),0.), h=clamp(d.y*1.6,0.,1.);
  vec3 b=mix(vec3(.030,.018,.024),vec3(.010,.010,.018),h);
  return b+vec3(.17,.030,.026)*pow(m,5.)+vec3(.34,.060,.034)*pow(m,26.);
}
vec3 himmel(vec3 d,float klar){
  vec3 c=nebelFarbe(d); float a=acos(clamp(dot(d,MOND),-1.,1.));
  vec3 re=normalize(cross(vec3(0.,1.,0.),MOND)), ho=cross(MOND,re); vec2 p=vec2(dot(d,re),dot(d,ho))/sin(MR);
  float s=smoothstep(1.+.35*(1.-klar),1.-.012-.35*(1.-klar),a/MR);
  float z=sqrt(max(0.,1.-dot(p,p))); vec2 q=p/(1.+.55*z);
  float al=texture2D(uRausch,q*.42+.27).a;
  vec3 mo=mix(vec3(.30,.016,.010),vec3(1.55,.17,.055),clamp(al*1.25-.12,0.,1.))*(.42+.58*pow(z,.55));
  c=mix(c,mo,s);
  c+=vec3(.75,.12,.05)*exp(-max(a-MR,0.)*8.5)*(1.-s)*.55;
  float y=max(d.y+.10,.03); vec2 w=d.xz/y;
  float n1=texture2D(uRausch,w*vec2(.045,.10)+vec2(uZeit*.0016,.13)).r, n2=texture2D(uRausch,w*vec2(.13,.30)+vec2(uZeit*.003,.4)).g;
  float wo=smoothstep(.50,.86,n1*.78+n2*.30)*smoothstep(-.02,.10,d.y);
  float nah=exp(-a*3.2);
  vec3 wf=mix(vec3(.020,.015,.022),vec3(.62,.115,.055),nah*.75)*(.45+.9*n2);
  // Ränder der Wolkenfetzen leuchten gegen den Mond
  wf+=vec3(1.1,.24,.09)*nah*smoothstep(.75,.15,wo)*.55;
  return mix(c,wf,wo*mix(.94,.80,s));
}`,C=`
varying vec3 vWelt; uniform float uZeit; uniform sampler2D uRausch; uniform vec4 uLicht[7]; uniform vec3 uLichtF[7];
${S}`,w=`
{ vec3 zu=vWelt-cameraPosition; float dist=length(zu); vec3 ri=zu/dist;
  float bo=exp(-max(vWelt.y,0.)*.22); float f=1.-exp(-pow(max(dist-3.,0.)*(.008+.021*bo),1.12));
  gl_FragColor.rgb=mix(gl_FragColor.rgb,nebelFarbe(vec3(ri.x,ri.y+.05,ri.z)),min(f,.93)); }
#include <tonemapping_fragment>`,T=`
{ vec3 nW=inverseTransformDirection(normal,viewMatrix), vW=normalize(cameraPosition-vWelt);
  vec3 gl=vec3(0.), gs=vec3(0.); float gp=mix(160.,5.,roughnessFactor);
  for(int i=0;i<7;i++){ vec3 l=uLicht[i].xyz-vWelt; float d2=dot(l,l); l*=inversesqrt(d2); float a=uLicht[i].w/(1.+d2)*(i==6?NAH:1.), nl=dot(nW,l);
    gl+=uLichtF[i]*(a*max((nl+.22)/1.22,0.)); gs+=uLichtF[i]*(a*pow(max(dot(nW,normalize(l+vW)),0.),gp)*(gp+6.)*.05*step(0.,nl)); }
  reflectedLight.directDiffuse+=gl*diffuseColor.rgb*(1.-metalnessFactor*.82);
  reflectedLight.directSpecular+=gs*mix(vec3(.05),diffuseColor.rgb,metalnessFactor);
  float rand=pow(1.-clamp(dot(nW,vW),0.,1.),2.6)*smoothstep(-.35,.75,dot(nW,normalize(vec3(MOND.x,.55,MOND.z))));
  totalEmissiveRadiance+=RANDFARBE*rand;
  // Weiches Licht aus Blickrichtung, damit Kleidung und Waffe auch im Dunkeln lesbar bleiben
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.80,.68)*(FUELL*pow(max(dot(nW,normalize(vW+vec3(.25,.45,0.))),0.),1.4)*smoothstep(17.,5.,distance(vWelt,cameraPosition)));
}`;function E(e,t,n,r={}){return e.customProgramCacheKey=()=>`blutmond-${n}`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t,r.werte),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWelt;
${r.kopfV??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 wo4=vec4(transformed,1.);
#ifdef USE_INSTANCING
wo4=instanceMatrix*wo4;
#endif
vWelt=(modelMatrix*wo4).xyz;
${r.ortV??``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${C}
${r.kopfF??``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${r.farbe??``}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
${r.glanz??``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${r.normal??``}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${T.replace(`RANDFARBE`,r.rand??`vec3(.30,.045,.030)`).replace(`NAH`,r.nah??`1.`).replace(`FUELL`,r.fuell??`0.`)}
${r.leucht??``}`).replace(`#include <tonemapping_fragment>`,`${r.ende??``}
${r.nebel===!1?`#include <tonemapping_fragment>`:w}`)},e}var D=class e{p=[];n=[];c=[];w=[];u=[];get leer(){return this.p.length===0}dazu(e,t,n,r=0,i=.8,a=0,o){let s=e.index?e.toNonIndexed():e.clone();n&&s.applyMatrix4(n),s.attributes.normal||s.computeVertexNormals();let c=s.attributes.position,u=s.attributes.normal,d=new l(t),f=new l,p=new g,m=e.attributes.color?s.attributes.color:void 0,h=n&&n.determinant()<0;for(let e=0;e<c.count;e++){let t=h?e-e%3+[0,2,1][e%3]:e;p.fromBufferAttribute(c,t),this.p.push(p.x,p.y,p.z),this.n.push(u.getX(t),u.getY(t),u.getZ(t)),m?f.setRGB(m.getX(t),m.getY(t),m.getZ(t)).multiply(d):f.copy(d),o?.(p,f),this.c.push(f.r,f.g,f.b),this.w.push(r,i,a);let n=Math.abs(u.getX(t)),s=Math.abs(u.getY(t)),l=Math.abs(u.getZ(t));s>n&&s>l?this.u.push(p.x,p.z):n>l?this.u.push(p.z,p.y):this.u.push(p.x,p.y)}return s.dispose(),this}formen(t){let n=new Map;for(let r=0;r<this.p.length;r+=9){let i=`${Math.round((this.p[r]+this.p[r+3]+this.p[r+6])/3/t)}/${Math.round((this.p[r+2]+this.p[r+5]+this.p[r+8])/3/t)}`,a=n.get(i);a||n.set(i,a=new e);for(let e=0;e<9;e++)a.p.push(this.p[r+e]),a.n.push(this.n[r+e]),a.c.push(this.c[r+e]),a.w.push(this.w[r+e]);let o=r/3*2;for(let e=0;e<6;e++)a.u.push(this.u[o+e])}return[...n.values()].map(e=>e.form())}form(){let e=new f,t=(t,n,r)=>e.setAttribute(t,new o(n,r));return t(`position`,this.p,3),t(`normal`,this.n,3),t(`color`,this.c,3),t(`werte`,this.w,3),t(`uv`,this.u,2),e}},O=(e,t,n,r=`sammel`,i={})=>E(new d({vertexColors:!0,envMap:t,side:2}),e,r,{...i,werte:{uRand:n},rand:`uRand`,kopfV:`attribute vec3 werte; varying vec3 vWerte; varying vec3 vEigen;`,ortV:`vWerte=werte; vEigen=position;`,kopfF:`varying vec3 vWerte; varying vec3 vEigen; uniform vec3 uRand;
${i.kopfF??``}`,farbe:`vec3 sf=texture2D(uRausch,vEigen.xy*.9+vEigen.z*.37).rgb, sg=texture2D(uRausch,vEigen.zy*2.3+vEigen.x*.7).rgb;
      diffuseColor.rgb*=.70+.48*(.35*sf.g+.65*sg.g)*(.6+.8*sg.r);`,glanz:`metalnessFactor=vWerte.x*(1.-.35*smoothstep(.55,.8,sf.r)); roughnessFactor=clamp(${i.normal?`fract(vWerte.y+.002)`:`vWerte.y`}+(sg.g-.5)*.35,.12,1.);`,leucht:`totalEmissiveRadiance+=vColor.rgb*vWerte.z;`}),k=(e=0,t=0,n=0,r=0,i=0,o=0,s=1,l=s,u=s)=>new c().compose(new g(e,t,n),new m().setFromEuler(new a(r,i,o,`YXZ`)),new g(s,l,u));function A(n){let i=new r,a=new _(n),o=[],s=(n,r,a=0,s=0,c=0,l=!1)=>{let u=new e(n,24,16),d=new h({color:r,side:+!!l}),f=new t(u,d);return f.position.set(a,s,c),i.add(f),o.push(u,d),f};s(20,new l(.03,.032,.048),0,0,0,!0),s(4.6,new l(2.6,.42,.2),-1,7,-15),s(2.4,new l(2.4,.95,.28),12,0,7),s(2.4,new l(2.2,.85,.25),-13,0,6),s(3.4,new l(1.5,1,.45),3,4,14),s(5,new l(.16,.19,.28),-4,15,6);let c=s(9,new l(.05,.028,.02),0,-13,0);c.scale.y=.6;let u=n.toneMapping;n.toneMapping=0;let d=a.fromScene(i,.03);return n.toneMapping=u,a.dispose(),o.forEach(e=>e.dispose()),d}export{k as a,E as c,D as i,A as l,v as n,x as o,w as r,O as s,S as t,y as u};