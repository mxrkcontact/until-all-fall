import{E as e,Ln as t,Sr as n,_ as r,mt as i,pt as a,xt as o}from"./three.core-DIH64Hm0.js";var s=o.degToRad(8.7),c=o.degToRad(3.2),l=new n(Math.sin(c)*Math.cos(s),Math.sin(s),-Math.cos(c)*Math.cos(s)),u=new r(1,.33,.1),d=new n(.012,Math.tan(o.degToRad(31)),-1).normalize(),f={value:0},p={value:0},m={value:1};function h(){let n=new Uint8Array(65536),r=7,o=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++){let t=new Float32Array(16384);for(let n=4<<(e&1),r=.5;n<=64;n*=2,r*=.55){let e=Array.from({length:n*n},o);for(let i=0;i<128;i++)for(let a=0;a<128;a++){let o=a/128*n,s=i/128*n,c=o|0,l=s|0,u=o-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(t,r)=>e[r%n*n+t%n];t[i*128+a]+=r*((m(c,l)*(1-f)+m(c+1,l)*f)*(1-p)+(m(c,l+1)*(1-f)+m(c+1,l+1)*f)*p)}}let r=9,i=-9;for(let e of t)r=Math.min(r,e),i=Math.max(i,e);for(let a=0;a<16384;a++)n[a*4+e]=(t[a]-r)/(i-r)*255}let s=new e(n,128,128);return s.wrapS=s.wrapT=t,s.magFilter=a,s.minFilter=i,s.generateMipmaps=!0,s.needsUpdate=!0,s}var g=`
#ifdef FIGUR
varying float vStand;
#endif
uniform vec3 uSonne;
vec3 dunstfarbe(vec3 dir){ float s=max(dot(dir,uSonne),0.); return mix(vec3(.020,.036,.052),vec3(.44,.085,.024),pow(s,9.))+vec3(1.9,.62,.17)*pow(s,48.)*.42; }
vec3 dunst(vec3 c, vec3 welt, vec3 auge){ vec3 v=welt-auge; float d=length(v); float h=exp(-max(welt.y,0.)*.10);
  float f=1.-exp(-max(d-7.,0.)*.0150*(.35+.65*h)); c=mix(c,dunstfarbe(v/d),clamp(f,0.,.86));
  // Bodennebel: kriecht kniehoch in Fetzen über das Pflaster
  vec2 q=welt.xz+v.xz/d*welt.y*1.5; float n=texture2D(uRausch,q*.035).r*.6+texture2D(uRausch,q*.11+.4).g*.4; float t=exp(-max(welt.y,0.)*1.1)*(1.-exp(-max(d-3.,0.)*.20))*smoothstep(.24,.62,n);
  #ifdef FIGUR
  t*=smoothstep(-.7,-.2,vStand); // Wer unter dem Hof steht, etwa im Gewölbe, läge sonst ganz im Nebel. Es zählt, wo die Figur steht, damit Kopf und Beine gleich aussehen
  #endif
  return mix(c,vec3(.040,.066,.082)+dunstfarbe(v/d)*.8,t*.86); }`;function _(e,t){let n=t.zusatz??{};return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uSonne:{value:l},uRausch:{value:t.rauschen},uBodenschatten:{value:t.bodenschatten??null}},n.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWelt; varying vec3 vWeltN;
