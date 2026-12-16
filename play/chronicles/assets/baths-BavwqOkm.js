import{$t as e,A as t,B as n,Ct as r,E as i,Ft as a,H as o,It as s,Jt as c,K as l,Kt as u,M as d,O as f,Pt as p,Qt as m,R as h,St as g,T as _,_ as v,at as y,ct as b,en as x,k as S,nt as C,pt as w,w as T,xt as E}from"./GLTFLoader-BwtBGrDS.js";import{A as D,C as O,D as k,E as A,O as j,T as M,d as N,k as P,u as F,w as I}from"./game-40IjbOUE.js";function L({group:t,tex:n,mobile:a,mapped:o,r:s},c){let u={value:0},f=[],m=[3.44,-3.44,0];function g(r,i,o,s,c,l,d,m,h,g){let _=h===1,v=h===0&&r===0,y=new E(1,1,_?a?10:16:a?36:76,_?a?42:66:v?33:32),{position:x,uv:S,normal:C}=y.attributes;for(let e=0;e<x.count;e++){let t=S.getX(e)-.5,n=v?(32-33*S.getY(e))/32:1-S.getY(e),r=m*n-(d+m)*n*n;if(_){let i=2*Math.PI*t,a=m-2*(d+m)*n,o=Math.hypot(l,a),s=.5*c*Math.sqrt(Math.hypot(l,m)/o),u=Math.sin(i),f=Math.cos(i)*l/o,p=-Math.cos(i)*a/o;C.setXYZ(e,u,f,p),x.setXYZ(e,s*u,r+s*f,l*n+s*p)}else if(n<-.01)x.setXYZ(e,t*c,0,-1.03);else{let i=c*(1-.18*n+.35*n*n*n);x.setXYZ(e,t*i,r,l*n+.038*Math.sin(27*t)*n)}S.setY(e,n<-.01?-.345:Math.max(n,0))}_||y.computeVertexNormals();let w={value:h===2?0:1},T=new p({defines:_?{JET:1}:{},uniforms:{time:u,noise:{value:n.ripples},sky:{value:n.sky},strength:w,span:{value:c},rate:{value:Math.sqrt(4.905/(d+m))},trajectory:{value:new e(l,m,d+m)}},transparent:!0,depthWrite:!1,side:_?0:2,vertexShader:`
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
        }`});T.forceSinglePass=!0;let D=new b(y,T);D.position.set(r,i,o),D.rotation.y=s,t.add(D),D.name=h===0?`Curtain`:(h===1?`Spring`:`Flume`)+g,f.push({strength:w,kind:h,id:g,f:D})}g(0,P+.234,-15.58,0,2.88,2.98,P+.47,.22,0,-1),g(.045,P+.205,-15.58,0,2.41,2.57,P+.47,.16,0,-1);let v=o(`marble_cliff_02`,9565695);v.emissive.set(2919067),v.roughness=.15;let x=D.map(([e,n,r],i)=>{let o=e+Math.sin(r)*M.offset,c=n+Math.cos(r)*M.offset;g(o,M.height,c,r,.055,M.reach,M.drop,M.arc,1,i),g(m[i],P+1.58,-21.14,0,1.52,.484,1.401,.062,2,i);let u=new l;u.name=`Ice`+i,u.position.set(e,.216,n),t.add(u);let f=new d(1,1,6),p=new b(f,v);p.position.set(Math.sin(r)*.821,1.126,Math.cos(r)*.821),p.rotation.x=Math.PI,p.scale.set(.092,.741,.092),u.add(p);for(let e=0;e<(a?16:29);e++){let t=new b(f,v),n=e*2.39996,r=s(.061,.191),i=s(.26,.996);t.position.set(.49*Math.cos(n),.31*i,.49*Math.sin(n)),t.rotation.set(.41*Math.sin(n),n,-.41*Math.cos(n)),t.scale.set(r,i,r),u.add(t)}return u}),S=a?710:1800,C=Array.from({length:S},(e,t)=>{let n=Math.max(-1,t%10-7),r=s(0,6.283),i=s(.09,1),a=s(-1,1),o=s(0,1);return{id:n,power:i,lane:a,phase:o,radius:n<0&&t%37==0?-.43-.52*i:.003+.009*(1-o)**3,dx:Math.cos(r),dz:Math.sin(r)}}),w=new i,T=new _(new Float32Array(S*3),3).setUsage(h),O=new _(new Float32Array(S*4),4).setUsage(h);w.setAttribute(`position`,T),w.setAttribute(`flight`,O);let j=new r(w,new p({uniforms:{noise:{value:n.ripples},time:u},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));j.name=`Spring spray`,j.frustumCulled=!1,t.add(j);let N;return(e,t,n)=>{let r=n||N===void 0?1:1-Math.exp(-4.3*Math.max(0,e-N));N=e,u.value=e;for(let{strength:e,kind:n,id:i,f:a}of f){let o=n===0?t.fall:n===1?1-t.diverted[i]:t.diverted[i];if(e.value+=(o-e.value)*r,a.visible=e.value>.008,n===0&&(c.w=e.value),n===1){c.setComponent(i,e.value);let t=x[i];t.visible=e.value<.998,t.scale.setScalar(1-e.value)}}for(let t=0;t<S;t++){let{id:n,power:r,lane:i,phase:a,radius:o,dx:s,dz:l}=C[t],u=n<0,d=!u&&c.getComponent(n)<a,f=o<0,p,h;if(u?(p=1.58*i*Math.sqrt(c.w),h=-12.89+.224*Math.cos(t)):d?(p=m[n]+.78*i,h=-20.655):(p=A[n][0],h=A[n][1]),f){let n=(a+e*(.54+.35*r))%1,i=n*(.49+r);T.setXYZ(t,p+s*i,k+n*(.59+r)*c.w,h+.25+l*i),O.setXYZW(t,0,0,0,o*Math.sin(Math.PI*n)*Math.sqrt(c.w));continue}if(!u&&!d&&t%3==0){let u=.42+.59*((a+e*Math.sqrt(4.905/(M.drop+M.arc))/.59)%1),d=(u-.42)*(.041+.152*r),[f,p,m]=D[n],h=M.offset+u*M.reach;T.setXYZ(t,f+Math.sin(m)*h+s*d,M.height+u*(M.arc-u*(M.drop+M.arc))+i*d,p+Math.cos(m)*h+l*d),O.setXYZW(t,Math.sin(m)*M.reach,M.arc-2*(M.drop+M.arc)*u,Math.cos(m)*M.reach,o*y.smoothstep(u,.42,.55)*c.getComponent(n));continue}let g=(u?3.48:d?1.95:2.13)*r,_=(a+e*4.905/g)%1*g/4.905,v=(u?1.49:d?.54:.91)*(.31+r),b=(d?P+.281:k-.008)+_*(g-4.905*_);T.setXYZ(t,p+s*v*_,b,h+l*v*_),O.setXYZW(t,s*v,g-9.81*_,l*v,o*(u?Math.sqrt(c.w):1))}T.needsUpdate=O.needsUpdate=!0}}var R=Math.PI,z=R*2,B={BathLinen:[`flax`,0xffeed6],BathDye:[`flax`,2787225],BathWax:[`flax`,0xffda8b],BathIvory:[`old_sandstone_02`,0xffe6c6],BathOcher:[`old_sandstone_02`,0xcda274],BathCasting:[`antique`,0xad6e41],BathGilding:[`antique`,0xffd68c],BathFire:[`flax`,0xffba57],BathLapis:[`marble_mosaic_tiles`,1785953],BathFeather:[`marble_mosaic_tiles`,2992535]};function V(e,t){t&&(e.defines={...e.defines,POOL_EDGE:1}),e.onBeforeCompile=e=>{t&&Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 bathPoint;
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
    `)}}function H(e,t){let[n,r]=B[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`]||null,e.color.set(r),e.normalScale.setScalar(.41),(e.name===`BathLapis`||e.name===`BathFeather`)&&(e.color.multiplyScalar(1.8),e.metalness=.23,e.roughness=.285,e.emissive.copy(e.color),e.emissiveMap=e.map,e.emissiveIntensity=.24),(e.name===`BathLinen`||e.name===`BathDye`)&&(e.side=2),e.name===`BathWax`&&(e.emissive.set(0xff912b),e.emissiveIntensity=.69,e.emissiveMap=e.map),e.name!==`BathFire`&&V(e),e.name===`BathFire`&&(e.emissive.set(0xff9d42),e.emissiveIntensity=6.9,e.emissiveMap=t.flax)}function U(e,t,n=64){return new u(e,t,9,n,R)}function W(e){let{group:n,blocks:r,put:i,prefab:a,slab:o,shadow:s,mapped:c,box:l,cyl:u,orb:d,brass:f,r:p,mobile:m,tex:h}=e,_=c(`old_sandstone_02`,0xffe8c3),y=c(`white_sandstone_bricks_03`,0xe8c799),b=c(`antique`,0xe3a557),S=c(`marble_mosaic_tiles`,2446187),C=c(`marble_mosaic_tiles`,2588281),w=c(`marble_cliff_02`,8549996),D=c(`monastery_stone_floor`,0xffebce),O=c(`metal_plate`,4600625);b.metalness=.64,b.roughness=.29,D.roughness=.41,S.roughness=.36;let k={bathTime:{value:0},bathRipples:{value:h.ripples}};for(let e of[_,S,C,D])V(e,k);for(let e of[y,b])V(e);let A=new Map;function j(e,t,n,r,a,o,s,c=0,l=2.6,u=!0,d=0xffffff){let f=[a,o,s,l].join(`,`);if(!A.has(f)){let e=new T(a,o,s);v(e,l),A.set(f,e)}i(A.get(f),e,t,n,r,1,1,1,c,0,0,d,u)}let M=(e,t,n,r=.83)=>a(`BathLantern`,e,t,n,0,r),N=()=>new t().setScalar(p(.68,1.08)),P=new E,F=(t,n,r,a)=>i(P,e.shade,t,n+.002,r,a,a,1,0,0,-R/2,0xffffff,!1),z={...e,contact:F,beam:j,stone:_,brick:y,gold:b,tile:S,azure:C,rock:w,floor:D,iron:O,lamp:M,tone:N};J(z),X(z),Z(z),Q(z);let B=new x(1,1,1,1),H=L(z,B),U=[];function W(e,t,r,i,a,o=0xffbd71){let s=new g(o,i,a,1.81);s.position.set(e,t,r),n.add(s),U.push([s,i])}W(-10.51,2.95,6.1,44,10),W(10.43,2.24,-3.3,36,9.7),W(0,4.35,-14.2,56,10,8448767),m||(W(10,2.1,12,39,9),W(-9.85,3.54,-8.86,49,10),W(3.41,7.23,-18,57,9));let G=(e,t,n=[],r=!1)=>{for(let[t,[n,r]]of U.entries())n.intensity=r*(1+.023*Math.sin(e*5.19+t)+.017*Math.cos(e*7.13-t));k.bathTime.value=e,H(e,I(n),r)};return G.pressure=B,G}function G(e,t){let n=e%2?R:0;return[...[[[-1.063,.91],[-.654,1.08],[-.272,.73]],[[-1.024,.77],[-.508,1.122]],[[-1.09,.663],[-.738,.853],[-.344,1.031]]][e%3].map(([e,r])=>[`BathEwer`,e,R/2+t(-.175,.175)+n,r*t(.93,1.023),.42]),[`BathTowel`,.104,n,1,0],[`BathVotive`,.59,t(-.65,.65),.98,.49],[`BathLantern`,1.112,0,.78,.47]]}var K=[[[.68,-.46],[.68,.016],[.66,.079],[.612,.084],[.612,.109],[.573,.133]],[[.573,.133],[.584,.141],[.584,.156],[.556,.168]],[[.556,.168],[.543,.181],[.507,.206],[.506,.268],[.548,.302],[.556,.327]],[[.556,.327],[.593,.337],[.592,.353],[.628,.362],[.628,.378]],[[.628,.378],[.666,.401],[.678,.428],[.654,.454],[.619,.466],[0,.466]]];function q(e,t,n,r){let i=K.map(e=>new C(e.map(([e,t])=>new m(e,t)),40)),a=[t,r,n,r,t];return(t,n,r)=>i.forEach((i,o)=>e(i,a[o],t,r-.466,n))}function J({slab:e,beam:t,shadow:n,prefab:r,put:i,blocks:a,gold:o,floor:s,stone:c,tile:l,azure:u,contact:d,lamp:f,tone:p,r:m}){let h=q(i,c,l,o);e(0,0,37,45,-.46,u,2.84);for(let r of[-1,1]){e(r*13.425,0,11.15,45,0,s,3.11),e(0,r*17.9,15.7,9.2,0,s,3.11);for(let e=0;e<3;e++){let n=-.119-e*.149;t(c,r*(7.65-.39*e),n-.17,0,.397,.34,26.6-e*.78,0,1.75,!1),t(c,0,n-.17,r*(13.1-.39*e),14.92-e*.78,.34,.394,0,1.75,!1)}for(let e=0;e<20;e++)t(c,8.12*r,-.073,-12.635+e*1.33,.63,.192,1.314,0,1.86,!1,p()),t(l,8.59*r,.002,-12.635+e*1.33,.33,.017,1.317,0,.791,!1);for(let e=0;e<12;e++)t(c,(e-5.5)*1.3,-.077,r*13.55,1.285,.201,.59,0,1.56,!1,p());for(let e of[8.44,8.76,10.22])t(o,r*e,.016,0,.033,.019,26.51);for(let e of[-8.52,-1.37,8.41,13.43]){if(r>0&&e===-8.52)continue;let t=r*8.01;h(t,e,.466),f(t,.466,e,.77),n(t,e,2.76),a.push([t,e,.56,1.57])}}for(let[e,[t,i,o]]of D.entries())h(t,i,.201),r(`BathSpout`,t,.201,i,o,1.24),n(t,i,2.56),a.push([t,i,.66,2.12]);let g=[[-10.62,13,.1],[10.78,10.31,R/2],[10.66,-3.3,R/2],[-10.6,2.61,R/2],[-4.75,16.5,.21],[7.21,17.46,-.15]];for(let[e,[i,o,s]]of g.entries()){let l=e=>i+e*Math.cos(s),u=e=>o-e*Math.sin(s);for(let e of[-.84,.84])r(`BathFoot`,l(e),0,u(e),s);t(c,i,.643,o,2.6,.176,.92,s),t(c,i,.747,o,2.73,.078,1.007,s);for(let[t,n,i,a,o]of G(e,m))r(t,l(n),.786,u(n),s+i,a),o&&d(l(n),.786,u(n),o*a);for(let e of[-.854,0,.854])a.push([l(e),u(e),.55,1.37]);n(i,o,s===R/2?2.36:4.15,s===R/2?4.15:2.36)}}function Y(e,t,n,r,i){let a=e*16.86;for(let o of[t-1.24,t,t+1.24])n(`BathSeat`,a,0,o,-e*R/2),r(a,o,1.84),i.push([a,o,.501,.584])}function X({contact:e,beam:t,put:n,prefab:r,shadow:i,blocks:o,tex:c,stone:l,brick:u,gold:d,tile:f,azure:p,lamp:m,box:h,brass:g,mobile:_}){let[y,b]=[.5,0].map(e=>{let t=new S(5.59,_?64:112,0,R),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setY(t,e+.002+(n.getY(t)-.5)*.996);return t}),x=new w({name:`Lunettes`,map:c.lunettes,bumpMap:_?null:c.lunettes,bumpScale:.0018,roughness:.52,metalness:.1});x.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      float gilt=smoothstep(.12,.48,diffuseColor.r-diffuseColor.b);
      roughnessFactor=mix(roughnessFactor,.28,gilt);
      metalnessFactor=mix(metalnessFactor,.52,gilt);
      totalEmissiveRadiance+=diffuseColor.rgb*(.18+.09*gilt);
    `)};let C=f.clone();C.color.set(3373204),C.roughness=.29,C.metalness=.16,V(C);let T=new a;T.moveTo(-2.218,0),T.lineTo(2.218,0),T.absarc(0,2.42,2.218,0,R,!1),T.closePath();let E=new s(T,32);v(E,1.37);let D=U(5.79,.188),O=U(5.55,.059);for(let a of[-1,1]){let s=-a*R/2;t(u,a*18.72,7.5,0,.8,15.6,46),t(f,a*14.19,10.46,0,.74,8.31,44),t(p,a*18.11,.135,0,.44,.28,44),t(d,a*18.11,.59,0,.434,.113,44),t(p,a*18.11,1.95,0,.43,2.6,44),t(l,a*15.51,6.23,6,5.98,.44,32),t(u,a*16.72,3.12,-15.99,3.01,6.32,12.42),t(f,a*14.19,7.14,-15.99,.74,2.1,12.42);for(let e of[15.57,16.98,18.16])o.push([a*e,-10.67,.982,6.42]);for(let e of[-19.92,-16.05,-12.18])r(`BathArcade`,a*14.69,2.15,e,s,.641),m(a*14.01,3.13,e,1.13),t(l,a*14.45,3.06,e,1.01,.22,.71);for(let e of[-18.76,-13.21,17.92]){r(`Sentinel`,a*11.39,8.49,e,-a*R/2,1.63);for(let n of[5.06,5.34,5.61,5.86,6.14]){let r=1.86+(n-5.06)*2.11;t(l,a*(15.03-r*.5),n,e,r,.299,1.47)}t(u,a*15.25,3.18,e,1.01,6.36,1.31),e>0&&o.push([a*15.22,e,.782,6.36]);for(let[n,r]of[[6.37,1.9],[6.58,1.62],[6.81,1.76]])t(l,a*12.89,n,e,4.33,.217,r);m(a*11.07,6.92,e+.65,.75)}for(let c=-3;c<=3;c++){let f=c*6;if(c<-1)continue;c===-1?(r(`BathArcade`,a*13.44,0,-5.22,s,.74),t(u,a*13.44,5.51,-5.22,1.08,1.69,4.44),o.push([a*13.4,-7.21,.68,6.45])):r(`BathArcade`,a*13.44,0,f,s);let _=c%2!=0,v=a*17.47;if(t(u,a*17.985,2.77,f,.81,5.54,5.91),n(E,_?p:C,v,0,f,1,1,1,s),r(`BathNiche`,v,0,f,s),!_)Y(a,f,r,i,o);else{r(`BathFan`,a*17.414,1.34,f,s,.426),r(`BathLedge`,v,0,f,s);let t=c===1?-a:a;for(let[n,i]of[[-1.42,.88],[-.96,.625],[1.42,.815]])r(`BathEwer`,a*17.134,1.34,f+n*t,s,i),e(a*17.134,1.34,f+n*t,.397*i);r(`BathVotive`,a*17.134,1.34,f,s,.84),e(a*17.134,1.34,f,.427)}for(let e=-4;e<=4;e++)o.push([a*(_?17.32:17.915),f+e*.525,.471,_?1.34:2.6]);for(let e of[-1,1])o.push([a*17.5,f+e*2.466,.44,2.42]);if(m(a*16.22,2.91,f,1.08),n(h,g,a*16.22,5.117,f,.029,1.899,.029),c!==3){r(`BathCapital`,a*13.03,0,f+3,s,1),i(a*13.16,f+3,2.82),o.push([a*13.33,f+3,.83,6.48]),t(l,a*12.69,2.24,f+3,1,.26,.88),m(a*12.42,2.36,f+3,.899);for(let e of[.23,.37,.52])t(e===.37?d:l,a*13.31,e,f+3,1.87,.13,1.46)}}for(let e of[-12,0,12]){n(D,l,a*13.219,6.64,e,1,1,1,s),n(O,d,a*13.094,6.64,e,1,1,1,s),n(e===0?b:y,x,a*13.61,6.83,e,1,.965,1,s);for(let n of[6.61,6.84])t(d,a*13.31,n,e,.48,.116,11.78);for(let n of[-1,1]){if(n<0&&e!==-12)continue;let r=e+n*6;t(l,a*13.091,9.76,r,.88,6.63,.69);for(let e of[6.79,7.05,11.83,12.36])t(d,a*13.091,e,r,1.16,.144,.92)}}t(f,0,8.19,a*22.48,38,16.96,.79);for(let e=-2;e<=2;e++){let n=e*6,i=a*21.59;if((a>0||Math.abs(e)>1)&&r(`BathArcade`,n,0,i,a<0?0:R),a>0){t(l,n,2.026,i-.02,1.08,.168,1.79),t(d,n,1.91,i+.09,.88,.081,1.5);for(let e=0;e<4;e++)t(l,n,1.77-.17*e,i+.16+.127*e,.764-.085*e,.19,1.36-.245*e);m(n,2.11,i-.537)}}let c=a<0?0:R,_=a<0?1.48:1.39;n(a<0?y:b,x,0,6.37,a*21.89,_,.933*_,_,c),n(D,l,0,6.37,a*21.48,_,.933*_,_,c),n(O,d,0,6.37,a*21.25,_,.933*_,_,c);for(let e of[-10.45,-8.95,8.95,10.45]){let r=a*21.43;n(h,l,e,9.549,r,.619,8.928,.638);for(let n of[5.82,6.44,12.33,13.11])t(d,e,n,r,1.03,.22,1.28)}}}function Z({beam:t,put:r,prefab:s,shadow:l,blocks:u,stone:d,brick:p,gold:m,tile:h,cyl:g,orb:_,iron:y,lamp:b,box:x,brass:C,mobile:w}){t(d,0,P-.184,-19.05,11.44,.367,5.83);for(let e of[-4,0,4]){if(s(`BathArcade`,e,1.02,-16.68,0,2/3),t(p,e,.521,-16.68,4,1.043,.72),t(p,e,2.4,-17.16,4,4.81,.18),s(`BathFan`,e,1.38,-17.017,0,.294),b(e,1.084,-16.33,.84),t(d,e,1.016,-16.27,2.84,.136,.93),e)for(let t of[-.91,.73])s(`BathEwer`,e+t,1.084,-16.29,t,1.27);for(let t of[-1,0,1])u.push([e+t*1.28,-16.68,.74,5.39])}for(let e of[4.95,5.18])t(e>5?d:m,0,e,-16.42,11.83,.123,.85);for(let l of[-1,1]){let y=+(l>0),x=R/64,C=x*.5,w=new a;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=j+e*1.54,r=t*n*Math.tan(C);e===-1&&t===-1?w.moveTo(n,r):w.lineTo(n,r)}let T=new n(w,{depth:.125,bevelSize:.014,bevelThickness:.017,bevelSegments:2});T.rotateX(-R/2),v(T,1.76);let E=new n(w,{depth:.255,bevelEnabled:!1});E.rotateX(-R/2),v(E,2.38);let[D,,k]=O(y,0,0);for(let e=1;e<=32;e++){let t=l>0?(e-.5)*x:R-(e-.5)*x,n=P*e/32;if(r(T,d,D,n-.142,k,1,1,1,t),r(E,d,D,n-.312,k,1,1,1,t),e%4==2){let[t,,r]=O(y,(e-.5)/32);u.push([t,r,1.54,n+.92])}}let A=p.clone();A.side=2;for(let e of[-1.535,1.535]){let t=[],n=[],a=[];for(let r=0;r<=32;r++){let[i,o,s]=O(y,r/32,j+e),c=Math.max(.012,o-.086),l=r*2;t.push(i,-.033,s,i,c,s);let u=r*x*(j+e)/2.21;n.push(u,0,u,c/2.21),r&&a.push(l-2,l-1,l,l-1,l+1,l)}let s=new i;s.setAttribute(`position`,new o(t,3)),s.setAttribute(`uv`,new o(n,2)),s.setIndex(a),s.computeVertexNormals(),r(s,A,0,0,0)}for(let e of[.38,.641,.88]){let[n,,i]=O(y,e,j-1.59),a=-l*(1-e)*R/2,o=e<.42?.212:e<.77?.321:.344,c=e=>n+e*Math.sin(a),f=e=>i+e*Math.cos(a);t(h,c(.013),o*1.53,f(.013),o*4.33,o*3.06,.12,a),r(new S(o*2.12,26,0,R),h,c(.069),o*3.06,f(.069),1,1,1,a),s(`BathArcade`,n,0,i,a,o),t(d,c(.23),.31,f(.23),o*5.36,.62,.51,a),b(c(.339),.62,f(.339),e<.42?.43:.84),e>.42&&s(`BathEwer`,c(.36)+.33*Math.cos(a),.62,f(.36)-.33*Math.sin(a),a,.88),u.push([n,i,.514,2.45])}for(let n of[-1.46,1.46]){let i=[];for(let a=0;a<=32;a++){let[o,s,c]=O(y,a/32,j+n);r(g,d,o,s+.467,c,.079,.987,.079);for(let e of[.23,.76])r(_,d,o,s+e,c,.126,.159,.126);a%8==0&&(t(d,o,s+.54,c,.344,1.09,.344),r(g,m,o,s+1.106,c,.241,.077,.241),n<0&&b(o,s+1.13,c,.66)),i.push(new e(o,s+.986,c))}let a=new f(i);for(let[e,t,n]of[[d,.123,0],[m,.059,.11],[d,.099,-.78]])r(new c(a,48,t,8),e,0,n,0)}for(let e of[1.73,3.54,5.28])t(d,l*e,P+.497,-16.44,.33,1.03,.39),r(g,m,l*e,P+1.04,-16.44,.245,.07,.245),b(l*e,P+1.08,-16.44,.799);for(let e=0;e<11;e++){let t=l*(1.85+e*.316);r(g,d,t,P+.472,-16.44,.065,.981,.065),r(_,d,t,P+.54,-16.44,.12,.19,.12)}t(d,l*3.46,P+.982,-16.44,3.65,.163,.311),t(h,l*3.46,P+.142,-16.44,3.65,.28,.311);for(let e of[1.501,1.64])t(m,l*e,P+.203,-16.12,.139,.41,.83);for(let e of[1.73,5.15])t(d,l*e,P+.655,-20.88,.716,1.31,1.12),t(m,l*e,P+1.317,-20.88,.758,.09,1.14),b(l*e,P+1.366,-20.85,.67);for(let e of[1.89,4.89])t(d,l*e,P+1.41,-21.59,.362,2.89,.59)}t(d,0,P+.101,-16.1,3.18,.198,1.05);for(let e of[-3.44,0,3.44]){r(U(1.33,.17),d,e,P+1.62,-21.45),r(U(1.13,.061),m,e,P+1.62,-21.31);for(let n of[-1,1])t(d,e+n*1.33,P+.81,-21.45,.31,1.62,.49);t(y,e,P+1.13,-21.63,2.38,1.94,.37),r(new S(1.33,48,0,R),h,e,P+1.62,-21.56);for(let n=-6;n<=6;n++){let i=n*.171,a=1.38+Math.sqrt(1.13**2-i*i);t(m,e+i,P+.24+a/2,-21.39,.033,a,.058),n%2==0&&r(_,m,e+i,P+1.76,-21.35,.043,.082,.043)}t(d,e,P+1.41,-21.38,2.29,.214,.58),t(m,e,P+1.533,-21.32,2.13,.061,.55),t(h,e,P+.12,-20.88,2.51,.16,1.13);for(let n of[-1,1])t(d,e+n*1.169,P+.319,-20.81,.217,.59,1.183);t(d,e,P+.264,-20.234,2.55,.522,.22),t(m,e,P+.449,-20.169,2.58,.089,.147);for(let n=-7;n<=7;n++)t(y,e+n*.128,P+.245,-20.88,.065,.09,1.093)}}function Q({put:t,beam:n,stone:r,gold:i,tile:a,rock:o,orb:s,iron:l,mobile:d}){o.vertexColors=!0,o.normalScale.setScalar(.92),t(N(d),o,0,0,0);let p=(t,n)=>new c(new f(t.map(([t,n,r])=>new e(t,n,r))),d?10:17,n,d?4:6),m=z/26,h=Math.sin(m),g=Math.cos(m),_=p([[-h,.02,g],[-.098,.072,.907],[-.045,.111,.876],[0,.151,.748],[.045,.111,.876],[.098,.072,.907],[h,.02,g]],.011),v=new u(.051,.008,5,16),y=[[1,.065,14.58,r],[1.054,.035,14.35,i],[1.127,.053,14.24,r],[1.198,.025,14.22,i],[1.272,.054,14.36,a],[.963,.021,15.14,l],[.752,.012,15.59,i]].map(([e,t,n,r])=>[new u(e,t,d?6:9,104),n,r]);for(let[e,r,a]of F){for(let[n,i,o]of y)t(n,o,e,i,r,a,a,a,0,0,R/2);for(let o=0;o<52;o++){let c=z*o/52,u=Math.sin(c),d=Math.cos(c),f=a*1.127;if(t(s,i,e+f*u,14.069,r+f*d,.086,.096,.086),o%4!=0)continue;n(i,e+(a-.14)*u,14.93,r+(a-.14)*d,.163,1.21,.23,c),t(_,l,e,15.09,r,a,a,a,c+m);let p=Math.sin(c+m),h=Math.cos(c+m);t(v,i,e+a*.887*p,15.41,r+a*.887*h,a,a,a,c+m,0,R/2+.49)}}for(let e of[-1,1])for(let t of[-9.7,9.7])n(r,t,13.94,e*21.43,2.64,.52,1.13),n(i,t,13.66,e*21.43,2.77,.091,1.21)}export{H as bathMaterial,W as baths,K as courses,G as offerings,Y as thermalSeats};