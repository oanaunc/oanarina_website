import{A as e,D as t,E as n,M as r,O as i,T as a,d as o,j as s,k as c,u as l}from"./game-BeJzouqz.js";import{A as u,At as d,F as f,Ht as p,I as m,J as h,K as g,M as _,P as v,Q as y,R as b,Ut as x,W as S,Wt as C,cn as w,en as T,gt as E,j as D,jt as O,kt as k,lt as A,nn as j,on as M,pt as N,sn as P,xt as F,y as I}from"./meshopt_decoder.module-N8z9ug99.js";var L=[[.398,.529,.957,.78],[.614,.834,1.71,1.23],[.872,.963,2.619,1.51]],R=e-1.535;function z(e,t){let[n,,r]=a(e,t,R+.294);return{x:n,z:r,base:(t<.42?.326:.47)+.048,scale:t<.42?.65:1.04}}var B=R*Math.PI/2,V=e=>Math.max(.012,s*e-.086);function H(){let e=[],t=[],n=[],r=[];function i(i){let a=-1;for(let[o,s]of i){let i=e.length/3;for(let[r,i,a,c,l,u]of[o,s])e.push(r,i,a),t.push(c,l),n.push(u,u,u);a!==-1&&r.push(a,a+1,i,i,a+1,i+1),a=i}}function a(){let i=new _;for(let[r,a]of[[`position`,e],[`uv`,t],[`color`,n]])i.setAttribute(r,new h(a,r===`uv`?2:3));return i.setIndex(r),i.computeVertexNormals(),i}return{strip:i,geometry:a}}function U(e){let t=H(),n=H(),r=H(),i=H(),o=H(),c=e?18:32;for(let e of[0,1]){function l(t,n,r,i=t*B/2.21,o=n/2.21,s=1){let[c,,l]=a(e,t,R+r);return[c,n,l,i,o,s]}function u(e,n){let r=[e];for(let t=1;t<32;t++)t/32>e&&t/32<n&&r.push(t/32);r.push(n),t.strip(r.map(e=>[l(e,-.033,0,void 0,0,.61),l(e,V(e),0)]))}let d=0;for(let[e,a,s,f]of L){let p=e-a/B,m=e+a/B;u(d,p),d=m;let h=Array.from({length:c+1},(e,t)=>Math.PI*t/c),g=(t,n=a)=>[e-n*Math.cos(t)/B,s+n*Math.sin(t)];t.strip(h.map(e=>{let[t,n]=g(e);return[l(t,n,0),l(t,V(t),0)]}));let _=[[p,-.033,0],...h.map(e=>[...g(e),s+a*e]),[m,-.033,2*s+Math.PI*a]];n.strip(_.map(([e,t,n])=>[l(e,t,0,n*.57,0,.89),l(e,t,f,n*.57,f*.62,.32)]));let v=e>.8?.5:0;i.strip(h.map(e=>{let[t]=g(e);return[l(t,-.033,f,t*B,0,.57),l(t,s-.008,f,t*B,s,.94)]})),o.strip(h.map(e=>{let[t,n]=g(e),r=.5-.498*Math.cos(e);return[l(t,s-.008,f,r,v+.002),l(t,n,f,r,v+.002+.496*Math.sin(e))]}));let y=(e,t,n,r)=>{let[i,o]=g(e,t);return l(i,o,n,(s+e*a)*.73,r*.65+t)};for(let e=0;e<13;e++){let t=(e+.008)*Math.PI/13,r=(e+.992)*Math.PI/13,i=e===6?-.215:-.129,o=a+(e===6?.284:.203),s=[t,(t+r)*.5,r];n.strip(s.map(e=>[y(e,a,i,0),y(e,o,i,0)]));for(let e of[a,o])n.strip(s.map(t=>[y(t,e,i,0),y(t,e,.006,1)]));for(let e of[t,r])n.strip([a,o].map(t=>[y(e,t,i,0),y(e,t,0,1)]))}for(let t of[-1,1]){let r=e+t*a/B,i=e+t*(a+.203)/B;for(let e of[r,i])n.strip([-.03,s].map(t=>[l(e,t,-.132,0),l(e,t,0,.081)]));n.strip([-.03,s].map(e=>[l(r,e,-.132),l(i,e,-.132)]))}for(let e of[a+.019,a+.165]){let t=(e,t,n)=>[l(e,t,-.148,n,0),l(e,t,-.122,n,.051)],n=[[-Math.PI/2,-.01],...h.map(e=>[e,s]),[1.5*Math.PI,-.01]];for(let i of[-.018,.018])r.strip(n.map(([n,r],a)=>{let[o,l]=g(N.clamp(n,0,Math.PI),e+i);return t(o,r+l-s,a/c)}));r.strip(n.map(([t,n],r)=>[-.018,.018].map((i,a)=>{let[o,u]=g(N.clamp(t,0,Math.PI),e+i);return l(o,n+u-s,-.148,r/c,a*.051)})))}}u(d,1);let f=Array.from({length:33},(e,t)=>t/32);for(let[e,t,i,a]of[[-.086,.125,n,.113],[-.094,.25,r,.036]]){let n=(e,t,n)=>l(e,s*e-n,t);i.strip(f.map(r=>[n(r,e,t),n(r,e,t+a)]));for(let r of[t,t+a])i.strip(f.map(t=>[n(t,e,r),n(t,.025,r)]))}}return[t,n,r,i,o].map(e=>e.geometry())}function W({group:e,tex:n,mobile:a,mapped:o,r:l},u){let d={value:0},f=[],m=[3.44,-3.44,0];function h(t,r,i,o,s,c,l,u,m,h){let g=m===1,_=m===0&&t===0,v=new k(1,1,g?a?10:16:a?36:76,g?a?42:66:_?33:32),{position:y,uv:b,normal:x}=v.attributes;for(let e=0;e<y.count;e++){let t=b.getX(e)-.5,n=_?(32-33*b.getY(e))/32:1-b.getY(e),r=u*n-(l+u)*n*n;if(g){let i=2*Math.PI*t,a=u-2*(l+u)*n,o=Math.hypot(c,a),d=.5*s*Math.sqrt(Math.hypot(c,u)/o),f=Math.sin(i),p=Math.cos(i)*c/o,m=-Math.cos(i)*a/o;x.setXYZ(e,f,p,m),y.setXYZ(e,d*f,r+d*p,c*n+d*m)}else if(n<-.01)y.setXYZ(e,t*s,0,-1.03);else{let i=s*(1-.18*n+.35*n*n*n);y.setXYZ(e,t*i,r,c*n+.038*Math.sin(27*t)*n)}b.setY(e,n<-.01?-.345:Math.max(n,0))}g||v.computeVertexNormals();let S={value:m===2?0:1},C=new p({defines:g?{JET:1}:{},uniforms:{time:d,noise:{value:n.ripples},sky:{value:n.sky},strength:S,span:{value:s},rate:{value:Math.sqrt(4.905/(l+u))},trajectory:{value:new P(c,u,l+u)}},transparent:!0,depthWrite:!1,side:g?0:2,vertexShader:`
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
        }`});C.forceSinglePass=!0;let w=new E(v,C);w.position.set(t,r,i),w.rotation.y=o,e.add(w),w.name=m===0?`Curtain`:(m===1?`Spring`:`Flume`)+h,f.push({strength:S,kind:m,id:h,f:w})}h(0,s+.234,-15.58,0,2.88,2.98,s+.47,.22,0,-1),h(.045,s+.205,-15.58,0,2.41,2.57,s+.47,.16,0,-1);let g=o(`marble_cliff_02`,9565695);g.emissive.set(2919067),g.roughness=.15;let v=r.map(([n,r,i],o)=>{let c=n+Math.sin(i)*t.offset,u=r+Math.cos(i)*t.offset;h(c,t.height,u,i,.055,t.reach,t.drop,t.arc,1,o),h(m[o],s+1.58,-21.14,0,1.52,.484,1.401,.062,2,o);let d=new y;d.name=`Ice`+o,d.position.set(n,.216,r),e.add(d);let f=new b(1,1,6),p=new E(f,g);p.position.set(Math.sin(i)*.821,1.126,Math.cos(i)*.821),p.rotation.x=Math.PI,p.scale.set(.092,.741,.092),d.add(p);for(let e=0;e<(a?16:29);e++){let t=new E(f,g),n=e*2.39996,r=l(.061,.191),i=l(.26,.996);t.position.set(.49*Math.cos(n),.31*i,.49*Math.sin(n)),t.rotation.set(.41*Math.sin(n),n,-.41*Math.cos(n)),t.scale.set(r,i,r),d.add(t)}return d}),x=a?710:1800,C=Array.from({length:x},(e,t)=>{let n=Math.max(-1,t%10-7),r=l(0,6.283),i=l(.09,1),a=l(-1,1),o=l(0,1);return{id:n,power:i,lane:a,phase:o,radius:n<0&&t%37==0?-.43-.52*i:.003+.009*(1-o)**3,dx:Math.cos(r),dz:Math.sin(r)}}),w=new _,T=new D(new Float32Array(x*3),3).setUsage(S),A=new D(new Float32Array(x*4),4).setUsage(S);w.setAttribute(`position`,T),w.setAttribute(`flight`,A);let j=new O(w,new p({uniforms:{noise:{value:n.ripples},time:d},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));j.name=`Spring spray`,j.frustumCulled=!1,e.add(j);let M;return(e,n,a)=>{let o=a||M===void 0?1:1-Math.exp(-4.3*Math.max(0,e-M));M=e,d.value=e;for(let{strength:e,kind:t,id:r,f:i}of f){let a=t===0?n.fall:t===1?1-n.diverted[r]:n.diverted[r];if(e.value+=(a-e.value)*o,i.visible=e.value>.008,t===0&&(u.w=e.value),t===1){u.setComponent(r,e.value);let t=v[r];t.visible=e.value<.998,t.scale.setScalar(1-e.value)}}for(let n=0;n<x;n++){let{id:a,power:o,lane:l,phase:d,radius:f,dx:p,dz:h}=C[n],g=a<0,_=!g&&u.getComponent(a)<d,v=f<0,y,b;if(g?(y=1.58*l*Math.sqrt(u.w),b=-12.89+.224*Math.cos(n)):_?(y=m[a]+.78*l,b=-20.655):(y=i[a][0],b=i[a][1]),v){let t=(d+e*(.54+.35*o))%1,r=t*(.49+o);T.setXYZ(n,y+p*r,c+t*(.59+o)*u.w,b+.25+h*r),A.setXYZW(n,0,0,0,f*Math.sin(Math.PI*t)*Math.sqrt(u.w));continue}if(!g&&!_&&n%3==0){let i=.42+.59*((d+e*Math.sqrt(4.905/(t.drop+t.arc))/.59)%1),s=(i-.42)*(.041+.152*o),[c,m,g]=r[a],_=t.offset+i*t.reach;T.setXYZ(n,c+Math.sin(g)*_+p*s,t.height+i*(t.arc-i*(t.drop+t.arc))+l*s,m+Math.cos(g)*_+h*s),A.setXYZW(n,Math.sin(g)*t.reach,t.arc-2*(t.drop+t.arc)*i,Math.cos(g)*t.reach,f*N.smoothstep(i,.42,.55)*u.getComponent(a));continue}let x=(g?3.48:_?1.95:2.13)*o,S=(d+e*4.905/x)%1*x/4.905,w=(g?1.49:_?.54:.91)*(.31+o),E=(_?s+.281:c-.008)+S*(x-4.905*S);T.setXYZ(n,y+p*w*S,E,b+h*w*S),A.setXYZW(n,p*w,x-9.81*S,h*w,f*(g?Math.sqrt(u.w):1))}T.needsUpdate=A.needsUpdate=!0}}var G=Math.PI,K=G*2,q={BathLinen:[`flax`,0xffeed6],BathDye:[`flax`,2787225],BathWax:[`flax`,0xffda8b],BathIvory:[`old_sandstone_02`,0xffe6c6],BathOcher:[`old_sandstone_02`,0xcda274],BathCasting:[`antique`,0xad6e41],BathGilding:[`antique`,0xffd68c],BathFire:[`flax`,0xffba57],BathLapis:[`marble_mosaic_tiles`,1785953],BathFeather:[`marble_mosaic_tiles`,2992535]},ee=L.map(([e])=>{let{x:t,z:n,base:r,scale:i}=z(1,e);return`spill+=bathLight(vec3(${[t,r+.6*i,n].map(e=>e.toFixed(5)).join(`,`)})-folded,axis,${i.toFixed(2)},normal);`}).join(`
`);function J(e,t){t&&(e.defines={...e.defines,POOL_EDGE:1}),e.onBeforeCompile=e=>{t&&Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 bathPoint;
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
          ${ee}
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
    `)}}function te(e,t){let[n,r]=q[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`]||null,e.color.set(r),e.normalScale.setScalar(.41),(e.name===`BathLapis`||e.name===`BathFeather`)&&(e.color.multiplyScalar(1.8),e.metalness=.23,e.roughness=.285,e.emissive.copy(e.color),e.emissiveMap=e.map,e.emissiveIntensity=.24),(e.name===`BathLinen`||e.name===`BathDye`)&&(e.side=2),e.name===`BathWax`&&(e.emissive.set(0xff912b),e.emissiveIntensity=.69,e.emissiveMap=e.map),e.name!==`BathFire`&&J(e),e.name===`BathFire`&&(e.emissive.set(0xff9d42),e.emissiveIntensity=6.9,e.emissiveMap=t.flax)}function Y(e,t,n=64){return new T(e,t,9,n,G)}function ne(e){let{group:t,blocks:r,put:i,prefab:a,slab:o,shadow:s,mapped:c,box:l,cyl:f,orb:p,brass:h,r:g,mobile:_,tex:v}=e,y=c(`old_sandstone_02`,0xffe8c3),b=c(`white_sandstone_bricks_03`,0xe8c799),x=c(`antique`,0xe3a557),S=c(`marble_mosaic_tiles`,2446187),C=c(`marble_mosaic_tiles`,2588281),T=c(`marble_cliff_02`,8549996),E=c(`monastery_stone_floor`,0xffebce),D=c(`metal_plate`,4600625);x.metalness=.64,x.roughness=.29,E.roughness=.41,S.roughness=.36;let O={bathTime:{value:0},bathRipples:{value:v.ripples}};for(let e of[y,S,C,E])J(e,O);for(let e of[b,x])J(e);let A=new Map;function j(e,t,n,r,a,o,s,c=0,l=2.6,d=!0,f=0xffffff){let p=[a,o,s,l].join(`,`);if(!A.has(p)){let e=new u(a,o,s);I(e,l),A.set(p,e)}i(A.get(p),e,t,n,r,1,1,1,c,0,0,f,d)}let M=(e,t,n,r=.83)=>a(`BathLantern`,e,t,n,0,r),N=()=>new m().setScalar(g(.68,1.08)),P=new k,F=(t,n,r,a)=>i(P,e.shade,t,n+.002,r,a,a,1,0,0,-G/2,0xffffff,!1),L={...e,contact:F,beam:j,stone:y,brick:b,gold:x,tile:S,azure:C,rock:T,floor:E,iron:D,lamp:M,tone:N};ie(L),ae(L),oe(L),se(L);let R=new w(1,1,1,1),z=W(L,R),B=[];function V(e,n,r,i,a,o=0xffbd71){let s=new d(o,i,a,1.81);s.position.set(e,n,r),t.add(s),B.push([s,i])}V(-10.51,2.95,6.1,44,10),V(10.43,2.24,-3.3,36,9.7),V(0,4.35,-14.2,56,10,8448767),_||(V(10,2.1,12,39,9),V(-9.85,3.54,-8.86,49,10),V(3.41,7.23,-18,57,9));let H=(e,t,r=[],i=!1)=>{for(let[t,[n,r]]of B.entries())n.intensity=r*(1+.023*Math.sin(e*5.19+t)+.017*Math.cos(e*7.13-t));O.bathTime.value=e,z(e,n(r),i)};return H.pressure=R,H}function X(e,t){let n=e%2?G:0;return[...[[[-1.063,.91],[-.654,1.08],[-.272,.73]],[[-1.024,.77],[-.508,1.122]],[[-1.09,.663],[-.738,.853],[-.344,1.031]]][e%3].map(([e,r])=>[`BathEwer`,e,G/2+t(-.175,.175)+n,r*t(.93,1.023),.42]),[`BathTowel`,.104,n,1,0],[`BathVotive`,.59,t(-.65,.65),.98,.49],[`BathLantern`,1.112,0,.78,.47]]}var Z=[[[.68,-.46],[.68,.016],[.66,.079],[.612,.084],[.612,.109],[.573,.133]],[[.573,.133],[.584,.141],[.584,.156],[.556,.168]],[[.556,.168],[.543,.181],[.507,.206],[.506,.268],[.548,.302],[.556,.327]],[[.556,.327],[.593,.337],[.592,.353],[.628,.362],[.628,.378]],[[.628,.378],[.666,.401],[.678,.428],[.654,.454],[.619,.466],[0,.466]]];function re(e,t,n,r){let i=Z.map(e=>new A(e.map(([e,t])=>new M(e,t)),40)),a=[t,r,n,r,t];return(t,n,r)=>i.forEach((i,o)=>e(i,a[o],t,r-.466,n))}function ie({slab:e,beam:t,shadow:n,prefab:i,put:a,blocks:o,gold:s,floor:c,stone:l,tile:u,azure:d,contact:f,lamp:p,tone:m,r:h}){let g=re(a,l,u,s);e(0,0,37,45,-.46,d,2.84);for(let r of[-1,1]){e(r*13.425,0,11.15,45,0,c,3.11),e(0,r*17.9,15.7,9.2,0,c,3.11);for(let e=0;e<3;e++){let n=-.119-e*.149;t(l,r*(7.65-.39*e),n-.17,0,.397,.34,26.6-e*.78,0,1.75,!1),t(l,0,n-.17,r*(13.1-.39*e),14.92-e*.78,.34,.394,0,1.75,!1)}for(let e=0;e<20;e++)t(l,8.12*r,-.073,-12.635+e*1.33,.63,.192,1.314,0,1.86,!1,m()),t(u,8.59*r,.002,-12.635+e*1.33,.33,.017,1.317,0,.791,!1);for(let e=0;e<12;e++)t(l,(e-5.5)*1.3,-.077,r*13.55,1.285,.201,.59,0,1.56,!1,m());for(let e of[8.44,8.76,10.22])t(s,r*e,.016,0,.033,.019,26.51);for(let e of[-8.52,-1.37,8.41,13.43]){if(r>0&&e===-8.52)continue;let t=r*8.01;g(t,e,.466),p(t,.466,e,.77),n(t,e,2.76),o.push([t,e,.56,1.57])}}for(let[e,[t,a,s]]of r.entries())g(t,a,.201),i(`BathSpout`,t,.201,a,s,1.24),n(t,a,2.56),o.push([t,a,.66,2.12]);let _=[[-10.62,13,.1],[10.78,10.31,G/2],[10.66,-3.3,G/2],[-10.6,2.61,G/2],[-4.75,16.5,.21],[7.21,17.46,-.15]];for(let[e,[r,a,s]]of _.entries()){let c=e=>r+e*Math.cos(s),u=e=>a-e*Math.sin(s);for(let e of[-.84,.84])i(`BathFoot`,c(e),0,u(e),s);t(l,r,.643,a,2.6,.176,.92,s),t(l,r,.747,a,2.73,.078,1.007,s);for(let[t,n,r,a,o]of X(e,h))i(t,c(n),.786,u(n),s+r,a),o&&f(c(n),.786,u(n),o*a);for(let e of[-.854,0,.854])o.push([c(e),u(e),.55,1.37]);n(r,a,s===G/2?2.36:4.15,s===G/2?4.15:2.36)}}function Q(e,t,n,r,i){let a=e*16.86;for(let o of[t-1.24,t,t+1.24])n(`BathSeat`,a,0,o,-e*G/2),r(a,o,1.84),i.push([a,o,.501,.584])}var $={x:11.31,scale:1.41,top:6.92,depth:2.46,edge:10.41};function ae({contact:e,beam:t,put:n,prefab:r,shadow:i,blocks:a,tex:o,stone:s,brick:c,gold:l,tile:u,azure:d,lamp:p,box:m,brass:h,mobile:g}){let[_,v]=[.5,0].map(e=>{let t=new f(5.59,g?64:112,0,G),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setY(t,e+.002+(n.getY(t)-.5)*.996);return t}),y=new F({name:`Lunettes`,map:o.lunettes,bumpMap:g?null:o.lunettes,bumpScale:.0018,roughness:.52,metalness:.1});y.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      float gilt=smoothstep(.12,.48,diffuseColor.r-diffuseColor.b);
      roughnessFactor=mix(roughnessFactor,.28,gilt);
      metalnessFactor=mix(metalnessFactor,.52,gilt);
      totalEmissiveRadiance+=diffuseColor.rgb*(.18+.09*gilt);
    `)};let b=u.clone();b.color.set(3373204),b.roughness=.29,b.metalness=.16,J(b);let S=new x;S.moveTo(-2.218,0),S.lineTo(2.218,0),S.absarc(0,2.42,2.218,0,G,!1),S.closePath();let w=new C(S,32);I(w,1.37);let T=Y(5.79,.188),E=Y(5.55,.059);for(let o of[-1,1]){let f=-o*G/2;t(c,o*18.72,7.5,0,.8,15.6,46),t(u,o*14.19,10.46,0,.74,8.31,44),t(d,o*18.11,.135,0,.44,.28,44),t(l,o*18.11,.59,0,.434,.113,44),t(d,o*18.11,1.95,0,.43,2.6,44),t(s,o*15.51,6.23,0,5.98,.44,44.11),t(s,o*13.39,6.452,0,2.426,.154,44.05),t(l,o*12.461,6.32,0,.427,.088,44.07),t(s,o*12.698,6.184,0,.633,.18,44.03),t(c,o*16.72,3.12,-15.99,3.01,6.32,12.42),t(c,o*14.43,1.08,-15.99,1.72,2.19,12.42),t(l,o*14.197,2.143,-15.99,1.363,.106,12.44);for(let e of[15.57,16.98,18.16])a.push([o*e,-10.67,.982,6.42]);for(let e of[-19.92,-16.05,-12.18]){r(`BathArcade`,o*14.69,2.15,e,f,.641),p(o*14.01,4.16,e,1.03);for(let n=0;n<4;n++){let r=1.67-.28*n;t(n===1?l:s,o*(15.39-r/2),4.07-.18*n,e,r,.18,.77-.104*n)}}for(let e of[-18.76,-13.21,17.92]){let{x:n,top:i,scale:u,depth:d,edge:m}=$;r(`Sentinel`,o*n,i+1.208*u-.002,e,f,u);for(let n of[5.06,5.34,5.61,5.86,6.14]){let r=1.86+(n-5.06)*2.11;t(s,o*(15.03-r*.5),n,e,r,.299,1.47)}t(c,o*15.25,3.18,e,1.01,6.36,1.31),e>0&&a.push([o*15.22,e,.782,6.36]);for(let[n,r]of[2.26,2.18,d].entries()){let a=15.03-m-[.13,.061,0][n];t(n===1?l:s,o*(15.03-a/2),i-.22*(2.5-n),e,a,.22,r)}p(o*10.78,i,e+.38,.75)}for(let u=-3;u<=3;u++){let g=u*6;if(u<-1)continue;u===-1?(r(`BathArcade`,o*13.44,0,-5.22,f,.74),t(c,o*13.44,5.51,-5.22,1.08,1.69,4.44),a.push([o*13.4,-7.21,.68,6.45])):r(`BathArcade`,o*13.44,0,g,f);let _=u%2!=0,v=o*17.47;if(t(c,o*17.985,2.77,g,.81,5.54,5.91),n(w,_?d:b,v,0,g,1,1,1,f),r(`BathNiche`,v,0,g,f),!_)Q(o,g,r,i,a);else{r(`BathFan`,o*17.414,1.34,g,f,.426),r(`BathLedge`,v,0,g,f);let t=u===1?-o:o;for(let[n,i]of[[-1.42,.88],[-.96,.625],[1.42,.815]])r(`BathEwer`,o*17.134,1.34,g+n*t,f,i),e(o*17.134,1.34,g+n*t,.397*i);r(`BathVotive`,o*17.134,1.34,g,f,.84),e(o*17.134,1.34,g,.427)}for(let e=-4;e<=4;e++)a.push([o*(_?17.32:17.915),g+e*.525,.471,_?1.34:2.6]);for(let e of[-1,1])a.push([o*17.5,g+e*2.466,.44,2.42]);if(p(o*16.22,2.91,g,1.08),n(m,h,o*16.22,5.117,g,.029,1.899,.029),u!==3){r(`BathCapital`,o*13.03,0,g+3,f,1),i(o*13.16,g+3,2.82),a.push([o*13.33,g+3,.83,6.48]),t(s,o*12.69,2.24,g+3,1,.26,.88),p(o*12.42,2.36,g+3,.899);for(let e of[.23,.37,.52])t(e===.37?l:s,o*13.31,e,g+3,1.87,.13,1.46)}}for(let e of[-12,0,12]){n(T,s,o*13.219,6.64,e,1,1,1,f),n(E,l,o*13.094,6.64,e,1,1,1,f),n(e===0?v:_,y,o*13.61,6.83,e,1,.965,1,f);for(let n of[6.61,6.84])t(l,o*13.31,n,e,.48,.116,11.78);for(let n of[-1,1]){if(n<0&&e!==-12)continue;let i=e+n*6;t(s,o*13.615,9.76,i,.629,6.62,.616),r(`BathPalm`,o*13.02,6.529,i,f),t(s,o*13.16,13.139,i,1.56,.337,1.364)}}t(u,0,8.19,o*22.48,38,16.96,.79);for(let e=-2;e<=2;e++){let n=e*6,i=o*21.59;if((o>0||Math.abs(e)>1)&&r(`BathArcade`,n,0,i,o<0?0:G),o>0){t(s,n,2.026,i-.02,1.08,.168,1.79),t(l,n,1.91,i+.09,.88,.081,1.5);for(let e=0;e<4;e++)t(s,n,1.77-.17*e,i+.16+.127*e,.764-.085*e,.19,1.36-.245*e);p(n,2.11,i-.537)}}let g=o<0?0:G,x=o<0?1.48:1.39;n(o<0?_:v,y,0,6.37,o*21.89,x,.933*x,x,g),n(T,s,0,6.37,o*21.48,x,.933*x,x,g),n(E,l,0,6.37,o*21.25,x,.933*x,x,g);for(let e of[-1,1])if(t(c,e*9.7,3.12,o*21.66,2.71,6.24,.64),t(s,e*9.7,6.295,o*21.54,2.92,.11,1.56),o>0)for(let t of[8.78,9.7,10.62])a.push([e*t,21.69,.55,6.24]);for(let e of[-10.45,-8.95,8.95,10.45]){let n=o*21.43;t(s,e,6.649,n,1.218,.599,1.306),r(`BathPalm`,e,6.945,n,g,1.032),t(l,e,13.634,n,1.22,.095,1.29)}}}function oe({beam:t,put:n,prefab:r,blocks:i,stone:o,brick:c,gold:l,tile:u,cyl:d,lamp:p,mobile:m,tex:y,orb:b,iron:S}){let C=[c,o,l,u].map(e=>{let t=e.clone();return t.side=2,t.vertexColors=!0,J(t),t}),w=C[3];w.color.set(5414570),w.emissive.copy(w.color),w.emissiveMap=w.map,w.emissiveIntensity=.61;let T=new F({map:y.lunettes,emissiveMap:y.lunettes,emissive:0xffe6be,emissiveIntensity:.46,roughness:.48,side:2});J(T),C.push(T),U(m).forEach((e,t)=>n(e,C[t],0,0,0)),t(o,0,s-.184,-19.05,11.44,.367,5.83);for(let e of[-4,0,4]){if(r(`BathArcade`,e,1.02,-16.68,0,2/3),t(c,e,.521,-16.68,4,1.043,.72),r(`BathApse`,e,0,-16.68),p(e,2.582,-17.477,1.08),t(l,e,4.255,-17.477,.024,.771,.024),r(`BathVotive`,e,1.084,-16.455,1.34),t(o,e,1.016,-16.27,2.84,.136,.93),e)for(let t of[-.91,.73])r(`BathEwer`,e+t,1.084,-16.29,t,1.27);for(let t of[-1,0,1])i.push([e+t*1.28,-16.68,.74,5.39])}for(let e of[4.95,5.18])t(e>5?o:l,0,e,-16.42,11.83,.123,.85);for(let f of[-1,1]){let m=+(f>0),y=G/64,b=y*.5,S=new x;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=e+t*1.54,i=n*r*Math.tan(b);t===-1&&n===-1?S.moveTo(r,i):S.lineTo(r,i)}let C=new g(S,{depth:.125,bevelSize:.014,bevelThickness:.017,bevelSegments:2});C.rotateX(-G/2),I(C,1.76);let w=new g(S,{depth:.255,bevelEnabled:!1});w.rotateX(-G/2),I(w,2.38);let[T,,E]=a(m,0,0);for(let e=1;e<=32;e++){let t=f>0?(e-.5)*y:G-(e-.5)*y,r=s*e/32;if(n(C,o,T,r-.142,E,1,1,1,t),n(w,o,T,r-.312,E,1,1,1,t),e%4==2){let[t,,n]=a(m,(e-.5)/32);i.push([t,n,1.54,r+.92])}}{let t=c.clone();t.side=2;let r=[],i=[],o=[];for(let t=0;t<=32;t++){let[n,s,c]=a(m,t/32,e+1.535),l=Math.max(.012,s-.086),u=t*2;r.push(n,-.033,c,n,l,c);let d=t*y*(e+1.535)/2.21;i.push(d,0,d,l/2.21),t&&o.push(u-2,u-1,u,u-1,u+1,u)}let s=new _;s.setAttribute(`position`,new h(r,3)),s.setAttribute(`uv`,new h(i,2)),s.setIndex(o),s.computeVertexNormals(),n(s,t,0,0,0)}for(let[e,n,s]of L){let[c,,u]=a(m,e,R),d=-f*(1-e)*G/2,h=e=>c+e*Math.sin(d),g=e=>u+e*Math.cos(d),{x:_,z:v,base:y,scale:b}=z(m,e),x=y-.048;if(t(o,h(-.223),x/2,g(-.223),2*n+.06,x,1.124,d),t(l,h(-.22),x+.024,g(-.22),2*n+.126,.048,1.168,d),p(_,y,v,b),e>.42){let e=(m?1:-1)*n*.69;r(`BathEwer`,h(-.041)+e*Math.cos(d),x+.048,g(-.041)-e*Math.sin(d),d,.945),r(`BathVotive`,h(-.108)-e*Math.cos(d),x+.048,g(-.108)+e*Math.sin(d),d,.84)}for(let r of[-1,1]){let[i,,c]=a(m,e+r*n/(R*G/2),R);t(o,i,s,c,.411,.113,.52,d)}i.push([c,u,.514,2.45])}for(let i of[-1.46,1.46]){let s=[];for(let c=0;c<=32;c++){let[u,f,h]=a(m,c/32,e+i);c%8!=0&&r(`BathSpindle`,u,f,h),c%8==0&&(t(o,u,f+.54,h,.344,1.09,.344),n(d,l,u,f+1.106,h,.241,.077,.241),i<0&&p(u,f+1.13,h,.66)),s.push(new P(u,f+.986,h))}let c=new v(s);for(let[e,t,r]of[[o,.123,0],[l,.059,.11],[o,.099,-.78]])n(new j(c,48,t,8),e,0,r,0)}for(let e of[1.73,3.54,5.28])t(o,f*e,s+.497,-16.44,.33,1.03,.39),n(d,l,f*e,s+1.04,-16.44,.245,.07,.245),p(f*e,s+1.08,-16.44,.799);for(let e=0;e<11;e++){let t=f*(1.85+e*.316);e!==5&&r(`BathSpindle`,t,s,-16.44)}t(o,f*3.46,s+.982,-16.44,3.65,.163,.311),t(u,f*3.46,s+.142,-16.44,3.65,.28,.311);for(let e of[1.501,1.64])t(l,f*e,s+.203,-16.12,.139,.41,.83);for(let e of[1.73,5.15])t(o,f*e,s+.655,-20.88,.716,1.31,1.12),t(l,f*e,s+1.317,-20.88,.758,.09,1.14),p(f*e,s+1.366,-20.85,.67);for(let e of[1.89,4.89])t(o,f*e,s+1.41,-21.59,.362,2.89,.59)}t(o,0,s+.101,-16.1,3.18,.198,1.05);for(let e of[-3.44,0,3.44]){n(Y(1.33,.17),o,e,s+1.62,-21.45),n(Y(1.13,.061),l,e,s+1.62,-21.31);for(let n of[-1,1])t(o,e+n*1.33,s+.81,-21.45,.31,1.62,.49);t(S,e,s+1.13,-21.63,2.38,1.94,.37),n(new f(1.33,48,0,G),u,e,s+1.62,-21.56);for(let r=-6;r<=6;r++){let i=r*.171,a=1.38+Math.sqrt(1.13**2-i*i);t(l,e+i,s+.24+a/2,-21.39,.033,a,.058),r%2==0&&n(b,l,e+i,s+1.76,-21.35,.043,.082,.043)}t(o,e,s+1.41,-21.38,2.29,.214,.58),t(l,e,s+1.533,-21.32,2.13,.061,.55),t(u,e,s+.12,-20.88,2.51,.16,1.13);for(let n of[-1,1])t(o,e+n*1.169,s+.319,-20.81,.217,.59,1.183);t(o,e,s+.264,-20.234,2.55,.522,.22),t(l,e,s+.449,-20.169,2.58,.089,.147);for(let n=-7;n<=7;n++)t(S,e+n*.128,s+.245,-20.88,.065,.09,1.093)}}function se({put:e,beam:t,stone:n,gold:r,tile:i,rock:a,orb:s,iron:c,mobile:u}){a.vertexColors=!0,a.normalScale.setScalar(.92),e(o(u),a,0,0,0);let d=(e,t)=>new j(new v(e.map(([e,t,n])=>new P(e,t,n))),u?10:17,t,u?4:6),f=K/26,p=Math.sin(f),m=Math.cos(f),h=d([[-p,.02,m],[-.098,.072,.907],[-.045,.111,.876],[0,.151,.748],[.045,.111,.876],[.098,.072,.907],[p,.02,m]],.011),g=new T(.051,.008,5,16),_=[[1,.065,14.58,n],[1.054,.035,14.35,r],[1.127,.053,14.24,n],[1.198,.025,14.22,r],[1.272,.054,14.36,i],[.963,.021,15.14,c],[.752,.012,15.59,r]].map(([e,t,n,r])=>[new T(e,t,u?6:9,104),n,r]);for(let[n,i,a]of l){for(let[t,r,o]of _)e(t,o,n,r,i,a,a,a,0,0,G/2);for(let o=0;o<52;o++){let l=K*o/52,u=Math.sin(l),d=Math.cos(l),p=a*1.127;if(e(s,r,n+p*u,14.069,i+p*d,.086,.096,.086),o%4!=0)continue;t(r,n+(a-.14)*u,14.93,i+(a-.14)*d,.163,1.21,.23,l),e(h,c,n,15.09,i,a,a,a,l+f);let m=Math.sin(l+f),_=Math.cos(l+f);e(g,r,n+a*.887*m,15.41,i+a*.887*_,a,a,a,l+f,0,G/2+.49)}}for(let e of[-1,1])for(let i of[-9.7,9.7])t(n,i,13.94,e*21.43,2.64,.52,1.13),t(r,i,13.66,e*21.43,2.77,.091,1.21)}export{te as bathMaterial,ne as baths,Z as courses,X as offerings,$ as sentinel,Q as thermalSeats};