import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as E,_ as D,_t as O,at as k,b as A,c as ee,ct as te,d as j,dt as M,et as N,f as ne,ft as P,g as re,gt as ie,h as F,ht as I,i as ae,it as oe,j as se,k as L,l as ce,lt as le,m as ue,mt as R,n as de,nt as et,ot as tt,p as nt,pt as z,q as rt,r as it,rt as at,st as ot,t as st,tt as ct,u as lt,ut,v as dt,vt as en,w as B,x as tn,y as nn,z as rn}from"./index-D5f_iGHq.js";function an(e,t,n,r){let o=document.createElement(`canvas`);o.width=512,o.height=640;let s=o.getContext(`2d`,{willReadFrequently:!0});s.fillStyle=s.strokeStyle=`#e65326`,s.lineCap=s.lineJoin=`round`;function c(e,t){s.lineWidth=t,s.stroke(new Path2D(e))}s.fill(new Path2D(`M86 305 Q114 260 195 253 Q280 220 348 269 L361 355 Q397 410 358 480 Q335 545 297 562 Q209 597 135 526 Q95 473 86 305Z`));for(let[e,t]of[[42,`M113 322 Q97 276 76 244 M73 235 L53 187 M50 178 L40 151`],[52,`M177 287 L152 218 M150 208 L131 148 M129 138 L115 92`],[55,`M245 265 L239 180 M239 169 L233 107 M233 97 L233 52`],[51,`M318 276 L332 194 M333 184 L347 129 M350 122 L364 82`],[62,`M322 445 Q361 378 409 369 M418 363 Q475 331 465 301`]])c(t,e);s.globalCompositeOperation=`destination-out`;for(let e of[`M89 340 Q126 319 201 320 T300 303`,`M356 324 Q215 382 253 474 T239 553`,`M349 308 Q254 358 224 356 T132 380`,`M178 437 Q207 479 188 510`,`M279 276 Q212 314 138 297`,`M332 416 Q320 445 292 462`,`M294 527 Q300 520 307 497`,`M229 376 Q243 416 216 469`,`M86 232 L59 244 M177 203 L131 214 M266 172 L215 177 M358 191 L313 185 M396 355 L424 391`])c(e,3);let l=312,u=()=>(l=Math.imul(l,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<12300;e++){let e=u()*512,t=u()*640,n=.6+u()**7*6;s.globalAlpha=.16+u()*.84,s.fillRect(e,t,n,n*.49)}let d=s.getImageData(0,0,512,640);for(let e=3;e<d.data.length;e+=4)d.data[e]*=.31+.69*u();s.putImageData(d,0,0);let f=new m(o);f.colorSpace=le;let p=a(e,new et(.334,.418),i(0xffdbac,{map:f,transparent:!0,roughness:.89,bumpMap:j(`mossc`),bumpScale:.007,depthWrite:!1}),t,n,r);p.castShadow=!1,p.rotation.z=.092}var{sin:V,cos:H,PI:on}=Math;function sn(e,n){let r=i(0xdfaa76,{map:j(`woodc`),normalMap:j(`woodn`)}),o=i(8868664,{map:j(`woodc`),normalMap:j(`woodn`)}),s=i(4210240,{metalness:.42,roughness:.36}),c=i(0xf0af5f,{metalness:.38,roughness:.26}),u=i(0x9babb0,{map:j(`mossc`),bumpMap:j(`mossc`),bumpScale:.036}),d=b(e),f=b(e,0,0,-5),p=b(e,2.61,1.98,-3.69),m=(e,n,r,i,o,s,c,l)=>a(e,new t(s,c,l),n,r,i,o);for(let e of[-1,1]){for(let t=0;t<9;t++)for(let n=0;n<6;n++)m(d,u,e*(1.93+n*1.41+t%2*.38),t*.58+.22,-5.5,1.39,.561,1.63);m(d,o,e*1.36,2.3,-4.32,.42,5.1,.56);for(let t of[.23,1.65,3.83,4.58])m(d,s,e*1.36,t,-4.32,.47,.22,.61);m(d,r,e*1.36,3.98,-3.91,.37,.45,1.62);for(let t=0;t<4;t++)m(d,o,e*(1.4+t*.034),2,-7-t*1.61,.26,4,.31),m(d,r,0,3.9,-7-t*1.61,3.4,.28,.31)}for(let e=-13;e<=13;e++)m(d,r,e*.29,4.74,-4.49,.18,.18,2.04).rotation.x=.31,a(d,new l(.123,.143,2.41,12),s,e*.29,4.91,-4.51).rotation.x=on*.5+.31;for(let e=0;e<12;e++)m(f,r,e*.203-1.11,1.92,0,.196,3.94,.26);for(let e of[.28,1.82,3.47]){m(f,s,0,e,.181,2.54,.18,.124);for(let t=-4;t<=4;t++)m(f,c,t*.247,e,.268,.051,.056,.06)}for(let e of[-.22,.22]){for(let t of[1.32,1.54])a(p,new z(t,.08,8,64),r,0,0,e);a(p,new z(.36,.062,9,38),c,0,0,e);for(let t=0;t<16;t++){let n=t*on/8;m(p,o,.84*V(n),.84*H(n),e,.119,1.47,.113).rotation.z=-n,m(p,r,1.51*V(n),1.51*H(n),0,.12,.43,.69).rotation.z=-n,m(p,c,1.51*V(n),1.51*H(n),.38,.081,.09,.07).rotation.z=-n}}a(p,new l(.245,.275,1.55,32),s).rotation.x=on/2,a(p,new l(.164,.162,.13,10),c,0,0,.82).rotation.x=on/2;let h=i(0x9c7450,{metalness:.26,roughness:.48,map:j(`linenc`)}),g=i(2169881,{roughness:.87}),_=i(0xb7bbb4,{map:j(`mossc`),bumpMap:j(`mossc`),bumpScale:.011});m(d,s,-2.57,1.73,-4.66,.52,.67,.085),m(d,_,-2.57,1.73,-4.617,.47,.609,.048),an(e,-2.57,1.73,-4.591);for(let e of[-.192,.192])for(let t of[-.258,.258])a(d,new l(.019,.024,.016,8),h,e-2.57,t+1.73,-4.59).rotation.x=on/2;m(d,s,-4.2,1.84,-4.665,2.52,1.67,.074),m(d,_,-4.2,1.84,-4.629,2.46,1.625,.066);for(let e=0;e<312;e++){let t=e%5,n=Math.floor(e/5),r=Math.floor(n/9),i=-3.117-n%9*.267+(t===4?0:(1.5-t)*.045),a=2.49-.215*r+.008*H(e*8),o=(t===4?.214:.122)+.011*V(19*e),s=(t===4?-1.061:.107)+.076*V(46*e);m(d,g,i,a,-4.595,.017,o,.004).rotation.z=s,m(d,h,i+.004,a-.003,-4.591,.008,o*.94,.003).rotation.z=s}for(let e of[f,p,d])B(e);let v=a(e,new et(19,12,120,90),i(3767681,{roughness:.17,metalness:.13,transparent:!0,opacity:.83}),0,.051,-7.42);v.castShadow=!1,v.rotation.x=-on/2;let y=v.geometry.attributes.position,x=new at(0xff8238,5,7),S=n(0xff9a32,3.1);x.position.set(.13,1.44,-6),S.position.set(.13,1.46,-6.59);let C=new at(0x9cd9ff,14,9);C.position.set(-2.2,2.68,-2.41),e.add(x,S,C);let w=[],T=new E({color:0xffc96a});for(let t of[-1,1]){let r=b(e);m(r,o,0,.033,0,.33,.06,.33),m(r,T,0,.188,0,.241,.287,.241);for(let e of[-.126,.126])for(let t of[-.126,.126])m(r,o,t,.187,e,.015,.315,.015);for(let e of[.071,.319])m(r,h,0,e,0,.282,.021,.282);B(r);let i=n(0xff7928,1.64,.72);i.position.set(0,.15,.13),r.add(i);let a=new at(0xff7c29,1.82,2.4);a.position.set(0,.28,.18),r.add(a),w.push({s:t,body:r,light:a})}let D=0,O=0;return(e,t,n,r,i)=>{D=Math.min(t.solved?1:t.pins*.08,D+i*.43),f.position.y=D*3.55,p.rotation.z=-D*on*1.5+(t.broken?-.21:0),p.rotation.y=t.broken?.49:0,x.intensity=t.lamp?21:4+.27*V(e*8),S.material.opacity=t.lamp?.97:.32,t.lamp&&(O=Math.min(1,O+i*.23));for(let{s:n,body:r,light:i}of w)r.visible=!!t.lamp&&(n===-1||t.twoLights),r.position.set(.56*n+.086*H(e*1.52+n),.068+.015*V(e*3+n),-5.3+O*2.7+.22*n+.14*H(e*.85)),r.rotation.set(.052*V(2*e+n),.21*n+.21*H(.71*e),.091*V(2.4*e+n)),i.intensity=r.visible?1.82+.13*V(e*8):0;for(let t=0;t<y.count;t++){let n=y.getX(t),r=y.getY(t);y.setZ(t,.022*V(4*r-e*2+V(n*4))+.013*H(7*r+3*n+e*2)+.007*V(17*r-e*5+n*8))}y.needsUpdate=!0,v.geometry.computeVertexNormals()}}var{smoothstep:cn}=u;function ln(e){let t=e.phase===`fire`,n=e.phase===`smoke`,r=n?e.timer:t?e.timer-e.delay:1,i=t?cn(e.timer/e.delay,.46,.962):+!!n,a=n?cn(r,.008,.308):0;return{age:r,lead:i,tail:a,core:cn(i,0,.24)*(1-cn(a,0,.61))}}var U;function un(){if(U)return U;let e=new Uint8Array(2*64**3),t=new Float32Array(e.length),n=1271,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296-.5;for(let[e,n,i]of[[4,.78,0],[8,.43,.65],[16,.24,.45],[32,.111,.29],[64,.05,.16]]){let a=Float32Array.from({length:e**3},r),o=64/e,s=Array.from({length:64},(e,t)=>cn(t%o,0,o)),c=e-1,l=0;for(let r=0;r<64;r++){let u=Math.floor(r/o),d=e*e*u,f=e*e*(u+1&c);for(let u=0;u<64;u++){let p=Math.floor(u/o),m=e*p,h=e*(p+1&c),g=d+m,_=d+h,v=f+m,y=f+h;for(let e=0;e<64;e++){let d=Math.floor(e/o),f=d+1&c,p=s[e],m=s[u],h=s[r],b=(a[g+d]*(1-p)+a[g+f]*p)*(1-m)+(a[_+d]*(1-p)+a[_+f]*p)*m,x=(a[v+d]*(1-p)+a[v+f]*p)*(1-m)+(a[y+d]*(1-p)+a[y+f]*p)*m,S=b*(1-h)+x*h;t[l++]+=S*n,t[l++]+=S*i}}}}for(let n=0;n<e.length;n++)e[n]=Math.max(0,Math.min(255,128+t[n]*296));return U=new f(e,64,64,64),U.format=tt,U.wrapS=U.wrapT=U.wrapR=ot,U.minFilter=U.magFilter=rt,U.needsUpdate=!0,U}function dn(e){let t={value:new O},n={value:new O},r={value:0},i={value:0},a={value:0},o={value:40},c=new M({uniforms:{origin:t,delta:n,clock:r,lead:i,tail:a,layers:o,flow:{value:un()}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
   uniform vec3 origin,delta;
   uniform float layers,lead,tail;
   varying vec3 local;
   varying float spacing;
   void main(){
    float back=tail*delta.z-.13-.64*tail;
    float front=lead*delta.z+.18+.73*lead;
    spacing=(front-back)/layers;
    float z=back+(float(gl_InstanceID)+.5)*spacing;
    float u=clamp(z/delta.z,tail,lead);
    float span=.255+1.23*min(lead,u+.31);
    local=vec3(delta.xy*u+position.xy*span,z);
    local.y=clamp(local.y,.018-origin.y,.43);
    gl_Position=projectionMatrix*viewMatrix*vec4(origin+local,1.);
   }`,fragmentShader:`
   uniform vec3 origin,delta;
   uniform highp sampler3D flow;
   uniform float clock,lead,tail;
   varying vec3 local;
   varying float spacing;
   void main(){
    float u=dot(local,delta)/dot(delta,delta);
    if(u<tail-.064||u>lead+.138)discard;
    vec3 side=local-u*delta;
    float t=clamp(u,0.,1.);
    float x=dot(side,normalize(vec3(delta.z,0.,-delta.x)));
    float y=dot(side,normalize(cross(delta,vec3(delta.z,0.,-delta.x))));
    vec2 st=vec2(x,y);
    float width=.147+t*(.26+.26*t);
    if(dot(st,st)>width*width*4.84)discard;
    float travel=u*length(delta);
    // Turbulent mixing on the cooler boundary. Outer gases rise and
    // fall behind the faster core, rolling into knots at the leading edge.
    float speed=travel-clock*4.4;
    float radial=length(st)/width;
    vec3 q=vec3(st*1.32,speed*.62-.15*radial);
    vec2 curl=texture(flow,q*.68).rg-.5;
    vec2 small=texture(flow,q*1.43+.146*curl.grr+vec3(0.,-.43*clock,.74*clock)).rg-.5;
    float roll=sin(9.7*travel-24.*clock+3.1*curl.x);
    st-=width*vec2(.31*sin(speed*4.1)+.26*curl.y,.24*roll+.29*t);
    float plume=length(st)/width;
    float turbulence=dot(curl,vec2(.87,.41))+dot(small,vec2(.51,.39));
    float nose=smoothstep(lead-.19,lead+.138,u);
    float heat=1.16-.91*plume+.13*roll-.31*t+turbulence*(.59+.87*t)-1.12*nose;
    heat-=1.-smoothstep(tail-.06,tail+.046,u);
    float density=smoothstep(-.28,.68,heat)*smoothstep(0.,.16,lead-tail);
    float depth=spacing*(6.4-2.8*t)*density;
    float a=1.-exp(-depth);
    vec3 coal=vec3(.074,.023,.013);
    vec3 color=mix(coal,vec3(1.37,.056,.003),smoothstep(-.14,.28,heat));
    color=mix(color,vec3(2.94,.72,.034),smoothstep(.26,.65,heat));
    color=mix(color,vec3(4.78,3.83,1.43),smoothstep(.64,1.08,heat));
    gl_FragColor=vec4(color*a,a);
   }`}),l=new s(new et(2,2),c,o.value);return l.frustumCulled=!1,l.visible=!1,e.add(l),(e,s,c,u,d)=>{r.value=e,l.visible=u.lead-u.tail>.002,l.visible&&(i.value=u.lead,a.value=u.tail,s.phase!==`fire`&&n.value.z||(t.value.copy(c),n.value.set(s.aim,.023,.14).sub(c)),l.count=o.value=d<.83?22:40)}}function er(e){let t={value:0},n={value:22},r={value:0},i=new M({uniforms:{age:t,layers:n,clock:r,flow:{value:un()}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
   uniform float age,layers;
   varying vec3 local;
   void main(){
    float z=(float(gl_InstanceID)+.5)/layers*2.-1.;
    float spread=.29+1.12*smoothstep(-.19,.17,age)+.34*max(0.,age);
    float width=spread*sqrt(1.-z*z);
    float rise=smoothstep(.04,1.58,age);
    float y=(position.y+1.)*(.92+.19*rise)+.72*rise;
    local=vec3(position.x*width,y,z*spread);
    vec3 pos=local+vec3(.39*rise+.16*y,.0,-.17*rise);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
   uniform highp sampler3D flow;
   uniform float age,layers,clock;
   varying vec3 local;
   void main(){
    float t=max(age,0.);
    float rise=smoothstep(.04,1.58,age);
    float spread=.29+1.12*smoothstep(-.19,.17,age)+.34*t;
    vec2 flatPoint=local.xz/spread;
    float r=length(flatPoint);
    float height=local.y-.72*rise;
    float drag=t/(1.+t*3.);
    vec3 coord=vec3(flatPoint.x,height*.61,flatPoint.y);
    coord.y-=drag*1.52+.22*clock;
    vec2 billow=texture(flow,coord*.52).rg-.5;
    vec2 edge=texture(flow,coord*1.19+.166*billow.xyx).rg-.5;
    float turbulence=dot(billow,vec2(.63,.39))+dot(edge,vec2(.38,.18));
    float torus=1.-smoothstep(.0,.44,abs(r-.57));
    float front=1.-smoothstep(.48,1.,r+.26*turbulence);
    float buoyancy=height-.51*drag-.29*torus;
    float hot=.92-buoyancy*.99-r*.73+1.54*turbulence-1.11*smoothstep(.12,.48,t);
    float fire=smoothstep(.0,.64,hot)*(1.-smoothstep(.21,.5,t));
    float smoke=smoothstep(-.13,.14,turbulence+.032)*smoothstep(.0,.52,height)
      *(1.-smoothstep(.55,1.71,buoyancy))*.21;
    float coverage=front*smoothstep(-.18,-.03,age)*(1.-smoothstep(.31,1.47,t));
    float depth=coverage*(fire+smoke)*10.*spread/layers;
    float glow=1.-smoothstep(.08,.51,t);
    vec3 soot=mix(vec3(.19,.225,.245),vec3(.036,.024,.021),glow);
    soot+=glow*vec3(.51,.058,.009)*max(0.,1.24-height);
    vec3 col=mix(soot,vec3(1.63,.213,.008),fire);
    col=mix(col,vec3(3.14,1.18,.091),smoothstep(.47,1.1,hot)*glow);
    float a=1.-exp(-depth);
    gl_FragColor=vec4(col*a,a);
   }`}),a=new s(new et(2,2),i,n.value);a.frustumCulled=!1,a.visible=!1,a.renderOrder=1,e.add(a);let o=-1/0;return(e,i,s,c)=>{(i.phase===`arrival`||i.phase===`lost`)&&(o=-1/0),s.age>=-.19&&s.age<.52&&(o=e-s.age,a.position.set(i.aim,.023,.14)),t.value=e-o,r.value=e,a.visible=t.value>=-.19&&t.value<1.47,a.count=n.value=c<.83?13:22}}function tr(e){let t=dn(e),n=er(e),r=nr(e);return(e,i,a,o)=>{let s=ln(i);return t(e,i,a,s,o),n(e,i,s,o),r(i.aim,s.age),s.core}}function nr(t){let n=new s(new N(1),new E({color:0xffba39,transparent:!0,blending:2,depthWrite:!1}),106);t.add(n),n.frustumCulled=!1,n.renderOrder=2;let r=new e,i=127,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296,o=Array.from({length:n.count},()=>{let e=a()*Math.PI*2,t=1.12+a()*2.13;return{x:t*Math.cos(e),z:t*Math.sin(e),y:1.55+a()*4.1,w:.004+a()*.009,delay:a()*.21}});return(e,t)=>{if(n.visible=t>-.19&&t<.51,n.visible){n.position.set(e,.018,.14),n.material.opacity=1-u.smoothstep(t,.29,.51);for(let[e,{x:i,y:a,z:s,delay:c,w:l}]of o.entries()){let o=Math.max(0,t+.114-c);r.position.set(i*(o+.092),.051+o*(a-o*4.9),s*(o+.092)),r.scale.set(l,l,o>0&&r.position.y>.041?l*6:0),r.lookAt(r.position.x+i,r.position.y+a-o*9.8,r.position.z+s),r.updateMatrix(),n.setMatrixAt(e,r.matrix)}n.instanceMatrix.needsUpdate=!0}}}function rr(e,t){let n=new M({uniforms:{cloud:{value:j(`mossc`)}},transparent:!0,depthWrite:!1,vertexShader:`
   varying vec2 st;
   varying vec3 state;
   void main(){
    state=instanceColor;
    st=uv*2.-1.;
    vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    center.xy+=position.xy*instanceMatrix[0].x;
    gl_Position=projectionMatrix*center;
   }`,fragmentShader:`
   varying vec2 st;
   varying vec3 state;
   uniform sampler2D cloud;
   void main(){
    float life=state.x,seed=state.y;
    vec2 p=st*.38+vec2(seed,-life*.32);
    float eddy=texture2D(cloud,p).g;
    float curl=texture2D(cloud,p*2.7+.3*eddy).r;
    float rim=1.-smoothstep(.07,1.,dot(st,st)+.33*(curl-.3));
    float density=clamp(.17+.85*eddy+.8*curl,0.,1.);
    vec3 tint=mix(vec3(.44,.404,.37),vec3(.99,.253,.061),state.z*(1.-life));
    gl_FragColor=vec4(tint,rim*density*.32*sin(3.14159*life));
   }`}),r=new s(new et(1,1),n,36);r.frustumCulled=!1,e.add(r);let i=Array.from({length:36},()=>({start:new O,drift:new O,birth:-10,heat:0})),a=new T,c=new O,l=new o,u=-1,d=0;return(e,n,o)=>{if(e-u>.042&&Math.sin(e*2.31+.46)<-.32&&o<.95){u=e;for(let r of[-1,1]){let a=i[d++%36];a.birth=e,a.heat=n,a.start.set(r*.307,.127,2.067).applyQuaternion(t.quaternion).add(t.position),a.drift.set(r*(.51+.16*Math.cos(e*34)),.31,.86+.13*Math.sin(e*25)).applyQuaternion(t.quaternion)}}let s=0;for(let[t,n]of i.entries()){let i=e-n.birth;if(i<0||i>=.71)continue;let o=i/.71;c.copy(n.start).addScaledVector(n.drift,i*(1-o*.32)),c.x+=o*o*(.25+.17*Math.sin(t*17+o*5)),c.y+=o*o*(.46+.14*Math.cos(t*11));let u=.103+.57*o;r.setMatrixAt(s,a.makeScale(u,u,u).setPosition(c)),r.setColorAt(s++,l.setRGB(o,t*.312,n.heat))}r.count=s,r.visible=s>0,s&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0)}}var{PI:W,sin:ir,cos:ar}=Math,or=2*W,{lerp:sr,smoothstep:G}=u;function cr(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,1024,1024),t.lineJoin=`round`;let n=(e,n)=>{t.beginPath(),n(),t.strokeStyle=`#ff0000`,t.lineWidth=e+7,t.stroke(),t.strokeStyle=`#ffff00`,t.lineWidth=e,t.stroke()};for(let e=0;e<2;e++){t.save(),t.translate(0,e?768:256);for(let e of[-1,1]){n(2,()=>{t.moveTo(6,111*e),t.lineTo(1018,111*e)}),n(4,()=>{t.moveTo(7,128*e),t.lineTo(1017,128*e)});for(let r=0;r<20;r++){let i=12+r*52;n(2,()=>t.arc(i,e*158,29,e<0?0:W,e<0?W:or))}}if(e)for(let e of[[[91,-83],[81,76],[207,73]],[[363,-71],[316,-81],[267,-57],[254,29],[294,77],[343,72],[390,30],[386,-46],[350,-79]],[[435,-79],[463,78],[523,-32],[556,79],[618,-76]],[[764,-78],[665,-71],[651,78],[774,69]],[[663,1],[745,-5]],[[822,81],[833,-77],[928,-77],[948,-30],[915,4],[835,9]],[[886,8],[958,84]]]){n(13,()=>{for(let n of e)t.lineTo(...n)});for(let[n,r]of e)t.fillStyle=`#ffff00`,t.beginPath(),t.moveTo(n-9,r+7),t.lineTo(n+13,r-12),t.lineTo(n+5,r+8),t.fill()}else{t.fillStyle=`#ffff00`,t.strokeStyle=`#ff0000`,t.lineWidth=9,t.font=`142px "Hiragino Mincho ProN","Noto Serif CJK JP",serif`,t.textAlign=`center`,t.textBaseline=`middle`;let e=`八月十七日`;for(let n=0;n<5;n++){let r=127+n*168;t.strokeText(e[n],r,7),t.fillText(e[n],r,7)}for(let e of[84,67])n(4,()=>t.rect(903-e/2,-e/2,e,e));t.font=`49px serif`,t.fillText(`父`,903,6),t.strokeStyle=`#f00`,t.lineWidth=13,t.beginPath(),t.moveTo(697,-239);for(let[e,n]of[[661,-153],[652,-93],[604,-27],[626,27],[649,36],[607,78],[577,151],[593,245]])t.lineTo(e,n);t.stroke(),t.lineWidth=5,t.beginPath(),t.moveTo(624,27),t.lineTo(581,39),t.lineTo(542,87),t.stroke()}t.restore()}let r=new m(e);return r.anisotropy=4,r.wrapT=ot,r}function lr(){let e=i(0xa56634,{roughness:.36,metalness:.43}),t=cr();return e.customProgramCacheKey=()=>`lowerBell`,e.onBeforeCompile=e=>{e.uniforms.grime={value:j(`mossc`)},e.uniforms.die={value:t},e.vertexShader=`varying vec3 brass;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
brass=position;`),e.fragmentShader=`varying vec3 brass;uniform sampler2D grime,die;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 p=brass.xy+brass.z*vec2(.65,-.43);
   vec2 stain=texture2D(grime,p*4.2).rg;
   vec2 grit=texture2D(grime,p*16.1).gr;
   float oxide=smoothstep(.22,.53,stain.x+.82*grit.y);
   float dry=.034+grit.x*.75+.62*stain.y;
   float arc=atan(brass.z,brass.y)/6.2831853;
   vec2 coord=vec2((brass.x+.128)/.407,.75-arc+.108);
   vec2 tool=texture2D(die,coord).rg;
   float face=step(0.,coord.x)*step(coord.x,1.)*smoothstep(.069,.083,length(brass.yz));
   tool*=face;
   tool.g*=smoothstep(.017,.19,grit.x+.26*stain.y);
   float patina=oxide*(1.-tool.r);
   diffuseColor.rgb=mix(vec3(.64,.296,.091)*(.38+dry),vec3(.034,.113,.108)*(.59+dry),patina);
   diffuseColor.rgb*=1.-tool.r*.97;
   diffuseColor.rgb+=tool.g*vec3(.82,.45,.16);
   float height=.23*dry-.087*oxide-.49*tool.r+.29*tool.g;
  `).replace(`#include <roughnessmap_fragment>`,`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(.24+.27*oxide+.38*grit.x-.134*tool.g,.17,.75);
  `).replace(`#include <normal_fragment_maps>`,`
   #include <normal_fragment_maps>
   normal=normalize(normal+vec3(-dFdx(height),-dFdy(height),0.)*1.72);
  `).replace(`#include <opaque_fragment>`,`
   vec3 refl=reflect(-normalize(vViewPosition),normal);
   float sky=pow(max(0.,refl.y*.84+.16),4.);
   float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
   outgoingLight+=vec3(.27,.29,.26)*sky*(1.-.84*patina)+vec3(.28,.11,.041)*rim*(.29+dry);
   outgoingLight=outgoingLight*(1.-.94*tool.r)+vec3(.97,.54,.116)*tool.g*(.75+dry);
   #include <opaque_fragment>
  `)},{material:e,relief:t}}function ur(e){let t=b(e),n=b(t),{material:r,relief:o}=lr(),s=i(0xe4ac52,{metalness:.46,roughness:.29}),c=i(3744027,{metalness:.32}),l=i(9181719,{roughness:.72}),u=i(0xd35223,{roughness:.55}),f=new d([[-.34,.005],[-.34,.047],[-.315,.061],[-.287,.064],[-.268,.091],[-.247,.114],[-.218,.111],[-.19,.084],[-.161,.082],[-.15,.095],[-.135,.098],[.286,.098],[.303,.091],[.318,.109],[.333,.118],[.366,.122],[.389,.116],[.418,.102],[.432,.081],[.44,.067],[.435,.053],[.438,.042],[.466,.034],[.484,.012],[.483,.001]].map(([e,t])=>new ie(t,e)),112);f.rotateZ(-W/2),a(n,f,r);let p=(e,t,r,i)=>a(n,new z(t,r,9,92),i,e,0,0).rotation.y=W/2;for(let e of[-.141,.285]){p(e,.099,.0036,s);for(let t of[1,2,3])p(e+(e<0?-1:1)*t*.007,.096-t*.002,.0028,t===2?c:s)}for(let e=0;e<32;e++){let t=e*or/32;for(let[e,r,i]of[[-.236,.113,.005],[.354,.121,.008]])a(n,new P(i,10,7),s,e,r*ar(t),r*ir(t));let i=a(n,new P(1,10,7),r,.399,.102*ar(t),.102*ir(t));i.scale.set(.031,.009,.009),i.rotation.set(t,0,-.48,`XYZ`)}for(let e of[-.249,-.222,.33,.376])p(e,e<0?.111:.119,.0034,s);a(n,new z(.063,.014,14,47,5.69),r,-.397,0,0).rotation.x=.74;for(let e=0;e<8;e++)p(-.318+e*.0073,.065,.005,e===1||e===7?u:l);for(let e of[-1,1])for(let t=0;t<5;t++){let r=[];for(let n=0;n<40;n++){let i=n*or/39;r.push([-.194+.019*e*ir(8*i+t*.21),.09*ar(i),.09*ir(i)])}h(n,t===4?u:l,r,[.0029,.0029],116,5)}B(n);let m=new O,g=new O,_=new O,v=b(e),y=i(1313544,{transparent:!0,opacity:.83,depthWrite:!1});for(let e of[-.236,.354]){let t=a(v,new P(1,30,8),y,e,0,0);t.scale.set(.126,.003,.089),t.castShadow=!1}return B(v),{dispose:()=>o.dispose(),move(e,r,i,a,o){let s=r.relic;if(t.visible=v.visible=r.phase===`won`,!t.visible)return o;let c=r.x>.49?-.75:1.04,l=i?2:r.timer,u=Math.min(1,l/.52),d=Math.max(0,l-.52),f=1.326*(1-u*u)+(d<.32?4.9*d*(.32-d):d<.45?4.9*(d-.32)*(.45-d):0),p=s?.turn==null?0:i?1:G(s.age-s.turn,0,.98),h=W*p;n.rotation.x=h+1.31*(1-G(l,0,1.27));let b=Math.min(1,l/.79);if(t.position.set(sr(r.aim,c,b*(2-b)),.138+f+.004*ir(h*4),-1.42+.128*h-.33*(1-b)),t.rotation.y=-.086+1.66*(1-b),t.rotation.z=.014+.61*(1-u),v.position.copy(t.position),v.position.y=.019,v.rotation.y=t.rotation.y,y.opacity=.86*(1-G(f,.012,.39)),!s)return o;let x=(i?1:G(s.age,.04,1.19))*(1-(s.leave==null?0:i?1:G(s.age-s.leave,0,1.07)));if(x<=0)return o;m.copy(t.position),m.x+=.035;let S=a?Math.max(1.09,.91/e.aspect):.98,C=.736+.083*p;g.set(.069,ar(C),ir(C)).multiplyScalar(S).add(m),_.set(0,0,-1).applyQuaternion(e.quaternion).multiplyScalar(5).add(e.position),e.position.lerp(g,x),_.lerp(m,x),e.lookAt(_);let w=a?.22:.18;return e.rotateX(-x*Math.atan(w*2*Math.tan(e.fov*W/360))),sr(o,S-.081,x)}}}function dr(e,t,n,r,i=!1){let a=it(e,t,n),o=[new T,new T],s=[new en(0,0,4,0),new en(0,0,4,0)],c={...a.uniforms,waves:{value:s},toFoot:{value:o},silt:{value:j(`mossc`)}};return r.customProgramCacheKey=()=>i?`moonCourt`:`drownedCourt`,r.onBeforeCompile=e=>{Object.assign(e.uniforms,c),e.vertexShader=`varying vec3 yard;
`+e.vertexShader.replace(`#include <project_vertex>`,`
   #include <project_vertex>
   yard=(modelMatrix*vec4(transformed,1.)).xyz;
  `),e.fragmentShader=`
   varying vec3 yard;
   uniform sampler2D silt,mirrorImage;
   uniform float mirrorStrength;
   uniform vec4 waves[2];
   // A narrow advancing crest and two slower returning troughs.
   vec3 wake(vec2 point,vec4 wave){
    if(wave.z>1.17)return vec3(0.);
    vec2 d=point-wave.xy;
    float r=length(d);
    float k=r-.71-wave.z*2.88;
    float band=(1.-smoothstep(.0,.79,abs(k+.21)))*smoothstep(.32,.68,r);
    float energy=band*wave.w*(1.-smoothstep(.06,1.17,wave.z));
    float crest=sin(k*21.+sin(r*9.)*.33);
    return energy*vec3(d/max(.01,r)*crest,max(0.,crest));
   }
   uniform mat4 mirrorMatrix,toFoot[2];
   float pool(vec2 p){
    return max(0.,1.-dot(p,p));
   }
   // Contact follows each toe, including the opposing dewclaw. Lift and
   // turn are measured in the paw frame rather than the camera frame.
   float pawShade(vec3 point){
    float lift=1.-smoothstep(.028,.39,abs(point.y));
    vec2 p=point.xz;
    float pad=.73*pool((p-vec2(0.,.28))*vec2(1.05,.82));
    float digit=.66*pool((p-vec2(-.76,.51))*vec2(4.,3.8));
    for(int k=0;k<4;k++){
     float toe=float(k)-1.5;
     float end=1.06-.184*abs(toe);
     vec2 q=p-vec2(toe*.363,end);
     q.x-=toe*q.y*.195;
     digit=max(digit,.85*pool(q*vec2(4.3,1.96)));
     digit=max(digit,.89*pool((q-vec2(0.,.382))*vec2(8.,6.)));
    }
    return max(digit,pad)*lift;
   }
  `+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
   #include <roughnessmap_fragment>
   vec2 path=yard.xz;
   vec2 dust=texture2D(silt,path*.195).rg;
   float wet=smoothstep(.04,.31,dust.y+.61*dust.x);
   float face=smoothstep(.0008,.0076,yard.y);
   float wash=face*(.11+.89*wet);
   roughnessFactor=mix(.67,.185,wash);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.54,.62,.75),wash);
  `).replace(`#include <opaque_fragment>`,`
   ${i?`vec3 surge=vec3(0.);`:`
   vec3 surge=(wake(path,waves[0])+wake(path,waves[1]))*wash;
   outgoingLight+=vec3(.178,.255,.33)*surge.z*surge.z;
   `}
   if(mirrorStrength>0.){
    vec4 projected=mirrorMatrix*vec4(yard,1.);
    vec2 uv=projected.xy/projected.w*.5+.5;
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec2 ripple=texture2D(silt,path*1.6).rg-.18;
    uv+=surge.xy*.043+(n.xz*.036+ripple*.058)*(1.-.56*wash);
    vec3 reflected=textureLod(mirrorImage,clamp(uv,vec2(.001),vec2(.999)),3.45-2.42*wash).rgb;
    float glancing=pow(1.-clamp(normalize(cameraPosition-yard).y,0.,1.),3.);
    outgoingLight+=reflected*wash*(.18+.65*glancing)*mirrorStrength;
   }
   ${i?`
   vec2 paw=vec2(abs(yard.x)-.383,yard.z+3.24);
   float occlusion=.89*pool(paw*vec2(4.4,3.8));
   float belly=pool((yard.xz-vec2(0.,-4.))*vec2(.82,.92));
   `:`
   float occlusion=max(pawShade((toFoot[0]*vec4(yard,1.)).xyz),pawShade((toFoot[1]*vec4(yard,1.)).xyz));
   float belly=pool((yard.xz-vec2(.42,-8.4))*vec2(.29,.37));
   `}
   outgoingLight*=1.-max(occlusion,belly*.88);
   #include <opaque_fragment>
  `)},{feet:o,waves:s,reflect(e,t){a.reflect(e,3,t,.008)},dispose:a.dispose}}var{smoothstep:ei,lerp:ti}=u;function K(e){return ei(e,.04,.57)*(1-ei(e,.844,.999))}function ni(e,t){let n=[];for(let{pin:e,s:r,rank:i}of t){let t=new O(0,0,.068).applyQuaternion(e.quaternion).add(e.position);n[i]={center:t,yaw:-Math.atan2(t.x,t.z)*.84,s:r}}let r=new O,i=new O,a=new O,o=new O(-.158,-.386,2.025),s=-1;return(t,c,l)=>{let u=l===`Parry`,d=l===`Hit`||l===`Victory`,f=t.phase===`bite`?t.timer/t.delay:0;if(u||f&&t.guard&&Math.abs(t.x-t.aim)<=1.17){let t=u?1:ei(f,.74,1);if(c.j.blade.localToWorld(r.set(0,.019,.604)),i.copy(o).applyQuaternion(e.quaternion),e.position.lerp(r.sub(i),t),u)return a.addVectors(e.position,i)}if(t.phase!==`open`&&t.phase!==`won`){s=-1;return}d&&(s=t.life);let p=s>=0?1-ei(.36-t.flash,.03,.325):0,m=!d&&t.cut>0&&t.cut<.52&&Math.abs(t.x-t.aim)<1.17,h=d?1:m?ei(t.cut,.016,.475):0,g=h>0?t.life-+!d:s;if(g<0||!h&&!p)return;let _=n[g],v=p*(1-h)+h,y=ti(n[s]?.yaw||0,_.yaw,h);if(e.rotation.y=ti(e.rotation.y,y,v),e.rotation.z+=.124*v*_.s,i.copy(_.center).applyQuaternion(e.quaternion),d?(c.j.blade.localToWorld(a.set(0,.012,.51)),r.copy(a)):m?(c.root.localToWorld(r.set(-.013,1.08,1.667)),r.z-=.37+c.root.position.z,p&&r.lerp(a,p*(1-h))):r.copy(a),r.sub(i),r.z-=.25*p*(1-h),r.y+=.21*p*(1-h),e.position.lerp(r,v),d)return a}}var{PI:ri,sin:ii,cos:ai,exp:oi}=Math,si=(e,t,n)=>oi(-(((e-t)/n)**2));function ci(e){let t=si(e,.236,.13),n=si(e,.383,.098),r=si(e,.497,.044),i=si(e,.6,.075),a=si(e,.806,.089),o=si(e,.91,.047);return{width:1+.16*t+.18*n-.13*r+.24*i-.12*a+.17*o,depth:1+.32*t+.09*n+.08*r+.18*i-.19*a-.08*o,seam:.095*t+.08*n+.14*i+.11*a,tendon:.068*n+.12*i+.084*a}}function li(e,t,n,r,i){function a(t,a,o,s,c,l){let u=2*Math.PI/10,d=Math.round(t*e*4),f=l%4==0?0xe0bb76:0xc79563;for(let[e,t,p,m]of[[0,.82,3739152,.41],[.09,1.26,6756114,.78],[.16,1.22,0xa94422,1],[.21,.95,4264984,.68],[.28,.96,6823962,1.14],[.46,.75,4265242,1.12],[.69,.49,9981739,1.08],[.84,.26,f,.86],[1,.012,0xf6dfb4,1.19]]){i.set(p);for(let i=0;i<=10;i++){let f=i*u,p=1+.13*ai(5*f)+.06*ii(3*f+l+e*5),h=t*s*p,g=.964+o*(1.31*e-.31*e*e)+.054*t*ii(f),_=a+(h*ai(f)+.11*e*e*ii(l*4))/g,v=c*e*e+.051*e+h*.92*ii(f),y=n(d,_,g,m*(.85+.22*ai(f*3+l)),v);e&&i&&r.push(y-12,y-11,y,y-12,y,y-1)}}}for(let e=0;e<12;e++){let n=.144+.036*e,r=.25+.42*si(n,.214,.087)+.77*si(n,.502,.066)+.091*ai(14*e);a(n,ri/2+.088*t*ii(e*2.7),r,.127+.024*ai(e*3),-.13-r*.54,e);for(let t of[-1,1])a(n+.011,ri/2+t*(.69+.128*ai(3*e)),r*.71,.136,-.115-r*.15,e+t)}for(let e=0;e<6;e++){let n=e/6;a(.601+.046*e,ri/2+.34*t,.72-.51*n,.184,-.29+.18*n,17+e)}}var{sin:ui,cos:di,PI:ea}=Math,{smoothstep:ta}=u;function na(e,t,n){let r=(e.aim<0?-1:1)===t,i=ta(n,t<0?.21:.51,t<0?.8:1.1),a=0,o=0;r&&!e.replay&&(e.phase===`bite`?(a=ta(e.timer/e.delay,.34,.92),o=a===1?0:ui(ea*a)):[`open`,`recover`,`won`].includes(e.phase)||e.phase===`lost`&&A[e.round%A.length]===`bite`?a=1:e.phase===`approach`&&e.round&&A[(e.round-1)%A.length]===`bite`&&(a=1-ta(e.timer,.03,.69),o=a===1?0:.66*ui(ea*a))),a*=1-i;let s=i===1?0:ui(ea*i),c=o+.58*s;return{reach:a,back:i,flex:c,height:.73*o+.52*s,angle:.178*c}}function ra(e){for(let t of e.children){let e=t.geometry,n=e.attributes.position,r=new se(new Float32Array(3*n.count),3);for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=(.21+.068*di(15*t))*ta(a,.21,.94),s=i-.26,c=a-.34;r.setXYZ(e,-.16*t*ta(a,.34,1.15),s*(di(o)-1)-c*ui(o),s*ui(o)+c*(di(o)-1))}e.morphTargetsRelative=!0,e.morphAttributes.position=[r],t.updateMorphTargets()}}function ia(t,n,r){let i=[],a=new s(new C(1,0),new _({color:0xb5dcf4,roughness:.13,emissive:4416122,transparent:!0,opacity:.71,depthWrite:!1}),218);a.frustumCulled=!1,a.visible=!1,a.instanceMatrix.setUsage(rn),t.add(a);let o=new e,c=L(0,1,0),l=L(),u=3391+r,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<218;e++){let e=(d()-.5)*4.37,t=.53+d()*2.57,n=.81+d()**2*2.83;i.push({dx:ui(e),dz:di(e),vy:n,speed:t,lag:.053*d(),radius:.004+.016*d()**2})}let f=!1;return n.z=4,(e,t,r)=>{n.z+=r,t>.12&&(f=!0);let s=f&&t<.022;if(s){f=!1;let t=e.localToWorld(L(0,0,.68));n.set(t.x,t.z,0,e.position.z>-3.2?1:.66)}let u=n.z;if(a.visible=u<.86,a.visible){let e=0;for(let{dx:t,dz:r,vy:s,speed:d,lag:f,radius:p}of i){let i=u-f,m=.023+(s-4.905*i)*i;if(i<0||m<.015)continue;let h=.73+d*i;o.position.set(n.x+h*t,.012+m*n.w,n.y+h*r),l.set(t*d,(s-9.81*i)*n.w,r*d),o.scale.set(p,p*(1.38+l.length()*.72),p),o.quaternion.setFromUnitVectors(c,l.normalize()),o.updateMatrix(),a.setMatrixAt(e++,o.matrix)}a.count=e,a.instanceMatrix.needsUpdate=!0}return s}}var{cos:aa,sin:oa,PI:sa}=Math,{smoothstep:ca}=u;function la(e,t){let n=e.name===`lingual`;e.customProgramCacheKey=()=>n?`drakeMuscle`:`drakeGum`,e.onBeforeCompile=e=>{e.uniforms.flex=t,e.vertexShader=`varying vec3 flesh;uniform vec3 flex;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   flesh=position;
   ${n?`
    float weight=smoothstep(.35,1.63,position.z)*smoothstep(-.45,-.29,position.y);
    float wave=sin(6.7*position.z-flex.x*8.);
    transformed.y+=weight*(flex.y*(.15+.042*wave)-.057*flex.z);
    transformed.z+=weight*(.062*flex.y-.087*flex.z);
    transformed.x+=weight*.026*flex.y*sin(4.*flex.x+position.z);
   `:``}
  `),e.fragmentShader=`varying vec3 flesh;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 tc=flesh.xz+flesh.y*vec2(.31,-.27);
   float path=flesh.x+.009*sin(9.*flesh.z)+.004*cos(22.*flesh.z);
   float groove=1.-smoothstep(.006,.061,abs(path));
   float vein=sin(tc.y*147.+2.8*sin(27.*tc.x+tc.y*16.)+2.*sin(71.*tc.x));
   float grain=sin(tc.y*376.-3.*sin(tc.x*259.))*cos(tc.x*383.);
   float ridge=sin(57.*flesh.z-14.*abs(flesh.x));
   float foldHeight=.48*ridge+.074*grain+.123*vein;
   float cavity=smoothstep(.51,1.82,flesh.z);
   diffuseColor.rgb*=(.15+.96*cavity)*(.88+.21*foldHeight);
   ${n?`diffuseColor.rgb*=1.-.77*groove;`:``}
  `).replace(`#include <normal_fragment_maps>`,`
   #include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(foldHeight),dFdy(foldHeight),0.)*.29);
  `).replace(`#include <opaque_fragment>`,`
   float gleam=pow(max(0.,dot(normal,normalize(vViewPosition+vec3(-2.,3.,1.)))),27.);
   outgoingLight+=vec3(.31,.22,.21)*gleam*(.78+.21*grain)*cavity;
   outgoingLight*=.45+.55*cavity;
   #include <opaque_fragment>
  `)}}function ua(e,t,r){let o=[],s=[],c=[],l=[],u=new O,d=new O,f=(e,n)=>e.copy(n).sub(t.position).applyQuaternion(t.quaternion).add(t.position);for(let e=0;e<=68;e++){let t=e/68*2-1,n=Math.abs(t),r=t*1.72,i=.36+.74*n**3;c.push(new O(.577*oa(r),-.244,i)),l.push(new O(.537*oa(r),-.435,i-.072));for(let t=0;t<=22;t++){let r=e*23+t,i=t/22,a=(.05+.93*ca(n,.38,1)*(.46+.54*oa(sa*i)))*(.69+.21*oa(43*n-2.4*oa(i*sa))+.13*aa(i*18));s.push(a,a*.77,a*.68),e&&t&&o.push(r-22-2,r-22-1,r,r-22-2,r,r-1)}}let m=new p,g=new n(new Float32Array(s.length),3).setUsage(rn);m.setAttribute(`position`,g),m.setAttribute(`color`,new n(s,3)),m.setIndex(o);let _=a(e,m,i(7674155,{side:2,vertexColors:!0,roughness:.36}));_.castShadow=!1,_.frustumCulled=!1;let v=i(0xfaf4dd,{metalness:.18,roughness:.17,transparent:!0,opacity:.38,depthWrite:!1}),y=[];for(let[t,n,r,i]of[[.511,1.436,.0051,1],[.475,1.533,.0029,1],[.533,1.36,.0042,-1],[.366,1.827,.0038,-1]]){let a=new O(i*t,-.331,n),o=new O(i*(t-.059),-.405,n-.061),s=h(e,v,[a.toArray(),[0,-.4,1.6],[0,-.42,1.7],o.toArray()],[r*2.7,r,r*.49,r*.83,r*2.2],14,5);s.mesh.castShadow=!1,y.push({...s,lower:o,side:i})}return(e,n,i,a)=>{r.value.set(e,n+.73*a,i);let o=t.rotation.x;if(_.visible=o>.048,_.visible){for(let e=0;e<=68;e++){f(u,l[e]);let t=e/68*2-1;for(let n=0;n<=22;n++){let r=n/22;d.lerpVectors(c[e],u,r);let a=oa(r*sa),o=.081+.034*oa(43*Math.abs(t)-2.4*a);d.x-=t*a*o,d.z-=a*(.106+.085*aa(t*5)+.018*i),g.setXYZ(e*23+n,d.x,d.y,d.z)}}g.needsUpdate=!0,m.computeVertexNormals()}v.opacity=.41*ca(o,.18,.46)*(1-ca(i,.21,.54));for(let{curve:t,lower:n,fit:r,mesh:i,side:a}of y){if(i.visible=v.opacity>.008,!i.visible)continue;let[o,s,c,l]=t.points;f(l,n),s.lerpVectors(o,l,.42),c.lerpVectors(o,l,.74),s.y-=.036,c.y-=.051,s.x+=.025*oa(e*24+o.z*16)*a,c.x+=.024*oa(e*18+o.z*12),s.z+=.049+.032*aa(e*13),c.z+=.032,r()}}}function da(e,t){let{sin:n,cos:r,PI:i}=Math,a=t.map(({pin:e,stamp:t,s:n,rank:r})=>({pin:e,stamp:t,s:n,rank:r,home:e.parent,start:e.position.clone(),rest:e.quaternion.clone(),age:-1,velocity:new O}));return(t,o,s,c)=>{for(let l of a){let{pin:a,home:d,stamp:f,rank:p,s:m,velocity:h}=l;if(p<t){l.age>=0&&(d.add(a),a.position.copy(l.start),a.quaternion.copy(l.rest),l.age=-1),f.emissiveIntensity=.15+o*(2.62+.77*n(12*s));continue}if(l.age<0&&(e.attach(a),l.age=0,h.set(m*(1.73+.24*r(p*4)),1.64+.54*n(p*2),1.72+.29*r(p))),f.emissiveIntensity=3.8*Math.exp(-l.age*1.93),l.age>2.9)continue;for(let e=c;e>0;e-=1/120){let t=Math.min(e,1/120);l.age+=t,h.y-=9.81*t,a.position.addScaledVector(h,t),a.position.y<.103&&(a.position.y=.103,h.y=Math.abs(h.y)*.33,h.x*=.76,h.z*=.76)}let g=u.smoothstep(l.age,.65,1.28),_=Math.min(l.age,1.28);a.rotation.set(-i*.5*g+n(11*_)*.98*(1-g),m*(.78+n(9*_))*(1-g),m*_*6,`YXZ`),a.position.y=Math.max(.069,a.position.y-.035*g)}}}function eo(e,t,n,r){let o=new d([[.002,-.067],[.084,-.067],[.096,-.038],[.106,.011],[.126,.028],[.131,.038],[.129,.052],[.118,.064],[.11,.063],[.104,.052],[.098,.039],[.002,.039]].map(([e,t])=>new ie(e,t)),32);a(e,o,t).rotation.x=Math.PI/2,a(e,new l(.104,.104,.019,32),n,0,0,.048).rotation.x=Math.PI/2,a(e,new z(.09,.005,5,28),t,0,0,.06);let s=i(0xebaf51,{metalness:.48,roughness:.36,emissive:0xff5d07});for(let n=0;n<6;n++){let i=n*Math.PI/3+.13*r,o=Math.cos(i),c=Math.sin(i),l=a(e,new P(1,8,6),s,.051*o,.051*c,.058);l.scale.set(.033,.016,.018),l.rotation.z=i,l.rotateY(.17);let u=i+Math.PI/6;a(e,new P(.009,7,5),t,.074*Math.cos(u),.074*Math.sin(u),.059)}return a(e,new P(.019,12,8),t,0,0,.065),B(e),s}function to(){let e=i(0xc3894e,{metalness:.54,roughness:.39});return e.customProgramCacheKey=()=>`oldCopper`,e.onBeforeCompile=e=>{e.uniforms.pitting={value:j(`mossc`)},e.vertexShader=`varying vec3 local;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
