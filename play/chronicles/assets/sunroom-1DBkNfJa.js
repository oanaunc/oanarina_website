import{Ht as e,J as t,M as n,_t as r,gt as i,sn as a}from"./meshopt_decoder.module-CnQpk7Zk.js";function o(e){let t=new r({map:e.worn_mossy_plasterwall,transparent:!0,depthWrite:!1});return t.customProgramCacheKey=()=>`rolled-glass`,t.onBeforeCompile=e=>{e.vertexShader=`#ifndef USE_INSTANCING
attribute vec3 dryPane;
#endif
varying vec3 pane;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        pane=(instanceMatrix*vec4(position,1.)).xyz;
      #else
        pane=dryPane;
      #endif`),e.fragmentShader=`varying vec3 pane;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 uv=vec2(asin(clamp(pane.x/18.75,-1.,1.))*12.0958,pane.z/3.);
      vec2 cell=floor(uv);
      vec2 edge=abs(fract(uv)-.5);
      float rim=smoothstep(.35,.5,max(edge.x,edge.y));
      float tint=fract(52.982*fract(dot(cell,vec2(.06711,.005837))));
      float dust=texture2D(map,pane.xz*vec2(.28,.65)).g;
      float bloom=texture2D(map,pane.xz*vec2(.47,.13)).g;
      float grime=smoothstep(.12,.55,.44*dust+.56*bloom);
      vec3 frost=mix(vec3(.21,.435,.352),vec3(.69,.87,.82),tint);
      diffuseColor=vec4(frost*(.71+.52*grime-.37*rim),.123+.16*grime+.19*rim+.115*tint);`)},t}function s(e){let t=17.82-e;return new a(-5.32+t/3,e,-6+t/2)}function c(){let e=[],r=[];for(let t=-4;t<=4;t++){let n=e.length/3;for(let[n,r]of[[-1,0],[1,0],[1,1],[-1,1]])e.push(n,r,t/4.5);r.push(n,n+1,n+2,n,n+2,n+3)}let i=new n;return i.setAttribute(`position`,new t(e,3)),i.setIndex(r),i}function l(t,n){let r=c(),a=new e({uniforms:{map:{value:n.worn_mossy_plasterwall},vent:t.userData.vent,top:{value:s(17.82)},foot:{value:s(0)}},side:2,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      uniform vec3 top,foot;
      varying vec3 local;
      varying float nearFade;
      varying float scatter;
      void main(){

        vec3 sun=normalize(top-foot);
        vec3 side=cross(sun,cameraPosition-foot);
        side=dot(side,side)<.00001?vec3(.83205,0.,-.5547):normalize(side);
        vec3 across=cross(side,sun);
        vec3 p=mix(foot,top,position.y)+2.82*(side*position.x+across*position.z);
        // The nine slices add after the display transform on phones.
        // Match the directional scatter of the depth pass without
        // bleaching the foliage when viewed from across the pond.
        float forward=max(0.,dot(normalize(p-cameraPosition),sun));
        scatter=.0086+.012*forward*forward*forward;
        vec4 eye=viewMatrix*vec4(p,1.);
        local=vec3(p.xz+(top.y-p.y)*vec2(-.333333,-.5)-top.xz,p.y);
        nearFade=smoothstep(.15,2.,-eye.z);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      uniform float vent;
      uniform sampler2D map;
      varying float scatter;
      varying vec3 local;
      varying float nearFade;
      void main(){
        vec2 f=abs(local.xy)*vec2(1.,.77);
        float beam=1.-smoothstep(1.16,2.47,max(f.x,f.y));
        float bars=smoothstep(.04,.26,abs(fract(local.x/1.49)-.5));
        float lit=beam*mix(.36+.64*bars,1.56,vent);
        float air=smoothstep(-.2,1.4,local.z)*(1.-smoothstep(16.2,17.92,local.z));
        float fleck=.92+.29*texture2D(map,vec2(local.x+.21*local.y,local.z*.053)).g;
        gl_FragColor=vec4(1.,.966,.82,scatter*air*lit*nearFade*fleck);
        #include <colorspace_fragment>
      }`});a.map=a.uniforms.map.value,a.forceSinglePass=!0;let o=new i(r,a);o.name=`North vent sunlight`,o.frustumCulled=!1,o.renderOrder=3,t.add(o)}function u(t,n){let r=new e({uniforms:{map:{value:n.worn_mossy_plasterwall}},side:2,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      varying vec3 local;
      varying float nearFade;
      void main(){
        vec2 shift=vec2(6.1,17.4)/32.;
        float run=position.y*31.;
        vec2 q=vec2(position.x*2.6-2.35+position.z*1.86,position.z*6.);
        vec3 p=vec3(q+vec2(0.,12.52)-shift*run,run-19.41);
        local=vec3(q,p.y);
        vec4 eye=viewMatrix*vec4(p,1.);
        nearFade=-eye.z;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      uniform sampler2D map;
      varying vec3 local;
      varying float nearFade;
      void main(){
        float disc=1.-smoothstep(5.48,6.42,length(local.xy));
        float slit=1.-smoothstep(.2,2.4,abs(local.x+2.35-.31*local.y));
        float fleck=.82+.48*texture2D(map,local.xy*.38).g;
        float air=smoothstep(0.,1.4,local.z)*(1.-smoothstep(15.,18.,local.z));
        gl_FragColor=vec4(1.,.79,.48,.031*air*disc*slit*smoothstep(.15,2.,nearFade)*fleck);
        #include <colorspace_fragment>
      }`});r.map=r.uniforms.map.value,r.forceSinglePass=!0;let a=new i(c(),r);a.name=`Rose window sunlight`,a.frustumCulled=!1,a.renderOrder=3,t.add(a)}export{u as n,o as r,l as t};