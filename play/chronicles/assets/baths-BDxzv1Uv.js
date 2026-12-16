import{A as e,D as t,E as n,M as r,N as i,O as a,d as o,f as s,j as c,k as l}from"./game-ByA4geDb.js";import{A as u,At as d,F as f,Ht as p,I as m,J as h,K as g,M as _,P as v,Q as y,R as b,Ut as x,W as S,Wt as C,_t as w,cn as T,en as E,gt as D,j as O,jt as k,kt as A,lt as j,nn as M,on as N,pt as P,sn as F,xt as I,y as L}from"./meshopt_decoder.module-COQG5leU.js";var R=[[.398,.529,.957,.78],[.614,.834,1.71,1.23],[.872,.963,2.619,1.51]],z=c-1.535;function B(e,t){let[r,,i]=n(e,t,z+.294);return{x:r,z:i,base:(t<.42?.326:.47)+.048,scale:t<.42?.65:1.04}}var V=z*Math.PI/2,H=e=>Math.max(.012,r*e-.086);function U(){let e=[],t=[],n=[],r=[];function i(i){let a=-1;for(let[o,s]of i){let i=e.length/3;for(let[r,i,a,c,l,u]of[o,s])e.push(r,i,a),t.push(c,l),n.push(u,u,u);a!==-1&&r.push(a,a+1,i,i,a+1,i+1),a=i}}function a(){let i=new _;for(let[r,a]of[[`position`,e],[`uv`,t],[`color`,n]])i.setAttribute(r,new h(a,r===`uv`?2:3));return i.setIndex(r),i.computeVertexNormals(),i}return{strip:i,geometry:a}}function ee(e){let t=U(),i=U(),a=U(),o=U(),s=U(),c=e?18:32;for(let e of[0,1]){function l(t,r,i,a=t*V/2.21,o=r/2.21,s=1){let[c,,l]=n(e,t,z+i);return[c,r,l,a,o,s]}function u(e,n){let r=[e];for(let t=1;t<32;t++)t/32>e&&t/32<n&&r.push(t/32);r.push(n),t.strip(r.map(e=>[l(e,-.033,0,void 0,0,.61),l(e,H(e),0)]))}let d=0;for(let[e,n,r,f]of R){let p=e-n/V,m=e+n/V;u(d,p),d=m;let h=Array.from({length:c+1},(e,t)=>Math.PI*t/c),g=(t,i=n)=>[e-i*Math.cos(t)/V,r+i*Math.sin(t)];t.strip(h.map(e=>{let[t,n]=g(e);return[l(t,n,0),l(t,H(t),0)]}));let _=[[p,-.033,0],...h.map(e=>[...g(e),r+n*e]),[m,-.033,2*r+Math.PI*n]];i.strip(_.map(([e,t,n])=>[l(e,t,0,n*.57,0,.89),l(e,t,f,n*.57,f*.62,.32)]));let v=e>.8?.5:0;o.strip(h.map(e=>{let[t]=g(e);return[l(t,-.033,f,t*V,0,.57),l(t,r-.008,f,t*V,r,.94)]})),s.strip(h.map(e=>{let[t,n]=g(e),i=.5-.498*Math.cos(e);return[l(t,r-.008,f,i,v+.002),l(t,n,f,i,v+.002+.496*Math.sin(e))]}));let y=(e,t,i,a)=>{let[o,s]=g(e,t);return l(o,s,i,(r+e*n)*.73,a*.65+t)};for(let e=0;e<13;e++){let t=(e+.008)*Math.PI/13,r=(e+.992)*Math.PI/13,a=e===6?-.215:-.129,o=n+(e===6?.284:.203),s=[t,(t+r)*.5,r];i.strip(s.map(e=>[y(e,n,a,0),y(e,o,a,0)]));for(let e of[n,o])i.strip(s.map(t=>[y(t,e,a,0),y(t,e,.006,1)]));for(let e of[t,r])i.strip([n,o].map(t=>[y(e,t,a,0),y(e,t,0,1)]))}for(let t of[-1,1]){let a=e+t*n/V,o=e+t*(n+.203)/V;for(let e of[a,o])i.strip([-.03,r].map(t=>[l(e,t,-.132,0),l(e,t,0,.081)]));i.strip([-.03,r].map(e=>[l(a,e,-.132),l(o,e,-.132)]))}for(let e of[n+.019,n+.165]){let t=(e,t,n)=>[l(e,t,-.148,n,0),l(e,t,-.122,n,.051)],n=[[-Math.PI/2,-.01],...h.map(e=>[e,r]),[1.5*Math.PI,-.01]];for(let i of[-.018,.018])a.strip(n.map(([n,a],o)=>{let[s,l]=g(P.clamp(n,0,Math.PI),e+i);return t(s,a+l-r,o/c)}));a.strip(n.map(([t,n],i)=>[-.018,.018].map((a,o)=>{let[s,u]=g(P.clamp(t,0,Math.PI),e+a);return l(s,n+u-r,-.148,i/c,o*.051)})))}}u(d,1);let f=Array.from({length:33},(e,t)=>t/32);for(let[e,t,n,o]of[[-.086,.125,i,.113],[-.094,.25,a,.036]]){let i=(e,t,n)=>l(e,r*e-n,t);n.strip(f.map(n=>[i(n,e,t),i(n,e,t+o)]));for(let r of[t,t+o])n.strip(f.map(t=>[i(t,e,r),i(t,.025,r)]))}}return[t,i,a,o,s].map(e=>e.geometry())}function te({group:t,tex:n,mobile:o,mapped:s,r:c},u){let d={value:0},f=[],m=[3.44,-3.44,0];function h(e,r,i,a,s,c,l,u,m,h){let g=m===1,_=m===0&&e===0,v=new A(1,1,g?o?10:16:o?36:76,g?o?42:66:_?33:32),{position:y,uv:b,normal:x}=v.attributes;for(let e=0;e<y.count;e++){let t=b.getX(e)-.5,n=_?(32-33*b.getY(e))/32:1-b.getY(e),r=u*n-(l+u)*n*n;if(g){let i=2*Math.PI*t,a=u-2*(l+u)*n,o=Math.hypot(c,a),d=.5*s*Math.sqrt(Math.hypot(c,u)/o),f=Math.sin(i),p=Math.cos(i)*c/o,m=-Math.cos(i)*a/o;x.setXYZ(e,f,p,m),y.setXYZ(e,d*f,r+d*p,c*n+d*m)}else if(n<-.01)y.setXYZ(e,t*s,0,-1.03);else{let i=s*(1-.18*n+.35*n*n*n);y.setXYZ(e,t*i,r,c*n+.038*Math.sin(27*t)*n)}b.setY(e,n<-.01?-.345:Math.max(n,0))}g||v.computeVertexNormals();let S={value:m===2?0:1},C=new p({defines:g?{JET:1}:{},uniforms:{time:d,noise:{value:n.ripples},sky:{value:n.sky},strength:S,span:{value:s},rate:{value:Math.sqrt(4.905/(l+u))},trajectory:{value:new F(c,u,l+u)}},transparent:!0,depthWrite:!1,side:g?0:2,vertexShader:`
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
        }`});C.forceSinglePass=!0;let w=new D(v,C);w.position.set(e,r,i),w.rotation.y=a,t.add(w),w.name=m===0?`Curtain`:(m===1?`Spring`:`Flume`)+h,f.push({strength:S,kind:m,id:h,f:w})}h(0,r+.234,-15.58,0,2.88,2.98,r+.47,.22,0,-1),h(.045,r+.205,-15.58,0,2.41,2.57,r+.47,.16,0,-1);let g=s(`marble_cliff_02`,9565695);g.emissive.set(2919067),g.roughness=.15;let v=i.map(([e,n,i],s)=>{let l=e+Math.sin(i)*a.offset,u=n+Math.cos(i)*a.offset;h(l,a.height,u,i,.055,a.reach,a.drop,a.arc,1,s),h(m[s],r+1.58,-21.14,0,1.52,.484,1.401,.062,2,s);let d=new y;d.name=`Ice`+s,d.position.set(e,.216,n),t.add(d);let f=new b(1,1,6),p=new D(f,g);p.position.set(Math.sin(i)*.821,1.126,Math.cos(i)*.821),p.rotation.x=Math.PI,p.scale.set(.092,.741,.092),d.add(p);for(let e=0;e<(o?16:29);e++){let t=new D(f,g),n=e*2.39996,r=c(.061,.191),i=c(.26,.996);t.position.set(.49*Math.cos(n),.31*i,.49*Math.sin(n)),t.rotation.set(.41*Math.sin(n),n,-.41*Math.cos(n)),t.scale.set(r,i,r),d.add(t)}return d}),x=o?710:1800,C=Array.from({length:x},(e,t)=>{let n=Math.max(-1,t%10-7),r=c(0,6.283),i=c(.09,1),a=c(-1,1),o=c(0,1);return{id:n,power:i,lane:a,phase:o,radius:n<0&&t%37==0?-.43-.52*i:.003+.009*(1-o)**3,dx:Math.cos(r),dz:Math.sin(r)}}),w=new _,T=new O(new Float32Array(x*3),3).setUsage(S),E=new O(new Float32Array(x*4),4).setUsage(S);w.setAttribute(`position`,T),w.setAttribute(`flight`,E);let j=new k(w,new p({uniforms:{noise:{value:n.ripples},time:d},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));j.name=`Spring spray`,j.frustumCulled=!1,t.add(j);let M;return(t,n,o)=>{let s=o||M===void 0?1:1-Math.exp(-4.3*Math.max(0,t-M));M=t,d.value=t;for(let{strength:e,kind:t,id:r,f:i}of f){let a=t===0?n.fall:t===1?1-n.diverted[r]:n.diverted[r];if(e.value+=(a-e.value)*s,i.visible=e.value>.008,t===0&&(u.w=e.value),t===1){u.setComponent(r,e.value);let t=v[r];t.visible=e.value<.998,t.scale.setScalar(1-e.value)}}for(let n=0;n<x;n++){let{id:o,power:s,lane:c,phase:d,radius:f,dx:p,dz:h}=C[n],g=o<0,_=!g&&u.getComponent(o)<d,v=f<0,y,b;if(g?(y=1.58*c*Math.sqrt(u.w),b=-12.89+.224*Math.cos(n)):_?(y=m[o]+.78*c,b=-20.655):(y=l[o][0],b=l[o][1]),v){let r=(d+t*(.54+.35*s))%1,i=r*(.49+s);T.setXYZ(n,y+p*i,e+r*(.59+s)*u.w,b+.25+h*i),E.setXYZW(n,0,0,0,f*Math.sin(Math.PI*r)*Math.sqrt(u.w));continue}if(!g&&!_&&n%3==0){let e=.42+.59*((d+t*Math.sqrt(4.905/(a.drop+a.arc))/.59)%1),r=(e-.42)*(.041+.152*s),[l,m,g]=i[o],_=a.offset+e*a.reach;T.setXYZ(n,l+Math.sin(g)*_+p*r,a.height+e*(a.arc-e*(a.drop+a.arc))+c*r,m+Math.cos(g)*_+h*r),E.setXYZW(n,Math.sin(g)*a.reach,a.arc-2*(a.drop+a.arc)*e,Math.cos(g)*a.reach,f*P.smoothstep(e,.42,.55)*u.getComponent(o));continue}let x=(g?3.48:_?1.95:2.13)*s,S=(d+t*4.905/x)%1*x/4.905,w=(g?1.49:_?.54:.91)*(.31+s),D=(_?r+.281:e-.008)+S*(x-4.905*S);T.setXYZ(n,y+p*w*S,D,b+h*w*S),E.setXYZW(n,p*w,x-9.81*S,h*w,f*(g?Math.sqrt(u.w):1))}T.needsUpdate=E.needsUpdate=!0}}var W=Math.PI,G=W*2,ne={BathCedar:[`wood_table_001`,0xe8a677],BathWalnut:[`wood_table_001`,8995623],BathLead:[`metal_plate`,4994864],BathLinen:[`flax`,0xffeed6],BathDye:[`flax`,2787225],BathWax:[`flax`,0xffda8b],BathIvory:[`old_sandstone_02`,0xffe6c6],BathOcher:[`old_sandstone_02`,0xcda274],BathCasting:[`antique`,0xad6e41],BathGilding:[`antique`,0xffd68c],BathFire:[`flax`,0xffba57],BathLapis:[`marble_mosaic_tiles`,1785953],BathFeather:[`marble_mosaic_tiles`,2992535]},re=R.map(([e])=>{let{x:t,z:n,base:r,scale:i}=B(1,e);return`spill+=bathLight(vec3(${[t,r+.6*i,n].map(e=>e.toFixed(5)).join(`,`)})-folded,axis,${i.toFixed(2)},normal);`}).join(`
`),K=`
  uniform vec4 bathFlow;
  float iceAt(float x){
    if(abs(x)>8.)return 0.;
    return 1.-(x>3.?bathFlow.x:x< -3.?bathFlow.y:bathFlow.z);
  }
`;function q(e,t){t&&(e.defines={...e.defines,POOL_EDGE:1}),e.onBeforeCompile=e=>{t&&Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 bathPoint;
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
        ${K}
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
          ${re}
        }
        if(folded.x>12. && folded.y>2.7){
          float bay=clamp(floor((folded.z+16.05)/3.87+.5),-1.,1.);
          spill+=bathLight(vec3(14.01,4.78,-16.05+bay*3.87)-folded,axis,.93,normal);
        }
        outgoingLight+=diffuseColor.rgb*vec3(3.6,1.74,.64)*spill;
      }
      if(bathPoint.z>17.&&bathPoint.y<6.){
        vec3 folded=vec3(abs(bathPoint.x),bathPoint.yz);
        vec3 lamp=folded.x<9.?vec3(6.,1.95,20.919):vec3(12.,2.41,21.155);
        vec3 delta=vec3(3.,2.75,20.49)-folded;
        float spill=bathLight(lamp-folded,sign(bathPoint.x),1.21,normal);
        spill+=bathLight(delta,sign(bathPoint.x),1.62,normal);
        outgoingLight+=diffuseColor.rgb*vec3(3.2,1.56,.68)*spill;
        if(folded.x<3.6){
          delta.x*=sign(bathPoint.x);
          vec3 halfway=normalize(mat3(viewMatrix)*normalize(delta)+normalize(vViewPosition));
          float spec=pow(max(0.,dot(normal,halfway)),mix(77.,12.,roughnessFactor));
          outgoingLight+=vec3(1.,.61,.3)*spec*(.08+.39*metalnessFactor)/(1.+dot(delta,delta));
        }
        float bay=min(1.,floor(folded.x/6.+.5))*6.;
        float d=distance(folded,vec3(bay,3.83,21.14));
        outgoingLight+=diffuseColor.rgb*vec3(.46,.79,.92)*(1.-smoothstep(.7,3.98,d));
        // Light passing through a fanlight projects its curved leading
        // down and across the wet stone. Fade as it leaves the south aisle.
        #ifdef POOL_EDGE
        if(folded.y<.15){
          float travel=21.94-folded.z;
          vec2 uv=vec2(bathPoint.x+.34*travel,bathPoint.y+1.26*travel-3.21);
          float source=6.*clamp(floor(uv.x/6.+.5),-1.,1.);
          uv.x-=source;
          float r=length(uv);
          float angle=atan(uv.y,uv.x+.0001);
          float slit=abs(sin(13.*angle));
          float arch=smoothstep(.03,.21,uv.y)*(1.-smoothstep(1.86,2.14,r));
          vec3 hue=mix(vec3(.44,1.19,1.62),vec3(2.56,1.73,.72),smoothstep(1.5,1.77,r));
          hue=mix(hue,vec3(.39,2.21,3.34),iceAt(source));
          outgoingLight+=diffuseColor.rgb*hue*arch*(.18+.82*smoothstep(.16,.76,slit));
        }
        #endif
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
    `)}}function ie(e,t){let[n,r]=ne[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`]||null,e.color.set(r),e.normalScale.setScalar(.41),(e.name===`BathLapis`||e.name===`BathFeather`)&&(e.color.multiplyScalar(1.8),e.metalness=.23,e.roughness=.285,e.emissive.copy(e.color),e.emissiveMap=e.map,e.emissiveIntensity=.24),(e.name===`BathLinen`||e.name===`BathDye`)&&(e.side=2),e.name===`BathWax`&&(e.emissive.set(0xff912b),e.emissiveIntensity=.69,e.emissiveMap=e.map),e.name!==`BathFire`&&q(e),e.name===`BathFire`&&(e.emissive.set(0xff9d42),e.emissiveIntensity=6.9,e.emissiveMap=t.flax)}function J(e,t,n=64){return new E(e,t,9,n,W)}function ae(e){let{group:n,blocks:r,put:i,prefab:a,slab:o,shadow:s,mapped:c,box:l,cyl:f,orb:p,brass:h,r:g,mobile:_,tex:v}=e,y=c(`old_sandstone_02`,0xffe8c3),b=c(`white_sandstone_bricks_03`,0xe8c799),x=c(`antique`,0xe3a557),S=c(`marble_mosaic_tiles`,2446187),C=c(`marble_mosaic_tiles`,2588281),w=c(`marble_cliff_02`,8549996),E=c(`monastery_stone_floor`,0xffebce),D=c(`metal_plate`,4600625);x.metalness=.64,x.roughness=.29,E.roughness=.41,S.roughness=.36;let O=new T(1,1,1,1),k={bathFlow:{value:O},bathTime:{value:0},bathRipples:{value:v.ripples}};for(let e of[y,S,C,E])q(e,k);for(let e of[b,x])q(e);let j=new Map;function M(e,t,n,r,a,o,s,c=0,l=2.6,d=!0,f=0xffffff){let p=[a,o,s,l].join(`,`);if(!j.has(p)){let e=new u(a,o,s);L(e,l),j.set(p,e)}i(j.get(p),e,t,n,r,1,1,1,c,0,0,f,d)}let N=(e,t,n,r=.83)=>a(`BathLantern`,e,t,n,0,r),P=()=>new m().setScalar(g(.68,1.08)),F=new A,I=(t,n,r,a)=>i(F,e.shade,t,n+.002,r,a,a,1,0,0,-W/2,0xffffff,!1),R={...e,contact:I,beam:M,stone:y,brick:b,gold:x,tile:S,azure:C,rock:w,floor:E,iron:D,lamp:N,tone:P};se(R);let z=ce(R);$(R,k.bathFlow,z),le(R),ue(R);let B=te(R,O),V=[];function H(e,t,r,i,a,o=0xffbd71){let s=new d(o,i,a,1.81);s.position.set(e,t,r),n.add(s),V.push([s,i])}H(-10.51,2.95,6.1,44,10),H(10.43,2.24,-3.3,36,9.7),H(0,4.35,-14.2,56,10,8448767),_||(H(10,2.1,12,39,9),H(-9.85,3.54,-8.86,49,10),H(3.41,7.23,-18,57,9));let U=(e,n,r=[],i=!1)=>{for(let[t,[n,r]]of V.entries())n.intensity=r*(1+.023*Math.sin(e*5.19+t)+.017*Math.cos(e*7.13-t));k.bathTime.value=e,B(e,t(r),i)};return U.pressure=O,U}function Y(e,t){let n=e%2?W:0;return[...[[[-1.063,.91],[-.654,1.08],[-.272,.73]],[[-1.024,.77],[-.508,1.122]],[[-1.09,.663],[-.738,.853],[-.344,1.031]]][e%3].map(([e,r])=>[`BathEwer`,e,W/2+t(-.175,.175)+n,r*t(.93,1.023),.42]),[`BathTowel`,.104,n,1,0],[`BathVotive`,.59,t(-.65,.65),.98,.49],[`BathLantern`,1.112,0,.78,.47]]}var X=[[[.68,-.46],[.68,.016],[.66,.079],[.612,.084],[.612,.109],[.573,.133]],[[.573,.133],[.584,.141],[.584,.156],[.556,.168]],[[.556,.168],[.543,.181],[.507,.206],[.506,.268],[.548,.302],[.556,.327]],[[.556,.327],[.593,.337],[.592,.353],[.628,.362],[.628,.378]],[[.628,.378],[.666,.401],[.678,.428],[.654,.454],[.619,.466],[0,.466]]];function oe(e,t,n,r){let i=X.map(e=>new j(e.map(([e,t])=>new N(e,t)),40)),a=[t,r,n,r,t];return(t,n,r)=>i.forEach((i,o)=>e(i,a[o],t,r-.466,n))}function se({slab:e,beam:t,shadow:n,prefab:r,put:a,blocks:o,gold:s,floor:c,stone:l,tile:u,azure:d,contact:f,lamp:p,tone:m,r:h}){let g=oe(a,l,u,s);e(0,0,37,45,-.46,d,2.84);for(let r of[-1,1]){e(r*13.425,0,11.15,45,0,c,3.11),e(0,r*17.9,15.7,9.2,0,c,3.11);for(let e=0;e<3;e++){let n=-.119-e*.149;t(l,r*(7.65-.39*e),n-.17,0,.397,.34,26.6-e*.78,0,1.75,!1),t(l,0,n-.17,r*(13.1-.39*e),14.92-e*.78,.34,.394,0,1.75,!1)}for(let e=0;e<20;e++)t(l,8.12*r,-.073,-12.635+e*1.33,.63,.192,1.314,0,1.86,!1,m()),t(u,8.59*r,.002,-12.635+e*1.33,.33,.017,1.317,0,.791,!1);for(let e=0;e<12;e++)t(l,(e-5.5)*1.3,-.077,r*13.55,1.285,.201,.59,0,1.56,!1,m());for(let e of[8.44,8.76,10.22])t(s,r*e,.016,0,.033,.019,26.51);for(let e of[-8.52,-1.37,8.41,13.43]){if(r>0&&e===-8.52)continue;let t=r*8.01;g(t,e,.466),p(t,.466,e,.77),n(t,e,2.76),o.push([t,e,.56,1.57])}}for(let[e,[t,a,s]]of i.entries())g(t,a,.201),r(`BathSpout`,t,.201,a,s,1.24),n(t,a,2.56),o.push([t,a,.66,2.12]);let _=[[-10.62,13,.1],[10.78,10.31,W/2],[10.66,-3.3,W/2],[-10.6,2.61,W/2],[-4.75,16.5,.21],[7.21,17.46,-.15]];for(let[e,[i,a,s]]of _.entries()){let c=e=>i+e*Math.cos(s),u=e=>a-e*Math.sin(s);for(let e of[-.84,.84])r(`BathFoot`,c(e),0,u(e),s);t(l,i,.643,a,2.6,.176,.92,s),t(l,i,.747,a,2.73,.078,1.007,s);for(let[t,n,i,a,o]of Y(e,h))r(t,c(n),.786,u(n),s+i,a),o&&f(c(n),.786,u(n),o*a);for(let e of[-.854,0,.854])o.push([c(e),u(e),.55,1.37]);n(i,a,s===W/2?2.36:4.15,s===W/2?4.15:2.36)}}function Z(e,t,n,r,i){let a=e*16.86;for(let o of[t-1.24,t,t+1.24])n(`BathSeat`,a,0,o,-e*W/2),r(a,o,1.84),i.push([a,o,.501,.584])}var Q={x:11.31,scale:1.41,top:6.92,depth:2.46,edge:10.41};function ce({contact:e,beam:t,put:n,prefab:r,shadow:i,blocks:a,tex:o,stone:s,brick:c,gold:l,tile:u,azure:d,lamp:p,box:m,brass:h,mobile:g}){let[_,v]=[.5,0].map(e=>{let t=new f(5.59,g?64:112,0,W),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setY(t,e+.002+(n.getY(t)-.5)*.996);return t}),y=new I({name:`Lunettes`,map:o.lunettes,bumpMap:g?null:o.lunettes,bumpScale:.0018,roughness:.52,metalness:.1});y.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      float gilt=smoothstep(.12,.48,diffuseColor.r-diffuseColor.b);
      roughnessFactor=mix(roughnessFactor,.28,gilt);
      metalnessFactor=mix(metalnessFactor,.52,gilt);
      totalEmissiveRadiance+=diffuseColor.rgb*(.18+.09*gilt);
    `)};let b=u.clone();b.color.set(3373204),b.roughness=.29,b.metalness=.16,q(b);let S=new x;S.moveTo(-2.218,0),S.lineTo(2.218,0),S.absarc(0,2.42,2.218,0,W,!1),S.closePath();let w=new C(S,32);L(w,1.37);let T=J(5.79,.188),E=J(5.55,.059);for(let o of[-1,1]){let f=-o*W/2;t(c,o*18.72,7.5,0,.8,15.6,46),t(u,o*14.19,10.46,0,.74,8.31,44),t(d,o*18.11,.135,0,.44,.28,44),t(l,o*18.11,.59,0,.434,.113,44),t(d,o*18.11,1.95,0,.43,2.6,44),t(s,o*15.51,6.23,0,5.98,.44,44.11),t(s,o*13.39,6.452,0,2.426,.154,44.05),t(l,o*12.461,6.32,0,.427,.088,44.07),t(s,o*12.698,6.184,0,.633,.18,44.03),t(c,o*16.72,3.12,-15.99,3.01,6.32,12.42),t(c,o*14.43,1.08,-15.99,1.72,2.19,12.42),t(l,o*14.197,2.143,-15.99,1.363,.106,12.44);for(let e of[15.57,16.98,18.16])a.push([o*e,-10.67,.982,6.42]);for(let e of[-19.92,-16.05,-12.18]){r(`BathArcade`,o*14.69,2.15,e,f,.641),p(o*14.01,4.16,e,1.03);for(let n=0;n<4;n++){let r=1.67-.28*n;t(n===1?l:s,o*(15.39-r/2),4.07-.18*n,e,r,.18,.77-.104*n)}}for(let e of[-18.76,-13.21,17.92]){let{x:n,top:i,scale:a,depth:u,edge:d}=Q;r(`Sentinel`,o*n,i+1.208*a-.002,e,f,a);for(let n of[5.06,5.34,5.61,5.86,6.14]){if(e>0&&n<5.6)continue;let r=e>0?13.39:15.03,i=e>0?1.18+(n-5.61)*2.54:1.86+(n-5.06)*2.11;t(s,o*(r-i*.5),n,e,i,.299,1.47)}e<0&&t(c,o*15.25,3.18,e,1.01,6.36,1.31);for(let[n,r]of[2.26,2.18,u].entries()){let a=15.03-d-[.13,.061,0][n];t(n===1?l:s,o*(15.03-a/2),i-.22*(2.5-n),e,a,.22,r)}p(o*10.78,i,e+.38,.75)}for(let u=-3;u<=3;u++){let g=u*6;if(u<-1)continue;u===-1?(r(`BathArcade`,o*13.44,0,-5.22,f,.74),t(c,o*13.44,5.51,-5.22,1.08,1.69,4.44),a.push([o*13.4,-7.21,.68,6.45])):r(`BathArcade`,o*13.44,0,g,f);let _=u%2!=0,v=o*17.47;if(t(c,o*17.985,2.77,g,.81,5.54,5.91),n(w,_?d:b,v,0,g,1,1,1,f),r(`BathNiche`,v,0,g,f),!_)Z(o,g,r,i,a);else{r(`BathFan`,o*17.414,1.34,g,f,.426),r(`BathLedge`,v,0,g,f);let t=u===1?-o:o;for(let[n,i]of[[-1.42,.88],[-.96,.625],[1.42,.815]])r(`BathEwer`,o*17.134,1.34,g+n*t,f,i),e(o*17.134,1.34,g+n*t,.397*i);r(`BathVotive`,o*17.134,1.34,g,f,.84),e(o*17.134,1.34,g,.427)}for(let e=-4;e<=4;e++)a.push([o*(_?17.32:17.915),g+e*.525,.471,_?1.34:2.6]);for(let e of[-1,1])a.push([o*17.5,g+e*2.466,.44,2.42]);if(p(o*16.22,2.91,g,1.08),n(m,h,o*16.22,5.117,g,.029,1.899,.029),u!==3){r(`BathCapital`,o*13.03,0,g+3,f,1),i(o*13.16,g+3,2.82),a.push([o*13.33,g+3,.83,6.48]),t(s,o*12.69,2.24,g+3,1.16,.26,.88),p(o*12.42,2.37,g+3,.899);for(let e of[.23,.37,.52])t(e===.37?l:s,o*13.31,e,g+3,1.87,.13,1.46)}}for(let e of[-12,0,12]){n(T,s,o*13.219,6.64,e,1,1,1,f),n(E,l,o*13.094,6.64,e,1,1,1,f),n(e===0?v:_,y,o*13.61,6.83,e,1,.965,1,f);for(let n of[6.61,6.84])t(l,o*13.31,n,e,.48,.116,11.78);for(let n of[-1,1]){if(n<0&&e!==-12)continue;let i=e+n*6;t(s,o*13.615,9.76,i,.629,6.62,.616),r(`BathPalm`,o*13.02,6.529,i,f),t(s,o*13.16,13.139,i,1.56,.337,1.364)}}t(u,0,8.19,o*22.48,38,16.96,.79);for(let e=-2;e<=2;e++){let t=e*6,n=o*21.59;(o>0||Math.abs(e)>1)&&r(`BathArcade`,t,0,n,o<0?0:W)}let g=o<0?0:W,x=o<0?1.48:1.39;n(o<0?_:v,y,0,6.37,o*21.89,x,.933*x,x,g),n(T,s,0,6.37,o*21.48,x,.933*x,x,g),n(E,l,0,6.37,o*21.25,x,.933*x,x,g);for(let e of[-1,1])o<0&&t(c,e*9.7,3.12,o*21.66,2.71,6.24,.64),t(s,e*9.7,6.295,o*21.54,2.92,.11,1.56);for(let e of[-10.45,-8.95,8.95,10.45]){let n=o*21.43;t(s,e,6.649,n,1.218,.599,1.306),r(`BathPalm`,e,6.945,n,g,1.032),t(l,e,13.634,n,1.22,.095,1.29)}}return{pair:_,fan:v,enamel:y}}function $({beam:e,put:t,prefab:n,shadow:r,blocks:i,tex:a,stone:o,gold:s,tile:c,azure:l,lamp:u,mobile:d},p,{pair:m,fan:h,enamel:g}){let _=new f(2.104,d?52:104,0,W);L(_,1.56);let v=new w({map:a.marble_mosaic_tiles});v.name=`Spring fanlights`,v.onBeforeCompile=e=>{e.uniforms.bathFlow=p,e.vertexShader=`varying float bay;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      bay=instanceMatrix[3].x;
    `),e.fragmentShader=`varying float bay;
`+K+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 p=vMapUv*1.56;
      float r=length(p);
      float a=atan(p.y,p.x+.0001);
      float petal=cos(a*13.);
      float eye=length(vec2(petal*.26,r-1.31));
      vec3 lake=mix(vec3(.029,.263,.35),vec3(.29,1.07,1.16),petal*petal);
      vec3 colour=mix(lake,vec3(2.44,1.41,.4),1.-smoothstep(.097,.154,eye));
      if(r>1.61)colour=r>1.85?vec3(.062,.36,.48):vec3(2.24,1.37,.51);
      if(r<.355)colour=vec3(3.1,1.62,.37);
      float iced=iceAt(bay);
      vec3 crystal=mix(vec3(.087,.92,1.66),vec3(1.63,3.8,4.35),petal*petal);
      if(r<.355||eye<.118)crystal=vec3(5.,6.,6.5);
      colour=mix(colour,crystal,iced);
      diffuseColor.rgb*=colour*(.66+.85*sin(a))*(1.-.55*smoothstep(1.86,2.1,r));
    `)};let y=J(2.061,.059),b=J(1.957,.021);for(let a of[-6,0,6]){t(_,v,a,3.21,21.944,1,1,1,W,0,0,0xffffff,!1),n(`BathSunburst`,a,3.21,21.86,W),t(y,o,a,3.21,21.69),t(b,s,a,3.21,21.66),e(o,a,3.119,21.726,4.35,.17,.62),e(s,a,3.19,21.394,4.38,.043,.082);for(let t of[-1,1]){let n=a+t*1.958;e(o,n,1.518,21.713,.448,3.036,.6),e(s,a+t*1.756,1.54,21.385,.057,3.01,.116);for(let t of[.147,2.928])e(o,n,t,21.66,.47,.216,.714),e(s,n,t+(t>1?-.115:.115),21.65,.46,.033,.668)}if(a)e(c,a,1.51,21.992,3.49,3.021,.096),e(l,a,.537,21.805,3.46,1.074,.34),e(o,a,.183,21.741,3.5,.366,.592),e(s,a,1.041,21.611,3.47,.057,.073),e(o,a,1.112,21.731,3.502,.108,.389),t(a<0?m:h,g,a,1.223,21.912,.298,.298,.298,W),t(y,s,a,1.223,21.878,.814,.814,.814),t(b,s,a,1.223,21.866,.824,.824,.824),n(`BathFoot`,a,0,20.919,W,1.81),e(o,a,1.092,20.919,1.125,.175,1.32),e(s,a,1.2045,20.919,1.154,.05,1.34),e(o,a,1.287,20.919,1.211,.115,1.4),u(a,1.3445,20.919,1.046),i.push([a,20.919,.791,2.7]),r(a,20.919,2.4);else{n(`BathDoors`,0,.037,21.894,W,.955);for(let t of[-1,1])e(s,t*1.704,1.543,21.847,.06,2.982,.24);e(s,0,3.024,21.89,3.348,.02,.17),e(o,0,.026,21.584,3.49,.052,.748),e(s,0,.042,21.223,3.42,.022,.032)}r(a,21.65,5.75,2.42)}for(let r of[-1,1]){let a=r*12;e(l,a,1.088,22.004,4.542,2.176,.147),n(`BathNiche`,a,0,21.956,W,.897),t(_,v,a,2.176,21.913,.934,.934,.934,W,0,0,0xffffff,!1),n(`BathSunburst`,a,2.176,21.817,W,.919);let c=r*3;e(o,c,2.105,20.657,.736,.178,.883),e(s,c,1.99,20.705,.641,.067,.808);for(let t=0;t<3;t++)e(o,c,1.864-t*.162,20.817+t*.091,.591-.115*t,.176,.613-.169*t);u(c,2.194,20.49,.914),i.push([c,20.714,.53,3.4])}for(let t of[-12,12]){e(o,t,1.8299999999999998,21.419,1.048,.156,1.378),e(s,t,1.7309999999999999,21.51,.971,.042,1.212);for(let n=0;n<4;n++)e(o,t,1.641-.144*n,21.532+.109*n,.816-.127*n,.149,1.132-.217*n);u(t,1.908,21.155,.869),i.push([t,21.194,.638,3.028])}for(let e of[-15,-9,-3,3,9,15])Math.abs(e)!==3&&n(`BathCapital`,e,0,21.09,W),i.push([e,21.36,.86,5.8])}function le({beam:e,put:t,prefab:i,blocks:a,stone:o,brick:s,gold:l,tile:u,cyl:d,lamp:p,mobile:m,tex:y,orb:b,iron:S}){let C=[s,o,l,u].map(e=>{let t=e.clone();return t.side=2,t.vertexColors=!0,q(t),t}),w=C[3];w.color.set(5414570),w.emissive.copy(w.color),w.emissiveMap=w.map,w.emissiveIntensity=.61;let T=new I({map:y.lunettes,emissiveMap:y.lunettes,emissive:0xffe6be,emissiveIntensity:.46,roughness:.48,side:2});q(T),C.push(T),ee(m).forEach((e,n)=>t(e,C[n],0,0,0)),e(o,0,r-.184,-19.05,11.44,.367,5.83);for(let t of[-4,0,4]){if(i(`BathArcade`,t,1.02,-16.68,0,2/3),e(s,t,.521,-16.68,4,1.043,.72),i(`BathApse`,t,0,-16.68),p(t,2.582,-17.477,1.08),e(l,t,4.255,-17.477,.024,.771,.024),i(`BathVotive`,t,1.084,-16.455,1.34),e(o,t,1.016,-16.27,2.84,.136,.93),t)for(let e of[-.91,.73])i(`BathEwer`,t+e,1.084,-16.29,e,1.27);for(let e of[-1,0,1])a.push([t+e*1.28,-16.68,.74,5.39])}for(let t of[4.95,5.18])e(t>5?o:l,0,t,-16.42,11.83,.123,.85);for(let f of[-1,1]){let m=+(f>0),y=W/64,b=y*.5,S=new x;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=c+e*1.54,r=t*n*Math.tan(b);e===-1&&t===-1?S.moveTo(n,r):S.lineTo(n,r)}let C=new g(S,{depth:.125,bevelSize:.014,bevelThickness:.017,bevelSegments:2});C.rotateX(-W/2),L(C,1.76);let w=new g(S,{depth:.255,bevelEnabled:!1});w.rotateX(-W/2),L(w,2.38);let[T,,E]=n(m,0,0);for(let e=1;e<=32;e++){let i=f>0?(e-.5)*y:W-(e-.5)*y,s=r*e/32;if(t(C,o,T,s-.142,E,1,1,1,i),t(w,o,T,s-.312,E,1,1,1,i),e%4==2){let[t,,r]=n(m,(e-.5)/32);a.push([t,r,1.54,s+.92])}}{let e=s.clone();e.side=2;let r=[],i=[],a=[];for(let e=0;e<=32;e++){let[t,o,s]=n(m,e/32,c+1.535),l=Math.max(.012,o-.086),u=e*2;r.push(t,-.033,s,t,l,s);let d=e*y*(c+1.535)/2.21;i.push(d,0,d,l/2.21),e&&a.push(u-2,u-1,u,u-1,u+1,u)}let o=new _;o.setAttribute(`position`,new h(r,3)),o.setAttribute(`uv`,new h(i,2)),o.setIndex(a),o.computeVertexNormals(),t(o,e,0,0,0)}for(let[t,r,s]of R){let[c,,u]=n(m,t,z),d=-f*(1-t)*W/2,h=e=>c+e*Math.sin(d),g=e=>u+e*Math.cos(d),{x:_,z:v,base:y,scale:b}=B(m,t),x=y-.048;if(e(o,h(-.223),x/2,g(-.223),2*r+.06,x,1.124,d),e(l,h(-.22),x+.024,g(-.22),2*r+.126,.048,1.168,d),p(_,y,v,b),t>.42){let e=(m?1:-1)*r*.69;i(`BathEwer`,h(-.041)+e*Math.cos(d),x+.048,g(-.041)-e*Math.sin(d),d,.945),i(`BathVotive`,h(-.108)-e*Math.cos(d),x+.048,g(-.108)+e*Math.sin(d),d,.84)}for(let i of[-1,1]){let[a,,c]=n(m,t+i*r/(z*W/2),z);e(o,a,s,c,.411,.113,.52,d)}a.push([c,u,.514,2.45])}for(let r of[-1.46,1.46]){let a=[];for(let s=0;s<=32;s++){let[u,f,h]=n(m,s/32,c+r);s%8!=0&&i(`BathSpindle`,u,f,h),s%8==0&&(e(o,u,f+.54,h,.344,1.09,.344),t(d,l,u,f+1.106,h,.241,.077,.241),r<0&&p(u,f+1.13,h,.66)),a.push(new F(u,f+.986,h))}let s=new v(a);for(let[e,n,r]of[[o,.123,0],[l,.059,.11],[o,.099,-.78]])t(new M(s,48,n,8),e,0,r,0)}for(let n of[1.73,3.54,5.28])e(o,f*n,r+.497,-16.44,.33,1.03,.39),t(d,l,f*n,r+1.04,-16.44,.245,.07,.245),p(f*n,r+1.08,-16.44,.799);for(let e=0;e<11;e++){let t=f*(1.85+e*.316);e!==5&&i(`BathSpindle`,t,r,-16.44)}e(o,f*3.46,r+.982,-16.44,3.65,.163,.311),e(u,f*3.46,r+.142,-16.44,3.65,.28,.311);for(let t of[1.501,1.64])e(l,f*t,r+.203,-16.12,.139,.41,.83);for(let t of[1.73,5.15])e(o,f*t,r+.655,-20.88,.716,1.31,1.12),e(l,f*t,r+1.317,-20.88,.758,.09,1.14),p(f*t,r+1.366,-20.85,.67);for(let t of[1.89,4.89])e(o,f*t,r+1.41,-21.59,.362,2.89,.59)}e(o,0,r+.101,-16.1,3.18,.198,1.05);for(let n of[-3.44,0,3.44]){t(J(1.33,.17),o,n,r+1.62,-21.45),t(J(1.13,.061),l,n,r+1.62,-21.31);for(let t of[-1,1])e(o,n+t*1.33,r+.81,-21.45,.31,1.62,.49);e(S,n,r+1.13,-21.63,2.38,1.94,.37),t(new f(1.33,48,0,W),u,n,r+1.62,-21.56);for(let i=-6;i<=6;i++){let a=i*.171,o=1.38+Math.sqrt(1.13**2-a*a);e(l,n+a,r+.24+o/2,-21.39,.033,o,.058),i%2==0&&t(b,l,n+a,r+1.76,-21.35,.043,.082,.043)}e(o,n,r+1.41,-21.38,2.29,.214,.58),e(l,n,r+1.533,-21.32,2.13,.061,.55),e(u,n,r+.12,-20.88,2.51,.16,1.13);for(let t of[-1,1])e(o,n+t*1.169,r+.319,-20.81,.217,.59,1.183);e(o,n,r+.264,-20.234,2.55,.522,.22),e(l,n,r+.449,-20.169,2.58,.089,.147);for(let t=-7;t<=7;t++)e(S,n+t*.128,r+.245,-20.88,.065,.09,1.093)}}function ue({put:e,beam:t,stone:n,gold:r,tile:i,rock:a,orb:c,iron:l,mobile:u}){a.vertexColors=!0,a.normalScale.setScalar(.92),e(s(u),a,0,0,0);let d=(e,t)=>new M(new v(e.map(([e,t,n])=>new F(e,t,n))),u?10:17,t,u?4:6),f=G/26,p=Math.sin(f),m=Math.cos(f),h=d([[-p,.02,m],[-.098,.072,.907],[-.045,.111,.876],[0,.151,.748],[.045,.111,.876],[.098,.072,.907],[p,.02,m]],.011),g=new E(.051,.008,5,16),_=[[1,.065,14.58,n],[1.054,.035,14.35,r],[1.127,.053,14.24,n],[1.198,.025,14.22,r],[1.272,.054,14.36,i],[.963,.021,15.14,l],[.752,.012,15.59,r]].map(([e,t,n,r])=>[new E(e,t,u?6:9,104),n,r]);for(let[n,i,a]of o){for(let[t,r,o]of _)e(t,o,n,r,i,a,a,a,0,0,W/2);for(let o=0;o<52;o++){let s=G*o/52,u=Math.sin(s),d=Math.cos(s),p=a*1.127;if(e(c,r,n+p*u,14.069,i+p*d,.086,.096,.086),o%4!=0)continue;t(r,n+(a-.14)*u,14.93,i+(a-.14)*d,.163,1.21,.23,s),e(h,l,n,15.09,i,a,a,a,s+f);let m=Math.sin(s+f),_=Math.cos(s+f);e(g,r,n+a*.887*m,15.41,i+a*.887*_,a,a,a,s+f,0,W/2+.49)}}for(let e of[-1,1])for(let i of[-9.7,9.7])t(n,i,13.94,e*21.43,2.64,.52,1.13),t(r,i,13.66,e*21.43,2.77,.091,1.21)}export{ie as bathMaterial,ae as baths,X as courses,Y as offerings,Q as sentinel,Z as thermalSeats,$ as vestibule};