local=position;`),e.fragmentShader=`varying vec3 local;uniform sampler2D pitting;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    vec2 uvMetal=local.xy+local.z*vec2(.41,.84);
    vec3 pit=texture2D(pitting,uvMetal*2.7).rgb;
    float dent=texture2D(pitting,uvMetal*.72).g;
    float salt=smoothstep(.35,.68,pit.g+.58*dent);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.024,.121,.092),salt)*(.46+1.86*pit.r);
   `).replace(`#include <roughnessmap_fragment>`,`
    #include <roughnessmap_fragment>
    roughnessFactor+=.38*salt;
   `).replace(`#include <opaque_fragment>`,`
    float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight+=vec3(.74,.49,.21)*(.089+.34*rim*rim)*(1.-salt);
    #include <opaque_fragment>
   `)},e}var{sin:no,cos:ro,PI:io}=Math,{smoothstep:ao,clamp:oo,damp:so}=u;function co(e){let t=new O,n=new O,r=new O,i=new k,a=!0;return o=>(t.set(0,0,-1.84).applyQuaternion(e.quaternion).add(e.position),a&&=(n.copy(t),!1),n.lerp(t,1-Math.exp(-7.3*o)),r.subVectors(n,t).applyQuaternion(i.copy(e.quaternion).invert()).clampLength(0,.82),r)}function lo(e,t){let r=[],o=[];for(let e=0;e<=10;e++)for(let t=0;t<=48;t++){let n=e*49+t;e&&t&&r.push(n-48-2,n-48-1,n,n-48-2,n,n-1);let i=[.33,.68,.49,.35,.55,.44,.77,.41,.13,.33,.06][e]*(.76+.18*no(8*t));o.push(i,i,i)}let s=new p,c=new n(new Float32Array(o.length),3);s.setAttribute(`position`,c),s.setAttribute(`color`,new n(o,3)),s.setIndex(r),c.setUsage(rn);let l=a(e,s,i(9448471,{vertexColors:!0,roughness:.48,side:2}));l.castShadow=!1;let u=-1;return e=>{if(e===u)return;u=e;let n=1.12+1.23*e;for(let r=0;r<=48;r++){let i=(r/48-.5)*io*.98,a=no(i),o=ro(i);for(let i=0;i<=10;i++){let s=n*i/10+.18*(1-e)*t*a,l=.192+.005*ro(i*2.7)+.002*ro(r*4.23);c.setXYZ(i*49+r,.222*a,.161*o*ro(s),l*o*no(s))}}c.needsUpdate=!0,s.computeVertexNormals(),s.computeBoundingSphere()}}function uo(e,t,n){let r=new O,i=new k,a=new O,o=[-1,1].map(r=>{let i=b(e,r*.658,.168,1.079),a=b(i),o=t.getObjectByName(r<0?`west`:`east`);a.add(o),o.position.copy(i.position).negate();let s=n?.(0xff5d11,.73,.36);return s&&(s.position.set(0,0,.151),i.add(s)),{socket:i,s:r,gaze:a,lamp:s,close:lo(i,r)}});return(t,n,s,c,l,u)=>{i.copy(e.quaternion).invert(),r.set(s,1.56,0).sub(e.position).applyQuaternion(i);for(let{socket:e,gaze:i,close:s,lamp:d,s:f}of o){a.subVectors(r,e.position);let o=oo(Math.atan2(a.x+f*.58,a.z)*.65,-.19,.19),p=oo(-Math.atan2(a.y,a.z)*.27,-.146,.146);i.rotation.y=so(i.rotation.y,o,23,n),i.rotation.x=so(i.rotation.x,p,18,n);let m=(t+4.37+f*.011)%5.84,h=ao(m,0,.089)*(1-ao(m,.123,.305)),g=Math.max(h,.81*u,.5*l,.25*c);s(g),d&&(d.material.opacity=.168*(1-g))}}}var es;function ts(){if(es)return es;let e=new Uint8Array(2*64**3),t=341,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=Array.from({length:512},()=>[.16+.68*n(),.16+.68*n(),.16+.68*n(),n()]),i=e=>(e+8)%8,a=0;for(let t=0;t<64;t++)for(let n=0;n<64;n++)for(let o=0;o<64;o++){let s=(o+.5)/8,c=(n+.5)/8,l=(t+.5)/8,u=Math.floor(s),d=Math.floor(c),f=Math.floor(l),p=8,m=8,h=0;for(let e=f-1;e<=f+1;e++)for(let t=d-1;t<=d+1;t++)for(let n=u-1;n<=u+1;n++){let a=r[i(n)+8*(i(t)+8*i(e))],o=n+a[0]-s,u=t+a[1]-c,d=e+a[2]-l,f=o*o+u*u+d*d;f<p?(m=p,p=f,h=a[3]):f<m&&(m=f)}e[a++]=Math.min(255,(Math.sqrt(m)-Math.sqrt(p))*576),e[a++]=255*h}let o=new f(e,64,64,64);return o.format=tt,o.wrapS=o.wrapT=o.wrapR=ot,o.magFilter=o.minFilter=rt,o.needsUpdate=!0,es=o}var{PI:ns,sin:q,cos:rs}=Math,is=2*ns,{lerp:as}=u;function os(e,t){let n=e.name===`horsehair`||e.name===`auburn`,r=e.name===`barbel`||e.name===`filament`,i=[`fang`,`ivory`,`hornRoot`,`hornGold`].includes(e.name);if(e.name===`amber`){e.customProgramCacheKey=()=>`dragonAmber`,e.onBeforeCompile=t=>{t.uniforms.sway=e.userData.sway,t.vertexShader=`varying vec3 globe;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
