import{A as e,C as t,D as n,E as r,O as i,T as a,d as o,k as s,u as c,w as l}from"./game-D3hbaX8P.js";import{A as u,B as d,D as f,E as p,Et as m,H as h,J as g,Lt as _,M as v,O as y,P as b,Rt as x,Tt as S,W as C,Yt as w,Zt as T,ct as E,dt as D,gt as O,it as k,j as A,nn as j,rn as M,tn as N,wt as P,y as F,zt as I}from"./GLTFLoader-BfFPSI29.js";var L=[[.398,.529,.957,.78],[.614,.834,1.71,1.23],[.872,.963,2.619,1.51]],R=i-1.535;function z(e,n){let[r,,i]=t(e,n,R+.294);return{x:r,z:i,base:(n<.42?.326:.47)+.048,scale:n<.42?.65:1.04}}var B=R*Math.PI/2,V=e=>Math.max(.012,s*e-.086);function H(){let e=[],t=[],n=[],r=[];function i(i){let a=-1;for(let[o,s]of i){let i=e.length/3;for(let[r,i,a,c,l,u]of[o,s])e.push(r,i,a),t.push(c,l),n.push(u,u,u);a!==-1&&r.push(a,a+1,i,i,a+1,i+1),a=i}}function a(){let i=new y;for(let[r,a]of[[`position`,e],[`uv`,t],[`color`,n]])i.setAttribute(r,new C(a,r===`uv`?2:3));return i.setIndex(r),i.computeVertexNormals(),i}return{strip:i,geometry:a}}function ee(e){let n=H(),r=H(),i=H(),a=H(),o=H(),c=e?18:32;for(let e of[0,1]){function l(n,r,i,a=n*B/2.21,o=r/2.21,s=1){let[c,,l]=t(e,n,R+i);return[c,r,l,a,o,s]}function u(e,t){let r=[e];for(let n=1;n<32;n++)n/32>e&&n/32<t&&r.push(n/32);r.push(t),n.strip(r.map(e=>[l(e,-.033,0,void 0,0,.61),l(e,V(e),0)]))}let d=0;for(let[e,t,s,f]of L){let p=e-t/B,m=e+t/B;u(d,p),d=m;let h=Array.from({length:c+1},(e,t)=>Math.PI*t/c),g=(n,r=t)=>[e-r*Math.cos(n)/B,s+r*Math.sin(n)];n.strip(h.map(e=>{let[t,n]=g(e);return[l(t,n,0),l(t,V(t),0)]}));let _=[[p,-.033,0],...h.map(e=>[...g(e),s+t*e]),[m,-.033,2*s+Math.PI*t]];r.strip(_.map(([e,t,n])=>[l(e,t,0,n*.57,0,.89),l(e,t,f,n*.57,f*.62,.32)]));let v=e>.8?.5:0;a.strip(h.map(e=>{let[t]=g(e);return[l(t,-.033,f,t*B,0,.57),l(t,s-.008,f,t*B,s,.94)]})),o.strip(h.map(e=>{let[t,n]=g(e),r=.5-.498*Math.cos(e);return[l(t,s-.008,f,r,v+.002),l(t,n,f,r,v+.002+.496*Math.sin(e))]}));let y=(e,n,r,i)=>{let[a,o]=g(e,n);return l(a,o,r,(s+e*t)*.73,i*.65+n)};for(let e=0;e<13;e++){let n=(e+.008)*Math.PI/13,i=(e+.992)*Math.PI/13,a=e===6?-.215:-.129,o=t+(e===6?.284:.203),s=[n,(n+i)*.5,i];r.strip(s.map(e=>[y(e,t,a,0),y(e,o,a,0)]));for(let e of[t,o])r.strip(s.map(t=>[y(t,e,a,0),y(t,e,.006,1)]));for(let e of[n,i])r.strip([t,o].map(t=>[y(e,t,a,0),y(e,t,0,1)]))}for(let n of[-1,1]){let i=e+n*t/B,a=e+n*(t+.203)/B;for(let e of[i,a])r.strip([-.03,s].map(t=>[l(e,t,-.132,0),l(e,t,0,.081)]));r.strip([-.03,s].map(e=>[l(i,e,-.132),l(a,e,-.132)]))}for(let e of[t+.019,t+.165]){let t=(e,t,n)=>[l(e,t,-.148,n,0),l(e,t,-.122,n,.051)],n=[[-Math.PI/2,-.01],...h.map(e=>[e,s]),[1.5*Math.PI,-.01]];for(let r of[-.018,.018])i.strip(n.map(([n,i],a)=>{let[o,l]=g(E.clamp(n,0,Math.PI),e+r);return t(o,i+l-s,a/c)}));i.strip(n.map(([t,n],r)=>[-.018,.018].map((i,a)=>{let[o,u]=g(E.clamp(t,0,Math.PI),e+i);return l(o,n+u-s,-.148,r/c,a*.051)})))}}u(d,1);let f=Array.from({length:33},(e,t)=>t/32);for(let[e,t,n,a]of[[-.086,.125,r,.113],[-.094,.25,i,.036]]){let r=(e,t,n)=>l(e,s*e-n,t);n.strip(f.map(n=>[r(n,e,t),r(n,e,t+a)]));for(let i of[t,t+a])n.strip(f.map(t=>[r(t,e,i),r(t,.025,i)]))}}return[n,r,i,a,o].map(e=>e.geometry())}function te({group:t,tex:i,mobile:o,mapped:c,r:l},u){let p={value:0},h=[],v=[3.44,-3.44,0];function x(e,n,r,a,s,c,l,u,d,f){let m=d===1,g=d===0&&e===0,v=new P(1,1,m?o?10:16:o?36:76,m?o?42:66:g?33:32),{position:y,uv:b,normal:x}=v.attributes;for(let e=0;e<y.count;e++){let t=b.getX(e)-.5,n=g?(32-33*b.getY(e))/32:1-b.getY(e),r=u*n-(l+u)*n*n;if(m){let i=2*Math.PI*t,a=u-2*(l+u)*n,o=Math.hypot(c,a),d=.5*s*Math.sqrt(Math.hypot(c,u)/o),f=Math.sin(i),p=Math.cos(i)*c/o,m=-Math.cos(i)*a/o;x.setXYZ(e,f,p,m),y.setXYZ(e,d*f,r+d*p,c*n+d*m)}else if(n<-.01)y.setXYZ(e,t*s,0,-1.03);else{let i=s*(1-.18*n+.35*n*n*n);y.setXYZ(e,t*i,r,c*n+.038*Math.sin(27*t)*n)}b.setY(e,n<-.01?-.345:Math.max(n,0))}m||v.computeVertexNormals();let S={value:d===2?0:1},C=new _({defines:m?{JET:1}:{},uniforms:{time:p,noise:{value:i.ripples},sky:{value:i.sky},strength:S,span:{value:s},rate:{value:Math.sqrt(4.905/(l+u))},trajectory:{value:new j(c,u,l+u)}},transparent:!0,depthWrite:!1,side:m?0:2,vertexShader:`
        uniform float time,strength,span,rate;
        uniform vec3 trajectory;
        varying vec2 st;
        varying vec3 at,radial;
        void main(){
          st=uv;
          vec3 p=position;
          float t=max(0.,uv.y);
          float fall=t-time*rate;
          radial=mat3(modelMatrix)*normal;
          #ifdef JET
            vec3 centre=vec3(0.,t*(trajectory.y-trajectory.z*t),trajectory.x*t);
            float swirl=6.283185*uv.x+fall*16.;
            float shred=smoothstep(.22,1.,t);
            float bulge=.31*sin(55.*fall+1.3*sin(swirl))+.21*sin(93.*fall+swirl);
            p=centre+(p-centre)*sqrt(strength)*(1.+shred*bulge);
            p+=shred*vec3(.011*sin(34.*fall),.004*cos(31.*fall),.008*sin(41.*fall));
          #else
            p.x*=sqrt(strength);
            p.z+=t*(.061*sin(uv.x*span*17.+fall*9.)+.033*sin(uv.x*span*31.+fall*16.));
            p.x+=t*t*.073*sin(fall*16.+uv.x*span*13.);
          #endif
          vec4 v=modelMatrix*vec4(p,1.);
          at=v.xyz;
          gl_Position=projectionMatrix*viewMatrix*v;
        }`,fragmentShader:`
        uniform float time,span,strength,rate;
        uniform sampler2D noise,sky;
        varying vec2 st;
        varying vec3 at,radial;
        void main(){
          float t=st.y;
          float fall=t-time*rate;
          vec3 eye=normalize(cameraPosition-at);
          float breakup=smoothstep(.12,.95,t);
          #ifdef JET
            // Wrap the small waves around the moving jet. The two rims
            // reflect different parts of the hall as the camera passes.
            vec2 around=vec2(cos(st.x*6.283185),sin(st.x*6.283185));
            vec2 rip=texture2D(noise,around*.057+vec2(fall*.18,fall*.83)).rg-.5;
            vec2 fine=texture2D(noise,around*.118+vec2(.1,fall*2.7)+rip*.037).rg-.5;
            vec3 n=normalize(radial+(.32+1.38*breakup)*vec3(rip.x,fine.y,rip.y));
            vec3 ray=reflect(-eye,n);
            float rim=pow(1.-clamp(dot(eye,n),0.,1.),3.);
            vec3 env=texture2D(sky,vec2(.5+ray.x*.22,.43+.31*ray.y)).rgb;
            float sun=smoothstep(.81,.985,ray.y+.16*ray.z);
            float bead=smoothstep(.21,.45,length(fine))*breakup;
            float glint=smoothstep(.19,.28,rip.x+.53*fine.x);
            vec3 col=vec3(.043,.112,.128)+env*(.21+.53*rim)
              +vec3(.79,.94,.98)*(bead+.29*rim+sun*2.8+glint*1.72);
            float alpha=(.19+.44*rim+.35*sun+.52*glint+.29*bead)
              *(1.-.86*breakup*smoothstep(.22,.41,rip.y-fine.x*.62));
          #else
            vec2 uv=vec2(st.x*span,fall);
            vec2 a=texture2D(noise,uv*vec2(1.16,.27)).rg;
            vec2 b=texture2D(noise,vec2(uv.x*.58+time*.035,uv.y*.76)).rg;
            vec2 c=texture2D(noise,uv*vec2(2.1,1.81)+a*.035).rg;
            float fringe=smoothstep(.32,.5,abs(st.x-.5));
            float threads=.42*a.g+.36*b.r+.22*c.g;
            float torn=smoothstep(.28,.56,threads+.19-.21*breakup-.32*fringe);
            float foam=smoothstep(.68,1.,t+.32*(b.g-.5));
            vec3 n=normalize(cross(dFdx(at),dFdy(at)));
            float rim=pow(1.-min(1.,abs(dot(n,eye))),2.);
            vec3 env=texture2D(sky,vec2(.58+eye.x*.18+a.g*.19,.61+eye.y*.048+c.g*.062)).rgb;
            float glint=pow(2.*abs(c.g-.5),5.);
            float air=smoothstep(.24,.69,threads+.18*foam);
            vec3 col=mix(vec3(.051,.173,.18),vec3(.46,.69,.65),air)
              +env*.11+glint*1.86+foam*.34+rim*.138;
            float alpha=(.057+air*.24+foam*.24+glint+rim*.19)*(.04+.96*torn);
          #endif
          gl_FragColor=vec4(col,min(1.,alpha)*smoothstep(0.,.26,strength));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});C.forceSinglePass=!0;let w=new D(v,C);w.position.set(e,n,r),w.rotation.y=a,t.add(w),w.name=d===0?`Curtain`:(d===1?`Spring`:`Flume`)+f,h.push({strength:S,kind:d,id:f,f:w})}x(0,s+.234,-15.58,0,2.88,2.98,s+.47,.22,0,-1),x(.045,s+.205,-15.58,0,2.41,2.57,s+.47,.16,0,-1);let S=c(`marble_cliff_02`,9565695);S.emissive.set(2919067),S.roughness=.15;let C=e.map(([e,n,r],i)=>{let c=e+Math.sin(r)*a.offset,u=n+Math.cos(r)*a.offset;x(c,a.height,u,r,.055,a.reach,a.drop,a.arc,1,i),x(v[i],s+1.58,-21.14,0,1.52,.484,1.401,.062,2,i);let d=new g;d.name=`Ice`+i,d.position.set(e,.216,n),t.add(d);let f=new b(1,1,6),p=new D(f,S);p.position.set(Math.sin(r)*.821,1.126,Math.cos(r)*.821),p.rotation.x=Math.PI,p.scale.set(.092,.741,.092),d.add(p);for(let e=0;e<(o?16:29);e++){let t=new D(f,S),n=e*2.39996,r=l(.061,.191),i=l(.26,.996);t.position.set(.49*Math.cos(n),.31*i,.49*Math.sin(n)),t.rotation.set(.41*Math.sin(n),n,-.41*Math.cos(n)),t.scale.set(r,i,r),d.add(t)}return d}),w=o?710:1800,T=Array.from({length:w},(e,t)=>{let n=Math.max(-1,t%10-7),r=l(0,6.283),i=l(.09,1),a=l(-1,1),o=l(0,1);return{id:n,power:i,lane:a,phase:o,radius:n<0&&t%37==0?-.43-.52*i:.003+.009*(1-o)**3,dx:Math.cos(r),dz:Math.sin(r)}}),O=new y,k=new f(new Float32Array(w*3),3).setUsage(d),A=new f(new Float32Array(w*4),4).setUsage(d);O.setAttribute(`position`,k),O.setAttribute(`flight`,A);let M=new m(O,new _({uniforms:{noise:{value:i.ripples},time:p},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 flight;
      varying vec2 axis;
      varying float width,opacity;
      varying vec2 seed;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        vec3 velocity=mat3(modelViewMatrix)*flight.xyz;
        float z=max(.1,-mv.z);
        vec2 shift=velocity.xy+mv.xy*velocity.z/z;
        float speed=length(shift);
        axis=speed>.001?shift/speed:vec2(0.,1.);
        width=1.+min(2.,speed*.61);
        float size=flight.w*width*774./z;
        opacity=min(1.,size)*smoothstep(.15,.55,z);
        if(flight.w<0.){
          size=-flight.w*785./z;
          opacity=-smoothstep(.24,1.67,z);
        }
        seed=position.xz*.19;
        gl_PointSize=clamp(size,1.,flight.w<0.?128.:14.);
      }`,fragmentShader:`
      uniform sampler2D noise;
      uniform float time;
      varying vec2 axis,seed;
      varying float width,opacity;
      void main(){
        vec2 p=gl_PointCoord-.5;
        p.y=-p.y;
        if(opacity<0.){
          vec2 n=texture2D(noise,seed+p*.34-vec2(.01,.16)*time).rg;
          float cloud=1.-smoothstep(.03,.5,length(p)+(n.g-.5)*.24);
          gl_FragColor=vec4(.52,.81,.82,-opacity*cloud*.17*n.r);
        }else{
          float side=dot(p,vec2(axis.y,-axis.x))*width;
          float d=length(vec2(dot(p,axis),side));
          float edge=1.-smoothstep(.08,.49,d);
          gl_FragColor=vec4(.74,.93,1.,edge*opacity*(.39+.6*edge));
        }
      }`}));M.name=`Spring spray`,M.frustumCulled=!1,t.add(M);let N;return(t,i,o)=>{let c=o||N===void 0?1:1-Math.exp(-4.3*Math.max(0,t-N));N=t,p.value=t;for(let{strength:e,kind:t,id:n,f:r}of h){let a=t===0?i.fall:t===1?1-i.diverted[n]:i.diverted[n];if(e.value+=(a-e.value)*c,r.visible=e.value>.008,t===0&&(u.w=e.value),t===1){u.setComponent(n,e.value);let t=C[n];t.visible=e.value<.998,t.scale.setScalar(1-e.value)}}for(let i=0;i<w;i++){let{id:o,power:c,lane:l,phase:d,radius:f,dx:p,dz:m}=T[i],h=o<0,g=!h&&u.getComponent(o)<d,_=f<0,y,b;if(h?(y=1.58*l*Math.sqrt(u.w),b=-12.89+.224*Math.cos(i)):g?(y=v[o]+.78*l,b=-20.655):(y=r[o][0],b=r[o][1]),_){let e=(d+t*(.54+.35*c))%1,r=e*(.49+c);k.setXYZ(i,y+p*r,n+e*(.59+c)*u.w,b+.25+m*r),A.setXYZW(i,0,0,0,f*Math.sin(Math.PI*e)*Math.sqrt(u.w));continue}if(!h&&!g&&i%3==0){let n=.42+.59*((d+t*Math.sqrt(4.905/(a.drop+a.arc))/.59)%1),r=(n-.42)*(.041+.152*c),[s,h,g]=e[o],_=a.offset+n*a.reach;k.setXYZ(i,s+Math.sin(g)*_+p*r,a.height+n*(a.arc-n*(a.drop+a.arc))+l*r,h+Math.cos(g)*_+m*r),A.setXYZW(i,Math.sin(g)*a.reach,a.arc-2*(a.drop+a.arc)*n,Math.cos(g)*a.reach,f*E.smoothstep(n,.42,.55)*u.getComponent(o));continue}let x=(h?3.48:g?1.95:2.13)*c,S=(d+t*4.905/x)%1*x/4.905,C=(h?1.49:g?.54:.91)*(.31+c),w=(g?s+.281:n-.008)+S*(x-4.905*S);k.setXYZ(i,y+p*C*S,w,b+m*C*S),A.setXYZW(i,p*C,x-9.81*S,m*C,f*(h?Math.sqrt(u.w):1))}k.needsUpdate=A.needsUpdate=!0}}var U=Math.PI,W=U*2,G={BathLinen:[`flax`,0xffeed6],BathDye:[`flax`,2787225],BathWax:[`flax`,0xffda8b],BathIvory:[`old_sandstone_02`,0xffe6c6],BathOcher:[`old_sandstone_02`,0xcda274],BathCasting:[`antique`,0xad6e41],BathGilding:[`antique`,0xffd68c],BathFire:[`flax`,0xffba57],BathLapis:[`marble_mosaic_tiles`,1785953],BathFeather:[`marble_mosaic_tiles`,2992535]},ne=L.map(([e])=>{let{x:t,z:n,base:r,scale:i}=z(1,e);return`spill+=bathLight(vec3(${[t,r+.6*i,n].map(e=>e.toFixed(5)).join(`,`)})-folded,axis,${i.toFixed(2)},normal);`}).join(`
`);function K(e,t){t&&(e.defines={...e.defines,POOL_EDGE:1}),e.onBeforeCompile=e=>{t&&Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 bathPoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      vec4 localBath=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        localBath=instanceMatrix*localBath;
      #endif
      bathPoint=(modelMatrix*localBath).xyz;
    `),e.fragmentShader=`varying vec3 bathPoint;

      #ifdef POOL_EDGE
        uniform sampler2D bathRipples;
        uniform float bathTime;
      #endif
      float bathLight(vec3 delta,float axis,float size,vec3 N){
        delta.x*=axis;
        float d2=dot(delta,delta);
        float falloff=max(0.,1.-d2/(4.*size*size));
        float facing=max(0.,dot(N,mat3(viewMatrix)*delta)*inversesqrt(max(d2,.001)));
        return (.36+facing)*falloff*falloff*size*size/(.29+d2);
      }
    `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      #ifdef POOL_EDGE
        float bank=max(abs(bathPoint.x)-7.85,abs(bathPoint.z)-13.3);
        if(bank<1.38 && bathPoint.y<1.75){
          // Light returned from the ripples onto damp stone at the pool rim.
          vec2 uv=bathPoint.xz+vec2(.65,1.31)*bathPoint.y;
          vec2 first=texture2D(bathRipples,uv*.243+vec2(.017,-.052)*bathTime).rg;
          vec2 second=texture2D(bathRipples,uv*.31+first*.185+vec2(.039,.025)*bathTime).rg;
          float lens=1.-smoothstep(.0,.064,abs(first.x-second.y));
          float edge=(1.-smoothstep(-.4,1.38,bank))*(1.-smoothstep(-.4,1.75,bathPoint.y));
          float wall=1.-max(0.,dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.)));
          outgoingLight+=diffuseColor.rgb*vec3(.11,.42,.49)*edge*(.23+wall)*(.18+lens);
        }
      #endif
      if(bathPoint.z< -10.6 && bathPoint.y<6. && abs(bathPoint.x)<17.){
        vec3 folded=vec3(abs(bathPoint.x),bathPoint.yz);
        float axis=sign(bathPoint.x);
        float spill=0.;
        if(folded.x<7. && folded.z< -14.){
          float bay=min(1.,floor(.25*folded.x+.5))*4.;
          spill=bathLight(vec3(bay,3.23,-17.477)-folded,axis,1.35,normal);
        }
        if(folded.x>4. && folded.x<13. && folded.y<3.6){
          ${ne}
        }
        if(folded.x>12. && folded.y>2.7){
          float bay=clamp(floor((folded.z+16.05)/3.87+.5),-1.,1.);
          spill+=bathLight(vec3(14.01,4.78,-16.05+bay*3.87)-folded,axis,.93,normal);
        }
        outgoingLight+=diffuseColor.rgb*vec3(3.6,1.74,.64)*spill;
      }
      if(abs(bathPoint.x)>13.3&&bathPoint.y<6.4){
        float lantern=clamp(floor(bathPoint.z/6.+.5),-1.,3.);
        vec3 ray=vec3(sign(bathPoint.x)*16.22,3.54,lantern*6.)-bathPoint;
        float d2=dot(ray,ray);
        float flux=(1.-smoothstep(3.,8.,d2))/(.39+d2);
        vec3 L=mat3(viewMatrix)*ray*inversesqrt(max(.001,d2));
        vec3 V=normalize(vViewPosition);
        float facing=max(0.,dot(normal,L));
        float peak=pow(max(0.,dot(normal,normalize(L+V))),mix(68.,8.,roughnessFactor));
        vec3 colour=(.26+facing)*diffuseColor.rgb+(.11+.29*metalnessFactor)*peak*facing;
        outgoingLight+=colour*vec3(3.2,1.58,.63)*flux;
        if(mod(lantern,2.)>.5){
          vec3 wick=vec3(abs(bathPoint.x)-17.134,bathPoint.y-1.504,ray.z);
          float nearWick=dot(wick,wick);
          outgoingLight+=diffuseColor.rgb*vec3(.39,.159,.039)*(1.-smoothstep(.42,2.4,nearWick))/(.054+nearWick);
        }
      }
      #include <opaque_fragment>
    `)}}function re(e,t){let[n,r]=G[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`]||null,e.color.set(r),e.normalScale.setScalar(.41),(e.name===`BathLapis`||e.name===`BathFeather`)&&(e.color.multiplyScalar(1.8),e.metalness=.23,e.roughness=.285,e.emissive.copy(e.color),e.emissiveMap=e.map,e.emissiveIntensity=.24),(e.name===`BathLinen`||e.name===`BathDye`)&&(e.side=2),e.name===`BathWax`&&(e.emissive.set(0xff912b),e.emissiveIntensity=.69,e.emissiveMap=e.map),e.name!==`BathFire`&&K(e),e.name===`BathFire`&&(e.emissive.set(0xff9d42),e.emissiveIntensity=6.9,e.emissiveMap=t.flax)}function q(e,t,n=64){return new w(e,t,9,n,U)}function J(e){let{group:t,blocks:n,put:r,prefab:i,slab:a,shadow:o,mapped:s,box:c,cyl:u,orb:d,brass:f,r:m,mobile:h,tex:g}=e,_=s(`old_sandstone_02`,0xffe8c3),y=s(`white_sandstone_bricks_03`,0xe8c799),b=s(`antique`,0xe3a557),x=s(`marble_mosaic_tiles`,2446187),C=s(`marble_mosaic_tiles`,2588281),w=s(`marble_cliff_02`,8549996),T=s(`monastery_stone_floor`,0xffebce),E=s(`metal_plate`,4600625);b.metalness=.64,b.roughness=.29,T.roughness=.41,x.roughness=.36;let D={bathTime:{value:0},bathRipples:{value:g.ripples}};for(let e of[_,x,C,T])K(e,D);for(let e of[y,b])K(e);let O=new Map;function k(e,t,n,i,a,o,s,c=0,l=2.6,u=!0,d=0xffffff){let f=[a,o,s,l].join(`,`);if(!O.has(f)){let e=new p(a,o,s);F(e,l),O.set(f,e)}r(O.get(f),e,t,n,i,1,1,1,c,0,0,d,u)}let A=(e,t,n,r=.83)=>i(`BathLantern`,e,t,n,0,r),j=()=>new v().setScalar(m(.68,1.08)),N=new P,I=(t,n,i,a)=>r(N,e.shade,t,n+.002,i,a,a,1,0,0,-U/2,0xffffff,!1),L={...e,contact:I,beam:k,stone:_,brick:y,gold:b,tile:x,azure:C,rock:w,floor:T,iron:E,lamp:A,tone:j};Z(L),ae(L),oe(L),se(L);let R=new M(1,1,1,1),z=te(L,R),B=[];function V(e,n,r,i,a,o=0xffbd71){let s=new S(o,i,a,1.81);s.position.set(e,n,r),t.add(s),B.push([s,i])}V(-10.51,2.95,6.1,44,10),V(10.43,2.24,-3.3,36,9.7),V(0,4.35,-14.2,56,10,8448767),h||(V(10,2.1,12,39,9),V(-9.85,3.54,-8.86,49,10),V(3.41,7.23,-18,57,9));let H=(e,t,n=[],r=!1)=>{for(let[t,[n,r]]of B.entries())n.intensity=r*(1+.023*Math.sin(e*5.19+t)+.017*Math.cos(e*7.13-t));D.bathTime.value=e,z(e,l(n),r)};return H.pressure=R,H}function Y(e,t){let n=e%2?U:0;return[...[[[-1.063,.91],[-.654,1.08],[-.272,.73]],[[-1.024,.77],[-.508,1.122]],[[-1.09,.663],[-.738,.853],[-.344,1.031]]][e%3].map(([e,r])=>[`BathEwer`,e,U/2+t(-.175,.175)+n,r*t(.93,1.023),.42]),[`BathTowel`,.104,n,1,0],[`BathVotive`,.59,t(-.65,.65),.98,.49],[`BathLantern`,1.112,0,.78,.47]]}var X=[[[.68,-.46],[.68,.016],[.66,.079],[.612,.084],[.612,.109],[.573,.133]],[[.573,.133],[.584,.141],[.584,.156],[.556,.168]],[[.556,.168],[.543,.181],[.507,.206],[.506,.268],[.548,.302],[.556,.327]],[[.556,.327],[.593,.337],[.592,.353],[.628,.362],[.628,.378]],[[.628,.378],[.666,.401],[.678,.428],[.654,.454],[.619,.466],[0,.466]]];function ie(e,t,n,r){let i=X.map(e=>new k(e.map(([e,t])=>new N(e,t)),40)),a=[t,r,n,r,t];return(t,n,r)=>i.forEach((i,o)=>e(i,a[o],t,r-.466,n))}function Z({slab:t,beam:n,shadow:r,prefab:i,put:a,blocks:o,gold:s,floor:c,stone:l,tile:u,azure:d,contact:f,lamp:p,tone:m,r:h}){let g=ie(a,l,u,s);t(0,0,37,45,-.46,d,2.84);for(let e of[-1,1]){t(e*13.425,0,11.15,45,0,c,3.11),t(0,e*17.9,15.7,9.2,0,c,3.11);for(let t=0;t<3;t++){let r=-.119-t*.149;n(l,e*(7.65-.39*t),r-.17,0,.397,.34,26.6-t*.78,0,1.75,!1),n(l,0,r-.17,e*(13.1-.39*t),14.92-t*.78,.34,.394,0,1.75,!1)}for(let t=0;t<20;t++)n(l,8.12*e,-.073,-12.635+t*1.33,.63,.192,1.314,0,1.86,!1,m()),n(u,8.59*e,.002,-12.635+t*1.33,.33,.017,1.317,0,.791,!1);for(let t=0;t<12;t++)n(l,(t-5.5)*1.3,-.077,e*13.55,1.285,.201,.59,0,1.56,!1,m());for(let t of[8.44,8.76,10.22])n(s,e*t,.016,0,.033,.019,26.51);for(let t of[-8.52,-1.37,8.41,13.43]){if(e>0&&t===-8.52)continue;let n=e*8.01;g(n,t,.466),p(n,.466,t,.77),r(n,t,2.76),o.push([n,t,.56,1.57])}}for(let[t,[n,a,s]]of e.entries())g(n,a,.201),i(`BathSpout`,n,.201,a,s,1.24),r(n,a,2.56),o.push([n,a,.66,2.12]);let _=[[-10.62,13,.1],[10.78,10.31,U/2],[10.66,-3.3,U/2],[-10.6,2.61,U/2],[-4.75,16.5,.21],[7.21,17.46,-.15]];for(let[e,[t,a,s]]of _.entries()){let c=e=>t+e*Math.cos(s),u=e=>a-e*Math.sin(s);for(let e of[-.84,.84])i(`BathFoot`,c(e),0,u(e),s);n(l,t,.643,a,2.6,.176,.92,s),n(l,t,.747,a,2.73,.078,1.007,s);for(let[t,n,r,a,o]of Y(e,h))i(t,c(n),.786,u(n),s+r,a),o&&f(c(n),.786,u(n),o*a);for(let e of[-.854,0,.854])o.push([c(e),u(e),.55,1.37]);r(t,a,s===U/2?2.36:4.15,s===U/2?4.15:2.36)}}function Q(e,t,n,r,i){let a=e*16.86;for(let o of[t-1.24,t,t+1.24])n(`BathSeat`,a,0,o,-e*U/2),r(a,o,1.84),i.push([a,o,.501,.584])}var $={x:11.31,scale:1.41,top:6.92,depth:2.46,edge:10.41};function ae({contact:e,beam:t,put:n,prefab:r,shadow:i,blocks:a,tex:o,stone:s,brick:c,gold:l,tile:u,azure:d,lamp:f,box:p,brass:m,mobile:h}){let[g,_]=[.5,0].map(e=>{let t=new A(5.59,h?64:112,0,U),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setY(t,e+.002+(n.getY(t)-.5)*.996);return t}),v=new O({name:`Lunettes`,map:o.lunettes,bumpMap:h?null:o.lunettes,bumpScale:.0018,roughness:.52,metalness:.1});v.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      float gilt=smoothstep(.12,.48,diffuseColor.r-diffuseColor.b);
      roughnessFactor=mix(roughnessFactor,.28,gilt);
      metalnessFactor=mix(metalnessFactor,.52,gilt);
      totalEmissiveRadiance+=diffuseColor.rgb*(.18+.09*gilt);
    `)};let y=u.clone();y.color.set(3373204),y.roughness=.29,y.metalness=.16,K(y);let b=new x;b.moveTo(-2.218,0),b.lineTo(2.218,0),b.absarc(0,2.42,2.218,0,U,!1),b.closePath();let S=new I(b,32);F(S,1.37);let C=q(5.79,.188),w=q(5.55,.059);for(let o of[-1,1]){let h=-o*U/2;t(c,o*18.72,7.5,0,.8,15.6,46),t(u,o*14.19,10.46,0,.74,8.31,44),t(d,o*18.11,.135,0,.44,.28,44),t(l,o*18.11,.59,0,.434,.113,44),t(d,o*18.11,1.95,0,.43,2.6,44),t(s,o*15.51,6.23,0,5.98,.44,44.11),t(s,o*13.39,6.452,0,2.426,.154,44.05),t(l,o*12.461,6.32,0,.427,.088,44.07),t(s,o*12.698,6.184,0,.633,.18,44.03),t(c,o*16.72,3.12,-15.99,3.01,6.32,12.42),t(c,o*14.43,1.08,-15.99,1.72,2.19,12.42),t(l,o*14.197,2.143,-15.99,1.363,.106,12.44);for(let e of[15.57,16.98,18.16])a.push([o*e,-10.67,.982,6.42]);for(let e of[-19.92,-16.05,-12.18]){r(`BathArcade`,o*14.69,2.15,e,h,.641),f(o*14.01,4.16,e,1.03);for(let n=0;n<4;n++){let r=1.67-.28*n;t(n===1?l:s,o*(15.39-r/2),4.07-.18*n,e,r,.18,.77-.104*n)}}for(let e of[-18.76,-13.21,17.92]){let{x:n,top:i,scale:u,depth:d,edge:p}=$;r(`Sentinel`,o*n,i+1.208*u-.002,e,h,u);for(let n of[5.06,5.34,5.61,5.86,6.14]){let r=1.86+(n-5.06)*2.11;t(s,o*(15.03-r*.5),n,e,r,.299,1.47)}t(c,o*15.25,3.18,e,1.01,6.36,1.31),e>0&&a.push([o*15.22,e,.782,6.36]);for(let[n,r]of[2.26,2.18,d].entries()){let a=15.03-p-[.13,.061,0][n];t(n===1?l:s,o*(15.03-a/2),i-.22*(2.5-n),e,a,.22,r)}f(o*10.78,i,e+.38,.75)}for(let u=-3;u<=3;u++){let g=u*6;if(u<-1)continue;u===-1?(r(`BathArcade`,o*13.44,0,-5.22,h,.74),t(c,o*13.44,5.51,-5.22,1.08,1.69,4.44),a.push([o*13.4,-7.21,.68,6.45])):r(`BathArcade`,o*13.44,0,g,h);let _=u%2!=0,v=o*17.47;if(t(c,o*17.985,2.77,g,.81,5.54,5.91),n(S,_?d:y,v,0,g,1,1,1,h),r(`BathNiche`,v,0,g,h),!_)Q(o,g,r,i,a);else{r(`BathFan`,o*17.414,1.34,g,h,.426),r(`BathLedge`,v,0,g,h);let t=u===1?-o:o;for(let[n,i]of[[-1.42,.88],[-.96,.625],[1.42,.815]])r(`BathEwer`,o*17.134,1.34,g+n*t,h,i),e(o*17.134,1.34,g+n*t,.397*i);r(`BathVotive`,o*17.134,1.34,g,h,.84),e(o*17.134,1.34,g,.427)}for(let e=-4;e<=4;e++)a.push([o*(_?17.32:17.915),g+e*.525,.471,_?1.34:2.6]);for(let e of[-1,1])a.push([o*17.5,g+e*2.466,.44,2.42]);if(f(o*16.22,2.91,g,1.08),n(p,m,o*16.22,5.117,g,.029,1.899,.029),u!==3){r(`BathCapital`,o*13.03,0,g+3,h,1),i(o*13.16,g+3,2.82),a.push([o*13.33,g+3,.83,6.48]),t(s,o*12.69,2.24,g+3,1,.26,.88),f(o*12.42,2.36,g+3,.899);for(let e of[.23,.37,.52])t(e===.37?l:s,o*13.31,e,g+3,1.87,.13,1.46)}}for(let e of[-12,0,12]){n(C,s,o*13.219,6.64,e,1,1,1,h),n(w,l,o*13.094,6.64,e,1,1,1,h),n(e===0?_:g,v,o*13.61,6.83,e,1,.965,1,h);for(let n of[6.61,6.84])t(l,o*13.31,n,e,.48,.116,11.78);for(let n of[-1,1]){if(n<0&&e!==-12)continue;let i=e+n*6;t(s,o*13.615,9.76,i,.629,6.62,.616),r(`BathPalm`,o*13.02,6.529,i,h),t(s,o*13.16,13.139,i,1.56,.337,1.364)}}t(u,0,8.19,o*22.48,38,16.96,.79);for(let e=-2;e<=2;e++){let n=e*6,i=o*21.59;if((o>0||Math.abs(e)>1)&&r(`BathArcade`,n,0,i,o<0?0:U),o>0){t(s,n,2.026,i-.02,1.08,.168,1.79),t(l,n,1.91,i+.09,.88,.081,1.5);for(let e=0;e<4;e++)t(s,n,1.77-.17*e,i+.16+.127*e,.764-.085*e,.19,1.36-.245*e);f(n,2.11,i-.537)}}let b=o<0?0:U,x=o<0?1.48:1.39;n(o<0?g:_,v,0,6.37,o*21.89,x,.933*x,x,b),n(C,s,0,6.37,o*21.48,x,.933*x,x,b),n(w,l,0,6.37,o*21.25,x,.933*x,x,b);for(let e of[-1,1])if(t(c,e*9.7,3.12,o*21.66,2.71,6.24,.64),t(s,e*9.7,6.295,o*21.54,2.92,.11,1.56),o>0)for(let t of[8.78,9.7,10.62])a.push([e*t,21.69,.55,6.24]);for(let e of[-10.45,-8.95,8.95,10.45]){let n=o*21.43;t(s,e,6.649,n,1.218,.599,1.306),r(`BathPalm`,e,6.945,n,b,1.032),t(l,e,13.634,n,1.22,.095,1.29)}}}function oe({beam:e,put:n,prefab:r,blocks:a,stone:o,brick:c,gold:l,tile:d,cyl:f,lamp:p,mobile:m,tex:g,orb:_,iron:v}){let b=[c,o,l,d].map(e=>{let t=e.clone();return t.side=2,t.vertexColors=!0,K(t),t}),S=b[3];S.color.set(5414570),S.emissive.copy(S.color),S.emissiveMap=S.map,S.emissiveIntensity=.61;let w=new O({map:g.lunettes,emissiveMap:g.lunettes,emissive:0xffe6be,emissiveIntensity:.46,roughness:.48,side:2});K(w),b.push(w),ee(m).forEach((e,t)=>n(e,b[t],0,0,0)),e(o,0,s-.184,-19.05,11.44,.367,5.83);for(let t of[-4,0,4]){if(r(`BathArcade`,t,1.02,-16.68,0,2/3),e(c,t,.521,-16.68,4,1.043,.72),r(`BathApse`,t,0,-16.68),p(t,2.582,-17.477,1.08),e(l,t,4.255,-17.477,.024,.771,.024),r(`BathVotive`,t,1.084,-16.455,1.34),e(o,t,1.016,-16.27,2.84,.136,.93),t)for(let e of[-.91,.73])r(`BathEwer`,t+e,1.084,-16.29,e,1.27);for(let e of[-1,0,1])a.push([t+e*1.28,-16.68,.74,5.39])}for(let t of[4.95,5.18])e(t>5?o:l,0,t,-16.42,11.83,.123,.85);for(let m of[-1,1]){let g=+(m>0),_=U/64,v=_*.5,b=new x;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=i+e*1.54,r=t*n*Math.tan(v);e===-1&&t===-1?b.moveTo(n,r):b.lineTo(n,r)}let S=new h(b,{depth:.125,bevelSize:.014,bevelThickness:.017,bevelSegments:2});S.rotateX(-U/2),F(S,1.76);let w=new h(b,{depth:.255,bevelEnabled:!1});w.rotateX(-U/2),F(w,2.38);let[E,,D]=t(g,0,0);for(let e=1;e<=32;e++){let r=m>0?(e-.5)*_:U-(e-.5)*_,i=s*e/32;if(n(S,o,E,i-.142,D,1,1,1,r),n(w,o,E,i-.312,D,1,1,1,r),e%4==2){let[n,,r]=t(g,(e-.5)/32);a.push([n,r,1.54,i+.92])}}{let e=c.clone();e.side=2;let r=[],a=[],o=[];for(let e=0;e<=32;e++){let[n,s,c]=t(g,e/32,i+1.535),l=Math.max(.012,s-.086),u=e*2;r.push(n,-.033,c,n,l,c);let d=e*_*(i+1.535)/2.21;a.push(d,0,d,l/2.21),e&&o.push(u-2,u-1,u,u-1,u+1,u)}let s=new y;s.setAttribute(`position`,new C(r,3)),s.setAttribute(`uv`,new C(a,2)),s.setIndex(o),s.computeVertexNormals(),n(s,e,0,0,0)}for(let[n,i,s]of L){let[c,,u]=t(g,n,R),d=-m*(1-n)*U/2,f=e=>c+e*Math.sin(d),h=e=>u+e*Math.cos(d),{x:_,z:v,base:y,scale:b}=z(g,n),x=y-.048;if(e(o,f(-.223),x/2,h(-.223),2*i+.06,x,1.124,d),e(l,f(-.22),x+.024,h(-.22),2*i+.126,.048,1.168,d),p(_,y,v,b),n>.42){let e=(g?1:-1)*i*.69;r(`BathEwer`,f(-.041)+e*Math.cos(d),x+.048,h(-.041)-e*Math.sin(d),d,.945),r(`BathVotive`,f(-.108)-e*Math.cos(d),x+.048,h(-.108)+e*Math.sin(d),d,.84)}for(let r of[-1,1]){let[a,,c]=t(g,n+r*i/(R*U/2),R);e(o,a,s,c,.411,.113,.52,d)}a.push([c,u,.514,2.45])}for(let a of[-1.46,1.46]){let s=[];for(let c=0;c<=32;c++){let[u,d,m]=t(g,c/32,i+a);c%8!=0&&r(`BathSpindle`,u,d,m),c%8==0&&(e(o,u,d+.54,m,.344,1.09,.344),n(f,l,u,d+1.106,m,.241,.077,.241),a<0&&p(u,d+1.13,m,.66)),s.push(new j(u,d+.986,m))}let c=new u(s);for(let[e,t,r]of[[o,.123,0],[l,.059,.11],[o,.099,-.78]])n(new T(c,48,t,8),e,0,r,0)}for(let t of[1.73,3.54,5.28])e(o,m*t,s+.497,-16.44,.33,1.03,.39),n(f,l,m*t,s+1.04,-16.44,.245,.07,.245),p(m*t,s+1.08,-16.44,.799);for(let e=0;e<11;e++){let t=m*(1.85+e*.316);e!==5&&r(`BathSpindle`,t,s,-16.44)}e(o,m*3.46,s+.982,-16.44,3.65,.163,.311),e(d,m*3.46,s+.142,-16.44,3.65,.28,.311);for(let t of[1.501,1.64])e(l,m*t,s+.203,-16.12,.139,.41,.83);for(let t of[1.73,5.15])e(o,m*t,s+.655,-20.88,.716,1.31,1.12),e(l,m*t,s+1.317,-20.88,.758,.09,1.14),p(m*t,s+1.366,-20.85,.67);for(let t of[1.89,4.89])e(o,m*t,s+1.41,-21.59,.362,2.89,.59)}e(o,0,s+.101,-16.1,3.18,.198,1.05);for(let t of[-3.44,0,3.44]){n(q(1.33,.17),o,t,s+1.62,-21.45),n(q(1.13,.061),l,t,s+1.62,-21.31);for(let n of[-1,1])e(o,t+n*1.33,s+.81,-21.45,.31,1.62,.49);e(v,t,s+1.13,-21.63,2.38,1.94,.37),n(new A(1.33,48,0,U),d,t,s+1.62,-21.56);for(let r=-6;r<=6;r++){let i=r*.171,a=1.38+Math.sqrt(1.13**2-i*i);e(l,t+i,s+.24+a/2,-21.39,.033,a,.058),r%2==0&&n(_,l,t+i,s+1.76,-21.35,.043,.082,.043)}e(o,t,s+1.41,-21.38,2.29,.214,.58),e(l,t,s+1.533,-21.32,2.13,.061,.55),e(d,t,s+.12,-20.88,2.51,.16,1.13);for(let n of[-1,1])e(o,t+n*1.169,s+.319,-20.81,.217,.59,1.183);e(o,t,s+.264,-20.234,2.55,.522,.22),e(l,t,s+.449,-20.169,2.58,.089,.147);for(let n=-7;n<=7;n++)e(v,t+n*.128,s+.245,-20.88,.065,.09,1.093)}}function se({put:e,beam:t,stone:n,gold:r,tile:i,rock:a,orb:s,iron:l,mobile:d}){a.vertexColors=!0,a.normalScale.setScalar(.92),e(o(d),a,0,0,0);let f=(e,t)=>new T(new u(e.map(([e,t,n])=>new j(e,t,n))),d?10:17,t,d?4:6),p=W/26,m=Math.sin(p),h=Math.cos(p),g=f([[-m,.02,h],[-.098,.072,.907],[-.045,.111,.876],[0,.151,.748],[.045,.111,.876],[.098,.072,.907],[m,.02,h]],.011),_=new w(.051,.008,5,16),v=[[1,.065,14.58,n],[1.054,.035,14.35,r],[1.127,.053,14.24,n],[1.198,.025,14.22,r],[1.272,.054,14.36,i],[.963,.021,15.14,l],[.752,.012,15.59,r]].map(([e,t,n,r])=>[new w(e,t,d?6:9,104),n,r]);for(let[n,i,a]of c){for(let[t,r,o]of v)e(t,o,n,r,i,a,a,a,0,0,U/2);for(let o=0;o<52;o++){let c=W*o/52,u=Math.sin(c),d=Math.cos(c),f=a*1.127;if(e(s,r,n+f*u,14.069,i+f*d,.086,.096,.086),o%4!=0)continue;t(r,n+(a-.14)*u,14.93,i+(a-.14)*d,.163,1.21,.23,c),e(g,l,n,15.09,i,a,a,a,c+p);let m=Math.sin(c+p),h=Math.cos(c+p);e(_,r,n+a*.887*m,15.41,i+a*.887*h,a,a,a,c+p,0,U/2+.49)}}for(let e of[-1,1])for(let i of[-9.7,9.7])t(n,i,13.94,e*21.43,2.64,.52,1.13),t(r,i,13.66,e*21.43,2.77,.091,1.21)}export{re as bathMaterial,J as baths,X as courses,Y as offerings,$ as sentinel,Q as thermalSeats};