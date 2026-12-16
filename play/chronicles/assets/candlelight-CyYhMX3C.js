import{Ht as e,J as t,M as n,jt as r}from"./meshopt_decoder.module-BM5onMcV.js";function i(i,a){let o=new n;o.setAttribute(`position`,new t(a,3));let s={value:0},c=new e({uniforms:{time:s},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float time;
      varying float flutter;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        float seed=dot(position,vec3(3.61,1.71,7.15));
        flutter=.9+.061*sin(time*4.3+seed)+.039*sin(time*8.6+seed*3.1);
        mv.z+=.049;
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(442.*projectionMatrix[1][1]*flutter/-mv.z,4.,148.);
      }`,fragmentShader:`
      varying float flutter;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        float halo=max(0.,1.-r);
        gl_FragColor=vec4(1.,.52,.184,flutter*halo*halo*(.32/(1.+r*44.)+.28*exp(-r*157.)));
      }`}),l=new r(o,c);return l.name=`Candlelight`,i.add(l),s}export{i as t};