globe=position;`),t.fragmentShader=`varying vec3 globe;uniform float sway;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec2 q=vec2(abs(globe.x)-.658,globe.y-.168)/vec2(.184,.098);
    vec3 view=normalize(vViewPosition);
    float facing=clamp(dot(view,normal),0.,1.);
    float edge=length(q);
    // The stroma is deeper than the clear surface. Keep the slit on
    // the same dome as the iris, even from a grazing angle.
    vec2 p=q*vec2(1.33,1.);
    p.x-=.081+.053*(1.-facing);
    p.y+=.035;
    float r=length(p);
    float theta=atan(p.y,p.x);
    float groove=sin(theta*27.+.84*sin(theta*13.)+r*4.);
    float fleck=sin(theta*76.+r*5.+groove*2.);
    float ray=cos(theta*142.-r*9.+groove+fleck*.73);
    float fibre=.38*groove+.41*fleck+.21*ray;
    float width=.154+.029*sin(sway*2.1);
    float slit=length(p/vec2(width,.81));
    float pupil=smoothstep(.86,1.05,slit);
    float rim=1.-smoothstep(.59,.94,edge);
    float iris=1.-smoothstep(.74,1.19,r-.074*fibre);
    vec3 amber=mix(vec3(1.64,.339,.024),vec3(.214,.018,.003),smoothstep(.28,.99,r+.148*fibre));
    amber+=vec3(.62,.27,.039)*exp(-23.*abs(slit-1.11));
    amber*=.81+.69*fibre;
    amber*=.85+.15*cos(43.*r+2.*groove+fleck);
    float shade=1.-smoothstep(-.23,.56,q.y);
    vec3 wet=vec3(.008,.003,.004)+amber*(.34+.66*shade)*pupil*iris*rim;
    // Reflected sky slit above the rafters and the two lanterns below.
    vec3 refl=reflect(-view,normal);
    float sky=exp(-19.*pow(abs(refl.y-.46),2.));
    wet+=sky*vec3(.054,.103,.155)*(.63+.37*cos(refl.x*17.));
    wet+=vec3(.57,.154,.034)*exp(-38.*abs(refl.y+.64))*pow(max(0.,cos(refl.x*11.)),4.);
    wet+=vec3(2.81,2.34,2.)*pow(max(0.,dot(refl,normalize(vec3(-.46,.66,.54)))),298.);
    wet+=vec3(.31,.36,.38)*pow(1.-facing,3.);
    outgoingLight=wet*(1.-smoothstep(.79,1.,edge));
    #include <opaque_fragment>`)};return}if(e.name===`socket`)return;let a=[`garnet`,`ember`,`claret`].includes(e.name);e.customProgramCacheKey=()=>r?`whisker`:n?`drakeHair`:i?`drakeBone`:a?`drakeHide`:`drakeMouth`,a&&(e.metalness=.018,e.roughness=.59),e.onBeforeCompile=o=>{o.uniforms.grit={value:j(`mossc`)},o.uniforms.rind={value:j(`bark`)},a&&(o.uniforms.pebbles={value:ts()}),o.vertexShader=`varying vec3 hidePoint;