#ifdef FIGUR
varying float vStand;
#endif
${n.kopfV??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 weltP=vec4(transformed,1.); vec3 weltNn=objectNormal;
        #ifdef USE_INSTANCING
        weltP=instanceMatrix*weltP; weltNn=mat3(instanceMatrix)*weltNn;
        #endif
        vWelt=(modelMatrix*weltP).xyz; vWeltN=mat3(modelMatrix)*weltNn;
        #ifdef FIGUR
        vStand=modelMatrix[3].y;
        #endif
${n.hauptV??``}`);let r=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWelt; varying vec3 vWeltN; uniform sampler2D uRausch;
        ${t.bodenschatten?`uniform sampler2D uBodenschatten;`:``}
        ${g}
${n.kopfF??``}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
{ float weit=mix(1.,.1,smoothstep(-2.,18.,vWelt.z)); reflectedLight.directDiffuse*=weit;${t.art===`schlicht`?``:` /* Holz und Eisen direkt neben einer Flamme glühen, werden aber nicht weiß */ vec3 dd=reflectedLight.directDiffuse; reflectedLight.directDiffuse*=min(1.,2./max(max(dd.r,max(dd.g,dd.b)),.001));`} reflectedLight.directSpecular*=weit; }`).replace(`#include <opaque_fragment>`,`outgoingLight=dunst(outgoingLight,vWelt,cameraPosition);
${n.ende??``}
#include <opaque_fragment>`);t.art!==`schlicht`&&(r=r.replace(`#include <map_fragment>`,`
        vec3 wn=normalize(vWeltN); vec2 fl=${t.art===`boden`?`vWelt.xz`:`(abs(wn.x)>abs(wn.z)?vWelt.zy:vWelt.xy)`};
        vec4 r1=texture2D(uRausch,fl*.021), r2=texture2D(uRausch,fl*.11+.3);
        float mi=smoothstep(.44,.56,r1.r*.75+r2.g*.25); vec2 uvB=vMapUv*.93+vec2(.37,.61);
        vec4 sampledDiffuseColor=mix(texture2D(map,vMapUv),texture2D(map,uvB),mi);
        diffuseColor*=sampledDiffuseColor;
        diffuseColor.rgb*=.62+.72*r1.g; diffuseColor.rgb*=mix(vec3(1.06,1.,.92),vec3(.9,.97,1.05),r1.a);`).replace(`#include <normal_fragment_maps>`,`
          vec3 mapN=mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(normalMap,vNormalMapUv*.93+vec2(.37,.61)).xyz,mi)*2.-1.;
          mapN.xy*=normalScale; normal=normalize(tbn*mapN);`),t.art===`mauer`&&(r=r.replace(`#include <color_fragment>`,`#include <color_fragment>
        float fuss=exp(-max(vWelt.y,0.)*.9), lauf=smoothstep(.55,.8,texture2D(uRausch,vec2(fl.x*.13,fl.y*.012)).r);
        diffuseColor.rgb*=1.-.45*fuss-.32*lauf;
        float moos=smoothstep(.56,.74,r2.r*.45+r1.b*.35+fuss*.28+max(wn.y,0.)*.35); float hell=dot(diffuseColor.rgb,vec3(.33));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.44,.26)*(hell*.8+.01),moos*.7);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          { float a=texture2D(uRausch,fl*.05).r*.72+texture2D(uRausch,fl*.17).g*.28, nah=exp(-length(vWelt.xz-vec2(0.,-23.))*.11)*smoothstep(.42,.62,texture2D(uRausch,fl*.03+.5).b); float g=abs(a-.5); totalEmissiveRadiance+=(vec3(1.5,.13,.03)*(1.-smoothstep(.0,.007,g))+vec3(.16,.010,.004)*exp(-g*60.))*nah; }`)),t.art===`boden`&&(r=r.replace(`#include <color_fragment>`,`#include <color_fragment>
        float rand=${t.bodenschatten?`texture2D(uBodenschatten,vWelt.xz/52.+.5).r`:`1.`}; float hell=dot(diffuseColor.rgb,vec3(.33));
        float fuge=1.-smoothstep(.10,.34,hell); float moos=smoothstep(.42,.72,r1.b*.6+r2.r*.35+(1.-rand)*.5);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.36,.11)*(hell*.8+.05),moos*(.35+.6*fuge));
        float sand=smoothstep(.55,.8,r1.g*.6+r2.b*.4); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.17,.11),sand*(.25+.55*fuge));
        diffuseColor.rgb*=.35+.65*rand; float nass=smoothstep(.50,.63,r1.b*.62+r2.g*.38)*smoothstep(.3,.7,rand); diffuseColor.rgb*=1.-.5*nass;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(clamp(roughnessFactor*mix(.5,.95,r2.b),.24,1.),.09,nass*.9);`).replace(`normal=normalize(tbn*mapN);`,`normal=normalize(mix(normalize(tbn*mapN),normalize(vNormal),nass*.8));`))),n.farbe&&(r=r.replace(`#include <color_fragment>`,`#include <color_fragment>
${n.farbe}`)),n.rau&&(r=r.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${n.rau}`)),n.metall&&(r=r.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
${n.metall}`)),n.normale&&(r=r.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${n.normale}`)),n.leuchten&&(r=r.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${n.leuchten}`)),e.fragmentShader=r},e.customProgramCacheKey=()=>`goldstunde-${t.art}-${!!t.bodenschatten}-${n.farbe??``}${n.leuchten??``}${n.rau??``}${n.ende??``}`,e}var v=[{schaerfe:1,schatten:1,strahlen:40},{schaerfe:.92,schatten:1,strahlen:40},{schaerfe:.85,schatten:1,strahlen:40},{schaerfe:.78,schatten:2,strahlen:32},{schaerfe:.71,schatten:2,strahlen:24},{schaerfe:.64,schatten:2,strahlen:20},{schaerfe:.57,schatten:3,strahlen:16},{schaerfe:.5,schatten:3,strahlen:12}],y=52,b=40,x=57,S=.025,C=3,w=[17,22,28,35],T=3,E=`auto`;function D(e){E=e}var O=!1,k=0;function A(e){return O&&e-k<24&&e>k?!0:(k=e,!1)}var j=class{stufe=0;vorher=0;dauern=[];zeit=0;ruhe=1;gut=0;lahm=0;grenze=-1;sperre=0;warten=30;versuch;anfang;fest;unten=0;halbRest=0;halbDauer=90;constructor(){O=!1}beginne(e){this.stufe=w.filter(t=>e>t).length}bild(e){let t=(e-this.vorher)/1e3;if(this.vorher=e,t<=0||t>.25)return v[this.stufe];let n=Math.max(this.hoechste(),Math.min(this.tiefste(),this.stufe));if(n!==this.stufe&&(this.takte(!1),this.setze(n),this.fest=this.anfang=void 0),this.ruhe>0)return this.ruhe-=t,v[this.stufe];if(this.versuch){if(this.versuch.seit+=t,t>S&&++this.versuch.zuckt>C)return this.warten=Math.min(300,this.warten*4),this.leichter(1),v[this.stufe];this.versuch.seit>12?(this.versuch=void 0,this.grenze=this.stufe-1,this.warten=30):this.versuch.seit%1<t&&(this.versuch.zuckt=0)}return this.zeit+=t,this.dauern.push(t),this.zeit>=1&&this.urteile(),v[this.stufe]}hoechste(){return E===`fluessig`?T:0}tiefste(){return E===`schoen`?2:v.length-1}urteile(){let e=this.dauern.sort((e,t)=>e-t),t=Math.max(1,e.length-2),n=t/e.slice(0,t).reduce((e,t)=>e+t,0),r=e.filter(e=>e>S).length,i=this.zeit;if(this.dauern=[],this.zeit=0,this.sperre-=i,O)(this.halbRest-=i)<=0&&this.takte(!1);else{if(this.gut=n>=x&&r<=2?this.gut+i:0,this.lahm=n<y||r>C?this.lahm+1:0,this.fest!==void 0){if(Math.abs(n-this.fest)<this.fest*.12)return;this.fest=void 0,this.anfang=void 0}if(n<b||this.lahm>1){if(this.anfang??={je:n,stufe:this.stufe},this.stufe>=4&&this.stufe-this.anfang.stufe>=2&&n<this.anfang.je*1.05){this.fest=n,this.setze(this.anfang.stufe);return}this.stufe<this.tiefste()?this.leichter(n<b?2:1):n>32&&++this.unten>=(this.halbDauer>90?1:2)&&this.takte(!0)}else{this.unten=0,this.lahm||(this.anfang=void 0);let e=this.stufe-1;e>=this.hoechste()&&this.gut>=8&&(e>this.grenze||this.sperre<=0)&&(this.setze(e),e<=this.grenze&&(this.versuch={seit:0,zuckt:0}))}}}leichter(e){this.grenze=Math.max(this.grenze,this.stufe),this.sperre=this.warten,this.setze(Math.min(this.tiefste(),this.stufe+e))}takte(e){O!==e&&(O=e,this.unten=0,this.lahm=this.gut=0,this.ruhe=.3,e&&(this.halbRest=this.halbDauer,this.halbDauer=Math.min(600,this.halbDauer*2)))}setze(e){this.stufe=e,this.ruhe=.3,this.gut=this.lahm=this.unten=0,this.versuch=void 0,this.dauern=[],this.zeit=0}};export{g as a,u as c,m as d,_ as f,D as i,p as l,j as n,d as o,f as p,A as r,l as s,v as t,h as u};