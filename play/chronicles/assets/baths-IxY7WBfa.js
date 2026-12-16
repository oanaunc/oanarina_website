import{A as e,D as t,M as n,N as r,O as i,P as a,f as o,j as s,k as c,p as l}from"./game-vbEADDIH.js";import{F as u,Jt as d,Kt as f,L as p,Mt as m,N as h,Nt as g,P as _,Pt as v,R as y,V as b,Y as x,Z as S,bt as C,dn as w,fn as T,ft as E,gt as D,in as O,on as k,q as A,qt as j,tt as M,un as N,wt as P,y as F,yt as I,z as L}from"./GLTFLoader-CCbfDpd7.js";var R=[[.398,.529,.957,.78],[.614,.834,1.71,1.23],[.872,.963,2.619,1.51]],z=n-1.535;function B(e,n){let[r,,i]=t(e,n,z+.294);return{x:r,z:i,base:(n<.42?.326:.47)+.048,scale:n<.42?.65:1.04}}var V=z*Math.PI/2,H=e=>Math.max(.012,r*e-.086);function U(){let e=[],t=[],n=[],r=[];function i(i){let a=-1;for(let[o,s]of i){let i=e.length/3;for(let[r,i,a,c,l,u]of[o,s])e.push(r,i,a),t.push(c,l),n.push(u,u,u);a!==-1&&r.push(a,a+1,i,i,a+1,i+1),a=i}}function a(){let i=new u;for(let[r,a]of[[`position`,e],[`uv`,t],[`color`,n]])i.setAttribute(r,new S(a,r===`uv`?2:3));return i.setIndex(r),i.computeVertexNormals(),i}return{strip:i,geometry:a}}function ee(e){let n=U(),i=U(),a=U(),o=U(),s=U(),c=e?18:32;for(let e of[0,1]){function l(n,r,i,a=n*V/2.21,o=r/2.21,s=1){let[c,,l]=t(e,n,z+i);return[c,r,l,a,o,s]}function u(e,t){let r=[e];for(let n=1;n<32;n++)n/32>e&&n/32<t&&r.push(n/32);r.push(t),n.strip(r.map(e=>[l(e,-.033,0,void 0,0,.61),l(e,H(e),0)]))}let d=0;for(let[e,t,r,f]of R){let p=e-t/V,m=e+t/V;u(d,p),d=m;let h=Array.from({length:c+1},(e,t)=>Math.PI*t/c),g=(n,i=t)=>[e-i*Math.cos(n)/V,r+i*Math.sin(n)];n.strip(h.map(e=>{let[t,n]=g(e);return[l(t,n,0),l(t,H(t),0)]}));let _=[[p,-.033,0],...h.map(e=>[...g(e),r+t*e]),[m,-.033,2*r+Math.PI*t]];i.strip(_.map(([e,t,n])=>[l(e,t,0,n*.57,0,.89),l(e,t,f,n*.57,f*.62,.32)]));let v=e>.8?.5:0;o.strip(h.map(e=>{let[t]=g(e);return[l(t,-.033,f,t*V,0,.57),l(t,r-.008,f,t*V,r,.94)]})),s.strip(h.map(e=>{let[t,n]=g(e),i=.5-.498*Math.cos(e);return[l(t,r-.008,f,i,v+.002),l(t,n,f,i,v+.002+.496*Math.sin(e))]}));let y=(e,n,i,a)=>{let[o,s]=g(e,n);return l(o,s,i,(r+e*t)*.73,a*.65+n)};for(let e=0;e<13;e++){let n=(e+.008)*Math.PI/13,r=(e+.992)*Math.PI/13,a=e===6?-.215:-.129,o=t+(e===6?.284:.203),s=[n,(n+r)*.5,r];i.strip(s.map(e=>[y(e,t,a,0),y(e,o,a,0)]));for(let e of[t,o])i.strip(s.map(t=>[y(t,e,a,0),y(t,e,.006,1)]));for(let e of[n,r])i.strip([t,o].map(t=>[y(e,t,a,0),y(e,t,0,1)]))}for(let n of[-1,1]){let a=e+n*t/V,o=e+n*(t+.203)/V;for(let e of[a,o])i.strip([-.03,r].map(t=>[l(e,t,-.132,0),l(e,t,0,.081)]));i.strip([-.03,r].map(e=>[l(a,e,-.132),l(o,e,-.132)]))}for(let e of[t+.019,t+.165]){let t=(e,t,n)=>[l(e,t,-.148,n,0),l(e,t,-.122,n,.051)],n=[[-Math.PI/2,-.01],...h.map(e=>[e,r]),[1.5*Math.PI,-.01]];for(let i of[-.018,.018])a.strip(n.map(([n,a],o)=>{let[s,l]=g(D.clamp(n,0,Math.PI),e+i);return t(s,a+l-r,o/c)}));a.strip(n.map(([t,n],i)=>[-.018,.018].map((a,o)=>{let[s,u]=g(D.clamp(t,0,Math.PI),e+a);return l(s,n+u-r,-.148,i/c,o*.051)})))}}u(d,1);let f=Array.from({length:33},(e,t)=>t/32);for(let[e,t,n,o]of[[-.086,.125,i,.113],[-.094,.25,a,.036]]){let i=(e,t,n)=>l(e,r*e-n,t);n.strip(f.map(n=>[i(n,e,t),i(n,e,t+o)]));for(let r of[t,t+o])n.strip(f.map(t=>[i(t,e,r),i(t,.025,r)]))}}return[n,i,a,o,s].map(e=>e.geometry())}function te({group:t,tex:n,mobile:i,mapped:o,r:l},d){let p={value:0},h=[],g=[3.44,-3.44,0];function y(e,r,a,o,s,c,l,u,d,g){let _=d===1,v=d===0&&e===0,y=new m(1,1,_?i?10:16:i?36:76,_?i?42:66:v?33:32),{position:b,uv:x,normal:S}=y.attributes;for(let e=0;e<b.count;e++){let t=x.getX(e)-.5,n=v?(32-33*x.getY(e))/32:1-x.getY(e),r=u*n-(l+u)*n*n;if(_){let i=2*Math.PI*t,a=u-2*(l+u)*n,o=Math.hypot(c,a),d=.5*s*Math.sqrt(Math.hypot(c,u)/o),f=Math.sin(i),p=Math.cos(i)*c/o,m=-Math.cos(i)*a/o;S.setXYZ(e,f,p,m),b.setXYZ(e,d*f,r+d*p,c*n+d*m)}else if(n<-.01)b.setXYZ(e,t*s,0,-1.03);else{let i=s*(1-.18*n+.35*n*n*n);b.setXYZ(e,t*i,r,c*n+.038*Math.sin(27*t)*n)}x.setY(e,n<-.01?-.345:Math.max(n,0))}_||y.computeVertexNormals();let C={value:d===2?0:1},T=new f({defines:_?{JET:1}:{},uniforms:{time:p,noise:{value:n.ripples},sky:{value:n.sky},strength:C,span:{value:s},rate:{value:Math.sqrt(4.905/(l+u))},trajectory:{value:new w(c,u,l+u)}},transparent:!0,depthWrite:!1,side:_?0:2,vertexShader:`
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
        }`});T.forceSinglePass=!0;let E=new I(y,T);E.position.set(e,r,a),E.rotation.y=o,t.add(E),E.name=d===0?`Curtain`:(d===1?`Spring`:`Flume`)+g,h.push({strength:C,kind:d,id:g,f:E})}y(0,r+.234,-15.58,0,2.88,2.98,r+.47,.22,0,-1),y(.045,r+.205,-15.58,0,2.41,2.57,r+.47,.16,0,-1);let x=o(`marble_cliff_02`,9565695);x.emissive.set(2919067),x.roughness=.15;let S=a.map(([e,n,a],o)=>{let s=e+Math.sin(a)*c.offset,u=n+Math.cos(a)*c.offset;y(s,c.height,u,a,.055,c.reach,c.drop,c.arc,1,o),y(g[o],r+1.58,-21.14,0,1.52,.484,1.401,.062,2,o);let d=new M;d.name=`Ice`+o,d.position.set(e,.216,n),t.add(d);let f=new b(1,1,6),p=new I(f,x);p.position.set(Math.sin(a)*.821,1.126,Math.cos(a)*.821),p.rotation.x=Math.PI,p.scale.set(.092,.741,.092),d.add(p);for(let e=0;e<(i?16:29);e++){let t=new I(f,x),n=e*2.39996,r=l(.061,.191),i=l(.26,.996);t.position.set(.49*Math.cos(n),.31*i,.49*Math.sin(n)),t.rotation.set(.41*Math.sin(n),n,-.41*Math.cos(n)),t.scale.set(r,i,r),d.add(t)}return d}),C=i?710:1800,T=Array.from({length:C},(e,t)=>{let n=Math.max(-1,t%10-7),r=l(0,6.283),i=l(.09,1),a=l(-1,1),o=l(0,1);return{id:n,power:i,lane:a,phase:o,radius:n<0&&t%37==0?-.43-.52*i:.003+.009*(1-o)**3,dx:Math.cos(r),dz:Math.sin(r)}}),E=new u,O=new _(new Float32Array(C*3),3).setUsage(A),k=new _(new Float32Array(C*4),4).setUsage(A);E.setAttribute(`position`,O),E.setAttribute(`flight`,k);let j=new v(E,new f({uniforms:{noise:{value:n.ripples},time:p},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));j.name=`Spring spray`,j.frustumCulled=!1,t.add(j);let N;return(t,n,i)=>{let o=i||N===void 0?1:1-Math.exp(-4.3*Math.max(0,t-N));N=t,p.value=t;for(let{strength:e,kind:t,id:r,f:i}of h){let a=t===0?n.fall:t===1?1-n.diverted[r]:n.diverted[r];if(e.value+=(a-e.value)*o,i.visible=e.value>.008,t===0&&(d.w=e.value),t===1){d.setComponent(r,e.value);let t=S[r];t.visible=e.value<.998,t.scale.setScalar(1-e.value)}}for(let n=0;n<C;n++){let{id:i,power:o,lane:l,phase:u,radius:f,dx:p,dz:m}=T[n],h=i<0,_=!h&&d.getComponent(i)<u,v=f<0,y,b;if(h?(y=1.58*l*Math.sqrt(d.w),b=-12.89+.224*Math.cos(n)):_?(y=g[i]+.78*l,b=-20.655):(y=e[i][0],b=e[i][1]),v){let e=(u+t*(.54+.35*o))%1,r=e*(.49+o);O.setXYZ(n,y+p*r,s+e*(.59+o)*d.w,b+.25+m*r),k.setXYZW(n,0,0,0,f*Math.sin(Math.PI*e)*Math.sqrt(d.w));continue}if(!h&&!_&&n%3==0){let e=.42+.59*((u+t*Math.sqrt(4.905/(c.drop+c.arc))/.59)%1),r=(e-.42)*(.041+.152*o),[s,h,g]=a[i],_=c.offset+e*c.reach;O.setXYZ(n,s+Math.sin(g)*_+p*r,c.height+e*(c.arc-e*(c.drop+c.arc))+l*r,h+Math.cos(g)*_+m*r),k.setXYZW(n,Math.sin(g)*c.reach,c.arc-2*(c.drop+c.arc)*e,Math.cos(g)*c.reach,f*D.smoothstep(e,.42,.55)*d.getComponent(i));continue}let x=(h?3.48:_?1.95:2.13)*o,S=(u+t*4.905/x)%1*x/4.905,C=(h?1.49:_?.54:.91)*(.31+o),w=(_?r+.281:s-.008)+S*(x-4.905*S);O.setXYZ(n,y+p*C*S,w,b+m*C*S),k.setXYZW(n,p*C,x-9.81*S,m*C,f*(h?Math.sqrt(d.w):1))}O.needsUpdate=k.needsUpdate=!0}}var W=Math.PI,G=W*2,ne={BathCedar:[`wood_table_001`,0xe8a677],BathWalnut:[`wood_table_001`,8995623],BathLead:[`metal_plate`,4994864],BathLinen:[`flax`,0xffeed6],BathDye:[`flax`,2787225],BathWax:[`flax`,0xffda8b],BathIvory:[`old_sandstone_02`,0xffe6c6],BathOcher:[`old_sandstone_02`,0xcda274],BathCasting:[`antique`,0xad6e41],BathGilding:[`antique`,0xffd68c],BathFire:[`flax`,0xffba57],BathLapis:[`marble_mosaic_tiles`,1785953],BathFeather:[`marble_mosaic_tiles`,2992535]},re=R.map(([e])=>{let{x:t,z:n,base:r,scale:i}=B(1,e);return`spill+=bathLight(vec3(${[t,r+.6*i,n].map(e=>e.toFixed(5)).join(`,`)})-folded,axis,${i.toFixed(2)},normal);`}).join(`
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
    `)}}function ie(e,t){let[n,r]=ne[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`]||null,e.color.set(r),e.normalScale.setScalar(.41),(e.name===`BathLapis`||e.name===`BathFeather`)&&(e.color.multiplyScalar(1.8),e.metalness=.23,e.roughness=.285,e.emissive.copy(e.color),e.emissiveMap=e.map,e.emissiveIntensity=.24),(e.name===`BathLinen`||e.name===`BathDye`)&&(e.side=2),e.name===`BathWax`&&(e.emissive.set(0xff912b),e.emissiveIntensity=.69,e.emissiveMap=e.map),e.name!==`BathFire`&&q(e),e.name===`BathFire`&&(e.emissive.set(0xff9d42),e.emissiveIntensity=6.9,e.emissiveMap=t.flax)}function J(e,t,n=64){return new O(e,t,9,n,W)}function ae(e){let{group:t,blocks:n,put:r,prefab:a,slab:o,shadow:s,mapped:c,box:l,cyl:u,orb:d,brass:f,r:p,mobile:_,tex:v}=e,y=c(`old_sandstone_02`,0xffe8c3),b=c(`white_sandstone_bricks_03`,0xe8c799),x=c(`antique`,0xe3a557),S=c(`marble_mosaic_tiles`,2446187),C=c(`marble_mosaic_tiles`,2588281),w=c(`marble_cliff_02`,8549996),E=c(`monastery_stone_floor`,0xffebce),D=c(`metal_plate`,4600625);x.metalness=.64,x.roughness=.29,E.roughness=.41,S.roughness=.36;let O=new T(1,1,1,1),k={bathFlow:{value:O},bathTime:{value:0},bathRipples:{value:v.ripples}};for(let e of[y,S,C,E])q(e,k);for(let e of[b,x])q(e);let A=new Map;function j(e,t,n,i,a,o,s,c=0,l=2.6,u=!0,d=0xffffff){let f=[a,o,s,l].join(`,`);if(!A.has(f)){let e=new h(a,o,s);F(e,l),A.set(f,e)}r(A.get(f),e,t,n,i,1,1,1,c,0,0,d,u)}let M=(e,t,n,r=.83)=>a(`BathLantern`,e,t,n,0,r),N=()=>new L().setScalar(p(.68,1.08)),P=new m,I=(t,n,i,a)=>r(P,e.shade,t,n+.002,i,a,a,1,0,0,-W/2,0xffffff,!1),R={...e,contact:I,beam:j,stone:y,brick:b,gold:x,tile:S,azure:C,rock:w,floor:E,iron:D,lamp:M,tone:N};se(R);let z=ce(R);$(R,k.bathFlow,z),le(R),ue(R);let B=te(R,O),V=[];function H(e,n,r,i,a,o=0xffbd71){let s=new g(o,i,a,1.81);s.position.set(e,n,r),t.add(s),V.push([s,i])}H(-10.51,2.95,6.1,44,10),H(10.43,2.24,-3.3,36,9.7),H(0,4.35,-14.2,56,10,8448767),_||(H(10,2.1,12,39,9),H(-9.85,3.54,-8.86,49,10),H(3.41,7.23,-18,57,9));let U=(e,t,n=[],r=!1)=>{for(let[t,[n,r]]of V.entries())n.intensity=r*(1+.023*Math.sin(e*5.19+t)+.017*Math.cos(e*7.13-t));k.bathTime.value=e,B(e,i(n),r)};return U.pressure=O,U}function Y(e,t){let n=e%2?W:0;return[...[[[-1.063,.91],[-.654,1.08],[-.272,.73]],[[-1.024,.77],[-.508,1.122]],[[-1.09,.663],[-.738,.853],[-.344,1.031]]][e%3].map(([e,r])=>[`BathEwer`,e,W/2+t(-.175,.175)+n,r*t(.93,1.023),.42]),[`BathTowel`,.104,n,1,0],[`BathVotive`,.59,t(-.65,.65),.98,.49],[`BathLantern`,1.112,0,.78,.47]]}var X=[[[.68,-.46],[.68,.016],[.66,.079],[.612,.084],[.612,.109],[.573,.133]],[[.573,.133],[.584,.141],[.584,.156],[.556,.168]],[[.556,.168],[.543,.181],[.507,.206],[.506,.268],[.548,.302],[.556,.327]],[[.556,.327],[.593,.337],[.592,.353],[.628,.362],[.628,.378]],[[.628,.378],[.666,.401],[.678,.428],[.654,.454],[.619,.466],[0,.466]]];function oe(e,t,n,r){let i=X.map(e=>new E(e.map(([e,t])=>new N(e,t)),40)),a=[t,r,n,r,t];return(t,n,r)=>i.forEach((i,o)=>e(i,a[o],t,r-.466,n))}function se({slab:e,beam:t,shadow:n,prefab:r,put:i,blocks:o,gold:s,floor:c,stone:l,tile:u,azure:d,contact:f,lamp:p,tone:m,r:h}){let g=oe(i,l,u,s);e(0,0,37,45,-.46,d,2.84);for(let r of[-1,1]){e(r*13.425,0,11.15,45,0,c,3.11),e(0,r*17.9,15.7,9.2,0,c,3.11);for(let e=0;e<3;e++){let n=-.119-e*.149;t(l,r*(7.65-.39*e),n-.17,0,.397,.34,26.6-e*.78,0,1.75,!1),t(l,0,n-.17,r*(13.1-.39*e),14.92-e*.78,.34,.394,0,1.75,!1)}for(let e=0;e<20;e++)t(l,8.12*r,-.073,-12.635+e*1.33,.63,.192,1.314,0,1.86,!1,m()),t(u,8.59*r,.002,-12.635+e*1.33,.33,.017,1.317,0,.791,!1);for(let e=0;e<12;e++)t(l,(e-5.5)*1.3,-.077,r*13.55,1.285,.201,.59,0,1.56,!1,m());for(let e of[8.44,8.76,10.22])t(s,r*e,.016,0,.033,.019,26.51);for(let e of[-8.52,-1.37,8.41,13.43]){if(r>0&&e===-8.52)continue;let t=r*8.01;g(t,e,.466),p(t,.466,e,.77),n(t,e,2.76),o.push([t,e,.56,1.57])}}for(let[e,[t,i,s]]of a.entries())g(t,i,.201),r(`BathSpout`,t,.201,i,s,1.24),n(t,i,2.56),o.push([t,i,.66,2.12]);let _=[[-10.62,13,.1],[10.78,10.31,W/2],[10.66,-3.3,W/2],[-10.6,2.61,W/2],[-4.75,16.5,.21],[7.21,17.46,-.15]];for(let[e,[i,a,s]]of _.entries()){let c=e=>i+e*Math.cos(s),u=e=>a-e*Math.sin(s);for(let e of[-.84,.84])r(`BathFoot`,c(e),0,u(e),s);t(l,i,.643,a,2.6,.176,.92,s),t(l,i,.747,a,2.73,.078,1.007,s);for(let[t,n,i,a,o]of Y(e,h))r(t,c(n),.786,u(n),s+i,a),o&&f(c(n),.786,u(n),o*a);for(let e of[-.854,0,.854])o.push([c(e),u(e),.55,1.37]);n(i,a,s===W/2?2.36:4.15,s===W/2?4.15:2.36)}}function Z(e,t,n,r,i){let a=e*16.86;for(let o of[t-1.24,t,t+1.24])n(`BathSeat`,a,0,o,-e*W/2),r(a,o,1.84),i.push([a,o,.501,.584])}var Q={x:11.31,scale:1.41,top:6.92,depth:2.46,edge:10.41};function ce({contact:e,beam:t,put:n,prefab:r,shadow:i,blocks:a,tex:o,stone:s,brick:c,gold:l,tile:u,azure:f,lamp:p,box:m,brass:h,mobile:g}){let[_,v]=[.5,0].map(e=>{let t=new y(5.59,g?64:112,0,W),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setY(t,e+.002+(n.getY(t)-.5)*.996);return t}),b=new P({name:`Lunettes`,map:o.lunettes,bumpMap:g?null:o.lunettes,bumpScale:.0018,roughness:.52,metalness:.1});b.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      float gilt=smoothstep(.12,.48,diffuseColor.r-diffuseColor.b);
      roughnessFactor=mix(roughnessFactor,.28,gilt);
      metalnessFactor=mix(metalnessFactor,.52,gilt);
      totalEmissiveRadiance+=diffuseColor.rgb*(.18+.09*gilt);
    `)};let x=u.clone();x.color.set(3373204),x.roughness=.29,x.metalness=.16,q(x);let S=new j;S.moveTo(-2.218,0),S.lineTo(2.218,0),S.absarc(0,2.42,2.218,0,W,!1),S.closePath();let C=new d(S,32);F(C,1.37);let w=J(5.79,.188),T=J(5.55,.059);for(let o of[-1,1]){let d=-o*W/2;t(c,o*18.72,7.5,0,.8,15.6,46),t(u,o*14.19,10.46,0,.74,8.31,44),t(f,o*18.11,.135,0,.44,.28,44),t(l,o*18.11,.59,0,.434,.113,44),t(f,o*18.11,1.95,0,.43,2.6,44),t(s,o*15.51,6.23,0,5.98,.44,44.11),t(s,o*13.39,6.452,0,2.426,.154,44.05),t(l,o*12.461,6.32,0,.427,.088,44.07),t(s,o*12.698,6.184,0,.633,.18,44.03),t(c,o*16.72,3.12,-15.99,3.01,6.32,12.42),t(c,o*14.43,1.08,-15.99,1.72,2.19,12.42),t(l,o*14.197,2.143,-15.99,1.363,.106,12.44);for(let e of[15.57,16.98,18.16])a.push([o*e,-10.67,.982,6.42]);for(let e of[-19.92,-16.05,-12.18]){r(`BathArcade`,o*14.69,2.15,e,d,.641),p(o*14.01,4.16,e,1.03);for(let n=0;n<4;n++){let r=1.67-.28*n;t(n===1?l:s,o*(15.39-r/2),4.07-.18*n,e,r,.18,.77-.104*n)}}for(let e of[-18.76,-13.21,17.92]){let{x:n,top:i,scale:a,depth:u,edge:f}=Q;r(`Sentinel`,o*n,i+1.208*a-.002,e,d,a);for(let n of[5.06,5.34,5.61,5.86,6.14]){if(e>0&&n<5.6)continue;let r=e>0?13.39:15.03,i=e>0?1.18+(n-5.61)*2.54:1.86+(n-5.06)*2.11;t(s,o*(r-i*.5),n,e,i,.299,1.47)}e<0&&t(c,o*15.25,3.18,e,1.01,6.36,1.31);for(let[n,r]of[2.26,2.18,u].entries()){let a=15.03-f-[.13,.061,0][n];t(n===1?l:s,o*(15.03-a/2),i-.22*(2.5-n),e,a,.22,r)}p(o*10.78,i,e+.38,.75)}for(let u=-3;u<=3;u++){let g=u*6;if(u<-1)continue;u===-1?(r(`BathArcade`,o*13.44,0,-5.22,d,.74),t(c,o*13.44,5.51,-5.22,1.08,1.69,4.44),a.push([o*13.4,-7.21,.68,6.45])):r(`BathArcade`,o*13.44,0,g,d);let _=u%2!=0,v=o*17.47;if(t(c,o*17.985,2.77,g,.81,5.54,5.91),n(C,_?f:x,v,0,g,1,1,1,d),r(`BathNiche`,v,0,g,d),!_)Z(o,g,r,i,a);else{r(`BathFan`,o*17.414,1.34,g,d,.426),r(`BathLedge`,v,0,g,d);let t=u===1?-o:o;for(let[n,i]of[[-1.42,.88],[-.96,.625],[1.42,.815]])r(`BathEwer`,o*17.134,1.34,g+n*t,d,i),e(o*17.134,1.34,g+n*t,.397*i);r(`BathVotive`,o*17.134,1.34,g,d,.84),e(o*17.134,1.34,g,.427)}for(let e=-4;e<=4;e++)a.push([o*(_?17.32:17.915),g+e*.525,.471,_?1.34:2.6]);for(let e of[-1,1])a.push([o*17.5,g+e*2.466,.44,2.42]);if(p(o*16.22,2.91,g,1.08),n(m,h,o*16.22,5.117,g,.029,1.899,.029),u!==3){r(`BathCapital`,o*13.03,0,g+3,d,1),i(o*13.16,g+3,2.82),a.push([o*13.33,g+3,.83,6.48]),t(s,o*12.69,2.24,g+3,1.16,.26,.88),p(o*12.42,2.37,g+3,.899);for(let e of[.23,.37,.52])t(e===.37?l:s,o*13.31,e,g+3,1.87,.13,1.46)}}for(let e of[-12,0,12]){n(w,s,o*13.219,6.64,e,1,1,1,d),n(T,l,o*13.094,6.64,e,1,1,1,d),n(e===0?v:_,b,o*13.61,6.83,e,1,.965,1,d);for(let n of[6.61,6.84])t(l,o*13.31,n,e,.48,.116,11.78);for(let n of[-1,1]){if(n<0&&e!==-12)continue;let i=e+n*6;t(s,o*13.615,9.76,i,.629,6.62,.616),r(`BathPalm`,o*13.02,6.529,i,d),t(s,o*13.16,13.139,i,1.56,.337,1.364)}}t(u,0,8.19,o*22.48,38,16.96,.79);for(let e=-2;e<=2;e++){let t=e*6,n=o*21.59;(o>0||Math.abs(e)>1)&&r(`BathArcade`,t,0,n,o<0?0:W)}let g=o<0?0:W,y=o<0?1.48:1.39;n(o<0?_:v,b,0,6.37,o*21.89,y,.933*y,y,g),n(w,s,0,6.37,o*21.48,y,.933*y,y,g),n(T,l,0,6.37,o*21.25,y,.933*y,y,g);for(let e of[-1,1])o<0&&t(c,e*9.7,3.12,o*21.66,2.71,6.24,.64),t(s,e*9.7,6.295,o*21.54,2.92,.11,1.56);for(let e of[-10.45,-8.95,8.95,10.45]){let n=o*21.43;t(s,e,6.649,n,1.218,.599,1.306),r(`BathPalm`,e,6.945,n,g,1.032),t(l,e,13.634,n,1.22,.095,1.29)}}return{pair:_,fan:v,enamel:b}}function $({beam:e,put:t,prefab:n,shadow:r,blocks:i,tex:a,stone:o,gold:s,tile:c,azure:l,lamp:u,mobile:d},f,{pair:p,fan:m,enamel:h}){let g=new y(2.104,d?52:104,0,W);F(g,1.56);let _=new C({map:a.marble_mosaic_tiles});_.name=`Spring fanlights`,_.onBeforeCompile=e=>{e.uniforms.bathFlow=f,e.vertexShader=`varying float bay;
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
    `)};let v=J(2.061,.059),b=J(1.957,.021);for(let a of[-6,0,6]){t(g,_,a,3.21,21.944,1,1,1,W,0,0,0xffffff,!1),n(`BathSunburst`,a,3.21,21.86,W),t(v,o,a,3.21,21.69),t(b,s,a,3.21,21.66),e(o,a,3.119,21.726,4.35,.17,.62),e(s,a,3.19,21.394,4.38,.043,.082);for(let t of[-1,1]){let n=a+t*1.958;e(o,n,1.518,21.713,.448,3.036,.6),e(s,a+t*1.756,1.54,21.385,.057,3.01,.116);for(let t of[.147,2.928])e(o,n,t,21.66,.47,.216,.714),e(s,n,t+(t>1?-.115:.115),21.65,.46,.033,.668)}if(a)e(c,a,1.51,21.992,3.49,3.021,.096),e(l,a,.537,21.805,3.46,1.074,.34),e(o,a,.183,21.741,3.5,.366,.592),e(s,a,1.041,21.611,3.47,.057,.073),e(o,a,1.112,21.731,3.502,.108,.389),t(a<0?p:m,h,a,1.223,21.912,.298,.298,.298,W),t(v,s,a,1.223,21.878,.814,.814,.814),t(b,s,a,1.223,21.866,.824,.824,.824),n(`BathFoot`,a,0,20.919,W,1.81),e(o,a,1.092,20.919,1.125,.175,1.32),e(s,a,1.2045,20.919,1.154,.05,1.34),e(o,a,1.287,20.919,1.211,.115,1.4),u(a,1.3445,20.919,1.046),i.push([a,20.919,.791,2.7]),r(a,20.919,2.4);else{n(`BathDoors`,0,.037,21.894,W,.955);for(let t of[-1,1])e(s,t*1.704,1.543,21.847,.06,2.982,.24);e(s,0,3.024,21.89,3.348,.02,.17),e(o,0,.026,21.584,3.49,.052,.748),e(s,0,.042,21.223,3.42,.022,.032)}r(a,21.65,5.75,2.42)}for(let r of[-1,1]){let a=r*12;e(l,a,1.088,22.004,4.542,2.176,.147),n(`BathNiche`,a,0,21.956,W,.897),t(g,_,a,2.176,21.913,.934,.934,.934,W,0,0,0xffffff,!1),n(`BathSunburst`,a,2.176,21.817,W,.919);let c=r*3;e(o,c,2.105,20.657,.736,.178,.883),e(s,c,1.99,20.705,.641,.067,.808);for(let t=0;t<3;t++)e(o,c,1.864-t*.162,20.817+t*.091,.591-.115*t,.176,.613-.169*t);u(c,2.194,20.49,.914),i.push([c,20.714,.53,3.4])}for(let t of[-12,12]){e(o,t,1.8299999999999998,21.419,1.048,.156,1.378),e(s,t,1.7309999999999999,21.51,.971,.042,1.212);for(let n=0;n<4;n++)e(o,t,1.641-.144*n,21.532+.109*n,.816-.127*n,.149,1.132-.217*n);u(t,1.908,21.155,.869),i.push([t,21.194,.638,3.028])}for(let e of[-15,-9,-3,3,9,15])Math.abs(e)!==3&&n(`BathCapital`,e,0,21.09,W),i.push([e,21.36,.86,5.8])}function le({beam:e,put:i,prefab:a,blocks:o,stone:s,brick:c,gold:l,tile:d,cyl:f,lamp:m,mobile:h,tex:g,orb:_,iron:v}){let b=[c,s,l,d].map(e=>{let t=e.clone();return t.side=2,t.vertexColors=!0,q(t),t}),C=b[3];C.color.set(5414570),C.emissive.copy(C.color),C.emissiveMap=C.map,C.emissiveIntensity=.61;let T=new P({map:g.lunettes,emissiveMap:g.lunettes,emissive:0xffe6be,emissiveIntensity:.46,roughness:.48,side:2});q(T),b.push(T),ee(h).forEach((e,t)=>i(e,b[t],0,0,0)),e(s,0,r-.184,-19.05,11.44,.367,5.83);for(let t of[-4,0,4]){if(a(`BathArcade`,t,1.02,-16.68,0,2/3),e(c,t,.521,-16.68,4,1.043,.72),a(`BathApse`,t,0,-16.68),m(t,2.582,-17.477,1.08),e(l,t,4.255,-17.477,.024,.771,.024),a(`BathVotive`,t,1.084,-16.455,1.34),e(s,t,1.016,-16.27,2.84,.136,.93),t)for(let e of[-.91,.73])a(`BathEwer`,t+e,1.084,-16.29,e,1.27);for(let e of[-1,0,1])o.push([t+e*1.28,-16.68,.74,5.39])}for(let t of[4.95,5.18])e(t>5?s:l,0,t,-16.42,11.83,.123,.85);for(let h of[-1,1]){let g=+(h>0),_=W/64,v=_*.5,y=new j;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=n+e*1.54,i=t*r*Math.tan(v);e===-1&&t===-1?y.moveTo(r,i):y.lineTo(r,i)}let b=new x(y,{depth:.125,bevelSize:.014,bevelThickness:.017,bevelSegments:2});b.rotateX(-W/2),F(b,1.76);let C=new x(y,{depth:.255,bevelEnabled:!1});C.rotateX(-W/2),F(C,2.38);let[T,,E]=t(g,0,0);for(let e=1;e<=32;e++){let n=h>0?(e-.5)*_:W-(e-.5)*_,a=r*e/32;if(i(b,s,T,a-.142,E,1,1,1,n),i(C,s,T,a-.312,E,1,1,1,n),e%4==2){let[n,,r]=t(g,(e-.5)/32);o.push([n,r,1.54,a+.92])}}{let e=c.clone();e.side=2;let r=[],a=[],o=[];for(let e=0;e<=32;e++){let[i,s,c]=t(g,e/32,n+1.535),l=Math.max(.012,s-.086),u=e*2;r.push(i,-.033,c,i,l,c);let d=e*_*(n+1.535)/2.21;a.push(d,0,d,l/2.21),e&&o.push(u-2,u-1,u,u-1,u+1,u)}let s=new u;s.setAttribute(`position`,new S(r,3)),s.setAttribute(`uv`,new S(a,2)),s.setIndex(o),s.computeVertexNormals(),i(s,e,0,0,0)}for(let[n,r,i]of R){let[c,,u]=t(g,n,z),d=-h*(1-n)*W/2,f=e=>c+e*Math.sin(d),p=e=>u+e*Math.cos(d),{x:_,z:v,base:y,scale:b}=B(g,n),x=y-.048;if(e(s,f(-.223),x/2,p(-.223),2*r+.06,x,1.124,d),e(l,f(-.22),x+.024,p(-.22),2*r+.126,.048,1.168,d),m(_,y,v,b),n>.42){let e=(g?1:-1)*r*.69;a(`BathEwer`,f(-.041)+e*Math.cos(d),x+.048,p(-.041)-e*Math.sin(d),d,.945),a(`BathVotive`,f(-.108)-e*Math.cos(d),x+.048,p(-.108)+e*Math.sin(d),d,.84)}for(let a of[-1,1]){let[o,,c]=t(g,n+a*r/(z*W/2),z);e(s,o,i,c,.411,.113,.52,d)}o.push([c,u,.514,2.45])}for(let r of[-1.46,1.46]){let o=[];for(let c=0;c<=32;c++){let[u,d,p]=t(g,c/32,n+r);c%8!=0&&a(`BathSpindle`,u,d,p),c%8==0&&(e(s,u,d+.54,p,.344,1.09,.344),i(f,l,u,d+1.106,p,.241,.077,.241),r<0&&m(u,d+1.13,p,.66)),o.push(new w(u,d+.986,p))}let c=new p(o);for(let[e,t,n]of[[s,.123,0],[l,.059,.11],[s,.099,-.78]])i(new k(c,48,t,8),e,0,n,0)}for(let t of[1.73,3.54,5.28])e(s,h*t,r+.497,-16.44,.33,1.03,.39),i(f,l,h*t,r+1.04,-16.44,.245,.07,.245),m(h*t,r+1.08,-16.44,.799);for(let e=0;e<11;e++){let t=h*(1.85+e*.316);e!==5&&a(`BathSpindle`,t,r,-16.44)}e(s,h*3.46,r+.982,-16.44,3.65,.163,.311),e(d,h*3.46,r+.142,-16.44,3.65,.28,.311);for(let t of[1.501,1.64])e(l,h*t,r+.203,-16.12,.139,.41,.83);for(let t of[1.73,5.15])e(s,h*t,r+.655,-20.88,.716,1.31,1.12),e(l,h*t,r+1.317,-20.88,.758,.09,1.14),m(h*t,r+1.366,-20.85,.67);for(let t of[1.89,4.89])e(s,h*t,r+1.41,-21.59,.362,2.89,.59)}e(s,0,r+.101,-16.1,3.18,.198,1.05);for(let t of[-3.44,0,3.44]){i(J(1.33,.17),s,t,r+1.62,-21.45),i(J(1.13,.061),l,t,r+1.62,-21.31);for(let n of[-1,1])e(s,t+n*1.33,r+.81,-21.45,.31,1.62,.49);e(v,t,r+1.13,-21.63,2.38,1.94,.37),i(new y(1.33,48,0,W),d,t,r+1.62,-21.56);for(let n=-6;n<=6;n++){let a=n*.171,o=1.38+Math.sqrt(1.13**2-a*a);e(l,t+a,r+.24+o/2,-21.39,.033,o,.058),n%2==0&&i(_,l,t+a,r+1.76,-21.35,.043,.082,.043)}e(s,t,r+1.41,-21.38,2.29,.214,.58),e(l,t,r+1.533,-21.32,2.13,.061,.55),e(d,t,r+.12,-20.88,2.51,.16,1.13);for(let n of[-1,1])e(s,t+n*1.169,r+.319,-20.81,.217,.59,1.183);e(s,t,r+.264,-20.234,2.55,.522,.22),e(l,t,r+.449,-20.169,2.58,.089,.147);for(let n=-7;n<=7;n++)e(v,t+n*.128,r+.245,-20.88,.065,.09,1.093)}}function ue({put:e,beam:t,stone:n,gold:r,tile:i,rock:a,orb:s,iron:c,mobile:u}){a.vertexColors=!0,a.normalScale.setScalar(.92),e(l(u),a,0,0,0);let d=(e,t)=>new k(new p(e.map(([e,t,n])=>new w(e,t,n))),u?10:17,t,u?4:6),f=G/26,m=Math.sin(f),h=Math.cos(f),g=d([[-m,.02,h],[-.098,.072,.907],[-.045,.111,.876],[0,.151,.748],[.045,.111,.876],[.098,.072,.907],[m,.02,h]],.011),_=new O(.051,.008,5,16),v=[[1,.065,14.58,n],[1.054,.035,14.35,r],[1.127,.053,14.24,n],[1.198,.025,14.22,r],[1.272,.054,14.36,i],[.963,.021,15.14,c],[.752,.012,15.59,r]].map(([e,t,n,r])=>[new O(e,t,u?6:9,104),n,r]);for(let[n,i,a]of o){for(let[t,r,o]of v)e(t,o,n,r,i,a,a,a,0,0,W/2);for(let o=0;o<52;o++){let l=G*o/52,u=Math.sin(l),d=Math.cos(l),p=a*1.127;if(e(s,r,n+p*u,14.069,i+p*d,.086,.096,.086),o%4!=0)continue;t(r,n+(a-.14)*u,14.93,i+(a-.14)*d,.163,1.21,.23,l),e(g,c,n,15.09,i,a,a,a,l+f);let m=Math.sin(l+f),h=Math.cos(l+f);e(_,r,n+a*.887*m,15.41,i+a*.887*h,a,a,a,l+f,0,W/2+.49)}}for(let e of[-1,1])for(let i of[-9.7,9.7])t(n,i,13.94,e*21.43,2.64,.52,1.13),t(r,i,13.66,e*21.43,2.77,.091,1.21)}export{ie as bathMaterial,ae as baths,X as courses,Y as offerings,Q as sentinel,Z as thermalSeats,$ as vestibule};