`+o.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
hidePoint=position;`),n&&(o.uniforms.sway=e.userData.sway,o.vertexShader=`uniform float sway;
`+o.vertexShader.replace(`hidePoint=position;`,`
    hidePoint=position;
    float w=smoothstep(.04,2.4,-position.z);
    transformed.xy+=vec2(.115*cos(position.y*3.+sway*4.),.14*sin(sway*5.+position.x*3.+position.z))*w;
   `)),r&&(o.uniforms.sway=e.userData.sway,o.uniforms.drag=t,o.vertexShader=`uniform float sway;uniform vec3 drag;
`+o.vertexShader.replace(`hidePoint=position;`,`
    hidePoint=position;
    float reach=smoothstep(.35,4.,abs(position.x));
    float wave=sway*4.2-reach*4.1+sign(position.x)*.71;
    transformed+=reach*(drag*vec3(.39,.73,.68)+vec3(.03*cos(wave),.143*sin(wave),.083*cos(wave)));
   `)),o.fragmentShader=`varying vec3 hidePoint;uniform sampler2D grit,rind;uniform highp sampler3D pebbles;
`+o.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 st=hidePoint.xy+hidePoint.z*vec2(.65,-.73);
   float flake=texture2D(grit,st*3.1).g;
   float mottled=texture2D(grit,st*.83).r;
   float stria=texture2D(rind,st*vec2(2.42,.63)).r;
   float worn=smoothstep(.22,.61,flake+.19*stria);
   diffuseColor.rgb*=clamp(.19+1.53*flake+.86*mottled+1.62*stria,.27,1.64);
   diffuseColor.rgb+=vec3(.11,.054,.021)*pow(worn,3.);
   float grainHeight=0.;
   ${r?`
    // Fine, irregular ridges along the sensory barbels.
    float fold=abs(hidePoint.x)*219.+stria*4.+flake*3.+13.*hidePoint.y;
    float rib=smoothstep(.26,1.,cos(fold))*(1.-smoothstep(.9,3.8,fwidth(fold)));
    grainHeight=.37*rib;
    diffuseColor.rgb*=.72+.35*rib;
   `:``}
   ${a?`
    vec3 loc=hidePoint*vec3(2.42,2.83,1.98)+.044*stria;
    float visibility=1.-smoothstep(.115,.36,length(fwidth(loc)));
    vec2 bumps=texture(pebbles,loc).rg;
    float lip=smoothstep(.055,.48,bumps.x);
    grainHeight=(lip*.45+bumps.x*.51)*visibility;
    diffuseColor.rgb*=mix(.88,(.42+lip*.62)*(.65+.59*bumps.y),visibility);
    diffuseColor.rgb+=vec3(.068,.036,.014)*max(0.,grainHeight-.63);
   `:``}
  `).replace(`#include <roughnessmap_fragment>`,`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.3*(flake-.21)+.18*(mottled-.33)-.19*grainHeight,.26,.81);
  `).replace(`#include <normal_fragment_maps>`,`
   #include <normal_fragment_maps>
   float pits=flake+.63*stria;
   vec2 lines=st*vec2(4.5,2.4)+.04*stria;
   float crease=texture2D(rind,lines).r;
   pits+=.69*crease+grainHeight*.72;
   diffuseColor.rgb*=clamp(.65+crease*2.7,.67,1.31);
   normal=normalize(normal+vec3(dFdx(pits),dFdy(pits),.0)*${i?`.38`:`.68`});
  `).replace(`#include <opaque_fragment>`,`
   float limb=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   outgoingLight+=vec3(.117,.052,.016)*limb*limb*(.12+worn);
   #ifdef USE_COLOR
    outgoingLight*=.45+.55*vColor.r;
   #endif
   #include <opaque_fragment>`)}}function ss(e,t,r,s,c,l=0){let u=!l,d=[],f=[],m=[],h=[],g=[],_=127,v=()=>(_=Math.imul(_,1664525)+0x3c6ef35f>>>0)/4294967296,y=s*4,b=is/c,x=Array.from({length:y+1},(e,t)=>{let n=t/y*(r.length-1),i=Math.min(Math.floor(n),r.length-2);return{shape:l?ci(t/y):null,r:as(r[i],r[i+1],n-i),o:L(),x:L(),y:L(),z:L()}}),S=new o;function C(e,t,n,r,i=0){let a=d.length/3,o=Math.min(y,e),{shape:s,r:c}=x[o],l=rs(t),u=q(t);if(s){let r=Math.max(0,u)*s.tendon*rs(11*l),a=c*n*(1+r+s.seam*q(4*t+e*.093));d.push(a*l*s.width,a*u*s.depth,i*c)}else d.push(c*n*l,c*n*u,0);return h.push(o),g.push(t/is,(e+i*4)/y),f.push(S.r*r,S.g*r,S.b*r),a}S.set(2690578);for(let e=0;e<=y;e++)for(let t=0;t<=c;t++){let n=t*b,r=C(e,n,.99,.74);e&&t&&m.push(r-c-2,r-c-1,r,r-c-2,r,r-1)}for(let e=0;e<s;e++){for(let t=0;t<c;t++){let n=(t+e%2*.5)*b,r=q(n),i=.56+.47*v(),a=v();S.set(r<-.59?a>.43?9652526:6697249:a<.29?7868699:a<.82?0xae2013:0xde391d);let o=.037+.052*v(),s=d.length/3;for(let[t,r,a,c]of[[0,.32,0,.24],[2,.61,.41,.69],[4,.54,.73,.92],[5,.32,.94,1.12],[6,.015,1,.43],[6,.015,-.312,.19]])for(let l=-1;l<=1;l++){let u=C(e*4+t,n+b*l*r,1+o*(a+(l?0:.6)),c*i*(l?.92:1.28));l>-1&&u>=s+3&&m.push(u-4,u-3,u,u-4,u,u-1)}}if(u&&e>1)for(let t of[-1,0,1]){let n=t?.16+.25*v():.34+.67*v();S.set(e%6==0?0xc58548:t?7739158:0x9c301d);let r=ns*.5+t*.826;for(let[t,i,a,o]of[[0,.139,.95,.18],[2,.095,1.11,.69],[3,.061,1+n*.84,.98],[5,.001,1+n,1.32]])for(let n=0;n<=5;n++){let s=C(4*e+t,r+i*rs(is*n/5),a+i*q(is*n/5),o);t&&n&&m.push(s-7,s-6,s,s-7,s,s-1)}}}let w=h.length;l&&li(s,l,C,m,S);let T=new p,E=new n(d,3).setUsage(rn);T.setAttribute(`position`,E),T.setIndex(m),T.setAttribute(`enamel`,new I(new Uint8Array(h.length).fill(1,w),1)),T.setAttribute(`uv`,new n(g,2)),T.setAttribute(`color`,new n(f,3));let D=i(0xffffff,{vertexColors:!0,side:2,roughness:.48,metalness:.09});D.onBeforeCompile=e=>{e.uniforms.scars={value:j(`mossc`)},e.uniforms.ribs={value:j(`bark`)},e.uniforms.pebbles={value:ts()},e.vertexShader=`attribute float enamel;varying float horn,altitude;varying vec2 tile;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
tile=uv;horn=enamel;altitude=(modelMatrix*vec4(position,1.)).y;`),e.fragmentShader=`varying float horn,altitude;varying vec2 tile;uniform sampler2D scars,ribs;uniform highp sampler3D pebbles;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 st=tile*vec2(${c}.,${s}.);
   float grain=texture2D(scars,st*.83).g;
   float mottling=texture2D(scars,st*.11).r;
   float groove=texture2D(ribs,st*vec2(1.6,.47)).r;
   float relief=grain+.69*groove;
   diffuseColor.rgb*=clamp(.19+.94*relief+.94*mottling,.22,1.22);
   diffuseColor.rgb+=vec3(.075,.048,.021)*smoothstep(.44,.94,relief);
   // Follow each row of scales as the elbow compresses. Integer repeats
   // around the circumference keep the two sides of the seam together.
   vec2 surfacePoint=tile*vec2(${u?`21.,49.`:`7.,14.`});
   vec2 bumps=texture(pebbles,vec3(surfacePoint,groove*.063)).rg;
   float lod=1.-smoothstep(.09,.32,length(fwidth(surfacePoint)));
   float ridge=smoothstep(.04,.44,bumps.x);
   diffuseColor.rgb*=mix(.72,(.33+.63*ridge)*(.57+.82*bumps.y),lod);
   relief+=lod*(.38*ridge+.28*bumps.x);
   diffuseColor.rgb=mix(diffuseColor.rgb, vColor.rgb*(.54+.81*relief),horn);
  `).replace(`#include <roughnessmap_fragment>`,`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(.54-.17*relief+.31*grain-.15*horn,.245,.68);
  `).replace(`#include <normal_fragment_maps>`,`
   #include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(relief),dFdy(relief),0.)*(.75-.42*horn));
  `).replace(`#include <opaque_fragment>`,`
   // Broken strips of moonlight through the rafters on wet scales.
   // Their direction stays fixed in the belfry as the camera moves.
   vec3 eyeRay=normalize(vViewPosition);
   vec3 skyRay=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
   float graze=pow(1.-clamp(dot(eyeRay,normal),0.,1.),2.);
   float strip=exp(-19.*abs(skyRay.y-.64))*(.46+.47*cos(21.*skyRay.x));
   outgoingLight+=vec3(.21,.32,.41)*strip*(.18+graze+horn*.4);
   outgoingLight+=vec3(.14,.059,.02)*graze*(.22+relief);
   outgoingLight+=diffuseColor.rgb*(.071+.23*horn);
   outgoingLight*=.22+.78*smoothstep(.03,1.14,altitude);
   #include <opaque_fragment>
  `)},D.customProgramCacheKey=()=>`dragon`+c;let O=a(e,T,D);O.frustumCulled=!1;let k=L(),A=L(1,0,0);function ee(){A.set(+!l,0,l);for(let[e,{o:n,x:r,y:i,z:a}]of x.entries())t.getPoint(e/y,n),t.getTangent(e/y,a),i.crossVectors(A,a).normalize(),r.crossVectors(a,i).normalize(),A.copy(r);for(let e=0;e<h.length;e++){let{o:t,x:n,y:r,z:i}=x[h[e]];k.copy(t).addScaledVector(n,d[3*e]).addScaledVector(r,d[3*e+1]),d[3*e+2]&&k.addScaledVector(i,d[3*e+2]),E.setXYZ(e,k.x,k.y,k.z)}E.needsUpdate=!0,T.computeVertexNormals()}return ee(),ee}async function cs(e,t,{feet:n,waves:r}){let o=(await new dt().setMeshoptDecoder(D).loadAsync(`./scenery/drake.glb?age=6`)).scene,s={value:0},c={value:L()},l={value:L()};o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.material.userData.sway=s,[`lingual`,`tongue`,`palate`].includes(e.material.name)?la(e.material,l):os(e.material,c))});let d=b(e),f=b(d),p=b(f,0,-.339,.041);f.add(o.getObjectByName(`skull`));let m=uo(f,o,t),_=co(f),y=o.getObjectByName(`mandible`);p.add(y),y.position.set(0,.339,-.041);let x=ua(f,p,l),S=o.getObjectByName(`foot`);ra(S);let C=new g([[0,2.4,-3],[0,2.7,-4.41],[-.81,3.04,-5.27],[-1.42,2.72,-6.37],[-1,1.73,-7.41],[.24,1.31,-8.7],[2.68,1.16,-9.41],[4.11,1.37,-7.52],[5.01,.92,-5.19],[6.62,.49,-4.82],[8.93,1.62,-5.81]].map(e=>L(...e))),w=ss(d,C,[.63,.686,.739,.871,1.232,1.47,1.04,.862,.552,.264,.018],66,34),T=[];for(let t of[-1,1]){let n=b(d,t*(t===1?2.45:3.21),.008,t===1?-3.63:-3.91);n.rotation.y=t*.28,n.scale.set(t*1.14,1.19,1.14);let i=S.clone();n.add(i);let a=new g([[-.86,1.92,-7.22],[t*1.49-.55,2.37,-6.9],[t*2.39-.47,2.24,-6.41],[t*3.26-.36,1.47,-5.8],[t*2.99-.34,.89,-5.04],[n.position.x,.48,n.position.z-.42],[n.position.x,.341,n.position.z+.07]].map(e=>L(...e)));T.push({arm:a,paw:n,digits:i,splash:ia(e,r[t<0?0:1],t),rest:n.position.clone(),pose:ss(d,a,[.81,.764,.597,.463,.422,.351,.37],28,21,t),s:t})}let E=to(),O=i(2168600,{roughness:.38}),k=b(f,0,-.041,-.88);a(k,new z(.924,.118,12,56),O);for(let e of[-.118,.118])a(k,new z(.955,.047,10,56),E,0,0,e);for(let e=0;e<24;e++)a(k,new P(.06,8,6),E,q(e*ns/12)*1.02,rs(e*ns/12)*1.02,0);a(k,new z(.289,.059,10,36),E,0,-1.23,.04);let A=[],ee=[];for(let e of[-1,1]){let t=b(f);ee.push({strap:t,s:e});for(let n of[-.07,0,.07])h(t,n?E:O,[[e*.88,-.41,-.89],[e*1.17,-.41+n,.17],[e*1.03,-.56+n,.78],[e*.73,-.63+n,1.31],[e*.57,-.61,1.49]],n?[.024,.033,.02]:[.083,.097,.083],26,10);for(let n=0;n<3;n++){let r=b(t,e*(.727+n*.139),-.615+.036*n,1.324-.194*n);r.rotation.y=e*.78,r.translateZ(.079-.016*n);let i=5-(2*n+ +(e>0)),a=eo(r,E,O,i);A.push({stamp:a,pin:r,s:e,rank:i})}B(t)}B(k);let te=da(e,A),j=ni(f,A),M=tr(e),N=rr(e,f),ne=L(),re=new at(0xff5014,0,4);re.position.set(0,-.56,1.24),f.add(re);let ie=t(0xff5311,1.87);ie.position.set(0,-.59,2.04),f.add(ie);let F=new v(0x9dd6e2,1.94);F.position.set(-7,4,-3),e.add(F);let I=0,ae=u.smoothstep;function oe(e,t,i,a,o,l,u,d){s.value=e,I=t.replay?2.4:t.phase===`won`?I+o:0;let h=ae(I,.064,.89),g=ae(I,1.18,2.38),v=t.phase===`bite`?t.timer/t.delay:0,y=ae(v,0,.61)*(1-ae(v,.62,.91)),b=t.phase===`open`||t.phase===`recover`?1-ae(t.timer,0,.29):0,S=q(ns*t.flash/.36),E=t.phase===`fire`||t.phase===`smoke`,D=E?t.aim:t.x,O=as(1.27*q(e*.71+.69),D,E?.63*a:0),A=.118*q(e*2.31);f.position.set(as(O,t.aim,i)-h*(t.aim*.78+.37)+.19*S,2.68+A-1.23*i+.44*y+.31*S+2.38*h-1.57*g,-3.66+.16*rs(e)+.842*i-.68*y+.048*b-.24*S-1.93*h+.54*g),f.rotation.set(.103+.04*q(e*1.93)-i*.17-S*.15-.18*y-.21*h+.39*g,Math.atan2(D-f.position.x,-f.position.z)+.073*q(e*1.91)-.18*h,.067*rs(1.38*e)+.145*y+.083*S+.103*g,`YXZ`);let P=j(t,u,d);t.replay||te(t.life,i,e,o),c.value=_(o),m(e,o,t.x,a,S,g),p.rotation.x=.114+.041*q(e*2.77)+.632*a+.62*K(v)+.24*S+.061*i-.093*b+.43*(h-g)-.09*g,x(e,K(v),a,S);for(let{strap:e,s:t}of ee)e.rotation.z=-t*h*.56,e.position.y=-h*.43,e.visible=h<.69;k.visible=h<.69,ne.set(0,-.434-.344*a,1.58).applyQuaternion(f.quaternion).add(f.position),N(e,a,h);let F=M(e,t,ne,l),se=1+.096*q(38*e)+.079*rs(51*e);re.intensity=.118+a*a*(2.9+3.1*F)*se,ie.material.opacity=.009+(.16*a+.127*F)*se,k.rotation.z=.045*q(e*2.24),k.rotation.x=-.24*i+.036*rs(e*2.11);let L=C.points;L[0].copy(f.position),L[1].set(0,.06,-1.15).applyQuaternion(f.quaternion).add(f.position),L[2].set(-.91+.49*q(e*.8),3.12+A-i*.69+.38*y+1.23*h-.61*g,-5.94+.41*i-1.02*h),L[3].set(-1.64+.18*q(e*1.34),2.64+A+.66*h-.41*g,-6.84-.68*h),L[7].y=1.54+.34*rs(e*1.48),L[8].x=4.63+.51*q(e*1.2),L[9].y=.69+.33*rs(e),w(),oe.step=0;for(let{arm:a,pose:s,s:c,paw:l,rest:u,digits:d,splash:f}of T){let{reach:p,back:m,flex:_,height:v,angle:b}=na(t,c,I);l.position.copy(u),l.position.y+=v,l.position.z+=1.29*p-1.12*m,l.position.x+=c*(.26*m+.29*p+.13*_),l.rotation.x=b,l.rotation.y=c*(.28+.18*m-.22*p);for(let e of d.children)e.morphTargetInfluences[0]=_;l.updateWorldMatrix(!0,!1),n[c<0?0:1].copy(l.matrixWorld).invert(),a.points[6].copy(l.position),a.points[6].y+=.333,a.points[6].z+=.07,a.points[5].copy(l.position),a.points[5].y+=.472,a.points[5].z-=.42,f(l,v,o)&&(oe.step=c);let x=r[c<0?0:1].z,S=Math.exp(-10*x)*q(24*x);a.points[4].z=-5.04-.84*m+.98*p,a.points[4].y=.89+.81*v-.27*S,a.points[4].x=c*(2.99+.38*_+.24*p)-.34,a.points[3].x=c*(3.26+.26*p+.28*_)-.36,a.points[3].y=1.47+.52*v-.25*p-.27*S,a.points[2].x=c*(2.39+.22*p-.19*m)-.47,a.points[1].y=2.31+A-i*.72+.41*y+1.1*h-.83*g,a.points[2].y=2.14+A+.12*c*q(e)-i*.58+.22*y+.86*h-.59*g,a.points[3].z=-5.83+.28*i-.63*m+.48*p,s()}return P}return Object.assign(oe,{head:f})}function ls(e,n,r){let o=b(e),c=ue(n),l={value:0},u=i(0x9b4835,{map:j(`woodc`),bumpMap:j(`woodn`),bumpScale:.013}),d=i(4076338,{metalness:.39,roughness:.37}),f=i(0xbb8b47,{metalness:.62,roughness:.34});function p(e,n,r,i,s,c,l){return a(o,new t(s,c,l),e,n,r,i)}let m=ne();for(let t of[-1,1]){let r=m.clone();e.add(r),r.scale.set(1.59,1.42,1),r.rotation.y=-t*Math.PI*.5,r.position.set(t*6.38,-.095,-4),r.receiveShadow=r.castShadow=!0;for(let e of[.22,-4,-8.22,-12.44]){let n=t*5;p(u,n,2.1,e,.29,4.2,.29);for(let t of[.51,3.54,4.11])p(d,n,t,e,.35,.226,.35),p(f,n,t+.095,e,.36,.027,.36);p(u,n,4.14,e,2.52,.23,.27),p(d,n,4.33,e,2.71,.16,.29);for(let t of[-1,1])p(u,n,3.73,e+t*.52,.14,1.38,.13).rotation.x=.94*t}for(let e of[.44,.73,.92,4.21])p(u,5*t,e,-6.12,.16,.14,13.16);for(let e=0;e<35;e++){let r=.24-.372*e;p(u,5*t,.52,r,.078,.81,.078),p(u,5*t,4.32,r,2.13,.08,.105);for(let e=0;e<4;e++){let i=L(t*(3.92+1.81*n()),4.35,r+n()*.32);c.spray(i,.54+n()*1.41,e%3!=0)}}}function h(t,n){let r=new s(t.geometry,t.material,n.length);n.forEach((e,t)=>r.setMatrixAt(t,new T().makeTranslation(e))),t.material.onBeforeCompile=e=>{e.uniforms.wind=l,e.vertexShader=`uniform float wind;
`+e.vertexShader,F(e,t.material.name)},r.receiveShadow=!0,e.add(r)}h(c.mesh(),[L(0,0,0)]);let g=[];for(let t of[-1,1])for(let n=0;n<6;n++){let i=L(t*4.77,2.83,-1.03-1.98*n);p(d,i.x,3.717,i.z,.019,1.19,.019),p(f,i.x,3.127,i.z,.156,.064,.156),p(d,i.x,2.526,i.z,.182,.053,.182),g.push(i),r(e,i.x-.06*t,i.y,i.z,2.46,0xff7841,.33)}return B(o),h(new w(nt(.94),re(j)),g),e=>l.value=e}var{damp:us}=u;function ds(e,t){let n={value:-1},r=new M({transparent:!0,depthWrite:!1,uniforms:{pulse:n,stone:{value:j(`mossc`)}},vertexShader:`
   varying vec2 ground;
   void main(){
    ground=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 ground;
   uniform sampler2D stone;
   uniform float pulse;
   float pad(vec2 p,vec2 span){
    return 1.-length(p/span);
   }
   void main(){
    float k=floor((ground.y+.96)/.48);
    float foot=mod(k,2.)*2.-1.;
    vec2 q=vec2(ground.x-.098*foot,ground.y+.72-.48*k);
    q.x+=foot*q.y*.22;
    float mark=pad(q+vec2(0.,.068),vec2(.087,.071));
    mark-=.28*cos(54.*q.x)*smoothstep(.07,.14,-q.y);
    vec2 digits=vec2(abs(q.x),q.y);
    mark=max(mark,pad(digits-vec2(.04,.076),vec2(.031,.062)));
    mark=max(mark,pad(digits-vec2(.108,.025),vec2(.029,.053)));
    float n=texture2D(stone,ground*2.52).g;
    mark+=n*.63-.173;
    float wet=smoothstep(-.16,.22,mark);
    float edge=1.-smoothstep(.0,.23,abs(mark));
    float heat=1.-smoothstep(.0,.31,abs(pulse-.127*k));
    vec3 color=mix(vec3(.009,.027,.039),vec3(.12,.95,.81),heat);
    color+=edge*vec3(.127,.216,.188)*(.45+n);
    gl_FragColor=vec4(color,wet*(.75+.23*heat)+edge*.077);
   }`}),i=new w(new et(.58,1.92),r);return i.rotation.set(-Math.PI*.5,0,-.19*t),i.position.set(t*.73,.012,-.328),e.add(i),(e,t,r)=>{n.value=function(e,t,n,r){return r?-1:t?0:e<0||e+n>.85?-1:e+n}(n.value,e,t,r)}}function ec(e,t,n){let r=function(e){let t={value:0},n={value:0},r=new M({uniforms:{clock:t,strength:n,flow:{value:un()}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
   varying vec3 local;
   uniform float strength;
   void main(){
    float z=(float(gl_InstanceID)-11.5)*.021;
    local=vec3(position.xy,z);
    local.y+=.46;
    vec3 p=local*vec3(.62+.38*strength,.23+.57*strength,.62+.38*strength);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   uniform highp sampler3D flow;
   uniform float clock,strength;
   varying vec3 local;
   void main(){
    float h=local.y;
    vec2 d=local.xz;
    float a=clock*6.8-h*10.;
    d-=h*vec2(.093*sin(a)+.045*sin(a*1.63),.071*cos(a*.87));
    vec3 p=vec3(d.x*1.62,h*.67-clock*.81,d.y*1.62);
    vec2 n=texture(flow,p).rg-.5;
    float radius=.17*smoothstep(-.05,.21,h)*(1.-smoothstep(.15,.88,h));
    float r=length(d+vec2(n.x,n.y)*(.08+.17*h));
    float density=radius-r+(.056+.15*h)*n.x+.052*n.y;
    float w=smoothstep(-.046,.102,density)*smoothstep(.0,.13,h)*(1.-smoothstep(.62,.95,h));
    float core=smoothstep(.04,.137,density);
    vec3 tint=mix(vec3(.016,.44,1.3),vec3(.035,1.04,.71),smoothstep(.001,.08,density));
    tint=mix(tint,vec3(2.6,2.7,1.74),core);
    float alpha=.101*w*strength;
    gl_FragColor=vec4(tint*alpha,alpha);
   }`}),i=new s(new et(.79,1.02),r,24);return e.add(i),i.frustumCulled=!1,i.position.y=1.34,(e,r)=>{t.value=e,n.value=r,i.visible=r>.02}}(t.g),i=ds(e,t.g.position.x),{wick:a}=t;a.position.set(0,1.62,.09),a.scale.multiplyScalar(.62);let o=0,c=0;return(e,t,s,l,u)=>{o=l?Number(u):us(o,Number(u),u?23:19,s);let d=e.flash>c&&y(e.x)===n;c=e.flash,i(d,s,l),r((l?0:t)+n*2,o),a.visible=o>.01,a.material.opacity=o*(l?.36:.36+.037*Math.sin(t*23))}}var J=new R,tc=new O,nc=new ie,rc=new ie,ic=new ie,ac=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute(`position`),this.normalAttribute=this.geometry.getAttribute(`normal`),this.colorAttribute=this.geometry.getAttribute(`color`),this.uvAttribute=this.geometry.getAttribute(`uv`),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,i=new Float32Array(r);for(let a=0;a<r;a++){let r=1,o=3*a,s=3*a+1,c=3*a+2;e&&(o=e.getX(o),s=e.getX(s),c=e.getX(c)),n&&(r=n.getX(o)+n.getX(s)+n.getX(c)),J.a.fromBufferAttribute(t,o),J.b.fromBufferAttribute(t,s),J.c.fromBufferAttribute(t,c),r*=J.getArea(),i[a]=r}let a=new Float32Array(r),o=0;for(let e=0;e<r;e++)o+=i[e],a[e]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let i=this._sampleFaceIndex();return this._sampleFace(i,e,t,n,r)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=Math.ceil((n+r)/2);if(a===0||t[a-1]<=e&&t[a]>e){i=a;break}e<t[a]?r=a-1:n=a+1}return i}_sampleFace(e,t,n,r,i){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let s=this.indexAttribute,c=e*3,l=e*3+1,u=e*3+2;return s&&(c=s.getX(c),l=s.getX(l),u=s.getX(u)),J.a.fromBufferAttribute(this.positionAttribute,c),J.b.fromBufferAttribute(this.positionAttribute,l),J.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(J.a,a).addScaledVector(J.b,o).addScaledVector(J.c,1-(a+o)),n!==void 0&&(this.normalAttribute===void 0?J.getNormal(n):(J.a.fromBufferAttribute(this.normalAttribute,c),J.b.fromBufferAttribute(this.normalAttribute,l),J.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(J.a,a).addScaledVector(J.b,o).addScaledVector(J.c,1-(a+o)).normalize())),r!==void 0&&this.colorAttribute!==void 0&&(J.a.fromBufferAttribute(this.colorAttribute,c),J.b.fromBufferAttribute(this.colorAttribute,l),J.c.fromBufferAttribute(this.colorAttribute,u),tc.set(0,0,0).addScaledVector(J.a,a).addScaledVector(J.b,o).addScaledVector(J.c,1-(a+o)),r.r=tc.x,r.g=tc.y,r.b=tc.z),i!==void 0&&this.uvAttribute!==void 0&&(nc.fromBufferAttribute(this.uvAttribute,c),rc.fromBufferAttribute(this.uvAttribute,l),ic.fromBufferAttribute(this.uvAttribute,u),i.set(0,0).addScaledVector(nc,a).addScaledVector(rc,o).addScaledVector(ic,1-(a+o))),this}},{sin:oc,cos:sc,abs:cc}=Math,{smoothstep:lc,lerp:uc}=u;function dc(e,t,n,r=!1){let i=n===`brush`,a=n===`winterCoat`;e.customProgramCacheKey=()=>[`vixen`,n,r].join(`/`),e.onBeforeCompile=e=>{e.uniforms.silkTime=t,e.uniforms.thread={value:j(`linenc`)},e.vertexShader=`uniform float silkTime;varying vec3 lockPoint;varying vec2 fringe;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   lockPoint=position;
   fringe=uv;
   ${i?`
    float tip=smoothstep(.22,4.52,position.y);
    float wave=silkTime*1.72-position.y*1.23;
    transformed.x+=tip*(.29*sin(wave)+.11*sin(wave*1.59));
    transformed.z+=tip*.27*cos(wave);
    transformed.y+=tip*.14*sin(wave*.79);
   `:``}
   ${a?`
    float air=sin(silkTime*2.83)*smoothstep(.42,1.51,position.y);
    transformed.z+=.021*air;
    transformed.x*=1.+.037*air;
   `:``}
   ${r?`
    float tipBend=uv.y*uv.y;
    float ripple=sin(silkTime*4.77+position.x*5.-position.y*6.);
    transformed.x+=tipBend*${i?`.034`:a?`.011`:`.004`}*ripple;
   `:``}
  `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
   #include <normal_fragment_begin>
   ${r?`normal*=faceDirection;`:``}
  `),e.fragmentShader=`varying vec3 lockPoint;varying vec2 fringe; uniform sampler2D thread;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 fabric=lockPoint.xy+lockPoint.z*vec2(-.61,.74);
   float threadTone=texture2D(thread,fabric*vec2(4.3,.73)).g;
   ${r?`
    float strand=cos(fringe.x*15.+fringe.y*2.+threadTone*3.);
    diffuseColor.rgb*=.77+.49*threadTone+.091*strand;
   `:`
    diffuseColor.rgb*=.57+.56*threadTone;
   `}
  `).replace(`#include <opaque_fragment>`,`
   float halo=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.);
   outgoingLight+=diffuseColor.rgb*(.024+halo*${r?`.36`:`.15`});
   #include <opaque_fragment>
  `)}}function el(e,t,n,r,i){let a=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,s=new ac(e).setRandomGenerator(a).build(),c=t===`brush`,l=new Float32Array(n*18),u=new Float32Array(l.length),d=new Float32Array(l.length),f=new Float32Array(n*12),m=new(n*6<65536?Uint16Array:Uint32Array)(n*12),h=new O,g=h.clone(),v=h.clone(),y=h.clone(),b=h.clone(),x=h.clone(),S=new o,C=0;for(let e=0;e<n;e++){s.sample(h,g,S);let{x:e,y:n,z:r}=h,i=.08;if(c)v.set(.12*oc(n*3.4),1,.41*sc(n*1.53)),i=.33-.19*lc(n,3.55,4.31);else if(t===`mask`){let t=((cc(e)-.302)/.175)**2+((n-.052-(cc(e)-.3)*.31)/.109)**2;if(r>.32&&t<.98)continue;let a=lc(cc(e),.31,.63);i=(.035+.129*a+.029*lc(-n,.07,.372))*(r>.28?lc(t,.9,2.4):1),v.set(1.74*e,2.52*n-a*.29,-.92)}else if(t===`snout`){if(r>.902||n<-.199&&n>-.242)continue;i=.025+.04*lc(-r,-.78,-.46),v.set(e*3,-.31,-1)}else if(t===`winterCoat`){if(i=uc(.03,.178,lc(n,.16,1.32)),n<.09)continue;v.set(.47*e,-1,-.28+.28*oc(e*11))}else i=.045+.036*lc(n,.26,.61),v.set(Math.sign(e)*.25,1,-.186);let o=i*(.6+.64*a()),p=i*(.021+.051*a()),_=(a()-.5)*.51+.067*oc(53*e+14*n);v.addScaledVector(g,-v.dot(g)).normalize(),y.crossVectors(g,v).normalize();let w=(.84+a()*.32)*(.58+.42*lc(g.y,-1,.49)),T=C*6;for(let e=0;e<3;e++){let t=e*.5;b.copy(h).addScaledVector(v,o*t).addScaledVector(y,_*o*t*t).addScaledVector(g,o*(.41*t+.14*oc(3.14*t)-.029));for(let n=0;n<2;n++){let r=n*2-1,i=p*r*(1-.98*t),a=T+e*2+n;l[a*3]=b.x+y.x*i,l[a*3+1]=b.y+y.y*i,l[a*3+2]=b.z+y.z*i,x.copy(g).addScaledVector(y,.21*r).addScaledVector(v,.16*t).normalize().toArray(u,a*3);let o=w*(.58+.57*t+.04*r);d[a*3]=S.r*o,d[a*3+1]=S.g*o,d[a*3+2]=S.b*o,f[2*a]=n,f[2*a+1]=t}}m.set([T,T+2,T+1,T+1,T+2,T+3,T+2,T+4,T+3,T+3,T+4,T+5],C*12),C++}let T=new p;for(let[e,t,n]of[[`position`,l,3],[`normal`,u,3],[`color`,d,3],[`uv`,f,2]])T.setAttribute(e,new se(t.subarray(0,C*6*n),n));T.setIndex(new se(m.subarray(0,C*12),1));let E=new _({side:2,roughness:.82,vertexColors:!0});dc(E,i,t,!0);let D=new w(T,E);return D.receiveShadow=!0,e.add(D),D}var{cos:Y,sin:X,PI:tl}=Math,nl=2*tl,{damp:rl,smoothstep:il}=u;function al(e,t){let r={value:0},i={value:1},o={value:0},s=new M({uniforms:{gaze:r,opening:i,fire:o},side:2,vertexShader:`
   varying vec2 eye;
   uniform float opening;
   void main(){
    vec3 p=position;
    eye=vec2(uv.x,uv.y*opening);
    p.y-=uv.y*.063*(1.-opening);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 eye;
   uniform float gaze,opening,fire;
   void main(){
    vec2 p=eye*vec2(1.88,1.);
    p.x-=gaze-.11;
    float r=length(p);
    float a=atan(p.y,p.x);
    float ray=sin(59.*a+r*2.)+.54*cos(117.*a-r*9.);
    float slit=length(p*vec2(2.31+fire*.93,.94));
    float pupil=smoothstep(.71,.81,slit);
    float iris=(1.-smoothstep(.68,1.02,r))*pupil;
    float lid=1.-smoothstep(.53,1.,eye.y);
    vec3 glass=vec3(.014,.007,.008);
    vec3 amber=mix(vec3(.83,.334,.054),vec3(.182,.046,.006),smoothstep(.37,1.,r));
    glass+=amber*iris*(.84+.27*ray)*(.27+.66*lid+fire*.41);
    glass+=vec3(.044,.075,.092)*smoothstep(.18,.61,eye.y);
    float catchLight=length(eye-vec2(-.214,.26));
    glass*=1.-smoothstep(.23,.94,eye.y);
    glass+=vec3(.118,.18,.27)*exp(-9.*pow(abs(eye.y-.26-.176*cos(eye.x*3.)),2.))*(.53+.47*cos(eye.x*16.));
    glass+=vec3(.204,.097,.022)*exp(-18.*abs(.831-r))*pupil;
    glass+=vec3(2.34,2.52,2.36)*(1.-smoothstep(.027,.142,catchLight));
    gl_FragColor=vec4(glass*smoothstep(.02,.24,opening),1.);
   }`}),c=[],l=[],u=[];for(let e=0;e<=12;e++)for(let n=0;n<=36;n++){let r=n/18-1,i=1-r*r,a=(e/6-1)*i**.77,o=.303+.144*r,s=.051+.039*r+.063*a;c.push(o*t,s,.492-.071*r-.035*r*r+.035*(1-a*a)),l.push(r,a);let d=e*37+n;e&&n&&u.push(d-38,d-37,d,d-38,d,d-1)}let d=new p;d.setAttribute(`position`,new n(c,3)),d.setAttribute(`uv`,new n(l,2)),d.setIndex(u);let f=a(e,d,s);return f.castShadow=!1,(e,n,a)=>{r.value=t*e,i.value=1-n,o.value=a}}function ol(e){let t=i(0xaa1c0c),n=i(0xec6331),r=to(),o=i(2956052),s=b(e,0,1.77,.256);for(let e=0;e<3;e++){let r=[];for(let t=0;t<=120;t++){let n=nl*t/120,i=n*29+nl*e/3,a=.618+.027*Y(i);r.push([a*X(n),-.21*Y(n)+.028*X(i),1.18*a*Y(n)])}h(s,e===2?n:t,r,[.034,.034],260,6)}for(let e of[-1,1])for(let t=0;t<3;t++){let n=e*(.38+.112*t),i=a(s,new P(.068,16,10),r,.618*X(n),-.21*Y(n),.73*Y(n));i.scale.y=1.16}B(s);let c=b(s,0,-.214,.734);a(c,new z(.052,.012,8,24),r,0,-.064,.04),a(c,new d([[.01,-.258],[.093,-.24],[.14,-.217],[.144,-.194],[.134,-.177],[.136,-.134],[.093,-.092],[.038,-.078],[.018,-.06]].map(([e,t])=>new ie(e,t)),44),r,0,0,.058);for(let e of[-.206,-.183])a(c,new z(.142,.008,7,40),o,0,e,.058).rotation.x=tl*.5;for(let e of[-1,1]){a(c,new P(.014,10,7),o,e*.059,-.145,.178);for(let r=0;r<16;r++){let i=r*2.39,a=e*(.151+.016*X(i));h(c,r%5?t:n,[[e*.113,.029,0],[a,-.114,.059],[1.27*a,-.23,.09+.015*Y(i)],[a*1.35,-.34+.055*Y(r),.113+.014*X(i)]],[.005,.009,.002],9,4)}}return B(c),(e,t,n)=>{s.position.y=1.77+.013*X(2.83*e)-t*.072,c.rotation.set(-.21-.071*X(e*2.18)-.63*t,n*.6,.063*X(e*3.1)+.19*n)}}function sl(e,t){let r=t<4?-1:1,a=Math.abs(t-4),s=b(e,0,1.02,-.76),c={value:0},l=i(0xffffff,{vertexColors:!0,roughness:.83}),u=h(s,l,[[0,0,0],[.15*r,.81,-.74],[-.18*r,1.83,-1.03],[.073*r,2.68,-1.22],[.221*r,3.54,-.74],[-.17*r,4.22,-.38],[-.12*r,4.47,-.25]],[.14,.244,.372,.482,.558,.588,.54,.409,.267,.109,.002],52,23).mesh,d=u.geometry.attributes.position,f=[],p=new o,m=new o(0xe9ddd5),g=new o(0xc23c16);for(let e=0;e<d.count;e++){let t=d.getX(e),n=d.getY(e),r=d.getZ(e),i=n+.039*Y(13*t)+.07*X(8*r+3*t);p.copy(m).lerp(g,il(i,3.44,3.74)*(1-il(i,4.15,4.37))),p.multiplyScalar((.15+.65*il(n,1.19,3.62))*(.88+.12*X(16*t+24*r))),f.push(...p)}u.geometry.setAttribute(`color`,new n(f,3)),dc(l,c,`brush`),el(u,`brush`,3712,t*17+546,c);let _=(t-4)*.419,v=0;return s.scale.set(1,.943+.071*Y(t*2.41)-.025*a,1),(e,n,r,i)=>{v=rl(v,r,5.7,i),c.value=e+2.17*t,s.rotation.set(.131*X(e*1.28+3*_)+.11*a-.157*v,.106*Y(e*.85+3*_),_*(1-.09*n)+.046*X(e*1.37+3*_))}}async function cl(e){let t=new v(0xffc9a4,1.68);t.position.set(6,4,-10),e.add(t);let n=b(e,0,0,-4),r=b(n,0,2.19,.65),o=(await new dt().setMeshoptDecoder(D).loadAsync(`./scenery/kitsune.glb?v=3`)).scene,s={value:0},c=[],l=[],u=68;for(let e of[...o.children]){let t=e.name===`winterCoat`,i=e.name.startsWith(`ear`);if((t?n:r).add(e),i){let t=e.name===`earL`?-1:1;e.position.set(t*.318,.36,-.084),l.push({part:e,side:t}),c.push(al(r,t))}for(let n of[...e.children])n.isMesh&&(n.material.name===`winter`||n.material.name===`velvet`?(n.material=n.material.clone(),dc(n.material,s,e.name),el(n,e.name,t?17721:i?1731:e.name===`mask`?13561:4753,u++,s)):(n.material.vertexColors=!1,n.material.name===`leather`&&(n.material.roughness=.223,n.material.onBeforeCompile=e=>{e.uniforms.pores={value:j(`mossc`)},e.vertexShader=`varying vec3 muzzle;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
muzzle=position;`),e.fragmentShader=`varying vec3 muzzle;uniform sampler2D pores;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
       #include <normal_fragment_maps>
       float grain=texture2D(pores,muzzle.xy*3.1+muzzle.z*1.6).g;
       normal=normalize(normal+vec3(dFdx(grain),dFdy(grain),0.)*.83);
      `).replace(`#include <opaque_fragment>`,`
       float spec=pow(max(0.,dot(normal,normalize(vViewPosition+vec3(-1.,1.43,.2)))),19.);
       outgoingLight+=vec3(.174,.157,.142)*spec*(.57+grain);
       #include <opaque_fragment>
      `)})),n.castShadow=!0,n.receiveShadow=!0)}let d=b(r,0,.293,.502);d.rotation.x=-.56;let f=to(),p=i(6561047);for(let e of[-1,1]){for(let t=0;t<3;t++){let n=a(d,new P(1,13,9),f,e*(.022+.004*t),-.044+.042*t,.014);n.scale.set(.011,.033,.01),n.rotation.z=-e*.71}h(d,p,[[0,-.116,0],[e*.044,-.026,0],[e*.059,.044,0],[0,.128,0]],[.004,.012,.008,.001],18,6)}a(d,new P(1,16,10),f,0,.081,.009).scale.set(.011,.038,.009),h(d,f,[[.008,-.103,.011],[0,-.034,.017],[0,.086,.009]],[.003,.006,.003],12,5),B(d);let m=Array.from({length:9},(e,t)=>sl(n,t)),g=ol(n),_=0,y=0,x=0,S=0;return(e,t,n,i,a)=>{s.value=e;let o=t.lit>=0&&t.phase!==`won`,u=o?(t.lit-1)*.84:Math.atan2(t.x,3.4);_=rl(_,u*.83,6.7,a),x=rl(x,u-_*.8,14,a),y=rl(y,o?.246:.038,5.8,a),S=rl(S,t.phase===`won`?.86:Math.max(0,t.flash*2.4),7.4,a);let d=Math.min(1,Math.max(0,1-function(e){let t=e%5.87;return Math.min(Math.abs(t-1.42),Math.abs(t-5.22),Math.abs(t-5.59))}(e)*10)+.67*S);for(let e of c)e(x,d,+!!o);for(let{part:t,side:n}of l){let r=Math.max(0,Y(e*2.61+n*2.13))**22;t.rotation.set(-.102-.22*r-.27*S,n*.26-_*.49,-n*(.053+.26*r+.13*S))}r.rotation.set(y+.046*X(e*2.48)+.18*S,_+.048*Y(e*.7),.062*X(e*1.67)-.104*_,`YXZ`),r.position.set(.13*_,2.29+.03*X(e*2.83)-.26*S,.65+.12*S);for(let n=0;n<9;n++)m[n](e,S,o&&Math.floor(n/3)===2-t.lit?1:0,a);g(e,S,_)}}var{sin:Z,cos:ll,PI:ul}=Math,{lerp:dl,damp:eu,smoothstep:tu}=u;function nu(e,t,n){let r=e.material.name===`cornea`,i=e.material=e.material.clone();i.customProgramCacheKey=()=>r?`boyEye`:`boyFace`,i.onBeforeCompile=e=>{e.uniforms.grain={value:j(`mossc`)},e.uniforms.blink=t,e.uniforms.look=n,e.vertexShader=`varying vec3 local;uniform float blink;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   local=position;
   ${r?``:`
    float x=abs(local.x)-.02835,y=local.y-.089;
    float lid=(1.-smoothstep(.011,.019,abs(x)))*(1.-smoothstep(.004,.016,abs(y)))*smoothstep(.068,.086,position.z);
    transformed.y-=blink*lid*(y+.001);
    float dome=.0824+sqrt(max(0.,.000139-x*x-(transformed.y-.089)*(transformed.y-.089)));
    transformed.z=mix(position.z,max(position.z,dome+.00041),blink*lid);
   `}
  `),e.fragmentShader=`varying vec3 local;uniform sampler2D grain;uniform float look;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 p=local.xy-vec2(sign(local.x)*.02835,.089);
   ${r?`
    p.y-=.0015*look-.0005;
    p.x+=.00036;
    float r=length(p);
    float a=atan(p.y,p.x);
    vec3 iris=vec3(.113,.041,.013)*(.68+.21*sin(a*37.)+.11*cos(a*89.));
    diffuseColor.rgb=mix(vec3(.31,.24,.21),mix(vec3(.007,.005,.006),iris,smoothstep(.0022,.0033,r)*(1.-smoothstep(.0044,.0055,r))),1.-smoothstep(.0054,.0059,r));
   `:`
    float x=abs(local.x),h=local.y;
    float face=smoothstep(.033,.081,local.z);
    vec2 uv=local.xy+local.z*vec2(.36,.17);
    vec2 dust=texture2D(grain,uv*16.).rg;
    float cheek=exp(-dot(p+vec2(0.,.024),p+vec2(0.,.024))*3300.);
    float lip=(1.-smoothstep(.012,.024,x))*(1.-smoothstep(.003,.008,abs(h-.042)));
    float browY=.105+.003*sin(99.*(x-.016))-.18*(x-.027);
    float brow=(1.-smoothstep(.0012,.00377,abs(h-browY)))*(1.-smoothstep(.013,.024,abs(x-.03)));
    float line=exp(-abs(p.y-.004+.003*pow(abs(p.x)*93.,2.))*670.)*(1.-smoothstep(.009,.015,abs(p.x)));
    diffuseColor.rgb*=.87+.34*dust.r+.173*dust.g;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.092,.057),(.34*cheek+.54*lip)*face);
    diffuseColor.rgb*=1.-face*max(.85*line,brow*(.72+.25*dust.g));
    diffuseColor.rgb*=mix(.45,1.,smoothstep(.006,.051,h));
   `}
  `).replace(`#include <opaque_fragment>`,`
   ${r?`
   outgoingLight+=vec3(.93,1.,1.02)*(1.-smoothstep(.00024,.00107,length(p-vec2(-.00169,.00147))));
   `:``}
   #include <opaque_fragment>
  `)}}function ru(e){let n=i(0xffedb5,{map:j(`woodc`),roughness:.48}),r=i(9528630,{metalness:.61,roughness:.41}),o=i(1641219),s=b(e);a(s,new t(.357,.047,.021),n);for(let e of[-.169,.169]){a(s,new t(.021,.048,.023),r,e);for(let t of[-1,1])a(s,new P(.0036,12,8),o,e,t*.013,.011)}for(let e=-25;e<=25;e++){let n=e%5?.005:.011;a(s,new t(93e-5,n,.0011),o,e*.0062,.0235-.5*n,.0108)}for(let e of[[[-2,1.3],[-1.42,-1],[-1,.61],[-.64,-1],[-.16,1.29]],[[1.38,1.17],[.29,1.27],[.23,-1],[1.31,-.92]],[[.31,.117],[1.11,.171]],[[3.06,1.01],[2.53,1.31],[1.967,.97],[1.98,.49],[2.86,-.07],[2.96,-.59],[2.41,-1.03],[1.81,-.74]],[[3.56,1.14],[5,1.22]],[[4.31,1.26],[4.27,-1.09]]]){let t=e.map(([e,t])=>[(e-1.49)*.013,t*.013-.004,.0112]);h(s,o,t,[.001,.0019,87e-5],16,6)}B(s)}function iu(e,t,n){let r=b(t),o=i(0xf6e6c6,{map:n,roughness:.81,side:2}),s=i(5273750,{roughness:.48,emissive:1257794}),c=b(r),u=[];for(let e=0;e<23;e++){let t=2*ul*e/23,n=new et(1,1,6,26),{position:i,uv:s}=n.attributes;for(let t=0;t<i.count;t++)s.setX(t,(s.getX(t)+e%4)/4);let c=a(r,n,o);c.rotation.y=t,c.frustumCulled=!1,u.push({position:i,mesh:n,a:t,j:e})}for(let e=0;e<18;e++){let t=[];for(let n=0;n<56;n++){let r=n/55*ul*2,i=.231+e%3*.204+.066*Z(r*1.6+e)+.024*ll(r*2),a=.39+.041*Z(i*ul);t.push([a*Z(r),i,a*ll(r)])}h(c,s,t,[.004,.008,.003],61,4)}B(c);let d=a(e,new l(.013,.018,1,8),s),f=-1;return(e,n)=>{d.position.copy(t.position);let r=t.position.y+.961+tu(n,.07,.83)*7;if(d.visible=r<8,d.position.y=(8+r)*.5,d.scale.y=Math.max(.001,8-r),c.scale.y=1-.96*e,c.visible=e<.96,f!==e){f=e;for(let{position:t,mesh:n,j:r}of u){let i=tu(e,r%4*.068,.78+r%5*.05);for(let e=0;e<t.count;e++){let n=e%7/6-.5,a=1-Math.floor(e/7)/26,o=tu(a,.69,.97),s=(.041+.927*a)*(1-i)+i*(.027+.038*Z(ul*a)+.014*a*ll(r*2.7)),c=dl(.34+.071*Z(a*ul)-o*.336,.316+a*.93,i)+.091*i*(1-i)*a;t.setXYZ(e,.176*n+.021*Z(a*8+r),s+.27*i*(1-i)*Z(a*ul),c+.009*Z(n*7+r))}t.needsUpdate=!0,n.computeVertexNormals()}}}}async function au(e,t){let n=(await new dt().setMeshoptDecoder(D).loadAsync(`./scenery/apprentice.glb`)).scene,r=b(e),o=b(r),s=b(o,0,.544,.015),c={value:0},u={value:0};n.traverse(e=>{if(e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,[`homespun`,`sand`,`jadeHem`,`tieDye`].includes(e.material.name))){let t=e.material;t.onBeforeCompile=e=>{e.uniforms.weave={value:j(`linenc`)},e.vertexShader=`varying vec3 cloth;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
cloth=position;`),e.fragmentShader=`varying vec3 cloth;uniform sampler2D weave;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
     #include <color_fragment>
     vec2 st=(cloth.xy+cloth.z*vec2(.6,.81))*5.2;
     float ply=texture2D(weave,st).g;
     diffuseColor.rgb*=.46+1.44*ply;
     ${t.name===`homespun`?`
      // Staggered rows of resist-dyed waves on the indigo robe.
      vec2 uv=st*vec2(2.35,4.7);
      float ink=0.;
      for(int row=0;row<2;row++){
       float k=floor(uv.y)-float(row);
       vec2 q=vec2(fract(uv.x+.5*k)-.5,.5*(uv.y-k));
       float r=length(q);
       float arc=abs(fract(r*9.)-.5);
       ink=max(ink,(1.-smoothstep(.08,.26,arc))*(1.-smoothstep(.46,.51,r)));
      }
      diffuseColor.rgb*=1.+ink*.51*smoothstep(.15,.43,ply);
     `:``}
     diffuseColor.rgb*=.71+.29*smoothstep(.04,.31,cloth.y);
    `)}}});let d=n.getObjectByName(`youngFace`),f=n.getObjectByName(`gaze`);nu(d,c,u),nu(f,c,u),s.add(d,f,n.getObjectByName(`crop`)),o.add(n.getObjectByName(`smock`));let p=b(o);ru(p);let m=[];for(let e of[-1,1]){let t=n.getObjectByName(e<0?`leftFist`:`rightFist`);p.add(t),t.position.x=e*.119;let r=L(.178*e,.264,.078),s=h(o,i(2970469),[[...r],[e*.14,.31,.169],[e*.12,.34,.23]],[.071,.079,.059,.046],22,19),c=a(o,new l(.052,.053,.019,24),i(0xbb8352));m.push({elbow:r,sleeve:s,cuff:c,fist:t,s:e})}let g=iu(e,r,t),_=new at(0xffdabd,0,1.56);e.add(_);let v=L(),y=L(0,1,0),x=L(),S=-1,C=0,w=0;return function(e,t,n,i,a,l,d){var f;let h=t.phase===`won`;S=h?a?4:Math.max(0,S)+i:-1;let{down:b,peel:T,read:E,close:D}=(f=S,{down:tu(f,0,.87),peel:tu(f,.65,1.71),read:tu(f,1.36,2.63),close:tu(f,.48,2.46)}),O=(3-Math.max(1,t.life))*.42;if(C=a?O:eu(C,O,5.1,i),r.position.set(3.41-2.19*b+.097*(1-b)*Z(n*2),.017+(3.61-C)*(1-b),-3.66+2.03*b),r.rotation.y=-.12-.13*b,g(T,S),o.visible=T>.008,_.intensity=D*.63,!h)return d;w=t.answer==null?0:a?2:w+i;let k=tu(w,0,1.42),A=t.answer===0?.261*Z(ul*k):.31*k,ee=a?0:Z(n*2.47);s.rotation.set(.34-.39*E+.027*ee+A,-.018*E,.045*ee);let te=S%4.66;c.value=a?0:Math.max(1-tu(S,1.26,1.48),1-tu(Math.abs(te-3.84),.025,.143)),u.value=-1+2*E-(t.answer===1?2*k:0),p.position.set(.007,.277+.156*E+.003*ee-.139*k,.24+.099*E-.118*k),p.rotation.set(.16-.477*E+.31*k,-.043,.044+.017*ee);for(let{fist:e,sleeve:t,cuff:n,elbow:r,s:i}of m){v.copy(e.position).applyQuaternion(p.quaternion).add(p.position),v.z-=.043;let i=t.curve.points;i[1].lerpVectors(r,v,.48),i[1].y-=.027,i[2].copy(v),t.fit(),x.subVectors(v,i[1]).normalize(),n.position.copy(v).addScaledVector(x,-.011),n.quaternion.setFromUnitVectors(y,x)}let j=r.position;if(_.position.set(j.x-.482,j.y+.846,j.z+.55),D<=0)return d;let M=L(-.052,.528,.204).add(j),N=l?Math.max(.91,.437/e.aspect):.743,ne=L(-.287*N,.662,N+.154).add(j),P=L(0,0,-1).applyQuaternion(e.quaternion).multiplyScalar(5).add(e.position);return e.position.lerp(ne,D),e.position.x+=1.36*Z(ul*D),e.lookAt(P.lerp(M,D)),e.rotateX(-D*(l?.26:.125)),e.userData.portrait=D*.57,dl(d,ne.distanceTo(M),D)}}var{sin:Q,cos:ou,PI:su}=Math,{smoothstep:cu,lerp:lu}=u;function uu(){let e=document.createElement(`canvas`);e.width=512,e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#ffedbc`,t.fillRect(0,0,512,1024),t.textAlign=`center`,t.textBaseline=`middle`;let n=893,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[e,n]of[`川上村`,`山下村`,`松田村`,`八月十七日`].entries()){let i=e*128+64;t.strokeStyle=`#905942`,t.lineWidth=3,t.strokeRect(i-54,12,108,997),t.strokeRect(i-49,19,98,983),t.fillStyle=`#221d19`,t.font=`74px "Hiragino Mincho ProN","Noto Serif CJK JP",serif`;for(let e=0;e<n.length;e++)t.fillText(n[e],i+r()*5,102+e*100);t.strokeStyle=`#37231f`,t.lineWidth=4;for(let e=0;e<4;e++){let n=593+r()*158;t.beginPath(),t.moveTo(i-25+17*e,529);for(let a=532;a<n;a+=5)t.lineTo(i-25+17*e+r()*12,a);t.stroke()}t.strokeStyle=`#a12212`,t.fillStyle=`#9e1910`,t.strokeRect(i-36,808,72,76),t.strokeRect(i-29,815,58,62),t.font=`46px serif`,t.fillText(`印`,i,844)}for(let e=0;e<12600;e++){let n=r()*512,i=r()*1024;t.fillStyle=e%3?`#7b51242b`:`#fefad880`,t.fillRect(n,i,r()*7,r()*3)}let i=new m(e);return i.colorSpace=le,i.anisotropy=4,i}function du(e,t,n){let r=new et(t,n,4,16),{position:i,uv:a}=r.attributes;for(let t=0;t<i.count;t++){let r=a.getX(t),o=1-a.getY(t);a.setX(t,(e+r)*.25),i.setZ(t,.031*Q(7*o+e)+.013*Q(14*o)+.014*ou(r*su)),i.setY(t,i.getY(t)-n*.5+.013*o*o*Q(11*r+e))}return r.computeVertexNormals(),r}function ed(e,t){let n=b(e),r=uu(),o=i(0x9bb7c8,{side:2,roughness:.48,emissive:1057589}),c=i(7702931,{roughness:.61,side:2}),l=i(5798033,{emissive:726047,roughness:.54}),u=i(0xcab397,{map:r,side:2,roughness:.86}),d=new s(new P(1,7,5),i(0xadd7df,{metalness:.39,roughness:.13,emissive:2179170}),1560),f=0,p=L(),m=L(),g=new k,_=new T;function v(e,r,i,a=o){let{curve:s}=h(n,a,e,[r*1.41,r,r*.82],(e.length-1)*4,4);for(let e=0;e<i&&f<d.instanceMatrix.count;e++){let e=.009+.029*t()**3;s.getPoint(t(),p),p.y-=e*.7,m.set(e,e*1.26,e),d.setMatrixAt(f++,_.compose(p,g,m))}}let y=Array.from({length:34},(e,n)=>{let r=(n+.24*t())*2*su/34;return[1.32*ou(r),Q(r),-.17+.39*t()]}),x=(e,t)=>{let[n,r,i]=y[e%34],a=t*.436;return[a*n,3.54+a*r,-10.41+a*i-.19*Q(t*.44)]};for(let e=0;e<34;e++)v([0,5,11,17,26].map(t=>x(e,t)),e%3?.009:.017,17);for(let e=1;e<=16;e++){let n=[];for(let r=0;r<34;r++){let i=x(r,e),a=x(r+1,e);n.push(i,[(i[0]+a[0])*.5,(i[1]+a[1])*.5-e*(.003+t()*.008),(i[2]+a[2])*.5-.022*e*t()])}n.push(n[0]),v(n,e%3?.006:.009,37,e%3?c:o)}for(let e of[-1,1]){for(let n=0;n<21;n++){let r=t()*4.6+1.6,i=3.63+t()*1.27,a=-4-t()*6;v([[e*i,r,a],[e*(i+.72),r-.71,a+.41],[e*(i+2.6),r+t()*.95,a+4.71]],.006,5,n%2?c:o)}for(let r=0;r<3;r++){let i=[];for(let o=0;o<16;o++){let s=o/15,c=[e*(1.21+s*5.73),5.73+r*.45-(2.53+.47*r)*Q(s*2.39),-8.42+s*(5.2-r)];i.push(c),a(n,du((o+r)%4,.18+t()*.09,.52+t()*.36),u,...c).rotation.set(t()*.56-.21,.79*e+.52*Q(o*.81),.14*ou(o*.61))}v(i,.022,18,l)}}return B(n),d.count=f,e.add(d),r}function td(e,t,n,r,i,a){let o=cu(a,0,.68),s=Math.min(1,4.905*a*a/Math.max(.06,i.y-.04));e.lerpVectors(i,n,s*.35),e.x+=.31*s,e.z+=.48*s,e.y=lu(i.y,.039,s),t.lerpVectors(i,r,o),t.x+=.49*Q(o*su*3)*(1-o),t.z-=.36*Q(su*o)}function nd(t,n,r){let o=t.g.position.x,c=L(0,.026,0),u=L(o*.67,6.1,-3.21),d=L(),f=L(),p=L(),m=L(),g=L(),_=i(8436186,{emissive:1456212,roughness:.67,map:j(`linenc`)}),v=i(3946804,{roughness:.43,metalness:.42}),y=i(0xc88842,{metalness:.44,roughness:.33}),x=i(0xa32a14,{map:j(`linenc`)}),S=b(t.g);a(S,new l(.131,.172,.074,24),v,0,.042),a(S,new z(.098,.021,7,23),y,0,.115);let C=b(t.g),w=h(C,_,[[0,0,0],[0,.6,0],[0,1.3,0]],[.018,.027,.02],19,7),T=h(C,_,[[0,1.3,0],[0,2,0],[0,4,-1],[0,6,-3]],[.022,.031,.023,.009],29,7),E=b(t.g);for(let e=0;e<7;e++)a(E,new z(.062+.006*Q(e),.012,6,16),e%3?x:y,0,(e-3)*.021).rotation.x=su*.5+.24*ou(e);let D=i(0xffdead,{map:r,side:2,roughness:.87,emissive:2625796});for(let e of[-1,1])a(E,du((n+ +(e>0))%4,.142,.51+.08*e),D,.057*e,-.013,.018).rotation.set(-.174,e*.31,e*.36);B(E);let O=new s(du(n,.128,.346),D,17);O.frustumCulled=!1,t.g.add(O);let k=new e,A=-1,ee=L(-.083*o,.01,.58),te=L();return function(e,r,i,a,s,l){let h=e.life<[3,1,2][n],v=h&&A<0;h?v?(A=0,a.j.blade.localToWorld(m.set(0,.024,.715)),p.copy(m).sub(t.g.position)):A+=i:A=-1;let y=l?0:r,b=l?0:.027*Q(y*5.3+o);g.set(b,1.57+.034*ou(y*3+o),-.124),t.g.visible=!0,t.circle.visible=t.wick.visible=s,t.wick.position.copy(g),t.wick.position.z+=.058,t.wick.scale.setScalar(1.48),t.wick.material.opacity=.53,_.color.set(s?0xffba57:6722735),_.emissive.set(s?0xff8a0d:1192013),D.emissive.set(s?0x995312:1313029);let x=l&&h?3:A;if(h?td(d,f,c,u,p,x):(d.copy(g),f.copy(g),e.phase===`open`&&e.cut>0&&e.cut<.52&&Math.abs(e.x-o)<1.17&&(a.root.localToWorld(te.set(0,1.14,1.36)),te.sub(t.g.position),d.lerp(te,cu(e.cut,.14,.52)),f.copy(d))),w.curve.points[0].copy(c),w.curve.points[1].lerpVectors(c,d,.5),w.curve.points[1].x+=h?.093:b,w.curve.points[2].copy(d),w.fit(),T.mesh.visible=x<.67,T.mesh.visible&&(T.curve.points[0].copy(f),T.curve.points[1].lerpVectors(f,u,.26).addScaledVector(ee,1-cu(x,0,.67)),T.curve.points[2].lerpVectors(f,u,.61),T.curve.points[3].copy(u),T.fit()),E.position.copy(d),E.rotation.set(h?-1.49*cu(x,0,.52):-.13,.26*Q(y*2+o)+.35,h?2*cu(x,0,.67):b*3),O.visible=h,h&&A<2.64){for(let e=0;e<O.count;e++){let t=2.4*e+o,n=.76+.54*ou(1.6*e),r=1.21+.53*Q(e*4.12),i=Math.min(x,.64+.13*n),a=i*r,s=Math.max(.052,p.y+i*2.1*n-4.9*x*x);k.position.set(p.x+a*Q(t),s,p.z+a*ou(t));let c=cu(s,.052,.28);k.rotation.set(-1.57+c*(.81+Q(t+i*8)),c*ou(t+5*i),t+i*2),k.scale.setScalar(.68+.46*Q(e*31)**2),k.updateMatrix(),O.setMatrixAt(e,k.matrix)}O.instanceMatrix.needsUpdate=!0}return v?m:null}}var{sin:rd,cos:id,PI:ad}=Math,{lerp:od,damp:sd,smoothstep:cd}=u;function ld(e){let t=e.name===`velvet`,n=[`velvet`,`carapace`,`russet`,`obsidian`,`vermilionBand`].includes(e.name);e.customProgramCacheKey=()=>`silkWidow/`+e.name,e.onBeforeCompile=r=>{r.uniforms.enamel={value:ts()},r.uniforms.grit={value:j(`mossc`)},r.vertexShader=`varying vec3 shell;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shell=position;`),r.fragmentShader=`varying vec3 shell;uniform sampler2D grit;uniform highp sampler3D enamel;
`+r.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec2 st=shell.xy+shell.z*vec2(.362,-.69);
   vec2 scars=texture2D(grit,st*3.).rg;
   float relief=.54*scars.y;
   ${n?`
    vec2 pore=texture(enamel,shell*3.23).rg;
    float rim=smoothstep(.04,.58,pore.x);
    relief+=rim*.33+pore.x*.42;
    diffuseColor.rgb*=.64+.47*rim+.37*pore.y;
   `:``}
   ${t?`
    // Copper chevrons around a broken hourglass. Dye lies under
    // the same fine grain as the rest of the abdominal plates.
    float x=abs(shell.x);
    float h=shell.y+.097*(scars.x-.22)+.04*sin(7.*x);
    float band=abs(h-1.11+.49*x*x);
    float mark=1.-smoothstep(.085,.116,band);
    mark*=smoothstep(.12,.33,x);
    float throat=abs(.75-h)*.68+.083;
    mark=max(mark,(1.-smoothstep(throat,throat+.027,x))*smoothstep(.24,.48,h));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.034,.008),mark);
    diffuseColor.rgb+=vec3(.64,.276,.061)*(1.-smoothstep(.013,.034,abs(band-.161)));
   `:``}
   ${e.name===`obsidian`?`
    float aged=smoothstep(.22,.62,-shell.y+scars.y*.15);
    float line=.5+.5*cos((shell.y-shell.x*1.63)*387.+scars.y*17.);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.451,.214),aged*aged*(.4+.46*line));
    relief+=line*.19;
   `:``}
   diffuseColor.rgb*=.42+1.53*scars.x+.62*scars.y;
  `).replace(`#include <normal_fragment_maps>`,`
   #include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(relief),dFdy(relief),0.)*1.021);
  `).replace(`#include <opaque_fragment>`,`
   float fresnel=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
   outgoingLight+=fresnel*vec3(.027,.059,.074);
   #include <opaque_fragment>
  `)}}function ud(e,t,r,i){let s=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296,c=new ac(e).setRandomGenerator(s).build(),l=[],u=[],d=[],f=L(),m=L(),h=L(),g=L(),v=L(),y=L(),b=new o;for(let n=0;n<t;n++){if(c.sample(f,m),e.material.name===`carapace`&&f.z>1.38&&f.y<.27)continue;let t=.0016+.0039*s(),n=r*(.32+.81*s());v.set(.31*s(),1,s()-.5).cross(m).normalize().multiplyScalar(t),h.copy(f).add(v),g.copy(f).sub(v),y.copy(f).addScaledVector(m,n*.93),y.z-=n*.63,y.x+=n*.38*(s()-.5);let i=l.length/3;l.push(...h,...g,...y),d.push(i,i+1,i+2);let a=s();b.set(a>.965?0xd2935d:a>.69?7758175:4799042),u.push(...b.clone().multiplyScalar(.114),...b.clone().multiplyScalar(.18),...b)}let x=new p;x.setAttribute(`position`,new n(l,3)),x.setAttribute(`color`,new n(u,3)),x.setIndex(d),x.computeVertexNormals();let S=a(e,x,new _({roughness:.8,side:2,vertexColors:!0}));S.castShadow=!1}function dd(e){let t={value:0},n=new M({uniforms:{alarm:t},vertexShader:`
   varying vec3 eye,n,v;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    eye=position;n=normalMatrix*normal;v=-p.xyz;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform float alarm;
   varying vec3 eye,n,v;
   void main(){
    vec3 surface=normalize(n),look=normalize(v);
    vec3 ray=reflect(-look,surface);
    vec2 q=eye.xy;
    float radius=length(q);
    float angle=atan(q.y,q.x);
    float ring=exp(-12.*abs(radius-.49));
    float light=sin(59.*angle+2.*sin(18.*angle)+radius*4.);
    float edge=pow(1.-clamp(dot(look,surface),0.,1.),3.);
    vec3 c=vec3(.006,.003,.009)+vec3(.112,.147,.205)*edge;
    c+=vec3(1.,.092,.009)*ring*(.68+.23*light)*(.41+alarm*1.46);
    c+=vec3(.55,.017,.002)*alarm*(1.-smoothstep(.01,.63,radius));
    c+=vec3(.047,.108,.198)*smoothstep(.06,.77,ray.y)*(.71+.23*sin(ray.x*23.));
    c+=vec3(.77,.242,.043)*exp(-23.*abs(ray.y+.42))*pow(max(0.,cos(ray.x*9.)),7.);
    c+=vec3(2.6,2.77,3.)*pow(max(0.,dot(ray,normalize(vec3(-.44,.68,.71)))),73.);
    c*=1.-smoothstep(.41,.89,q.y);
    c*=1.-smoothstep(.72,1.,radius);
    gl_FragColor=vec4(c,1.);
   }`}),r=new P(1,38,26);for(let t of[-1,1])for(let[i,o,s,c]of[[.201,.116,1.467,.153],[.504,.186,1.364,.114],[.724,.334,1.154,.093],[.823,.069,1.102,.067]]){let l=a(e,r,n,i*t,o,s+.041);l.scale.set(c,c*.884,c*.873),l.rotation.y=t*(i-.2)*.61,l.castShadow=!1}return e=>t.value=e}function ef(e,t){let n=t.children.map(t=>{let n=new s(t.geometry,t.material,8);return n.castShadow=t.material.name!==`setae`,n.receiveShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(rn),e.add(n),n}),r=L(),i=L(0,1,0),a=new k,o=new T,c=L();return(e,t,s,l)=>{r.subVectors(s,t),c.set(l,r.length(),l),a.setFromUnitVectors(i,r.normalize()),o.compose(t,a,c);for(let t of n)t.setMatrixAt(e,o),e===7&&(t.instanceMatrix.needsUpdate=!0)}}function tf(e,t,n,r){let i=t<4?-1:1,a=t%4,o=(a+ +(i<0))%2?.28:0,s=cd(n,o,o+.72),c=[2.92,4.23,4.09,3.54][a];return e.set(i*c+r*s*(1-a*.17),.014+rd(ad*s)*(.81-.119*a),-2.37-2.22*a+s*(1.9-a*.23)),e}function nf(e,t,n){let r=[`femur`,`tibia`,`tarsus`].map(n=>ef(e,t.getObjectByName(n))),i=L(),a=L(),o=L(),s=L(),c=L(),l=L(),u=L();return(e,t,d)=>{n.updateWorldMatrix(!0,!1);for(let f=0;f<8;f++){let p=f%4,m=f<4?-1:1;tf(s,f,e,t),i.set(m*(.75+.079*rd(p)),.016,.936-.454*p).applyMatrix4(n.matrixWorld),o.copy(s),o.x-=m*(.141+.18*p),o.z-=.59-p*.35,o.y+=1.46+.15*id(p),c.subVectors(o,i);let h=c.length();c.normalize(),l.set(m*.23,1,.42-.229*p),l.addScaledVector(c,-l.dot(c)).normalize(),u.lerpVectors(i,o,.57);let g=2.76-.25*rd(p),_=Math.sqrt(Math.max(.41,g*g-.27*h*h));a.copy(u).addScaledVector(l,_+.3*d-.34*e);for(let e=0;e<3;e++)r[e](f,[i,a,o][e],[a,o,s][e],1.08-.078*p)}}}async function rf(e){let t=(await new dt().setMeshoptDecoder(D).loadAsync(`./scenery/weaver.glb?v=2`)).scene;t.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0,ld(e.material))});let n=b(e),r=b(n,0,.543,-1.51),i=t.getObjectByName(`mantle`),a=t.getObjectByName(`abdomen`);n.add(i),r.add(a),ud(i.children.find(e=>e.material.name===`carapace`),26943,.152,873),ud(a.children.find(e=>e.material.name===`velvet`),21741,.112,763);let o=dd(n),s=nf(e,t,n),c=[];for(let e of[-1,1]){let r=b(n,e*.307,-.197,1.308);r.scale.x=e;let i=t.getObjectByName(`chelicera`).clone();r.add(i),ud(i.children.find(e=>e.material.name===`russet`),3074,.085,e+41);let a=b(r,.019,-.279,.339);a.add(t.getObjectByName(`fang`).clone());let o=b(n,e*.636,-.211,.948);o.scale.x=e,o.add(t.getObjectByName(`palp`).clone()),c.push({base:r,fang:a,palp:o,s:e})}let l=new v(0xff985b,2.38);l.position.set(6,5,-11),e.add(l);let u=0,d=0;return Object.assign(function(e,t,i,a,l){let f=t.phase===`web`?t.timer/t.delay:0,p=cd(f,.08,.68)*(1-cd(f,.81,.99)),m=t.phase===`won`?cd(t.timer,0,.79):0,h=rd(ad*t.flash/.36),g=t.phase===`open`||t.phase===`recover`?cd(t.timer,.07,.61):0,_=i*(1-.48*g)*(1-m);u=sd(u,_,13,l),t.phase===`web`&&(d=sd(d,t.aim,9,l));let v=.07*rd(e*1.86);n.position.set(.13*rd(e*2.19)+d*_,1.86+v-.51*_-.37*p+.436*h+.53*m,-6.31+3.68*_-.45*p-.35*h-1.46*m),n.rotation.set(.013+.053*rd(e*2.71)-.22*p-.14*_+.19*g+.165*h,Math.atan2(t.x-n.position.x,-n.position.z)*.61+.056*rd(e*.71),.034*rd(e*2.38)+.083*d*p,`YXZ`),r.rotation.set(.09+.082*id(e*2.71)-.27*_,.074*rd(e*1.4),.093*p),o(p+_*.72);for(let{base:t,fang:n,palp:r,s:i}of c){let a=rd(5.11*e+.63*i);t.rotation.set(-.04+.061*a-.31*_,i*(.094+.52*p+.11*a),i*(.15*p+.087*a)),n.rotation.set(-.28+.09*a-.86*p+.49*_,.25*p,.14-.23*_),r.rotation.set(.168+.14*id(e*2.11+i)-.68*p+.18*_,i*(.28+.22*a+.36*p),-.08*i)}s(u,d,p)},{body:n})}var{sin:$,cos:af,PI:of}=Math,sf=2*of,cf=[[3492179,0xffd296,0xff6214,`pine`,`bellhouse`],[1321019,0x9bdcff,7337447,`maple`,`pagoda`],[1911608,0xc3e6ff,0xfea141,`fir`,`moonbridge`],[4678257,0xffeee0,0xffa032,`pine`,`gatehouse`]];async function lf(e,{renderer:n,parts:d,glow:f,shadow:p,texture:m,player:h}){let[g,_,C,D,O]=cf[e],A=new ut,N=new ct(51,1,.08,128),ne={};await Promise.all([D,O,`rocks`,`shrub`,`toro`].map(async e=>ne[e]=await lt(e)));let re=1273+e*37,F=()=>(re=Math.imul(re,1664525)+0x3c6ef35f>>>0)/4294967296;A.background=new o(g),A.fog=new S(g,e===0?.037:e===1?.043:e===2?.042:.058);let I=new v(_,e===0?4.38:e===1?4.62:e===2?4.95:2.46);I.position.set(-6,13,-13),I.target.position.set(0,0,-4),I.castShadow=!0,Object.assign(I.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.2,far:45}),I.shadow.mapSize.set(1536,1536),I.shadow.normalBias=.017,I.shadow.bias=-3e-4;let se=new v(e===0?0xffc7a6:e===1?0xffd5a5:0xc2ddff,e===0?1.13:e===1?.95:1.58);se.position.set(4,6,6),A.add(I,I.target,se,new x(e===0?0xafc8da:_,6903913,e===1?.68:1.01));let le=new Map,ue=[];function R(e,t,n,r,i,a=0){let o=ne[e]||d[e];o.updateMatrixWorld(!0);let s=new T().compose(L(t,n,r),new k().setFromAxisAngle(L(0,1,0),a),L(i,i,i));o.traverse(e=>{e.isMesh&&(le.has(e)||le.set(e,[]),le.get(e).push(new T().multiplyMatrices(s,e.matrixWorld)))})}let tt=[],nt=b(A);function rt(e,t,n,r,i,a=C,o=.93){let s=f(a,i,o);return s.position.set(t,n,r),e.add(s),s}let it=a(A,new P(e===1?4.8:3.64,48,32),new E({color:e===0?0xffdf8d:0xfffaeb,fog:!1}),-6,9,-38);it.castShadow=!1,rt(A,-6,9,-36,28,_,.69);for(let e=0;e<40;e++){let t=e*sf/40,n=14+F()*15,r=$(t)*n,i=-5+af(t)*n;R(`rocks`,r,-3,i,Math.min(n*.83,12+F()*19),t),R(D,r,-1,i,8+F()*14,t)}for(let t of[-1,1]){for(let n=0;n<9;n++){let r=t*(6+F()*3),i=5-2.57*n;R(`rocks`,r,-.65,i,3+F()*4,F()*sf),(e!==0||n%3==0)&&R(D,r,-.32,i,6+F()*11,F()*sf);for(let e=0;e<4;e++)R(`shrub`,t*(4.42+F()*1.97),-.3,i+2*F(),.8+1.6*F(),e);n%2==0&&(R(`toro`,t*4.44,0,i,1.27),rt(A,t*4.44,1.69,i,e===1?1.54:2.52,e===1?0xff8627:C,e===1?.54:.93))}e===0&&R(`bellhouse`,t*8,.24,-10,1.42,-t*.55)}if(e===2?R(O,0,3,-17,1.22,of/2):R(O,0,0,-16,1.75),e===0){R(`gate`,0,0,-10,2.14);let e=i(0xa47850,{metalness:.65,roughness:.48,map:j(`linenc`),bumpMap:j(`mossc`),bumpScale:.029});for(let t of[-1,1]){let n=new oe(L(t*1.79,7.4,-10),L(t*4.3,-.48,-7),L(t*7.92,7.4,-4)),r=Math.ceil(n.getLength()/.236);for(let t=0;t<=r;t++){let i=t/r,o=a(nt,new z(.137,.033,7,18).scale(1.24,.81,1),e);n.getPointAt(i,o.position),o.quaternion.setFromUnitVectors(L(1,0,0),n.getTangentAt(i)),o.rotateX(of*.5*(t%2)+.32*$(4*i))}a(nt,new l(.31,.43,8,14),i(7421993,{map:j(`woodc`)}),t*7.92,4,-4)}}else if(e===1)for(let e=0;e<6;e++)R(`gate`,0,0,-7.3-e*2.7,1.58-e*.11);let ot=e===2?ed(A,F):null;B(nt);let dt=m(`c3`),en=m(`n3`,!1),an=i(e===1?8953249:8876654,{map:dt,normalMap:en,normalScale:new ie(.74,.74),roughness:.39,vertexColors:!0}),V=b(A),H=e<2?dr(n,A,V,an,e===1):null;for(let e of[-1,0,1]){let t=ae({point(e,t,n){return n.set(e,0,-t)}},e+1,1);a(V,t,an,e*3.411,0,0)}a(V,new t(28,.15,36),i(2630954,{map:j(`mossc`)}),0,-.091,-6);let on=new E({color:0xffce70}),cn=b(V,0,.019,-.2);for(let e of[2.67,2.74,2.96])a(cn,new te(e,e+.019,120),on).rotation.x=-of/2;for(let e=0;e<64;e++){let n=e*sf/64;a(cn,new t(.046,.002,e%4?.062:.16),on,$(n)*2.86,0,af(n)*2.86).rotation.y=n}B(cn);let ln=b(A);for(let t=0;(e===1||e===2)&&t<3;t++){let n=2*t-2;e===1&&R(`toro`,n,0,-1.84,.803);let r=b(ln,n,0,e===1?-1.8:-1.19),i=rt(r,0,1.28,.21,2.62),o=a(r,new te(.481,.506,56),on,0,.019,0);o.rotation.x=-of/2;let s={g:r,wick:i,circle:o};e===1&&(s.fire=ec(V,s,t)),e===2&&(s.tether=nd(s,t,ot)),tt.push(s)}let U=[];function un(e,t){let n=new s(e.geometry,e.material,t.length);return t.forEach((e,t)=>n.setMatrixAt(t,e)),n.receiveShadow=!0,n.castShadow=e.material.name!==`bark`,A.add(n),ue.push(n),n}if(e<3){I.shadow.camera.layers.enable(1),I.shadow.camera.updateProjectionMatrix(),I.updateMatrixWorld(),I.target.updateMatrixWorld(),I.shadow.updateMatrices(I);let e=new T,t=new c;A.onBeforeRender=(n,r,i)=>{t.setFromProjectionMatrix(e.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));for(let{mesh:e,placements:n}of U){e.count=0;for(let{box:r,matrix:i}of n)t.intersectsBox(r)&&e.setMatrixAt(e.count++,i);e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}}for(let[t,n]of le){let r=un(t,n);if(e>2||n.length<8)continue;t.geometry.boundingBox||t.geometry.computeBoundingBox();let i=n.map(e=>({matrix:e,box:t.geometry.boundingBox.clone().applyMatrix4(e)}));if(r.castShadow){let e=I.shadow.getFrustum(),n=i.filter(t=>e.intersectsBox(t.box)).map(e=>e.matrix);n.length&&un(t,n).layers.set(1),r.castShadow=!1}r.frustumCulled=!1,r.instanceMatrix.setUsage(rn),U.push({mesh:r,placements:i})}let dn=e===1?ls(A,F,rt):null,er=p(7,4.71);A.add(er),e===3&&(cn.visible=!1,er.visible=!1);let[tr,nr]=await Promise.all([[cs,cl,rf,sn][e](A,f,H),e===2?au(A,ot):null]),rr=[],W=new at(C,0,6);A.add(W);let ir=e===0?function(e){let t={value:0},n={value:0},r=new M({uniforms:{time:t,heat:n,stone:{value:j(`mossc`)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
   varying vec2 ground;
   void main(){
    ground=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 ground;
   uniform sampler2D stone;
   uniform float time,heat;
   void main(){
    float n=texture2D(stone,ground*.47).g;
    float dust=texture2D(stone,ground*vec2(1.48,.65)+vec2(0.,time*.46)).r;
    float d=abs(ground.x)+.134*(n-.31)+.063*(dust-.27);
    float edge=1.-smoothstep(.0,.066+.14*n,abs(d-1.024));
    float glow=1.-smoothstep(.57,1.10,d);
    float pulse=.68+.32*cos(time*11.+ground.y*4.);
    float a=(glow*(.09+.46*n+.21*dust)+edge*(.34+pulse*.31+dust+1.1*n))*(.48+.42*heat);
    a*=1.-smoothstep(1.92,2.74,abs(ground.y)+n*.37);
    gl_FragColor=vec4(1.,.139+.29*edge*dust,.012,a);
   }`}),i=new w(new et(2.5,5.5),r);return i.scale.x=tn/1.05,i.position.set(0,.026,-1.15),i.rotation.x=-Math.PI/2,e.add(i),(e,r,a)=>{t.value=e,n.value=a,i.visible=a>0,i.position.x=r}}(A):null,ar=e===0?ur(A):null,or=de(A,f),sr=st(A,h.j.blade,0xaff1ff);for(let e=0;e<56;e++){let e=rt(A,F()*14-7,F()*8,F()*12-10,.06+F()*.21);rr.push({m:e,base:e.position.clone()})}await nn();let{root:G}=h;A.add(G),G.visible=!0,h.silk.reset(),h.coat.reset();let cr=0,lr=0,ei=0,ti=null,K=+(e===1),ni=0;return{draw:function(t,n,i,a,o){let s=innerWidth<innerHeight,c=e===0&&t.phase===`won`?u.smoothstep(t.timer,0,.94):0,l=t.phase===`open`||t.phase===`recover`||t.phase===`won`&&e!==1,d=[`web`,`bite`].includes(t.phase)?u.smoothstep(t.timer/t.delay,.68,1):0;cr+=((l?1:d)-cr)*(1-Math.exp(-i*19));let f=t.phase===`fire`?t.timer/t.delay:t.phase===`smoke`?Math.max(0,1-t.timer*2):0;er.position.z=-4+cr*2-2*c,er.position.x=t.aim*cr*(1-c);let p=e===1?2*t.lit-2:t.aim;if(W.position.set(p,1.5,-1),W.intensity=e===1?t.phase===`won`||t.lit===-1?0:4.6:f*f*28+t.flash*19,e===0&&f>0){let e=t.phase===`smoke`?1:u.smoothstep(f,.51,.97);W.position.set(p,1.73-1.21*e,-1.62+1.72*e),W.intensity=f*f*(4.6+21*e)*(1+.11*$(n*38)+.079*af(n*51))}ir?.(n,t.aim,t.phase===`smoke`?f*f*f:f);for(let{m:e,base:t}of rr)e.position.x=t.x+$(n*.72+t.y),e.position.y=(t.y+n*.41)%8,e.material.opacity=.52+.36*af(3*n+t.x);let m=ee(t.roll,t.dir),g=(e===0||e===2)&&(ti===`Hit`||ti===`Victory`)?r:t.cut;G.position.set(t.x,0,-$(of*g)*.37),G.rotation.y=of+Math.atan2(t.x-(l?t.aim*(1-c):0),l?2:6),h.animate({dt:i,t:n,gait:t.gait,pace:0,sideStep:Math.min(1,Math.abs(t.dx)/4)*$(t.gait),ready:e===1||e===3?0:1-c,duck:m.tuck,cut:g,guarding:t.guard,hurt:t.hit,windStrength:1.55}),ce(h,m,0);let _=tr(n,t,cr,f,i,o,h,ti),v=e===0?_:null;for(let[r,o]of tt.entries())if(e===1)o.fire(t,n,i,a,t.phase!==`won`&&t.lit===r),o.circle.visible=y(t.x)===r;else{let e=o.tether(t,n,i,h,[-2,2,0][3-t.life]===o.g.position.x,a);e&&(v=e)}sr(n,g,e===0,a),or.draw(n,h.j,h.j,v),ti=null,lr+=(t.x-lr)*(1-Math.exp(-i*5.7));let b=s&&e===2?Math.max(6.31,4.27*innerHeight/innerWidth):6.31,x=s?b:e===0?4.1:4.61,S=s?.51:1.09,C=a?0:.31*$(.47*n);if(N.position.set(lr*(s?.31:.63)+S+C,2.22+.24*cr+(a?0:.053*af(.71*n)),x+.15*f),N.aspect=innerWidth/innerHeight,N.fov=s?64:e===0?48:53,N.updateProjectionMatrix(),e===3){N.position.set(s?1.18:1.75,2.14,s?7.53:3.74),ei+=(+!!t.reading-ei)*(a?1:1-Math.exp(-i*3.48));let e=u.smoothstep(ei,0,1);N.position.lerp(L(-1.78,1.87,s?-2.97:-3.24),e),N.position.x-=1.91*$(e*of);let n=L(.41,2.05,-4).lerp(L(-2.66,s?1.44:1.55,-4.59),e);N.lookAt(n),G.visible=ei<.22,er.visible=!1}else if(e===0){N.position.x=lr*(s?.76:.62)+S+C;let e=a||![`open`,`recover`].includes(t.phase)?0:Math.exp(-10*t.timer)*$(t.timer*42),n=a||s?0:u.smoothstep(f,.05,.97);N.position.x+=n*(.94+.34*t.aim),N.position.z+=.13*e+.25*c+.16*n,N.position.y-=.074*e+.31*c,N.lookAt(lr*(s?.73:.45)*(1-.66*c)+S*.29,1.68-cr*.43+1.02*c,-3)}else N.lookAt(lr*(s?.12:.39)+S*.22,1.45-cr*.36,-3);let w=e===3?u.lerp(6,s?1.83:1.55,u.smoothstep(ei,0,1)):6;if(e===0){t.phase===`arrival`?(ni+=i,K=+!a):K=Math.max(0,K-1.42*i);let e=u.smoothstep(K,0,1);if(N.userData.portrait=e,e>0){let t=L(0,0,-1).applyQuaternion(N.quaternion).multiplyScalar(5).add(N.position),{head:n}=tr,r=u.smoothstep(ni,.42,4.41),i=(e,t,r)=>L(e,t,r).applyQuaternion(n.quaternion).add(n.position),a=i(.676,.147,1.256),o=i(.18,-.088,1.39),c=a.lerp(o,r),l=i(1.26+.4*r,.124-.26*r,2.43+2.93*r+(s?.41:0));l.x+=.151*$(ni*1.41)-n.position.x*(.092+.28*r),l.y+=.074*af(ni*1.76),c.x-=n.position.x*.145*r,N.position.lerp(l,e),N.lookAt(t.lerp(c,e)),N.rotateX(-e*(s?.193:.107)),w=u.lerp(6,l.distanceTo(c),e);for(let{m:e}of rr)e.material.opacity*=u.smoothstep(e.position.distanceTo(N.position),1.01,2.54)}}if(e===1){let e=s?.62:1.84;N.position.set(lr*.4+e+C,s?4.08:2.84,s?8.23:4.61),N.lookAt(lr*(s?.12:.39)+e*.22,1.45,-3),dn(a?0:n),t.phase===`arrival`&&(ni+=i);let r=t.phase===`arrival`||t.phase===`won`;K=a?Number(r):u.clamp(K+(r?1:-1)*i*1.52,0,1);let o=u.smoothstep(K,0,1);if(N.userData.portrait=o,N.userData.haze=.47-.42*o,o>0){let e=a?0:1-u.smoothstep(ni,.15,4.35),n=L(-.84+2.03*e,2.31+.14*e,(s?-.18:.21)-.39*e);s&&(N.fov+=o*23,N.updateProjectionMatrix()),N.position.lerp(n,o),N.position.y+=(s?1.27:.66)*$(of*o);let r=L(.07*e,2.39-.16*(t.phase===`won`),-2.85),i=L(0,0,-1).applyQuaternion(N.quaternion).multiplyScalar(5).add(N.position);i.lerp(r,o),N.lookAt(i),N.rotateX(-o*(s?.214:.096)),w=u.lerp(6,n.distanceTo(r)-.052,o)}for(let{m:e}of rr)e.material.opacity*=u.smoothstep(e.position.distanceTo(N.position),1.84,3.19)}if(e===2){er.position.z=tr.body.position.z,er.position.x=tr.body.position.x,t.phase===`arrival`?(ni+=i,K=+!a):K=Math.max(0,K-1.46*i);let e=u.smoothstep(K,0,1);if(N.userData.portrait=e,e>0){let{body:t}=tr,n=u.smoothstep(ni,.12,4.9),r=L(1.06-2.04*n,.35-.59*n,3.26+1.31*n+(s?1.46:0));r.applyQuaternion(t.quaternion).add(t.position);let i=L(0,.026,1.48).applyQuaternion(t.quaternion).add(t.position),a=L(0,0,-1).applyQuaternion(N.quaternion).multiplyScalar(5).add(N.position);N.position.lerp(r,e),N.lookAt(a.lerp(i,e)),N.rotateX(-e*(s?.215:.117)),w=u.lerp(6,r.distanceTo(i)-.123,e)}}return nr&&(w=nr(N,t,n,i,a,s,w)),ar&&(w=ar.move(N,t,a,s,w)),H?.reflect(N,K>.87?0:o),{scene:A,camera:N,sun:I,focus:w,step:tr.step}},impact(e){ti=e,or.trigger(e)},dispose(){G.visible=!0,G.removeFromParent();for(let e of ue)A.remove(e),e.dispose();H?.dispose(),ar?.dispose(),I.shadow.dispose();let e=new Set;A.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.isMesh&&t.geometry.dispose(),t.material&&e.add(t.material)});for(let t of e)t.map?.isCanvasTexture&&t.map.image.width===512&&t.map.dispose(),t.dispose();dt.dispose(),en.dispose()}}}export{lf as makeShrine};