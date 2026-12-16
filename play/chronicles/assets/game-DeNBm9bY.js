const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./conservatory-CVuChccl.js","./GLTFLoader-BZ-MwU-0.js","./sound-VTDs6fsP.js","./sound-Bc8_-rA6.css","./sunroom-Bnh2Ez3d.js","./archive-9oPZIc3u.js","./baths-CMn34j20.js","./opera-utIfA_Oz.js","./candlelight-BbuZDc0o.js","./belfry-4iFPvx4H.js"])))=>i.map(i=>d[i]);
import{F as e,M as t,N as n,O as r,P as i,R as a,a as o,b as s,c,d as l,f as u,h as d,i as f,j as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S,w as C,x as w,z as T}from"./sound-VTDs6fsP.js";import{$ as E,$t as D,A as O,At as k,B as A,Bt as j,C as ee,Ct as te,D as ne,Dt as re,E as ie,Et as ae,F as oe,Ft as se,G as ce,Gt as le,H as ue,Ht as de,I as fe,It as pe,J as me,Jt as he,K as ge,Kt as _e,L as ve,Lt as ye,M as be,Mt as xe,N as Se,Nt as Ce,O as we,Ot as Te,P as Ee,Pt as De,Q as Oe,Qt as ke,R as Ae,Rt as je,S as Me,St as Ne,T as Pe,Tt as Fe,U as Ie,Ut as Le,V as Re,Vt as ze,W as Be,Wt as Ve,X as He,Xt as Ue,Y as We,Yt as Ge,Z as M,Zt as Ke,_ as qe,_t as Je,a as Ye,an as Xe,at as Ze,b as Qe,bt as $e,cn as et,ct as tt,d as nt,dn as N,dt as rt,en as it,et as at,f as ot,fn as st,ft as ct,gt as P,h as lt,ht as ut,i as dt,in as ft,it as pt,j as mt,jt as ht,k as gt,kt as _t,l as vt,ln as yt,lt as bt,m as xt,mt as St,n as Ct,nn as wt,nt as Tt,o as Et,on as Dt,ot as Ot,p as kt,pn as At,pt as jt,q as Mt,qt as Nt,r as Pt,rn as Ft,rt as It,s as Lt,sn as Rt,st as zt,t as Bt,tn as Vt,tt as Ht,u as Ut,un as Wt,ut as Gt,v as Kt,vt as qt,w as Jt,wt as Yt,x as Xt,xt as Zt,y as Qt,yt as F,z as $t,zt as en}from"./GLTFLoader-BZ-MwU-0.js";function tn(e,t,n){let r=0,i=0,a=0;for(e.traverseVisible(e=>{e.isPointLight&&r++,e.isSpotLight&&a++,e.isDirectionalLight&&i++});r<(n?8:11);r++)t.add(new Ce(0,0,1));for(;a<2;a++)t.add(new D(0,0,1));for(;i<3;i++)t.add(new ge(0,0))}function nn(e){if(e.includes(`CHRONICLES_LOCAL_LIGHTS`))return e;let t=e.indexOf(`#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )`),n=e.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`);return t<0||n<=t?e:e.slice(0,t)+`
    #if defined( RE_Direct ) && NUM_POINT_LIGHTS > 0 && NUM_DIR_LIGHTS > 0 && NUM_SPOT_LIGHTS > 0 && NUM_SUN_LIGHTS == 0 && NUM_SPOT_LIGHT_MAPS == 0 && NUM_SPOT_LIGHT_SHADOWS == 0 && NUM_POINT_LIGHT_SHADOWS == 0 && NUM_DIR_LIGHT_SHADOWS <= 1
      #define CHRONICLES_LOCAL_LIGHTS
      for(int lamp=0;lamp<NUM_POINT_LIGHTS+NUM_SPOT_LIGHTS+NUM_DIR_LIGHTS;lamp++){
        if(lamp<NUM_POINT_LIGHTS){
          PointLight bulb=pointLights[lamp];
          if(bulb.color==vec3(0.0))continue;
          vec3 delta=bulb.position-geometryPosition;
          if(bulb.distance>0.0 && dot(delta,delta)>=bulb.distance*bulb.distance)continue;
          getPointLightInfo(bulb,geometryPosition,directLight);
        }else if(lamp<NUM_POINT_LIGHTS+NUM_SPOT_LIGHTS){
          SpotLight cone=spotLights[lamp-NUM_POINT_LIGHTS];
          if(cone.color==vec3(0.0))continue;
          getSpotLightInfo(cone,geometryPosition,directLight);
          if(!directLight.visible)continue;
        }else{
          int index=lamp-NUM_POINT_LIGHTS-NUM_SPOT_LIGHTS;
          getDirectionalLightInfo(directionalLights[index],directLight);
          if(directLight.color==vec3(0.0))continue;
          #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 1
            if(index==0 && receiveShadow){
              DirectionalLightShadow key=directionalLightShadows[0];
              directLight.color*=getShadow(directionalShadowMap[0],key.shadowMapSize,key.shadowIntensity,
                key.shadowBias,key.shadowRadius,vDirectionalShadowCoord[0]);
            }
          #endif
        }
        RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
      }
    #else
      ${e.slice(t,n)}
    #endif
  `+e.slice(n)}function rn(e,t){let n=t.map(([e,t,n,r=1])=>({center:new N(e,t+2.2*r,n),scale:r,distance:0})),r=[new Ce(0xffad5c,0),new Ce(0xffad5c,0)];return e.add(...r),e=>{let t,i,a=12;for(let r of n){let n=r.distance=e.distanceTo(r.center);n>=a||(!t||n<t.distance?(i&&(a=i.distance),i=t,t=r):!i||n<i.distance?(i&&(a=i.distance),i=r):a=n)}for(let e=0;e<2;e++){let n=r[e],o=e?i:t;o?(n.position.copy(o.center),n.distance=2.1+1.67*o.scale,n.intensity=5.8*o.scale*P.smoothstep(a-o.distance,0,1.8)):n.intensity=0}}}var an=[-2.87,31.61],on=2.679,sn=.14,cn=6.2;function ln(e){if(e<0||e>=cn)return[0,0];let t=1-P.smoothstep(e,4.6,cn),n=.441*Math.sin(6.7*e)*Math.exp(-e*.79),r=e-sn,i=r<=0?.51*Math.sin(Math.PI*.5*e/sn):.51*Math.cos(r*10.4)*Math.exp(-2.51*r);return[n*t,i*t]}function un(e){let[t,n]=an;return e.z>=n+.21&&Math.hypot(e.x-t-.624,e.z-n-.39)<.91}function dn({moving:e,group:t},n,r,i,a=0,o=1){let s=new Ht,c=new Ht,l=e(`FoundersBell`),u=e(`GuildClapper`),d=e(`GuildPull`),f=[];l.traverse(e=>{if(!e.isMesh||e.material.name===`ChestnutPlank`)return;let t=e.material=e.material.clone(),n=t.name===`Founder`;t.userData.shared=!1,t.emissiveMap=t.map,t.emissive.set(n?0xffbe5b:0xc57926),t.color.set(n?0xffd791:0xb27b43),t.metalness=n?.59:.66,t.roughness=n?.34:.46,f.push(t)}),s.name=o===1?`Bell of the founders`:`Gleaners’ bell`,s.rotation.y=a,s.position.set(n,r,i),s.scale.setScalar(o),s.add(c),t.add(s),c.position.y=on,l.position.y=-2.679;let p=d.position.clone();p.y-=on,u.position.y-=on,c.add(l,u),s.add(d);let m=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),h=-1/0,g=!1;return{point:new N(n,r+o*2.04,i),heard:!1,ready:e=>e-h>=cn,answer:(e,t)=>e-t<h+2.51&&e>=h+2.51,ring(e){return this.ready(e)?(this.heard=!0,g=!1,h=e,!0):!1},tick(e){if(g)return;let t=e-h;g=t>=cn;let n=t>=.14&&t<cn?.62*Math.exp(-(t-sn)*1.47):0;for(let e of f)e.emissiveIntensity=(o===1?.048:.38)+n;let[r,i]=ln(m?.matches?1/0:t);c.rotation.x=r,u.rotation.x=i,d.position.copy(p).applyQuaternion(c.quaternion).add(c.position),d.rotation.x=r*.126}}}function fn(e){return e.delivered?`Pip · Three whistles. She got our letter.`:e.letter?`Pip · That was Linn’s tune. Let’s post her letter in the red box.`:e.ferry===`voice`?`Pip · Linn’s tune is still here. Listen by the old well.`:`Pip · Three whistles back! From the well, up the north lane.`}function pn(e,t,n,r){let{yaw:i,pitch:a,zoom:o}=t;function s(c,l,u){let d=c-e;if(d>3.74||t.yaw!==i||t.pitch!==a||t.zoom!==o)return!1;let f=Math.max(0,1-l.aspect);if(d<1.24)l.position.set(n.x-.55+.36*d,n.y-.32+.34*d,n.z+2.03+f),u.copy(n),u.y+=.018+.12*d;else{let e=P.smoothstep(d,1.24,3.98);l.position.set(r.x+.84-.52*e,r.y+2.03-.45*e,r.z+3.45-1.42*e+f),u.set(r.x,r.y+1.32-.254*e,r.z+.56+.26*e)}return s.distance=l.position.distanceTo(u),!0}return s.instrument=!0,s}var mn=[[`della`,-1.45,33,`Talk to Della`],[`remy`,-33,12,`Talk to Remy`],[`ves`,22,-24,`Talk to Ves`],[`boat`,44,20,`Examine the ferry`],[`key`,-43,-7,`Free the mill key`],[`lens`,8,-42,`Raise the signal`],[`letter`,-6,1,`Read the oilskin letter`],[`post`,-5,29,`Deliver the letter`]],hn=[[-10,16],[-41,29],[39,-27],[8,54],[-28,-36],[0,-58]],gn=[[-36,1],[-45,-11],[-42,-5],[13,-34],[4,-42],[8,-46,1],[32,11],[39,13],[-9,-5],[20,35],[-29,-28],[0,-54,2]],_n=[{name:`Meridian spindle`,color:6094847,cost:4,delay:.27,speed:41,power:1,range:45,description:`A narrow, fast thread of starlight.`},{name:`Thorn fan`,color:9502627,cost:8,delay:.56,speed:29,power:.74,range:24,description:`Five green shards spread across a flock.`},{name:`Cinder crown`,color:0xff863b,cost:13,delay:1.04,speed:23,power:1.96,range:38,description:`A slow ember bursts on contact, scorching nearby shadows.`}];function vn(){return{outside:!0,met:!1,key:!1,lens:!1,mill:!1,signal:!1,letter:!1,delivered:!1,swallows:!1,register:!1,witness:!1,paper:!1,doorstep:!1,breakfast:!1,meridian:!1,mask:!1,maskStory:!1,ferry:null,kills:[],weapon:0,checkpoint:null,tracking:null}}function yn(e){let t=vn();if(!e)return t;for(let n in t)typeof t[n]==`boolean`&&typeof e[n]==`boolean`&&(t[n]=e[n]);return t.register||(t.witness=!1),t.mask||(t.maskStory=!1),[`voice`,`sluice`,`both`].includes(e.ferry)&&(t.ferry=e.ferry),Array.isArray(e.kills)&&(t.kills=[...new Set(e.kills.filter(e=>Number.isInteger(e)&&gn[e]))]),Number.isInteger(e.weapon)&&bn(t,e.weapon)&&(t.weapon=e.weapon),[...mn.map(e=>e[0]),...hn.map((e,t)=>`door`+t)].includes(e.checkpoint)&&(t.checkpoint=e.checkpoint),xn(t,e.tracking)&&(t.tracking=e.tracking),t}function bn(e,t){return t===0||t===1&&e.mill||t===2&&e.signal}function xn(e,t){return t===`witness`&&!e.witness&&(e.swallows||e.register)?e.register?[`della`,`Ask Della who signed the guest book`]:[`register`,`Read the guest book in the Swallow Inn`]:t===`mill`&&!e.mill?e.key?[`remy`,`Return the key to Remy at the mill`]:[`key`,`Recover the key in the western orchard`]:t===`signal`&&!e.signal?e.lens?[`ves`,`Bring the signal to Ves on the ridge`]:[`lens`,`Light the beacon above the northern ruins`]:t===`delivered`&&!e.delivered?e.letter?[`post`,`Take the letter to the post box`]:[`letter`,`Search the old well for a letter`]:t===`ferry`&&!e.ferry&&e.mill&&e.signal?[`boat`,`Examine the empty ferry on the east shore`]:null}function Sn(e){return xn(e,e.tracking)||(e.ferry?e.delivered?[`door0`,`Visit the orchard gate`]:e.letter?[`post`,`Take the letter to the post box`]:[`letter`,`Search the old well for a letter`]:!e.met&&!e.key&&!e.lens?[`della`,`Speak to Della by the village bell`]:e.lens&&!e.signal?[`ves`,`Bring the signal to Ves on the ridge`]:e.key&&!e.mill?[`remy`,`Return the key to Remy at the mill`]:e.mill?e.signal?[`boat`,`Examine the empty ferry on the east shore`]:[`lens`,`Light the beacon above the northern ruins`]:[`key`,`Recover the key in the western orchard`])}function Cn(e,t){let n=e.crossing;return n[t]||t===`mill`&&!n.key||t===`signal`&&!n.lens||t===`delivered`&&!n.letter||![`met`,`key`,`mill`,`lens`,`signal`,`letter`,`delivered`].includes(t)?!1:(n[t]=!0,t===n.tracking&&(n.tracking=null),(t===`mill`||t===`signal`)&&(n.weapon=t===`mill`?1:2),e.sparks+=t===`met`?0:t===`delivered`?5:2,!0)}function wn(e,t){let n=e.crossing;return!n.mill||!n.signal||n.ferry||![`voice`,`sluice`,`both`].includes(t)||t===`both`&&!n.delivered?!1:(n.ferry=t,e.sparks+=6,n.tracking===`ferry`&&(n.tracking=null),!0)}var Tn={voice:`The boat speaks in Ivo’s voice. “Find our wedding clock, Mara. You signed my name away.” A line of water climbs the doors of the mill. Remy has fled to the village.`,sluice:`The wheel lurches. The flood drains into the old millpond. A young woman climbs out of the ferry wearing Mara’s coat. She opens her mouth. Somewhere a bell rings instead.`,both:`Della sings the reply from the letter. Her sister steps onto the shore, laughing and weeping. Water rushes into the empty millpond. Ivo whispers, “You taught her the harmony. Now find our wedding clock.”`};function En(e,t){let n=e.key||e.lens;return{della:[`Della · Bell founder`,`The empty crossing`,e.ferry?e.ferry===`voice`?`I hear my sister every time the mill creaks. She’s still across the water. Go to the orchard. Make this bargain end.`:e.ferry===`both`?`My sister remembers everything. She says your wedding clock is still ticking inside the orchard.`:`She’s home. She can’t speak. When I close my eyes I hear the tune she’s trying to sing.`:(n?`You’ve been out there already. Then perhaps you heard her too. `:`Three whistles mean someone wants to come home. That boat came in empty, Mara. `)+`I found my sister’s coat on the seat. Why is your name stitched on the cuff? Remy lost the mill key west of here. Ves keeps watch on the high ridge. We need both to call the ferry back.`],remy:[`Remy · Miller`,`Water remembers`,e.ferry===`voice`?`I lost the whole mill. If the voice you saved was worth it, go and find him.`:e.mill?`The sluice is open. Follow the high path to Ves, then take the east road to the ferry.`:e.key?`The key! You found it. See this little fan of thorns on the teeth? Twist it free. It scatters the flock. When the boat calls you, send the water my way.`:`The flock took my key into the orchard north of the wheel. The key is caught in the roots. You can risk a dash through the birds or clear the grove first.`],ves:[`Ves · Signal keeper`,`A borrowed voice`,e.ferry?`The signal went out as the boat touched shore. There are six more lights around this lake. Follow them.`:e.signal?`There is another way. Look in the old well between the village and the ridge. Someone tried to bury a song.`:e.lens?`You raised the light. The antlered keeper saw you. Take my cinder crown. At the landing you can let the water through, or call the voice back. You only get one note.`:`Northwest, above those broken arches, the light has gone out. Touch the lens. When the keeper wakes, keep moving. I will be here.`],letter:[`The old well`,`A page sewn in oilskin`,`“Della, the second voice must come from dry land. Post the answer in the red box beside our house. Sing the last note as the water turns.” The signature is a drawing of two swallows.`],post:[`The red post box`,`A forgotten harmony`,e.delivered?`Two swallows sit on the lid. From inside the house, someone is practising the last note.`:e.letter?`Two swallows are pressed into the wax. Below the slot, the brass plaque reads “For letters lost in the flood.”`:`A brass plaque reads “For letters lost in the flood.” A trail of wet paper leads north to the old well.`],key:[`The western orchard`,`The stolen key`,`The key is warm. A voice in the roots asks for one more summer. The mill wheel south of here has stopped.`],lens:[`The watch fire`,`A light in the fog`,`The beacon answers in three flashes. An antlered shadow turns to face the light. Ves is southeast, high above the lake.`],boat:[`The empty ferry`,`One note left`,Tn[e.ferry]||(!e.mill||!e.signal?`A voice stirs beneath the floorboards. The ferry needs the turning of the mill and an answering light from the ridge.`:`The copper bell has one ring left. Ivo is calling from under the seats. Della’s sister is waving from the far bank. The mill is about to flood.`)]}[t]}var{smoothstep:Dn,clamp:On}=P,kn=e=>-18+3.4*Math.sin(e*.091),An=[[-8,35.6,1],[7,35,0],[4,24,1],[-9.75,24.38,0],[15,34,0],[18,26,1],[-29,17,1],[-42,22,0],[36,-19,0],[10,46,0]],jn=[-27,10,31],Mn=[[0,30],[11,29],[12,24],[14,20],[25,19],[38,20],[45,20]],Nn=[[[8,54],[0,38],[0,30],[-5,22],[-10,16],[-6,1],[0,-9],[13,-16],[22,-24],[39,-27]],[[-10,16],[-9.15,10],[-33,10],[-43,-7],[-34,-20],[-28,-36],[-28,-27],[-21,-27],[-9,-27],[0,-30],[8,-42],[0,-58]],[[22,-24],[15,-37],[8,-42]],[[0,-9],[0,-30]],[[0,30],[-21,31],[-41,29],[-33,10]],Mn,[[22,-24],[29,-10],[25,19]],[[-6,1],[12,7],[25,19]]],Pn=e=>e.flatMap(e=>e.slice(1).map(([t,n],r)=>{let[i,a]=e[r],o=t-i,s=n-a;return{a:i,b:a,dx:o,dz:s,length2:o*o+s*s}})),Fn=Pn(Nn),In=Pn(Nn.map(e=>e===Mn?[e[0],e[1],...e.slice(-3)]:e)),Ln=(e,t)=>zn(In,e,t),Rn=(e,t)=>zn(Fn,e,t);function zn(e,t,n){let r=1/0;for(let i=0;i<e.length;i++){let{a,b:o,dx:s,dz:c,length2:l}=e[i],u=t-a,d=n-o,f=On((u*s+d*c)/l,0,1),p=u-f*s,m=d-f*c;r=Math.min(r,p*p+m*m)}return Math.sqrt(r)}function Bn(e,t){let n=Math.atan2(t,e);return(1-Math.hypot((e+3)/67,(t+4)/75))*68+2.7*Math.sin(5*n)+2.5*Math.cos(n*7)-16*Math.exp(-((t-20)**2)/240)*Dn(e,12,43)}var Vn=Zn(`ves`),Hn=11.740427,Un=(e,t)=>Math.hypot(e-Vn[0],t-Vn[1]);function Wn(e,t){let n=(n,r,i,a)=>a*Math.exp(-((e-n)**2+(t-r)**2)/(i*i)),r=1.38+n(24,-29,19,10.2)+n(-41,-29,21,6)+n(6,-53,12,3.8)+n(22,39,12,2.4)+n(-37,33,12,1.9)+n(-7,-8,10,1.7)+.48*Math.sin(e*.17+t*.088)+.35*Math.cos(t*.27)+.14*Math.sin(e*.49)*Math.sin(t*.57),i=Dn(Math.abs(e-kn(t)),1.54,5.9),a=Dn(Bn(e,t),-3,8),o=-1.32+(r+1.32)*i*a;return Math.abs(e-Vn[0])>7.9||Math.abs(t-Vn[1])>7.9?o:P.lerp(Hn,o,Dn(Un(e,t),3.861,7.9))}function Gn(e,t){return jn.some(n=>Math.abs(t-n)<1.76&&Math.abs(e-kn(n))<5.96)}function Kn(e,t){return Math.min(Rn(e,t),Math.max(Math.abs(e+.27)-.19,Math.abs(t-24)-3.5))+.23*Math.sin(e*2+t)+.17*Math.cos(t*4-e)}function qn(e,t){return e>=39&&e<=46&&Math.abs(t-20)<1.52?`planks`:Un(e,t)<3.81?`stone`:Gn(e,t)?Math.abs(t-10)<1.76?`planks`:`stone`:Kn(e,t)<1.72?`stone`:`grass`}var Jn=e=>Math.max(.19,1.21-.48*(e-39));function Yn(e,t){if(e>=39&&e<=46&&Math.abs(t-20)<1.52)return Jn(e);if(!Gn(e,t))return Wn(e,t);t=jn.find(e=>Math.abs(t-e)<1.76);let n=(e-kn(t))/5.96;return P.lerp(Wn(kn(t)-5.96,t),Wn(kn(t)+5.96,t),(n+1)/2)+.55*(1-n*n)}function Xn(e,t){return Yn(e,t)>-.27}function Zn(e,t){if(e===`remy`&&t===`voice`)return[2,30];let n=mn.find(t=>t[0]===e);return n?n.slice(1,3):hn[Number(e?.replace(`door`,``))]||[0,36]}function Qn(e,t){let n=e===hn[2][0]&&t===hn[2][1]?-1.14:0,r=e-1.7*Math.sin(n),i=t-1.7*Math.cos(n),a=[-3,3].map(e=>{let t=r+e*Math.cos(n),a=i-e*Math.sin(n),o=[];for(let e of[-1,0,1])for(let n of[-1,0,1])o.push(Wn(t+e,a+n));return{px:t,pz:a,bottom:Math.min(...o)-.45,top:Math.max(...o)}});return{piers:a,tx:r,tz:i,yaw:n,base:Math.max(...a.map(e=>e.top))+.12}}var $n=Int8Array.from(atob(`LqkAKqXqGqnbB57V9aXK3qrJzKTXzKHvzKoAzq8Q0qcj46Yr9as0CaovIKQrLp8YRMIATMzeKcHQEbvE+MG128S6vr/Gu8Dnwr0AxMQWxcMz3sBA+MNGFcpGM706TcAjSuUATOffMObNGOS+/eWz4PG5xeLIuuPkvuYAwOwZxOg54d5E/elNG+tJO+c+VOIkOu8AQfbkJu7YFfLI/u7F5/7H0e/TxfDox/YAy/gVz/Mw5+g3/u48GPk9MvUzR+4eSPwAUQXfLvnRG/7AAP635wXDy/7LvPvkvgIAxAIZx/444vlHAP1JHAJEOQA5VPkjXUYAVkPfNzzQITrCBzzE9j3V2z7UxDXkwzsAxz8bzzo46DhNBzhBIEY8NjsvXD0jUlgAS1flMlLYIFHLClfP/VXf51fd1kzqz1AAzVwZ1ls08Uk9Clg5HlkvNFspTlQcIqUAG6nwEaDkCKjS9ajE367KyaLTsqrkvq0Az60Q450S56Qi9acrDK82GaUkHqMRRMsALsDqI73WFse6+MWr2Muzvb7FrrbhpM0AwckX2r4f4sY1+MZEFslIKLkwMboXVP0AQvrkM/TNIv6r//6s4vq5yPbIrv3eqPwAvv0b1/go5vk+/wFOHfxHN/E4QfgbRwgAPAnoLwXSHge5AQTB6QbH1f/VwwPmugkAyggX4vwe6wU0AQtCGg0+MwUyNQMWVhYASxjiOQ/KJA6vAhG36BDAzw7Nvw3kuBAAvxYc3Agn6BNAAhJLIRxKPhM7QAwZVkAAV0PfQDbHLUKmB0K87zvF2zrT0j/qyUYAxj0b2Tkv7TVABz9KIjtBQDY4QzYZTFcAS1TlQFHLKFS3ClnL9lXO7E7i5k/x4FkA2lYU4U0p8VE9ClhBI1s8PFAyO00UMqkAN6jlJ6PPDqjF9azR4K7O0qTdwKrqubIA16AM2qYb56gj9agpBqooE6MeJ60UTcUATb/dOLvBGMOz+Mi43ci9yb7QrcfhqsQAx8MU1bkk4sk2+MxAD8I2Ir8qP8kdVuEAVNjcQN68HeGw/OKx3+C6ytfOr97gpeIAxeAX0N4s4+M8/OFCE9s5KdstS+chSvAAR+bhM+bLGfG8/fC+5urH1t3Zvujmtu0A0esT2eck6esx/ew4EukxIuYkO+sZWfwAVPDdPPPCH/6y//2y5e3CzfDPsvjgpv8AyfUW0/Qs5fs9//pEF/Y6K/YtR/YeX0QAXT/dPj3JIT3DBzy66zy80zvLvUHhwDsAyjoZ1jkx60BEBz9IIkA/LjInU0IfWWAAVFbhNlHUHlHRClXF80/H30zV0FTo0lcA2FEV304r8lM6ClY/Ilk5LE4iRlMZNKgANKbmIqXTB6rU9arB4J/OzKfWvqnpvqoAu6YYv6g3268/9ao7DaU6IKkrOLEcT8MARrzgN8LBFMW9+MOt2sC2wcDIqcjfrcMAp8EircFM1MxY+MVSFrZHN8U/UsslWQQAR/TjOvrGIQOvAPqt3/uwxPrFqgHctPgApvcltv1K2gFbAPZSHvBKQv1CVwEkRgoAOgDoMgrPHA6/AQe65ga/0QPQugvjxwMAuAEeyAY44BBOAQdIGv08Og46SA4dTREARA3lPBrGIhm1AhOv4hSyxxXFrhnduhEAsQ0iwxM/4BlUAhRVIApHRhtDVR4iRzYAQjboNzzQKUawBz2w6jS6zznItUXewzYAwjQd0UM26j9HB0FaJTtIRTw9TD0cP1IAPVXrMFLaJFrBClO88FDB2FTOx1nkyVsA1kwW5FQm9VY1CllJIlE6PFIyRVsYKp8AIKLuEarlCq7O9abP4afPya3UuaznyKEAzqIQ06wi3qs49aMzBqspHKsnKqYWRrsAOb7lJMjVEsDD+MG32sO2uMnArMTgq70AuLwbwMk518RQ+MBUFMFDN8U/TcQjTNIAP9rkJNvXGOK8/Ni23di3vdzCr9/gpN4As9YeuulC19tY/NVXG9lNROJIVt4mQeEAM+TqHurfE+jL/d/G5OXDyerMwevnueUAwt8Yyew03utM/eFJGOdCNeY4ReUeUfAAP/TlJ/rXGPbC/vC64fO4wvfDufnjsO0AsfUgw/Q82/RV/vZeIPRSQvZDU/EjTjkAPDjqK0DcIEbEBznA7TrA10HP00TqxTgAwDge0kI27kE/BztAJT9GQjs6VT4gRlQANVDuKFbjHlfQClXH9FDL4lnY5Fbw1FEAy1ca31os91ovClEsIFUzOVsvTFkb`),e=>e.charCodeAt(0)),er=1.73;function tr(){let e=Array.from({length:8},()=>new st(0,0,-10,0)),t={value:!1},n=0,r=-10;function i(t,i,a){e[n].set(t.x,t.z,i,a),n=(n+1)%8;let o=i-r>.055;return r=i,o}function a(e){return t.value=e>=r&&e-r<er,e>=r&&e-r<1.14}return{marks:e,active:t,strike:i,update:a}}function nr(e,t,n){let r=[],i=[],a=[];function o(e,t,n,a,o){r.push(e,t,n),i.push(a,o)}let s=Math.PI*2,c=[0,.48,.8,.944,1];for(let e=0;e<=160;e++){let t=e/160*s,n=2.39+(1+.22*Math.sin(3*t)+.32*Math.cos(5*t))*(.34*Math.sin(7*t)+.42*Math.cos(11*t+.57)+.21*Math.sin(19*t))+.23*Math.sin(4*t),i=1+.09*Math.sin(5*t+.6)+.053*Math.cos(9*t);for(let[s,l]of c.entries()){let u=r.length/3,d=1+(i-1)*(.51+.49*l);if(o(Math.cos(t)*d,n,Math.sin(t)*d,-1,l),e&&s){let e=u-c.length;a.push(e-1,u-1,u,e-1,u,e)}}}for(let e=0;e<62;e++){let t=e*2.39996,n=r.length/3,i=1.8+2.32*(.5+.5*Math.sin(e*12.181)),s=.82+.48*Math.cos(e*13.141);for(let[e,n]of[[0,0],[1,0],[1,1],[0,1]])o(Math.cos(t)*s,i,Math.sin(t)*s,e,n);a.push(n,n+1,n+2,n,n+2,n+3)}let l=new zt;l.setAttribute(`position`,new M(r,3)),l.setAttribute(`uv`,new M(i,2)),l.setIndex(a),l.instanceCount=8;let u=new _e({uniforms:{clock:t.clock,marks:t.marks,ripples:t.ripples,surface:{value:n}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      uniform vec4 marks[8];
      uniform float clock,surface;
      varying vec2 shape,film;
      varying float wet;
      void main(){
        vec4 m=marks[gl_InstanceID];
        float age=clock-m.z;
        if(age<0.||age>1.14||m.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
        bool sheet=uv.x<0.;
        float t=age/sqrt(m.w);
        float speed=position.y*(sheet?.76:1.);
        float reach=speed*t-4.905*t*t;
        float y=max(.0,reach)*(sheet?uv.y:1.);
        float rim=sheet?uv.y*uv.y:0.;
        float r=.054+t*(sheet?1.21+.17*rim+.19*rim*rim*rim:1.75);
        vec3 p=vec3(m.x,surface,m.y)+vec3(position.x*r,y,position.z*r)*m.w;
        vec4 local=viewMatrix*vec4(p,1.);
        // The film stretches out from the impact, without a UV seam
        // where the first and last sectors of the crown meet.
        film=m.xy*.23+position.xz*(.52+.21*uv.y)+vec2(.07,-.38)*t;
        if(!sheet){
          // Project each drop's ballistic velocity into the camera plane.
          // A drop viewed end-on stays round, even at high speed.
          vec3 velocity=vec3(position.x*1.75,speed-9.81*t,position.z*1.75);
          vec2 plane=(mat3(viewMatrix)*velocity).xy;
          float span=length(plane);
          vec2 along=span>.0001?plane/span:vec2(0.,1.);
          float diameter=.009+.022*fract(speed*12.7);
          vec2 width=vec2(along.y,-along.x)*diameter;
          vec2 streak=along*(diameter+span*.016);
          local.xy+=((uv.x-.5)*width+(uv.y-.5)*streak)*m.w;
          film=position.xz*.75+uv*.063;
        }
        gl_Position=projectionMatrix*local;
        shape=uv;
        wet=smoothstep(.0,.052,reach)*(1.-smoothstep(.15,.83,t));
      }`,fragmentShader:`
      uniform sampler2D ripples;
      varying vec2 shape,film;
      varying float wet;
      void main(){
        vec2 ripple=texture2D(ripples,film).rg-.5;
        float rim=smoothstep(.61,.99,shape.y+.18*ripple.y);
        float sparkle=smoothstep(.02,.29,ripple.x+.39*ripple.y);
        // Open thin patches behind a brighter bead of water near the lip.
        float bead=smoothstep(.86,.99,shape.y);
        float holes=smoothstep(.02,.24,ripple.y-.31*ripple.x);
        float sheet=(.043+.21*sparkle+.24*rim)*(1.-.91*holes)+.35*bead;
        float drop=1.-smoothstep(.18,.5,length(shape-.5));
        vec3 tint=mix(vec3(.23,.52,.62),vec3(1.7,2.04,2.17),rim);
        tint+=vec3(.72,.86,.89)*(sparkle+.34*rim);
        if(shape.x>=0.){
          float glint=1.-smoothstep(.03,.24,length(shape-vec2(.4,.68)));
          tint=vec3(.59,.87,.96)*(.71+.66*sparkle)+vec3(2.42*glint);
        }
        gl_FragColor=vec4(tint,wet*(shape.x<0.?sheet:drop));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new F(l,u);return d.name=`Breaking water`,d.layers.set(1),d.visible=d.frustumCulled=!1,e.add(d),{show(e){d.visible=e},dispose(){d.removeFromParent(),l.dispose(),u.dispose()}}}var rr=-.52;function ir(e,t,n){if(n>=-.52)return n;let r=(1-P.smoothstep(Math.abs(e-kn(t)),3,9))*(1-P.smoothstep(Math.abs(t+5),56,72)),i=P.smoothstep(rr-n,.23,.8),a=2.68+.54*Math.sin(.31*e+.16*t)+.27*Math.cos(.64*t-.23*e);return n-i*i*P.lerp(a,.07+.11*Math.cos(t*.67),r)}function ar(e){let{width:t,widthSegments:n}=e.parameters,{position:r}=e.attributes,i=new Float32Array(r.count);for(let e=0;e<r.count;e++)i[e]=rr-r.getY(e);let a=new Be(i,n+1,n+1,ze,Oe);return a.needsUpdate=!0,{grid:a,scale:n/t}}function or(e,t,{terrain:n,ferry:r,flow:i,pulse:a,impact:o}){let{grid:s,scale:c}=ar(n),l=e.uniforms,u=tr();l.bed.value=t.ganges_river_pebbles,Object.assign(l,{marks:{value:u.marks},splashes:u.active,grid:{value:s},scale:{value:c},sunDepth:{value:null},sunMatrix:{value:new qt},hull:{value:new st},feeding:{value:new N(0,0,-1)},flow:i,pulse:a,impact:o}),e.fragmentShader=sr;let d;return{waves:u,update(e){d=e.shadow,l.hull.value.set(r.position.x,r.position.z,r.rotation.y,r.position.y-rr)},bind(){d?.map&&(l.sunDepth.value=d.map.depthTexture,l.sunMatrix.value=d.matrix)},dispose(){s.dispose()}}}var sr=`
  uniform sampler2D tDiffuse,bed,ripples;
  uniform highp sampler2D grid;
  uniform highp sampler2DShadow sunDepth;
  uniform mat4 sunMatrix;
  uniform vec3 light,sunDir,impact,feeding;
  uniform vec4 hull,marks[8];
  uniform bool splashes;
  uniform vec2 pulse;
  uniform float scale,clock,flow;
  varying vec4 projected;
  varying vec3 world;
  #ifdef SHOAL
    varying vec3 scales,face;
    varying vec2 detail;
    varying float immersion,clarity;
  #endif

  float depthAt(vec2 p){
    vec2 n=vec2(textureSize(grid,0)-1);
    vec2 uv=clamp(p*scale+.5*n,vec2(0.),n-.002);
    ivec2 origin=ivec2(uv);
    vec2 w=fract(uv);
    ivec2 side=ivec2(1);
    if(w.x+w.y>1.){
      origin+=side;
      side=-side;
      w=1.-w;
    }
    return max(0.,dot(vec3(1.-w.x-w.y,w),vec3(texelFetch(grid,origin,0).r,
      texelFetch(grid,origin+ivec2(side.x,0),0).r,texelFetch(grid,origin+ivec2(0,side.y),0).r)));
  }

  float sunlight(vec3 p){
    vec3 uvz=(sunMatrix*vec4(p,1.)).xyz;
    float rim=max(abs(uvz.x-.5),abs(uvz.y-.5));
    if(rim>=.5)return 1.;
    return mix(texture(sunDepth,uvz),1.,smoothstep(.41,.5,rim));
  }

  void main(){
    vec2 p=world.xz;
    float range=length(cameraPosition-world);
    vec3 view=(cameraPosition-world)/range;
    float depth=depthAt(p);
    float stream=1.-smoothstep(2.4,4.9,abs(p.x+18.-3.4*sin(.091*p.y)));
    stream*=1.-smoothstep(55.,72.,abs(p.y+5.));
    float near=1.-smoothstep(13.,44.,range);
    // Scroll at a constant speed. Multiplying time by the bank mask would
    // stretch the ripples further apart for every minute of play.
    vec2 drift=p-vec2(0.,.33)*clock;
    vec2 swell=texture2D(ripples,p*.079+clock*vec2(.011,.016)).xy-.5;
    vec2 chop=texture2D(ripples,p.yx*.213+clock*vec2(-.024,.019)).yx-.5;
    chop=mix(chop,texture2D(ripples,drift.yx*.213+clock*vec2(-.011,.012)).yx-.5,stream);
    vec2 fine=texture2D(ripples,p*.571+clock*vec2(.018,-.029)).xy-.5;
    vec2 wave=(swell+.51*chop+.29*near*fine)*mix(.28,.62,smoothstep(.04,1.4,depth));

    // The closest waterline follows the boat's yaw and heave. Small wavelets
    // propagate away from the hull and each pile supporting the pier.
    vec2 q=mat2(cos(hull.z),sin(hull.z),-sin(hull.z),cos(hull.z))*(p-hull.xy);
    float h=length(q*vec2(1.,.254))-.916+hull.w;
    vec2 pile=p-vec2(39.+1.7*clamp(floor((p.x-39.)/1.7+.5),0.,4.),20.);
    pile.y-=sign(pile.y)*1.48;
    float d=length(pile)-.135;
    float rings=sin(23.*h-5.92*clock+chop.y)*exp(-2.87*abs(h));
    wave+=.113*rings*q/max(.1,length(q))+.073*sin(39.*d-clock*5.9)*exp(-4.3*abs(d))*normalize(pile+vec2(.001));
    vec2 delta=p-vec2(-17.72,13.3);
    float spill=length(delta*vec2(1.38,.81));
    float churn=flow*exp(-2.72*spill);
    wave+=churn*(.23*sin(23.*spill-clock*11.)*delta+fine);

    // A small expanding packet of capillary waves from a feeding rise.
    vec2 rise=p-feeding.xy;
    if(feeding.z>=0.&&dot(rise,rise)<2.56){
      float radius=length(rise);
      float crest=radius-.08-.81*feeding.z;
      float packet=exp(-crest*crest*36.)*(1.-smoothstep(.15,1.6,feeding.z));
      wave+=rise/max(.04,radius)*packet*.46*cos(crest*54.);
    }
    float spray=0.;
    if(splashes)for(int j=0;j<8;j++){
      vec4 mark=marks[j];
      float age=clock-mark.z;
      vec2 offset=p-mark.xy;
      if(age<0.||age>=1.73||dot(offset,offset)>20.)continue;
      float r=length(offset);
      float front=r-age*2.23-.05*mark.w;
      float life=mark.w*(1.-smoothstep(.12,1.73,age));
      float ripple=cos(22.*front)*exp(-abs(front)*3.9);
      wave+=.89*life*offset/max(.05,r)*ripple;
      spray+=life*(exp(-abs(front)*13.)*.46+exp(-r*r*5.7-age*4.3))*(.67+.55*chop.x);
    }
    vec2 pool=p-impact.xy;
    if(dot(pool,pool)<42.){
      float ring=length(pool*vec2(1.,.79)+chop*.39);
      float wash=sin(14.*ring-clock*7.7+chop.y+1.91*fine.x);
      float waterfall=impact.z*exp(-.47*ring*ring);
      wave+=impact.z*pool*wash*exp(-ring)*.92+waterfall*fine;
      spray+=waterfall*(.24+.17*wash+1.01*abs(chop.y)+.52*fine.x);
    }
    vec3 normal=normalize(vec3(wave.x,2.54,wave.y));
    vec2 reflected=projected.xy/projected.w;
    reflected+=wave*vec2(.082,.124)/max(1.,projected.w*.13);
    vec3 mirror=texture2D(tDiffuse,clamp(reflected,.003,.997)).rgb;
    float sun=sunlight(world+vec3(.11*wave.x,0.,.11*wave.y));
    // The gate is beyond the player shadow map. Project the sun ray
    // through the elliptical opening onto the two faces of its vault.
    float bridge=0.;
    float stone=1.;
    if(p.x>77.&&p.x<98.){
      float dx=92.-p.x;
      float z=abs(p.y-26.+dx*sunDir.z/max(.1,sunDir.x));
      float vault=2.4+5.91*sqrt(max(0.,1.-pow(min(z/7.3,1.),2.)));
      float y=world.y+dx*sunDir.y/max(.1,sunDir.x);
      bridge=smoothstep(vault-1.6,vault+.14,y)*(1.-smoothstep(11.15,13.1,y));
      bridge*=1.-smoothstep(9.4,10.6,z);
      vec2 pier=abs(vec2(dx,abs(p.y-26.)-8.43))-vec2(2.56,1.57);
      stone=smoothstep(-.21,1.75,length(max(pier,vec2(0.))));
      sun*=1.-.91*bridge;
    }
    vec3 ray=refract(-view,normal,.751);
    float path=depth/max(.4,-ray.y);
    vec2 hit=p+ray.xz*path;
    vec3 gravel=texture2D(bed,hit/2.16).rgb;
    vec2 glitter=texture2D(ripples,hit*.27+.15*chop-clock*.016).xy-.5;
    float caustic=pow(max(0.,1.-abs(glitter.x-glitter.y+.53*swell.x)),12.);
    float floorSun=sunlight(vec3(hit.x,world.y-min(depth,1.3),hit.y));
    vec3 bottom=gravel*vec3(.87,.86,.72)*(.32+floorSun*(.68+caustic*1.72*smoothstep(.02,.24,depth)));
    vec3 transmit=exp(-vec3(2.13,1.31,1.12)*path);
    vec3 scatter=mix(vec3(.016,.14,.133),vec3(.009,.058,.087),smoothstep(.48,2.9,depth));
    vec3 water=mix(scatter*(.63+.21*sun+.16*floorSun),bottom,transmit);
    #ifdef SHOAL
      if(depth<.02)discard;
      vec3 fin=normalize(face);
      vec3 pigment=scales;
      if(detail.x<1.1){
        // Stagger the scale rows along a silver lateral stripe.
        vec2 st=detail*vec2(36.,23.);
        st.x+=mod(floor(st.y),2.)*.5;
        float fleck=smoothstep(.22,.41,length(fract(st)-.5));
        float stripe=abs(abs(detail.y-.5)-.25);
        float mark=sin(21.*floor(st.x)+129.*floor(st.y));
        pigment*=.89+.15*fleck;
        pigment*=1.-.78*step(.91,mark)*step(.26,abs(detail.y-.5));
        pigment+=vec3(.37,.42,.33)*exp(-stripe*93.);
        pigment*=.46+.54*smoothstep(.04,.31,min(detail.y,1.-detail.y));
      }else if(detail.x<2.1){
        pigment*=.72+.21*cos(detail.y*81.);
      }else pigment*=.96;
      float sunScale=max(0.,dot(fin,sunDir));
      float sheen=pow(max(0.,dot(fin,normalize(sunDir+view))),27.);
      vec3 lit=pigment*(.245+sun*sunScale*1.48)+sun*sheen*vec3(1.34,1.58,1.7);
      lit*=.77+.53*caustic;
      vec3 colour=mix(scatter,lit,exp(-vec3(2.4,1.74,1.45)*immersion));
      water=mix(water,colour,clarity*smoothstep(.04,.18,depth));
    #endif
    float fresnel=pow(1.-clamp(dot(view,normal),0.,1.),4.);
    float reflection=.07+.83*fresnel+.13*smoothstep(.17,1.42,depth);
    water=mix(water,mirror,min(1.,reflection));
    water*=mix(.53,1.,stone)*(1.-.26*bridge);
    float shade=min(smoothstep(-.2,.53,h),smoothstep(-.065,.27,d));
    water*=.49+.51*shade;

    // Broken lines of bubbles lie on the moving edge of the shallows.
    float strand=abs(depth-.058-.019*sin(clock*2.+p.y*2.7)-.087*swell.y);
    float bubbles=smoothstep(.11,.41,fine.x+.59*chop.y+.27*glitter.y);
    float froth=exp(-31.*strand)*(.14+.96*bubbles)+exp(-17.*abs(h))*(.13+.44*bubbles);
    froth+=churn*(.65+1.71*bubbles)+.49*exp(-36.*abs(d));
    water+=spray*vec3(.69,.85,.86);
    water+=near*vec3(.61,.84,.83)*froth*(.28+.72*sun);
    if(pulse.x>=0.){
      float ring=length(q+vec2(0.,.095))-pulse.x*3.93+wave.x*.62;
      float after=exp(-abs(ring)*1.54)*(.59+.41*cos(ring*23.));
      vec3 tint=pulse.y<1.5?vec3(.13,1.43,2.47):pulse.y<2.5?vec3(2.48,1.08,.14):vec3(.17,2.7,1.78);
      // A broken wake of light runs from the keel to the arch. The
      // physical gate is centred at (92,26), just below the rose.
      float u=(p.x-47.33)/44.67;
      float seam=p.y-(20.+6.*u)+.67*wave.y;
      float front=exp(-6.*abs(1.48*u-pulse.x));
      float thread=exp(-abs(seam)*1.61)*(.48+bubbles+abs(chop.y));
      water+=tint*front*thread*1.93*smoothstep(.015,.13,u)*(1.-smoothstep(.96,1.08,u));
      water+=tint*after*(.34+2.52*length(fine))*(1.-smoothstep(.75,5.6,pulse.x));
    }
    float glint=pow(max(0.,dot(normal,normalize(view+sunDir))),667.);
    water+=light*sun*glint*3.48;
    water=mix(water,vec3(.31,.43,.48),smoothstep(22.,86.,range)*.73);
    gl_FragColor=vec4(water,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,{sin:cr,cos:lr}=Math,{smoothstep:ur,lerp:dr}=P,fr=[79.7,6.43,5.8],pr=-.8,mr=.6,hr=9.81;function gr(e,t){return[fr[0]+e*pr+t*mr,fr[2]+e*mr-t*pr]}function _r(e,t){let n=e-fr[0],r=t-fr[2];return[n*pr+r*mr,n*mr-r*pr]}function vr(e,t,n){let[r,i]=_r(e,t),a=Math.max(-r-3,r-6,Math.abs(i)-1.4-.17*r);if(a>=1.8)return n;let o=r<0?6.14-.047*r:Math.max(-2,6.14-r*4.4);return dr(r<0?o:Math.min(n,o),n,ur(a,-.04,1.8))}function yr(e,t){let[n,r]=_r(e,t);return n>-4&&n<7&&Math.abs(r)<2.06+.19*n}var br=[[79.7,-.9,-1.7,7.36,5.51,2.38,-1.21,2],[77.8,.72,-1.6,4.87,4.12,1.56,-1.38,1],[76.34,1.63,-1.8,1.86,3.54,1.51,-1.04,3],[74.6,1.7,-1.5,.57,2.51,.94,-1.31,0],[75.6,4.13,-1.4,2.82,1.56,1.49,.32,4],[77.92,3.13,-1.23,4.17,2.32,1.64,.52,3],[78.47,3.52,3.12,6.19,1.9,1.49,.47,1],[79.37,2.7,-1.4,5.26,2.15,2.24,.49,0],[80.61,3.17,4.82,7.08,2.25,1.44,.28,4],[81.95,8.52,-1.93,6.61,2.32,1.54,.07,0],[82.42,9.81,-1.24,4.13,3.62,1.9,-.51,2],[81.86,9.19,3.54,5.16,2.9,1.58,-.39,4],[84.73,10.53,-1.47,4.71,2.92,1.38,-.16,1],[85.88,12.32,-1.63,2.03,4.22,1.42,.09,0],[87.56,11.31,1.64,4.48,2.75,1.16,.06,3],[81.28,12.04,-1.6,1.18,2.14,1.86,-.46,1],[79.91,10.27,-1.62,1.58,1.22,1.37,-.24,4],[78.1,10.87,-1.51,.37,1.5,.79,-.67,1],[89.91,42.71,-1.53,7.21,3.73,2.13,.53,2],[89.34,43.25,6.54,9.24,3.72,1.69,.67,4],[87.28,42.67,-1.34,4.82,3.89,1.7,.32,3],[85.11,41.72,-1.47,1.84,3.11,1.33,.24,1],[87.43,43.09,4.24,7.02,3.46,1.39,.49,1],[84.35,45.55,-1.47,6.29,3.26,1.47,.86,0],[84.13,45.44,4.87,6.54,3.16,1.69,.94,3],[82.88,45.72,-1.72,2.25,4.13,1.29,.94,1],[82.21,48.41,-1.91,5.43,3.21,1.74,1.03,4],[82.53,50.31,4.41,8.78,4.55,1.97,1.19,1],[80.88,51.61,-2.16,7.42,3.46,1.51,1.29,3],[80.36,51.57,5.89,7.41,3.22,1.73,1.27,0],[79.49,50.52,-1.77,3.51,3.21,1.47,1.26,2],[78.8,53.01,-1.75,1.28,4.56,1.36,1.35,0],[81.11,55.72,-1.75,5.64,3.64,1.91,1.11,1],[79.76,55.64,3.57,5.26,3.34,1.43,.97,2],[78.66,56.48,-1.4,3.88,3.73,1.83,1.24,4],[77.24,56.14,-1.19,1.54,2.71,1.52,1.17,1],[75.7,58.74,-1.58,.78,3.18,1.32,1.27,2]];function xr({put:e,cliff:t,card:n,firs:r,birch:i,mobile:a,stones:o,rock:s,strand:c,ivy:l}){let u=4391,d=(e,t)=>e+(t-e)*((u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296),f=[],p=[],m=[],h=[],g=a?8:16;for(let[t,u,_,v,y,b,x,S]of br){let C=lr(x),w=cr(x),T=f.length/3,E=d(.81,1.16),D=d(0,6.28),O=(v-_)*.5;for(let e=0;e<7;e++)for(let n=0;n<g;n++){let r=16/g*n,i=((S*7+e)*16+r)*3,a=1+.088*cr(r*1.1781+D)+.042*cr(r*2.35+e+D),o=$n[i]*y*a/88,s=$n[i+2]*b*a/88,c=t+C*o+w*s,l=u+C*s-w*o;if(u<14){let[t,n]=_r(c,l),i=u<6?-1:1,a=1.42+.18*Math.max(0,t)+.14*cr(e*2.88+D)+.27*cr(r*1.1781+D)**2;i*n<a&&([c,l]=gr(t,i*a))}let d=v+O*($n[i+1]/88-1)+.143*(c-t)-.106*(l-u),_=[.54,.76,.87,.49,.79,.96,1.09][e];f.push(c,d,l),h.push(ur(d,-.46,.61),e===6?.58+.23*cr(D+r):e===5?.13:.018,E*_),m.push(c*.174,l*.174);let x=T+e*g+n,k=T+e*g+(n+1)%g;e&&p.push(x-g,k-g,x,x,k-g,k)}let k=f.length/3;f.push(t,v,u),h.push(1,.86,E),m.push(t*.174,u*.174);for(let e=0;e<g;e++){let t=T+6*g+e;p.push(t,T+6*g+(e+1)%g,k)}let A=Math.floor(d(3,10));for(let o=0;o<A;o++){let s=3*(T+6*g+Math.floor(d(0,8))*(g/8)),c=d(.52,1),l=dr(t,f[s],c),p=dr(v,f[s+1],c),m=dr(u,f[s+2],c),h=o===0&&v>3&&d(0,1)>.22,_=h&&d(0,1)>.23,y=h?d(2.61,5.84):d(.43,1.49),b=y*(_?d(.24,.38):d(.38,.57)),x=_?9938324:[8688734,0xbbaf6b,9676906,0xd4bf81][o%4],S=d(0,6.28),C=d(-.16,.14);p<.17||yr(l,m)||l>91.5||a&&o>4||e(n,_?r:i,l,p-.19*y,m,b,y,b,S,C,0,x,!1)}let j=y>2.65?9:5;for(let r=0;r<j;r++){let p=Math.floor(d(0,8))*(g/8),m=3*(T+6*g+p),h=f[m],_=f[m+2],v=f[m+1],y=d(-.54,.48)+x,b=d(.14,.46),S=d(.41,.78),C=[9612372,0xc3b464,8560247,9867857][r%4];if(a&&r%3==2||yr(h,_)||h>91.5||v<.17||(r%2==0&&o&&e(o[r%3],s,dr(t,h,.91),v-b*.4,dr(u,_,.91),b*1.62,b*.86,b*.95,y,.12,.19,[0x9c9b8d,9475720,0xbfae8a][r%3],!1),e(n,i,h,v-S*.24,_,S*.92,S,S*.8,y,.11,0,C,!1),!c||r%3==0))continue;let w=m-g*3,E=Math.atan2(f[w+2]-u,t-f[w]),D=Math.min(2.42,v-.12,(r%4==2?3.5:1.83)*S);for(let t=0;t<D;t+=.31){let n=Math.min(1,t/Math.max(.052,v-f[w+1])),r=(1.34-t/D)*S,i=.03+.17*n;e(c,l,dr(h,f[w],n)-lr(E)*i,v+.08-t,dr(_,f[w+2],n)+cr(E)*i,r,.67,r,E+.18*cr(6*t),0,0,C,!1)}}}let _=new oe;_.name=`Limestone shelves`;for(let[e,t,n]of[[`position`,f,3],[`uv`,m,2],[`color`,h,3]])_.setAttribute(e,new M(t,n));_.setIndex(p),_.computeVertexNormals(),e(_,t,0,0,0,1,1,1,0,0,0,0xffffff,!1)}var Sr=3.12,Cr=Math.sqrt(2*(fr[1]-rr)/hr),wr=gr(Cr*Sr,0);function Tr(e,t,n=0){let[r,i]=gr(e*(Sr+n),t);return[r,fr[1]-(e<0?.16*e:.5*hr*e*e),i]}function Er(e){return e.ferry===`voice`?.17:e.ferry===`both`||e.ferry===`sluice`?1:e.mill?.73:.41}function Dr(e,t,n){let r=[],i=[],a=[],o=[],s=n?23:38,c=n?5:9;for(let e=0;e<11;e++){let t=r.length/3,n=e?c:2*c,l=e?(e-5.5)*.216:0,u=e?.17+.157*lr(e*7.4)**2:1.817;for(let c=0;c<=s;c++){let d=dr(e?-.052:-1.07,Cr+.036,c/s);for(let s=0;s<=n;s++){let f=s/n-.5,p=l+u*f*(1+.29*Math.max(0,d)),m=e?.37*cr(5.4*e)+.1+.05*lr(19*p):.127*lr(8*p)-.09;r.push(...Tr(d,p,m)),i.push(f+.5,d),a.push(e);let h=t+c*(n+1)+s;s&&c&&o.push(h-n-2,h-1,h,h-n-2,h,h-n-1)}}}let l=new oe;l.setAttribute(`position`,new M(r,3)),l.setAttribute(`uv`,new M(i,2)),l.setAttribute(`stream`,new M(a,1)),l.setIndex(o);let u={value:0},d={value:.41},f=new _e({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:2,uniforms:{noise:{value:t.ripples},sky:{value:t.sky},clock:u,pressure:d},vertexShader:`
      attribute float stream;
      uniform float clock;
      varying vec3 st;
      void main(){
        st=vec3(uv,stream);
        vec3 p=position;
        float age=uv.y-clock;
        float drift=sin(21.*age+4.1*stream)+.47*sin(32.*age+6.*uv.x);
        float air=max(0.,uv.y);
        float jet=step(.5,stream);
        float split=(stream-5.5)*.069+.048*drift;
        p.xz+=air*jet*split*vec2(.6,.8);
        p.xz+=air*drift*vec2(.043,.029);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 st;
      uniform sampler2D noise,sky;
      uniform float clock,pressure;
      void main(){
        float ribbon=step(.5,st.z);
        vec2 p=vec2(st.x*mix(2.4,.51,ribbon)+st.z*.41,(st.y-clock)*1.13);
        float a=texture2D(noise,p).x;
        float b=texture2D(noise,p*vec2(1.82,.33)+vec2(.0,.08*clock)).y;
        // Several ribs leave the stone at slightly different depths.
        // Fine grains tear off the main veil and streak down each rib.
        float lane=st.x*mix(7.,1.32,ribbon)+.082*st.y+.17*a;
        float rib=sin(5.*lane+.7*sin(lane*4.74)+st.z);
        float crest=a+.39*b+.204*rib;
        float edge=abs(st.x-.5)*2.;
        float depth=smoothstep(.02,1.08,st.y);
        float activeWidth=mix(pressure,pressure+clamp(crest-.53,0.,1.)*.21,ribbon);
        float wet=1.-smoothstep(activeWidth-.28,activeWidth+.045,edge+.26*(b-.48));
        float body=mix(.396,.254,ribbon)+.69*(crest-.56);
        // As the old channel dries the outer threads break up first.
        body*=mix(1.,smoothstep(.0,.48,pressure-.087*abs(st.z-5.5)+.28*b),ribbon);
        float broken=smoothstep(.68,1.25,st.y);
        float foam=smoothstep(.19,1.44,crest+depth*.22+broken*(.16+.19*b));
        vec3 water=mix(vec3(.026,.135,.149),vec3(.68,.81,.82),foam);
        water+=.147*texture2D(sky,vec2(.19+.12*a,.55+.16*b)).rgb;
        float alpha=wet*body*mix(1.,smoothstep(-.05,.08,st.y),ribbon);
        gl_FragColor=vec4(water,clamp(alpha,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),p=new F(l,f);p.name=`The old channel`,e.add(p),Or(e,t,n,u,d);let m={value:new N(...wr,d.value)},h;function g(e,t){let n=Er(t);d.value=h==null?n:P.damp(d.value,n,1.36,Math.max(0,e-h)),h=u.value=e,m.value.z=d.value}return{update:g,impact:m,pressure:d}}function Or(e,t,n,r,i){let a=n?96:184,o=new zt,s=new xe(1,1);o.setIndex(s.index),o.setAttribute(`position`,s.attributes.position),o.instanceCount=a;let c=672,l=new Float32Array(a*4);for(let e=0;e<l.length;e++)l[e]=(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296;o.setAttribute(`spray`,new Ot(l,4)),o.boundingSphere=new Ke(new N,5);let u=new _e({transparent:!0,depthWrite:!1,uniforms:{clock:r,pressure:i,noise:{value:t.ripples},speed:{value:hr*Cr}},vertexShader:`
      attribute vec4 spray;
      uniform float clock,pressure,speed;
      varying vec2 offset,seed;
      varying float mist,alpha;
      void main(){
        float power=sqrt(max(.01,pressure));
        float angle=6.2831853*spray.x;
        mist=step(.73,spray.y);
        float lift=speed*(.16+.26*spray.z)*power;
        // Phase is independent of pressure. A change to the sluice at
        // a late save must not scramble the positions of all the drops.
        float cycle=mix(2.*speed*(.16+.26*spray.z)/9.81,1.32+1.31*spray.z,mist);
        float life=mix(2.*lift/9.81,cycle,mist);
        float t=min(1.,fract(clock/cycle+spray.w)*cycle/life);
        float age=t*life;
        float reach=mix(age*(.58+2.*spray.y),t*(.82+1.21*spray.z),mist);
        vec2 drift=vec2(cos(angle),sin(angle))*(.31+reach)*power;
        drift+=vec2(.6,.8)*(spray.z-.5)*2.1*power;
        drift+=vec2(-.8,.6)*age*mix(.45,.23,mist);
        vec3 p=vec3(drift.x,mix(age*(lift-4.905*age),power*(t*t*1.85+.02),mist),drift.y);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float width=mix(.018+.033*spray.x,1.14+1.37*t+.46*spray.w,mist)*power;
        mv.xy+=position.xy*width*vec2(1.,mix(1.7,1.,mist));
        gl_Position=projectionMatrix*mv;
        offset=position.xy;
        seed=spray.xz;
        alpha=smoothstep(.0,.13,t)*(1.-smoothstep(.48,1.,t))*power;
      }`,fragmentShader:`
      uniform sampler2D noise;
      uniform float clock;
      varying vec2 offset,seed;
      varying float mist,alpha;
      void main(){
        float d=length(offset),opacity=alpha;
        if(mist>.5){
          vec2 n=texture2D(noise,seed+offset*.32+vec2(.04,-.083)*clock).xy-.5;
          d+=.21*n.y;
          opacity*=(.19+.28*n.x)*(1.-.41*alpha);
        }
        opacity*=1.-smoothstep(.04,.485,d);
        gl_FragColor=vec4(mix(vec3(1.37,1.65,1.81),vec3(.75,.99,1.02),mist),opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new F(o,u);d.name=`Foam at the sill`,d.position.set(wr[0],rr,wr[1]),d.renderOrder=2,e.add(d)}var kr=[41.53,17.41],[Ar,jr]=kr,Mr=Yn(Ar,jr)+.16,Nr=Mr+1.31,Pr=new N(...Tr(.704*Cr,0)),Fr=Pr.clone().sub(new N(Ar,Nr,jr)).normalize(),Ir=Math.atan2(-Fr.x,-Fr.z),Lr=new N(-Fr.z,0,Fr.x);function Rr({put:e,blocks:t,cyl:n,orb:r,box:i,black:a,iron:o,brass:s,slate:c}){t.push([Ar,jr,.351,Nr+.21]);let l=(t,r,i,a)=>e(n,t,Ar,Mr+r,jr,a,i,a);l(a,-.31,.57,.327),l(o,-.1,.156,.354),l(s,-.026,.061,.372),l(c,.033,.07,.309),l(o,.54,1,.117);for(let[e,t,n]of[[.111,.088,.235],[.21,.134,.18],[.31,.04,.187],[.912,.05,.141],[.986,.112,.166],[1.054,.031,.18]])l(s,e,t,n);for(let t=0;t<12;t++){let r=2*Math.PI*t/12;e(n,s,Ar+.112*Math.cos(r),Mr+.621,jr+.112*Math.sin(r),.011,.568,.011)}for(let t of[-1,1]){let n=Ar+t*.145*Lr.x,a=jr+t*.145*Lr.z;e(i,o,n,Nr-.137,a,.045,.289,.106,Ir),e(r,s,n,Nr,a,.086,.084,.085),e(r,c,n+t*.063*Lr.x,Nr,a+t*.063*Lr.z,.045)}function u(t,r,i,a){let o=(r+i)*.5;e(n,t,Ar+Fr.x*o,Nr+Fr.y*o,jr+Fr.z*o,a,i-r,a,0,-Math.atan2(Fr.x,Math.hypot(Fr.y,Fr.z)),Math.atan2(Fr.z,Fr.y))}u(o,-.62,.24,.062),u(s,-.46,-.08,.075),u(c,-.229,.39,.118),u(s,.389,.576,.102),u(o,.55,.749,.145);for(let[e,t]of[[-.62,.083],[-.562,.07],[-.45,.085],[-.26,.084],[-.215,.127],[-.18,.13],[.09,.128],[.33,.128],[.386,.136],[.548,.152],[.697,.147],[.756,.158]])u(s,e-.012,e+.012,t);for(let t of[-.645,.78])e(r,c,Ar+Fr.x*t,Nr+Fr.y*t,jr+Fr.z*t,t<0?.06:.126)}function zr(e){let t=e.x-Ar,n=e.z-jr;if(Math.abs(t)>3||Math.abs(n)>3)return;let r=P.clamp(t*Fr.x+n*Fr.z,-.69,.94),i=Math.hypot(t-Fr.x*r,n-Fr.z*r);e.y=Math.max(e.y,(Nr+.86)*(1-P.smoothstep(i,.93,2.52)))}function Br(e,t,n){let{yaw:r,pitch:i,zoom:a}=t,o=(s,c,l)=>{let u=s-e;return u>=10||t.yaw!==r||t.pitch!==i||t.zoom!==a?!1:(l.set(Ar,Nr,jr),!n&&u<1.17?(c.position.copy(l).addScaledVector(Fr,-1.02+.18*u).addScaledVector(Lr,1.31),c.position.y+=.36-.06*u):(c.position.copy(l).addScaledVector(Fr,1.05),l.copy(Pr),o.zoom=2*Math.tan(c.fov*Math.PI/360)*c.position.distanceTo(Pr)/Math.max(9.26,9.3/c.aspect)),o.distance=c.position.distanceTo(l),!0)};return o.instrument=o.spyglass=o.tide=!0,o}function Vr(e){return e.ferry===`voice`?`Pip · Just a trickle. The rest went straight through the mill.`:e.ferry===`both`?`Pip · All that water, and Linn still has her voice.`:e.ferry===`sluice`?`Pip · Listen. I miss her voice.`:e.mill?`Pip · The wheel’s turning. We can send the flood this way.`:`Pip · The old channel still runs. Ask Remy about his wheel.`}function Hr(e,t,n,r){if(r)return{level:.87*n,pan:0};let i=wr[0]-e.x,a=wr[1]-e.z,o=Math.hypot(i,a),s=1-P.smoothstep(o,26,52);return{level:n*.51*s,pan:.81*(i*Math.cos(t)-a*Math.sin(t))/Math.max(.5,o)}}var{smoothstep:Ur}=P,Wr=-.27,Gr=27.37,Kr=2.64,qr=[Wr-Kr/2,27.75],Jr=4.78,Yr=[[.38,0],[.81,2],[1.04,3],[1.68,1],[2.12,2],[2.61,4],[3.36,3]],Xr=4.65;function Zr(e,t,n){let r=0;return i=>{let a=i-e;for(;r<Yr.length&&Yr[r][0]<=a;){let[e,i]=Yr[r++];a-e<.16&&(t||r!==Yr.length)&&n(i)}let o=Ur(a,.23,2.77),s=Ur(a,2.77,3.54),c=Math.PI*(1.59*o+.41*s);return{pull:.216*Math.sin(Math.PI*Ur(a,0,.58)),sweep:c+.035*Math.sin(a*35)*Math.sin(Math.PI*o),arc:1.13*Ur(a,.34,2.65)-1.13*Ur(a,3.52,Xr),strikes:r===7&&!t?6:r,answer:t?Ur(a,3.31,3.43)-Ur(a,3.53,4.52):0}}}function Qr(e,t,n){let{yaw:r,pitch:i,zoom:a}=t;return(o,s,c)=>{let l=o-e;if(l>4.65||r!==t.yaw||i!==t.pitch||a!==t.zoom)return!1;let u=Ur(l,0,3.41),d=Ur(l,3.6,Xr),f=Math.max(0,1-s.aspect)*4.8;return s.position.set(-.11000000000000001+.91*u,n+2.35+2.36*u-.78*d,31.428-.448*u+.475*d+f),c.set(Wr,n+Jr-.29*(1-u),27.71),!0}}function $r(e,t,n){let r=Math.min(1.94-Math.abs(e.x-Wr),3.29-Math.abs(e.z-24.73)),i=Math.min(2.63-Math.abs(t.x-Wr),3.64-Math.abs(t.z-24.73));if(r<=0&&i<=0)return;let a=n+1.96,o=Ur(Math.max(r,i),0,.41);e.y-=Math.max(0,e.y-a)*o}function ei(e){e.color.set(3434377),e.roughness=.38,e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 dial;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      dial=position.xy;
    `),e.fragmentShader=`varying vec2 dial;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      float r=length(dial);
      float a=atan(dial.y,dial.x);
      float phase=190.*r+2.8*sin(24.*a+9.*r);
      float detail=1.-smoothstep(.006,.026,fwidth(r));
      float chasing=sin(phase)*sin(phase+5.*sin(12.*a-13.*r));
      float band=smoothstep(.86,.95,r)*(1.-smoothstep(1.01,1.08,r));
      diffuseColor.rgb*=.72+.41*band+.31*detail*chasing;
      diffuseColor.rgb+=vec3(.113,.071,.032)*detail*band*pow(.5+.5*cos(120.*a),5.);
    `)}}function ti(e,t){let n=(1-Ur(Math.abs(t.x-Wr),.83,1.64))*(1-Ur(Math.abs(t.z-Gr+Kr),3.18,4.54));if(!n)return;let r=e.x<t.x?-1:1,i=P.clamp(t.x+r*.716,-.866,.32599999999999996);e.x+=(i-e.x)*n,e.y+=.23*n,e.z+=.71*n*Math.sign(e.z-t.z)}function ni({put:e,prefab:t,blocks:n,moving:r,box:i,black:a,timber:o,brass:s,wall:c,lime:l,planting:u,occlude:d,group:f,tex:p},m){let h=(t,n,r,a,o,s,c,l=0xffffff)=>e(i,c,t,m+n,r,a,o,s,0,0,0,l);for(let e of[-1,1]){let r=Wr+e*Kr/2;for(let i=0;i<3;i++){let a=Gr-i*Kr;t(`ArcadeColumn`,r,m,a),n.push([r,a,.253,m+3.26]),d(r,a,.85,.66),i<2&&t(`ArcadeArch`,r,m,a-Kr/2,e*Math.PI/2)}}for(let e of[-1,1])t(`ArcadeArch`,Wr,m,24.73+e*Kr,e<0?Math.PI:0);for(let e=0;e<2;e++){let n=Gr-Kr*(e+.5);h(Wr,3.246,n,2.95,.208,2.64,o);for(let e=-2;e<=2;e++)h(Wr,3.115,n+e*.48,2.35,.116,.099,a);for(let e of[-1,1])h(Wr+e*.807,3.085,n,.095,.105,2.34,o);h(Wr,3.017,n,.296,.071,.296,s),t(`ArcadeLamp`,Wr,m+2.996,n);let r=new D(0xffbf79,9.3,4.12,1.31,.72,2);r.position.set(Wr,m+2.686,n),r.target.position.set(Wr,m,n),f.add(r,r.target),d(Wr,n,2.27,.41)}let g=Gr-Kr*1.5;for(let e of[-1,1]){let t=Wr+e*Kr/2;h(t,4.19,g-Kr/2,.196,1.91,.191,o),h(t,5.08,g,.23,.197,2.87,a),h(t,4.067,g,.115,.098,2.68,o);for(let e=1;e<11;e++)h(t,3.684,g-Kr/2+e*.24,.046,.73,.046,o);h(Wr,3.983,g+e*Kr/2,2.73,.112,.128,o);for(let t=1;t<11;t++)h(Wr-Kr/2+t*.24,3.651,g+e*Kr/2,.054,.612,.048,o)}h(Wr,5.18,g,3.25,.25,3.07,a),t(`CopperHood`,Wr,m+5.265,g,Math.PI/8,.775);let _=Gr-Kr/2;h(Wr,4.77,_,2.62,2.979,2.62,c,0xffddb4);for(let[e,t,n,r]of[[3.325,2.996,.158,l],[3.469,2.862,.114,a],[6.084,2.812,.111,o],[6.197,2.995,.14,l],[6.311,3.139,.11,a]])h(Wr,e,_,t,n,t,r);for(let e of[-1,1])for(let t of[-1,1]){let n=Wr+e*Kr/2,r=_+t*Kr/2;h(n,4.795,r,.149,2.628,.154,o);for(let e=0;e<4;e++)h(n,3.635+e*.746,r,.196,.073,.207,s)}for(let e of[-1,1]){t(`Fanlight`,Wr-Kr/2,m+3.86,_+e*.555,-Math.PI/2,.884,2,e),h(Wr-Kr/2,3.73,_+e*.55,.56,.206,1.08,o),u.cluster(-1.79,m+3.926,_+e*.55,.242,.217,.57,114,0);let n=Wr+e*1.35;for(let e=0;e<7;e++)u.cluster(n+.115*Math.sin(e),m+3.51-.103*e,27.622,.175-e*.01,.12,.19,21,0)}let v=e=>u.train(e.map(([e,t,n])=>[Wr+e,m+t,Gr+n]),0,1.6);v([[1.58,-.16,.19],[1.53,.49,.21],[1.264,1.41,.181],[1.35,1.99,.321],[1.32,2.68,.253],[1.05,3.31,.27],[.62,3.26,.243],[.27,3.17,.25]]),v([[1.35,1.99,.321],[1.07,2.53,.265],[.81,2.833,.251],[.474,3.028,.24]]),v([[-1.33,3.51,.207],[-1.044,3.29,.244],[-.81,3.13,.221],[-.933,2.77,.251]]),t(`CopperHood`,Wr,m+6.39,_,Math.PI/8,.804),t(`SwallowDial`,Wr,m+Jr,27.397000000000002);let y=r(`SunNeedle`),b=r(`ClockPull`);y.position.set(Wr,m+Jr,27.793);let x=[-1,1].map(e=>r(`ClockSwallow`+e)),[S,C]=qr;h(S,2.992,C-.163,.126,.123,.656,a);let w=m+1.341,T=new bt(new ke(.044,10,7),new $e({map:p.antique}),14);T.name=`Clock jewels`;let E=new qt,O=new $t,k=new Ht;k.add(T),f.add(k);for(let e=0;e<14;e++){let t=(e%2?1:-1)*Math.PI*(.924-Math.floor(e/2)*.142);T.setMatrixAt(e,E.makeTranslation(Wr+1.153*Math.sin(t),m+Jr+1.153*Math.cos(t),27.66)),T.setColorAt(e,O.set(4666663))}let A,j;function ee(e,t,n){return!A&&(j=e,A=Zr(e,t,n),!0)}let te=!1;function ne(e){if(!A&&te)return;te=!A;let t=A?.(e),n=t?.arc||0;y.rotation.z=-.42-(t?.sweep||0),b.position.set(S,w-(t?.pull||0),C);for(let[e,r]of[[0,-1],[1,1]]){let i=x[e];i.position.set(Wr+r*.685*Math.cos(n),m+Jr+.685*Math.sin(n),27.923000000000002),i.rotation.z=r*(-.22*n+.41*(t?.answer||0))}if(t){let n=e-j;for(let e=0;e<14;e++){let r=Math.floor(e/2),i=r<t.strikes?1-Ur(n,3.8,Xr):0;if(i){let e=.55+1.55*Math.exp(-4*(n-Yr[r][0]));O.setRGB(3.2,1.32,.19).multiplyScalar(e*i),r===6&&O.setRGB(.28,3.14,3.97).multiplyScalar(e*i)}else O.set(4666663);T.setColorAt(e,O)}T.instanceColor.needsUpdate=!0,n>=4.65&&(A=null)}}return{wind:ee,tick:ne,height:m,get playing(){return!!A}}}function ri({prefab:e,planting:t,blocks:n,occlude:r,put:i,cyl:a,fieldstone:o,lime:s},c,l,u,d){let f=Yn(c,u)-.39;i(a,o,c,(l-1.11+f)/2,u,.36,l-1.11-f,.36);for(let[e,t]of[[f+.53,.463],[l-1.26,.407],[l-1.12,.496]])i(a,s,c,e,u,t,.117,t);e(`InnOriel`,c,l,u,Math.PI/8);for(let t=0;t<8;t++){let n=t*Math.PI/4;e(`Fanlight`,c+1.043*Math.sin(n),l+.412,u+1.043*Math.cos(n),n,.927,d,t%2?1:-1)}e(`CopperHood`,c,l+2.567,u,Math.PI/8,.65),n.push([c,u,.79,l+4.46]),r(c,u,1.75,.41);for(let e=0;e<16;e++){let n=e*Math.PI/8;t.cluster(c+1.129*Math.sin(n),l+.231,u+1.129*Math.cos(n),.253,.138,.26,35,1)}}function ii({prefab:e,put:t,box:n,timber:r,black:i,planting:a},o,s,c,l,u){let d=l*Math.PI/2,f=.94,p=.77,m=f*Math.sin(p),h=f*(.5+Math.cos(p));for(let a of[-1,0,1]){let h=a*f*(1+Math.cos(p))*.5,g=d-l*a*p,_=o+m*(a?.5:1)*l,v=c+h;e(`Fanlight`,_,s+.986,v,g,.824,u,a||l);for(let[e,a,o,c]of[[.835,.21,.115,r],[2.358,.39,.148,i],[2.487,.43,.089,r]])t(n,c,_,s+e,v,1.0899999999999999,o,a,g);for(let e of[-1,1])t(n,r,_+Math.sin(g)*.053+e*.459*Math.cos(g),s+1.569,v+Math.cos(g)*.053-e*.459*Math.sin(g),.108,1.52,.109,g)}t(n,i,o+l*m*.5,s+2.449,c,m+.13,.179,1.59),t(n,r,o+l*m*.5,s+.811,c,m,.16,1.68);for(let e of[-1,1]){t(n,i,o+l*.29,s+.471,c+e*.362,.145,.795,.13,0,-l*.733),a.cluster(o+l*(m+.15),s+.973,c+e*.24,.166,.154,.302,65,(u+1)%3);let d=c+e*(h+.19);for(let e=0;e<5;e++)t(n,r,o+l*.127,s+1.69,d-.47+e*.235,.071,1.88,.039);for(let e=0;e<6;e++)t(n,i,o+l*.112,s+.819+e*.334,d,.055,.039,1.14);let f=9+(u+(e<0?4:0))%6;for(let e=0;e<f;e++){let t=.261*Math.sin(e*.72+u);a.cluster(o+l*.174,s+.723+.169*e,d+t,.204,.248,.347,46,u%3)}}}var ai=5.294,oi=35.113;function si(e,t){let n=.66*Math.sin(Math.PI*t)*(1-e);return Math.PI*t+n}function ci(e){return!e.crossing.register&&(e.crossing.register=!0,e.sparks+=2,!0)}function li(e){let t=document.createElement(`canvas`);t.width=640,t.height=896;let n=t.getContext(`2d`),r=`#812213`,i=`#29190e`,a=`#976327`,o=n.createRadialGradient(320,412,11,312,391,580);o.addColorStop(0,`#fcebc8`),o.addColorStop(.64,`#efd4a6`),o.addColorStop(1,`#b67d45`),n.fillStyle=o,n.fillRect(0,0,640,896);for(let e=0;e<5800;e++)n.fillStyle=`rgba(77,34,11,.081)`,n.fillRect(320*(1+Math.sin(e*21.22)),448*(1+Math.cos(e*11.351)),3,1+e%3);let s=n.createLinearGradient(0,0,640,0);s.addColorStop(0,`#381802aa`),s.addColorStop(.13,`#6e391400`),s.addColorStop(.91,`#763c1400`),s.addColorStop(1,`#38180288`),n.fillStyle=s,n.fillRect(0,0,640,896);let c=(e,t,r,a=i,o=!1)=>{n.textAlign=`center`,n.fillStyle=a,n.font=(o?`italic `:``)+r+`px Georgia, serif`,n.fillText(e,320,t,478)};n.strokeStyle=a;for(let e of[38,46])n.lineWidth=e===38?4:2,n.strokeRect(e,e,640-2*e,896-2*e);for(let e of[51,589])for(let t of[51,845])n.save(),n.translate(e,t),n.rotate(Math.PI/4),n.fillStyle=r,n.fillRect(-13,-13,26,26),n.restore();c([`The Swallow`,`Guests`,`One night`,`Mara,`][e],162,73,r,e>=2),c([`L A K E   V E S P E R`,`M I D S U M M E R`,`R O O M   •   1 3`,``][e],232,31,a);let l=[[`Two rings,`,`one brass owl,`,`a velvet coat.`,``,`Left in room 13.`],[`Della  ·  7`,`Remy  ·  8`,`Ves  ·  11`,``,`Mara & Ivo  ·  13`],[`Paid in full.`,``,`Then why is my`,`name here forty`,`summers running?`],[`If I forget you,`,`sing our wedding`,`song by the well.`,``,`I always join in`,`one note late.`]][e];for(let[t,n]of l.entries())c(n,(e===3?264:344)+t*76,55,i,e!==1);if(e===3)c(`Ivo`,772,88,r,!0);else for(let e=0;e<2;e++)n.beginPath(),n.arc(292+e*56,761,37,0,2*Math.PI),n.lineWidth=7,n.stroke();let u=new fe(t);return u.colorSpace=Ve,u.anisotropy=4,u}function ui(e,t,n){let r=new Ht;r.name=`Swallow register`,r.position.set(ai,n+.864,oi),r.rotation.y=Math.PI/2,e.add(r);let i=new Yt({map:t.brown_leather,normalMap:t[`brown_leather-n`],color:0xa62921}),a=new Yt({map:t.antique,color:0xffba57,metalness:.52,roughness:.36}),o=new Yt({map:t.flax,color:0xe9bf7e}),s=new Se,c=(e,t,n,i,a,o,c)=>{let l=new F(s,e);l.position.set(t,n,i),l.scale.set(a,o,c),l.castShadow=l.receiveShadow=!0,r.add(l)};c(i,0,.014,0,.721,.026,.519);for(let e of[-1,1]){c(o,e*.167,.052,0,.331,.056,.473);for(let t of[-1,1])c(a,e*.317,.03,t*.23,.082,.009,.054)}c(i,.074,.032,.277,.022,.005,.107);let l=[];for(let e=0;e<4;e++){let t=new xe(1,1,32,8),n=li(e),i=new Yt({map:n,side:e%2?0:1,roughness:.95,emissiveMap:n,emissive:0xffe6c6,emissiveIntensity:.366});i.addEventListener(`dispose`,()=>n.dispose());let a=new F(t,i);a.receiveShadow=!0,a.frustumCulled=!1,r.add(a);let{position:o,uv:s}=t.attributes;if(e%2==0)for(let e=0;e<s.count;e++)s.setX(e,1-s.getX(e));let c=n=>{let r=0,i=.084+(e===1||e===2?.003:0);for(let e=0;e<=32;e++){let t=si((e-.5)/32,n);e&&(r+=.0105*Math.cos(t),i+=.0105*Math.sin(t));for(let t=0;t<=8;t++)o.setXYZ(t*33+e,r,i+.015*Math.sin(e/32*Math.PI)**.62,(t/8-.5)*.477)}o.needsUpdate=!0,t.computeVertexNormals()};c(+(e===0)),l.push(c)}let u=0,d=0,f=0,p,m,h;return{get reading(){return u!==0},get label(){return[`Read the guest book`,`Turn the page`,`Leave the book`][u]},close(){u=0},use(e,t,n){return u?u===1?(u=2,d=e-+!!n):u=0:(u=1,p=t.yaw,m=t.pitch,h=t.zoom),u},tick(e){let t=u===2?P.smoothstep(e-d,0,.83):0;t!==f&&(l[1](t),l[2](t),f=t)},view(e,t,n){if(Math.abs(p-e.yaw)>.034||Math.abs(m-e.pitch)>.034||e.zoom!==h){u=0;return}let i=Math.max(.678,.808/t.aspect);n.copy(r.position),n.y+=.091,t.position.copy(n).add(new N(.285*i,.958*i,0))}}}var{smoothstep:di,clamp:fi}=P,pi=7,mi=Math.max(Yn(7,35),...[-3,0,3].flatMap(e=>[-2.65,0,2.65].map(t=>Wn(7+e,35+t)-.31)))+.738,hi=32.45,gi=31.09,_i=e=>Math.abs(e.x-pi)<2.86&&e.z>=hi&&e.z<37.45;function vi(e,t){let n=Math.abs(e-pi);if(n<2.88&&t>=hi&&t<37.49)return mi;let r=Yn(e,t);return t<gi||t>hi||n>1.17?r:r+(mi-r)*fi((t-gi)/1.2580000000000062,0,1)*(1-di(n,.91,1.17))}function yi(e,t){t.z<30.7||t.z>38||Math.abs(t.x-7)>3.4||(_i(t)?(e.x=fi(e.x,5.04,9.24),e.z=fi(e.z,33.18,36.16),e.y=Math.min(e.y,mi+2.01)):Math.abs(t.x-7)<1.9&&t.z<hi&&(e.y=Math.min(e.y,mi+1.57),e.z=Math.min(e.z,31.76)))}function bi(e,t,n){if(Math.abs(n.x-7)>4||n.z<28||n.z>38.4)return;if(n.z>28.04&&n.z<31.6&&e.x>4.5&&e.x<7.2&&e.z<n.z&&(e.z=Math.max(27.994,e.z)),_i(n)){let t=e.z<33.06&&Math.abs(n.x-7)<.81&&Math.abs(e.x-7)<1.02&&n.z<35.97;e.x=fi(e.x,4.87,9.21),e.z=fi(e.z,t?28.35:32.99,36.37),e.y=fi(e.y,mi+1.02,mi+2.141),e.x<6.12&&e.z>34.24&&(e.y=Math.max(e.y,mi+1.69))}else if(n.z<hi&&Math.abs(n.x-7)<1.54)e.z>32.01&&Math.abs(e.x-7)>.8&&(e.z=32.01);else return;let r=Math.min(n.z,e.z),i=Math.max(n.z,e.z);if(r<33&&i>30.68&&Math.abs(e.x-7)<1.92){let t=di(i,30.68,32.14)*(1-di(r,31.29,33));e.y=Math.min(e.y,mi+2.01-t*.892),r<32.93&&i>32.14&&(e.x=fi(e.x,6.402,7.598))}e.distanceTo(n)<2.37&&e.y>n.y+1.32&&(t.y=Math.min(t.y,e.y-.05))}function xi(e){let t={value:0},n=new $e({map:e.ripples,side:2,transparent:!0,depthWrite:!1,blending:2});return n.name=`Applewood fire`,n.onBeforeCompile=e=>{e.uniforms.seconds=t,e.fragmentShader=`uniform float seconds;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 uv=vMapUv;
      vec2 samplePoint=vec2(uv.x,uv.y*.63-seconds*.52);
      float noise=texture2D(map,.319*samplePoint).r;
      float fine=texture2D(map,samplePoint*vec2(.73,.24)+vec2(.11,seconds*.021)).g;
      float u=(uv.x-.5)*2.;
      float y=uv.y;
      float plume=0.;
      for(int i=-3;i<=3;i++){
        float k=float(i);
        float offset=u-.235*k+.105*sin(seconds*4.8+k*14.+y*7.)*y+.44*(noise-.5)*y;
        float reach=.887-.172*abs(k)+.19*sin(seconds*4.+k*13.)+.081*sin(seconds*11.+k*7.);
        plume=max(plume,1.-abs(offset)*4.3-y/reach);
      }
      float flame=plume+(fine-.51)*.65+(noise-.5)*.446;
      float glow=max(.0,1.-length(vec2(u,y*1.14)));
      diffuseColor.rgb=vec3(2.6,.471,.018)*smoothstep(-.14,.29,flame)+vec3(1.,.817,.18)*smoothstep(.26,.65,flame)+vec3(1.,.139,.004)*glow;
      diffuseColor.a=(.164*glow+smoothstep(-.106,.215,flame))*(1.-smoothstep(.42,.99,uv.y))*smoothstep(0.,.128,uv.y)*(1.-smoothstep(.853,1.,abs(u)));
    `)},{mat:n,t}}function Si({group:e,put:t,prefab:n,moving:r,blocks:i,box:a,cyl:o,tex:s,shade:c,mapped:l,wall:u,black:d,timber:f,fieldstone:p,lime:m,brass:h,iron:g,occlude:_}){let v=mi,y=l(`wood_table_001`,0xce9161),b=l(`weathered_brown_planks`,0xc3a77f),x=l(`wood_table_001`,8409652),S=l(`weathered_brown_planks`,3613985),C=l(`quatrefoil_jacquard_fabric`,0xaf1832),w=l(`gilt`,0xd6b462),T=l(`flax`,0xffe6c1);T.emissive.set(0xffcb82),T.emissiveMap=s.flax,T.emissiveIntensity=1.23;let E=(e,n,r,i,o,s,c,l=0)=>t(a,e,n,v+r,i,o,s,c,l),D=(e,t,r,i,a=0,o=1)=>n(e,t,v+r,i,a,o),O=new xe(1,1).rotateX(-Math.PI/2),k=(e,n,r,i,a=.016)=>t(O,c,e,v+a,n,r,1,i,0,0,0,0xffffff,!1),A=(e,t,n,r=3)=>i.push([e,t,n,v+r]);_(7,32.27,1.77,.6);for(let e=0;e<5;e++){let t=gi+(e+.5)*.27,n=(v-Wn(7,gi))*(e-4)/5;E(p,7,n-.47,t,2.22-.068*e,.86,.302),E(m,7,n-.035,t,2.29-.068*e,.07,.337)}for(let e of[-1,1]){for(let t=0;t<4;t++)A(7+e*1.153,31.35+.304*t,.123,.23);A(7+e*1.056,32.49,.192),E(f,7+e*1.066,1.173,32.43,.211,2.429,.416);for(let t of[.11,.24,1.94,2.06])E(t<.2?m:h,7+e*1.066,t,32.423,.26,.081,.485);E(u,7+e*2.035,1.31,32.536,1.816,2.66,.182);for(let t=0;t<5;t++)A(7+e*(1.297+.389*t),32.55,.222);E(u,7+e*2.85,1.33,35,.198,2.69,5.05);for(let t=0;t<=11;t++)A(7+e*2.85,32.68+.419*t,.211);for(let t=0;t<9;t++){let n=32.76+.554*t;E(x,7+e*2.722,.41,n,.082,.82,.52),E(d,7+e*2.684,.41,n,.065,.66,.427),E(y,7+e*2.642,.41,n,.036,.574,.35)}for(let t of[.096,.787,.881,2.32])E(f,7+e*2.66,t,35,.225,.083,4.83);for(let t of[32.814,34.438,35.87,37.15])E(d,7+e*2.694,1.213,t,.154,2.424,.174);let t=7+e*1.921;E(d,t,1.13,32.672,1.317,1.586,.097),E(T,t,1.13,32.732,1.21,1.487,.051);for(let e=-2;e<=2;e++)E(g,t+e*.216,1.13,32.777,.025,1.48,.027);for(let e=-2;e<=2;e++)E(g,t,1.13+e*.267,32.782,1.26,.025,.024);D(`TaproomDamask`,t,.292,32.795);let n=7+e*2.568;E(d,n,1.45,35,.098,1.283,1.15),E(T,n-e*.062,1.47,35,.032,1.193,1.02);for(let t of[-2,-1,0,1,2])E(g,n-e*.096,1.45+t*.194,35,.021,.022,1.07),E(g,n-e*.092,1.45,35+t*.194,.032,1.164,.021);E(y,n-e*.046,.874,35,.364,.1,1.31),D(`TaproomDamask`,n-.09*e,.812,35,-e*Math.PI/2,.773),E(f,t,.351,32.85,1.59,.094,.468)}E(u,7,2.35,32.545,2.28,.67,.193),E(f,7,2.137,32.471,2.49,.207,.421),E(u,7,1.33,37.454,5.82,2.703,.186);for(let e=0;e<15;e++)A(4.234+e*.394,37.47,.221);E(d,7,2.586,35,5.88,.117,5.01);for(let e=0;e<17;e++)E(b,4.315+e*.336,2.518,35,.329,.064,5.015);for(let e of[33.09,34.438,35.87,37.11]){E(f,7,2.403,e,5.57,.196,.231),E(d,7,2.318,e,5.52,.053,.27);for(let n of[-1,1])t(a,f,7+2.32*n,v+1.984,e,.988,.138,.119,0,-.789*n)}let j=new Se(.256,.048,5.02);Qt(j,1.75);for(let e=0;e<22;e++)t(j,b,4.28+e*.259,v-.024,34.97,1,1,1,0,0,0,e%3?0xffe1c4:0xd9c4a9);E(C,7,.009,34.681,2.164,.013,3.54);for(let e of[-1,1]){for(let t of[0,.061])E(w,7+e*(1.009-t),.018,34.681,.018,.006,3.449),E(w,7,.018,34.681+e*(1.674-t),2.114,.006,.02);for(let t=-26;t<=26;t++)E(w,7+t*.04,.009,34.681+e*1.807,.013,.007,.084,.144*Math.sin(t*3))}D(`InnHearth`,7,0,37.33,Math.PI),E(p,7,1.968,37.143,1.563,1.181,.39);for(let e of[-1,1]){A(7+e*.51,36.953,.534,2.18);let t=7+e*1.883;E(S,t,1.166,37.25,1.585,2.292,.178);for(let e of[-1,1])E(x,t+.733*e,1.15,37.004,.128,2.319,.423);for(let n=0;n<6;n++){let r=.125+.421*n;if(E(y,t,r,37.013,1.473,.071,.456),E(h,t,r-.028,36.78,1.449,.015,.013),n!==5){if(n===(e===1?1:4)||n===(e===1?0:3)){for(let e=0;e<(n?3:2);e++){let i=t-.388+.418*e,a=.21+.089*Math.cos(e+12*n);E(e%2?f:x,i,r+.036+a/2,36.98,.379,a,.277);for(let e of[-1,1])E(g,i+e*.128,r+.036+a/2,36.971,.024,a+.009,.302);E(h,i,r+.034+a*.6,36.832,.085,.045,.02)}n||D(`Rushlight`,t+.463,r+.036,36.921,0,.481)}else if(n!==(e===1?3:1))D(`CordialRow`,t,r+.036,36.95,n%2?Math.PI:0,.883+.172*Math.sin(e+n));else for(let e=-3;e<=3;e++){E(e%2==0?x:e%3?C:g,t+.171*e,r+.19,36.948,.164,.304+.033*Math.cos(e),.326);for(let n of[.084,.26])E(h,t+.171*e,r+n,36.779,.157,.014,.018)}}}D(`Rushlight`,7+e*.766,1.59,36.767,0,.739),D(`Rushlight`,7+e*.569,1.59,36.918,0,.58),k(t,36.895,2.32,1.39)}D(`GuildDial`,7,1.993,36.883,Math.PI,.46),k(7,36.4,3.3,1.16,.024);let ee=xi(s),te=new xe;for(let e=0;e<2;e++)t(te,ee.mat,7,v+.541,36.841+.117*e,1.019,.662,1,e?Math.PI:0,0,0,0xffffff,!1);let ne=new Ce(0xff822c,3.4,4.76);ne.position.set(6.99,v+.552,36.518),e.add(ne);function re(e,t,n,r){for(let i of[-1,1])for(let a of[-1,1])D(`TavernLeg`,e+i*(n/2-.121),0,t+a*(r/2-.119));E(x,e,.725,t,n-.051,.202,r-.051),E(h,e,.654,t,n-.038,.02,r-.038),E(y,e,.821,t,n,.071,r),E(x,e,.856,t,n-.025,.006,r-.03);for(let i=0;i<6;i++)E(y,e+n*((i+.5)/6-.5),.859,t,n/6-.003,.005,r-.027);k(e,t,n*1.71,r*1.58,.025)}re(5.152,34.92,1.06,2.193);for(let e of[-1,0,1])A(5.156,34.92+.593*e,.514,.91);D(`Rushlight`,5.39,.857,34.29,0,.784),D(`CordialRow`,4.745,.862,34.46,Math.PI/2,.66),D(`Cask`,4.73,0,36.384,.216,.87),A(4.73,36.384,.359,.873),re(8.968,34.531,.97,1.74);for(let e of[-1,1])D(`CiderPlate`,8.9,.86,34.53+.46*e,e*.433),A(8.968,34.531+e*.39,.469,.91),D(`InnStool`,8.66,0,34.531+e*1.146,e*.56),k(8.66,34.531+e*1.146,.84,.794,.025),A(8.66,34.531+e*1.146,.239,.526);D(`Rushlight`,9.213,.856,34.51,0,.631),k(5.39,34.29,.326,.304,.865),k(9.213,34.51,.27,.25,.865);for(let e of[-1,1])k(8.983,34.53+.46*e,.837,.523,.866);D(`InnStool`,8.126,0,34.983,.057),A(8.126,34.983,.221,.51),k(8.126,34.983,.872,.792,.027);let ie=new Yt({map:s.sky,color:0xb79464,roughness:.87});for(let e of[-1,1]){let n=7+e*2.661;for(let[t,r,i,a]of[[d,1.31,1.018,0],[h,1.257,.967,.032],[x,1.202,.92,.058],[h,1.12,.84,.081]])E(t,n-e*a,1.563,33.646,.074,i,r);let r=new xe(1.073,.792),{uv:i}=r.attributes;for(let t=0;t<i.count;t++)i.setXY(t,.39+e*.232+i.getX(t)*.152,.456+i.getY(t)*.258);t(r,ie,n-e*.125,v+1.563,33.646,1,1,1,-e*Math.PI/2)}let ae=new Ce(0xffb452,1.018,2.34);ae.position.set(5.443,v+1.482,34.32),e.add(ae);let oe=[-1,1].map(e=>{let t=r(`InnDoor`);return t.position.set(7+e*.904,v+.021,32.63),t}),se=ui(e,s,v),ce,le=0,ue=0,de=!1;return{height:v,book:se,tick(e,t,n){se.tick(e);let r=Math.hypot((t?.x??0)-7,(t?.z??0)-32.51),i=_i(t),a=i?1:1-di(r,2.416,3.682);i&&e>ue&&(ue=e+.357+.26*(1+Math.sin(e*7.105)),n?.(`hearth`,.08*Math.sin(e),.73)),a<.15&&le<.22&&(de=!0),a>.63&&de&&(de=!1,n?.(`hinges`,-.16,.48)),le=ce==null?a:P.damp(le,a,12,Math.max(0,e-ce)),ce=e;for(let[e,t]of[[0,-1],[1,1]])oe[e].rotation.y=(t===1?Math.PI:0)+t*le*1.562;ee.t.value=e,ae.intensity=.812+.088*Math.sin(10*e+.84),ne.intensity=3.352+.436*Math.sin(e*5.25)+.297*Math.sin(e*18.31)}}}var{damp:Ci,smoothstep:wi}=P,Ti=e=>Math.atan2(Math.sin(e),Math.cos(e));function Ei(){let e=!0,t=-1,n=-1,r,i=new N;function a(a,o,s,c,l,u,d,f,p){let m=o.position,h=o.rotation.y,g=4.75,_=0;if(s)for(let e of s){if(e.type!==`person`||!e.root.visible)continue;let t=e.root.position,n=t.distanceTo(m);n<g&&(g=n,_=(t.x-m.x)*Math.cos(h)-(t.z-m.z)*Math.sin(h))}g<3.86&&Math.abs(_)>.56&&(t=_<0?1:-1);let v=1-wi(g,2.85,4.75);e?(n=t,r=a.rotation.y=h):(n=Ci(n,t,4.5,d),r+=Ti(h-r)*(1-Math.exp(-d*6)));let y=1-n*n,b=(f?.22:1)*(.071*Math.sin(u*3)+.019*Math.cos(u*16.8));i.set((1.49-.39*c)*n,1.72-.11*c+.12*v+.55*y+b,-.29-.19*l-.49*c-.71*y).applyAxisAngle(Di,r).add(m),p&&p(i,m),s&&(ti(i,m),yi(i,m),zr(i)),e||a.position.distanceToSquared(i)>16?a.position.copy(i):a.position.lerp(i,1-Math.exp(-d*10));let x=Ti(h-a.rotation.y);a.rotation.y+=x*(1-Math.exp(-d*8)),a.rotation.x=-.11*l+.034*Math.sin(16.8*u),a.rotation.z=.063*Math.sin(u*2.5)+.22*Math.sin(x)-.12*(t-n),e=!1}return{update:a,reset(){e=!0,t=-1}}}var Di=new N(0,1,0),Oi=new N;function ki(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Oi.copy(t),Oi[r]=0,Oi.normalize();let l=.5*o/(o+s),u=1-Oi.angleTo(e)/c;return Math.sign(Oi[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ai=class e extends Se{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new N,c=new N,l=new N(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new N,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ki(m,c,`z`,`y`,i,n),f[a+1]=1-ki(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ki(m,c,`z`,`y`,i,n),f[a+1]=1-ki(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ki(m,c,`x`,`z`,i,e),f[a+1]=ki(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ki(m,c,`x`,`z`,i,e),f[a+1]=1-ki(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ki(m,c,`x`,`y`,i,e),f[a+1]=1-ki(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ki(m,c,`x`,`y`,i,e),f[a+1]=1-ki(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ji(e){let t={value:0};return e.traverse(e=>{if(![`Heartwood`,`ChestnutPlank`].includes(e.material?.name))return;let n=e.material=e.material.clone();n.userData.shared=!1,n.onBeforeCompile=e=>{e.uniforms.wet=t,e.vertexShader=`varying vec3 plank;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        plank=vec3(position.xy,(modelMatrix*vec4(position,1.)).y);
      `),e.fragmentShader=`varying vec3 plank; uniform float wet;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
          #include <map_fragment>
          float radius=length(plank.xy);
          float angle=atan(plank.y,plank.x);
          // Vary the tannin and wear from paddle to paddle. Water darkens
          // the grain, right up to the edge of each iron band.
          float dye=sin(43.*floor(angle*3.81972+.49));
          float grain=texture2D(map,vMapUv*2.7+.3*dye).g;
          float damp=smoothstep(1.38,2.24,radius+.43*grain)*wet;
          float tide=1.-smoothstep(2.,2.46,plank.z+.29*grain);
          float patina=smoothstep(1.88,2.24,radius)*(.19+.23*dye+.41*grain);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.55,.49),patina);
          diffuseColor.rgb*=1.-damp*(.32+.25*tide);
        `).replace(`#include <roughnessmap_fragment>`,`
          #include <roughnessmap_fragment>
          roughnessFactor=mix(roughnessFactor,.24+.29*grain,damp*.92);
        `)}}),t}function Mi({put:e,group:t,timber:n,black:r,lime:i,mapped:a,cyl:o,orb:s,box:c,mobile:l},u,d,f,p){let m=a(`antique`,0xebbf75);m.roughness=.54,m.metalness=.54;let h=a(`metal_plate`,5787205);h.roughness=.61,h.metalness=.41;let g=new Ai(p-.009,.151,.382,1,.016);Qt(g,1.08);let _=i.clone();_.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      vec2 stagger=fract(instanceMatrix[3].xz*vec2(.762,.912));
      vMapUv+=stagger;
      vNormalMapUv+=stagger;
    `)};let v=new ft(1,.068,8,l?32:52),y=(t,n,r,i)=>e(o,m,t,n,r,i,.038,i,0,0,Math.PI/2),b=(t,n,r,i)=>e(v,m,t,n,r,i);for(let t of[-1,1]){let n=f+t*.543,i=-31.742;e(c,r,i,6.21,n,.294,.286,.297);for(let t of[2.28,5.31,6.239]){e(c,h,i,t,n,.266,.163,.281);for(let r of[-1,1])e(c,m,i,t+.071*r,n,.268,.012,.283);y(i,t,n-.142,.033)}for(let t of[-31.74,-30.827]){e(c,h,t,6.341,n,.128,.502,.142);for(let e of[6.24,6.36,6.48])y(t,e,n-.075,.026)}e(c,r,-31.33,6.562,n,1.48,.055,.146),e(c,m,-31.33,6.537,n,1.444,.024,.135)}e(c,r,-32.01,6.411,f,.123,.36,1.182),e(c,r,-31.369,6.27,14.18,.88,.183,.439);for(let t of[-1,1]){let r=-31.369+t*.466;e(c,n,r,6.65,13.964,.145,.818,.206),e(c,h,r,6.983,13.972,.16,.154,.926),y(r,6.983,13.49,.044)}e(c,r,-31.369,7.011,13.741,1.15,.152,.14),e(c,h,-31.369,7.006,13.741,.194,.233,.21);let x=new Ht;x.name=`Mill gate`,x.position.set(-31.369,6.622,13.917),t.add(x);let S=new Ai(.83,.721,.094,1,.012),C=new Ie(.036,.036,.84,12),w=new F(S,n),T=new F(C,m);T.position.y=.69;for(let e of[w,T])e.castShadow=e.receiveShadow=!0,x.add(e);let E=new Ht;E.position.set(-31.369,7.012,13.544),t.add(E),e(o,h,-31.369,7.012,13.62,.078,.34,.078,0,0,Math.PI/2);let D=new F(v,m);D.scale.setScalar(.246),E.add(D);for(let e=0;e<3;e++){let t=new F(c,h);t.rotation.z=e*Math.PI/3,t.scale.set(.026,.492,.032),E.add(t)}let O=new F(o,m);O.rotation.x=Math.PI/2,O.position.set(0,.222,-.072),O.scale.set(.024,.144,.024),E.add(O);let k=f-1.269,A=d-1.142;e(o,h,u,A,k,.281,.067,.281,0,0,Math.PI/2),b(u,A,k-.039,.263),b(u,A,k-.039,.212);for(let t of[-1,1]){e(c,m,u+t*.041,A-.029,k-.049,.012,.302,.017,0,-t*.269);for(let n=0;n<4;n++)for(let r of[-1,1])e(s,m,u+t*(.044+n*.014+.022*r),A-.034+n*.05+.011*r,k-.053,.015,.037,.01,0,-t*(.23+.62*r));y(u+.278*t,d+.047,f-1.217,.041);for(let e of[-1,1])y(u+.345*t,A+.335*e,k+.008,.028)}return{coping:g,stone:_,gate:x,winding:E}}var{cos:Ni,sin:Pi,PI:Fi}=Math,{smoothstep:Ii}=P,Li=[-28.81,4.125,13.3],Ri=-32.11,zi=-18.43,Bi=e=>2.102-(e-Ri)*.074,Vi=Fi/12,Hi=.54,Ui=2.353,Wi=9.81;function Gi(e,t,n,r){let i=t+.022-Hi*n,a=Ui*Ni(i),o=Ui*Pi(i);return e.set(Li[0]+a+(r*Ni(i)-Hi*o)*n,Li[1]+o+(r*Pi(i)+Hi*a)*n-Wi*.5*n*n,Li[2])}function Ki(e,t,n){let r=n?13:23,i=n?4:8,a=n?2:3,o=8*a*(r+1)*(i+1),s=new oe,c=[],l=e=>new Ee(new Float32Array(e*o),e).setUsage(Mt),u=l(3),d=l(2),f=l(2);s.setAttribute(`position`,u),s.setAttribute(`uv`,d),s.setAttribute(`fall`,f);for(let e=0;e<o;e++)e%(i+1)!==0&&Math.floor(e/(i+1))%(r+1)!==0&&c.push(e-i-2,e-i-1,e,e,e-1,e-i-2);s.setIndex(c),s.boundingSphere=new Ke(new N(-30.8,3.4,13.3),2.6);let p={value:0},m=new _e({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:2,uniforms:{noise:{value:t.ripples},sky:{value:t.sky},clock:p},vertexShader:`
      attribute vec2 fall;
      varying vec4 flow;
      void main(){
        flow=vec4(uv,fall);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D noise,sky;
      uniform float clock;
      varying vec4 flow;
      void main(){
        // The second UV is flight time, so ripples accelerate under gravity.
        vec2 st=vec2(flow.x+flow.w,flow.y-clock);
        vec2 a=texture2D(noise,st*vec2(.79,1.64)).rg;
        vec2 b=texture2D(noise,st*vec2(2.83,.78)+.17*a).gr;
        float age=smoothstep(.03,.61,flow.y);
        float edge=abs(flow.x-.5)*2.;
        float body=flow.z*(1.-smoothstep(.46,1.03,edge+.28*(a.x-.46)));
        float torn=smoothstep(.29,.64,b.x*.53+a.y*.47+.23*(1.-age));
        float mist=smoothstep(.22,.96,.43*a.x+.57*b.x+.21*age);
        vec3 reflection=texture2D(sky,vec2(.37+.2*b.y,.49+.23*a.y)).rgb;
        vec3 water=mix(vec3(.032,.114,.101),vec3(.69,.85,.82),mist);
        water+=reflection*(.12+.39*smoothstep(.63,.9,a.y));
        gl_FragColor=vec4(water,body*(.11+.71*torn));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new F(s,m);h.name=`Water from the paddles`,h.renderOrder=2,e.add(h);let g=new N,_=(e,t,n=1)=>{p.value=e;let o=0,c=0;for(let s=0;s<24;s++){let l=(t+s*Vi)%(2*Fi);if(!(l<2.86||l>4.46))for(let t=0;t<a;t++){let p=s*4.27+t*7.53,m=.32+.14*Ni(p);for(let s=0;s<=r;s++){let c=.724*s/r,h=l-Hi*c;Gi(g,l,c,m);let _=Ii(h,2.86,3.13)*(1-Ii(h,3.55,4.06)),v=Ii(g.y-Bi(g.x),-.042,.04),y=Pi((e-c)*13+p),b=.97/a*(.81+.16*y+.046*Pi(p*4))*(1+.47*c),x=.89*((t+.5)/a-.5)+.026*Pi(p)+c*.114*y;for(let t=0;t<=i;t++){let r=t/i;u.setXYZ(o,g.x+c*(.098*y+.067*Pi(8*r+p+27*(e-c))),g.y,g.z+x+(r-.5)*b),d.setXY(o,r,c),f.setXY(o++,_*v*n,p)}}c++}}s.setDrawRange(0,c*r*i*6);for(let e of[u,d,f])e.clearUpdateRanges(),e.addUpdateRange(0,o*e.itemSize),e.needsUpdate=!0};return _(0,0),_}function qi(e,t,n){let r=new bt(new pt(1,0),new $e({map:t.ripples,color:0xdcffff,transparent:!0,opacity:.76,depthWrite:!1}),n?142:348),i=new ae;return r.instanceMatrix.setUsage(Mt),r.boundingSphere=new Ke(new N(...Li),4),r.name=`Wheel spray`,r.renderOrder=3,e.add(r),(e,t,n=1)=>{for(let a=0;a<r.count;a++){let o=.394+.076*Pi(a),s=(e/o+.61803*a)%1,c=s*o,l=n*(1-s*s)*(.009+.004*Ni(a*41)),u,d;if(a%4==0)u=-1.52+.71*Ni(a),d=.11+.91*Ni(a*1.8),i.position.set(-30.31,5.92,Li[2]+.39*Pi(a*2.7));else if(a%4==1){let e=t-Hi*c,n=e+Vi*Math.ceil((5.06-e)/Vi)+.022;u=-.54*Ui*Pi(n)+.38*Ni(a),d=Hi*Ui*Ni(n)+.43*Pi(a),i.position.set(Li[0]+Ui*Ni(n),Li[1]+Ui*Pi(n),Li[2]+.46*Pi(a*6.9))}else{let t=-30.75+.48*Pi(a*2.1)+.14*Pi(e*4);u=.35+1.23*Pi(a*3.4),d=1.79+.86*Ni(a*.38),i.position.set(t,Bi(t),Li[2]+.51*Ni(a*1.29))}i.position.x+=u*c,i.position.y+=c*(d-.5*Wi*c),i.position.z+=c*.84*Pi(a*2.4),i.rotation.z=Math.atan2(-u,d-Wi*c),i.scale.set(l,l*(1+Math.abs(d-Wi*c)*.72),l),i.updateMatrix(),r.setMatrixAt(a,i.matrix)}r.instanceMatrix.needsUpdate=!0}}var Ji=(e,t)=>e>-32.66&&e<-17.88&&Math.abs(t-Li[2])<1.38;function Yi(){let e,t=0,n=0;return(r,i)=>{let a=i.ferry===`voice`,o=i.mill&&!a,s=e===void 0?0:P.clamp(r-e,0,.1),c=t;n=o?Math.min(1,e==null?1:n+s/.74):0;let l=n*n*(3-2*n);o&&(t=(t+s*Hi*l)%(2*Math.PI)),e=r;let u=e=>Math.floor((e-2.26+.022)/Vi),d=o&&u(c)!==u(t);return{angle:t,running:o,flood:a,lift:l,beat:d}}}function Xi(e,t,n){let r=e.ferry===`voice`;if(!e.mill&&!r)return 0;let i=t-Li[0],a=n-Li[2],o=i*i+a*a;return(r?.33:.92)*(1-P.smoothstep(o,144,361))/(1+.048*o)}function Zi(e,t){return new _e({side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{noise:{value:e.ripples},sky:{value:e.sky},clock:{value:0},fill:{value:1},flow:{value:t}},vertexShader:`
      varying vec3 world;
      varying vec2 st;
      uniform float clock,flow;
      void main(){
        st=uv;
        world=(modelMatrix*vec4(position,1.)).xyz;
        float undulation=sin(st.x*38.+clock*3.1)*cos(st.y*13.-clock*4.);
        world.x+=max(flow,0.)*.017*undulation;
        world.y+=.014*undulation;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D noise,sky;
      uniform float fill;
      uniform float clock,flow;
      varying vec3 world;
      varying vec2 st;
      void main(){
        bool waterfall=flow>0.;
        vec2 p=waterfall?st*vec2(1.59,.66):world.zx*vec2(.78,.39);
        float speed=waterfall?1.13:flow<0.?.017:.38;
        vec2 a=texture2D(noise,p-vec2(0.,clock*speed)).xy-.5;
        vec2 b=texture2D(noise,vec2(p.x*3.7,p.y*1.83)-clock*vec2(.047,1.42*speed)).yx-.5;
        vec2 waves=a+.59*b;
        vec3 n=normalize((waterfall?vec3(1.,.04,.0):vec3(0.,1.,0.))+vec3(waves.x,.26*waves.y,waves.y)*.64);
        vec3 eye=normalize(cameraPosition-world);
        vec3 dir=reflect(-eye,n);
        vec2 uv=vec2(atan(dir.z,dir.x)*.159155+.5,asin(clamp(dir.y,-1.,1.))*.31831+.5);
        vec3 env=texture2D(sky,uv).rgb;
        float rim=pow(clamp(1.-abs(dot(n,eye)),0.,1.),3.);
        vec3 water=mix(vec3(.026,.142,.135),env,.19+rim*.54);
        float turbulent=length(waves);
        float alpha=.89;
        if(waterfall){
          float edge=min(st.x,1.-st.x);
          float froth=smoothstep(.04,.64,turbulent+st.y*.23);
          water=mix(water,vec3(.69,.85,.82),froth*.76);
          alpha=(.25+.83*turbulent)*smoothstep(.0,.13,edge+.11*waves.y);
          // Streams spread apart as the sheet leaves the stone lip.
          float fingers=.51+.29*sin(st.x*40.+1.72*waves.x)+.20*sin(st.x*85.+1.41*waves.y);
          float tear=smoothstep(.04,.66,st.y)*smoothstep(.21,.6,.81*fingers+.19*turbulent);
          alpha*=mix(.72+.28*turbulent,.16+.9*tear,smoothstep(.07,.53,st.y));
          water*=.79+.21*fingers;
        }else if(flow==0.){
          // The wheelhouse shields the race from most of the sky.
          // Vortices leave narrow foam trails on the way to the river.
          float bank=smoothstep(.32,.731,abs(world.z-13.3)+.043*a.y);
          float impact=exp(-abs(world.x+30.98)*.86);
          float wake=exp(-abs(world.x+28.6)*.31);
          float bubbles=texture2D(noise,vec2(p.x*3.47,p.y*1.72)-vec2(.0,.65*clock)+.21*waves).y;
          float foam=smoothstep(.62,1.08,bubbles*.56+.29*turbulent+.41*impact+.27*wake+.22*a.y+.19*bank);
          if(world.y>5.)foam*=.28;
          vec3 bed=mix(vec3(.029,.069,.059),vec3(.12,.094,.045),bank);
          water=mix(bed,env,.052+rim*.45);
          water*=1.-.56*bank-.24*wake;
          water+=.48*smoothstep(.53,.87,turbulent)*vec3(.73,.82,.87);
          water=mix(water,vec3(.68,.77,.71),foam);
          alpha=.92+.08*foam;
        }
        if(flow<0.){
          // Use the sampled depth to fade into the cobbles at the bank.
          float shore=1.-smoothstep(.0,.16,st.x);
          water=mix(water*.52,vec3(.092,.092,.057),shore*.64)+.11*shore*turbulent;
          alpha*=.83*smoothstep(.01,.176,st.x);
        }
        gl_FragColor=vec4(water,fill*min(1.,alpha));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Qi(e){let{moving:t,group:n,tex:r,put:i,prefab:a,box:o,timber:s,black:c,lime:l,fieldstone:u,blocks:d,mobile:f}=e,[p,m,h]=Li,g=t(`MillWheel`);g.position.set(...Li),a(`AxleRest`,p,m,h-.968,Math.PI);let _=zi-Ri,v=_/19,y=-Math.atan(.074),{coping:b,stone:x,gate:S,winding:C}=Mi(e,p,m,h,v),w=ji(g);for(let e=0;e<19;e++){let t=Ri+v*(e+.5),n=Bi(t),r=Math.min(Yn(t+.46,h-1),Yn(t+.46,h+1))-.54;for(let a of[-1,1]){let s=h+a*.873,c=n+.156-r,l=Math.max(1,Math.round(c/.618));for(let e=0;e<l;e++){let n=c/l;i(o,u,t,r+n*(e+.5),s,v+.004,n,.323+e%2*.013,0,0,0,e%2?0xe4d9ce:0xffffff)}i(b,x,t,n+.167,s,1,1,1,0,y,0,e%3?0xc1b499:0xbba694)}d.push([t,h,1.012,t<-26?6.55:n+.234])}i(o,u,(Ri+zi)/2,Bi((Ri+zi)/2)-.233,h,_,.238,1.52,0,y),i(o,l,Ri,Bi(Ri)-.26,h,.22,.93,2.117),i(o,s,-31.325,6.193,h,1.457,.164,1.21);for(let e of[-1,1]){let t=-31.38+e*.473,n=h+e*.543;i(o,s,-31.33,6.387,n,1.437,.357,.113),i(o,c,t,5.576,h+.149,.12,.171,1.81,0,0,.68),i(o,s,-31.742,4.118,n,.223,4.273,.246)}let T=new Ht;T.name=`Mill spill`,n.add(T);let E=Zi(r,1),D=Zi(r,0),O=Zi(r,-1);function k(e,t,n){let r=new xe(1,1,f?9:18,f?18:36),{position:i,uv:a}=r.attributes;for(let e=0;e<i.count;e++)i.setXYZ(e,...n(a.getX(e)-.5,a.getY(e)));r.computeVertexNormals();let o=new F(r,t);return o.renderOrder=+(t===E),e.add(o),o}let A=new Ht;A.name=`Mill race`,n.add(A),k(A,D,(e,t)=>[Ri+_*t,Bi(Ri+_*t),h+1.493*e]),k(T,D,(e,t)=>[-31.89+1.27*t,6.436-.069*t,h+.923*e]),k(T,D,(e,t)=>[-31.369+.803*e,6.474-.061*t,h+1.074-.744*t]),k(T,E,(e,t)=>[-30.635+(.542+.051*Math.sin(16*e))*t,6.367-1.026*t*t,h+(.923-.129*t)*e]),k(A,E,(e,t)=>{let n=.858-.46*e*e+.092*Math.cos(21*e)+.054*Math.sin(52*e);return[zi-.043+n*t,Bi(zi)-1.738*t*t,h+(1.476-.19*t)*e+.036*t*Math.sin(27*e)]});let j=Ki(T,r,f),ee=qi(T,r,f),te=new xe(19,18,72,68).rotateX(-Math.PI/2),{position:ne,uv:re}=te.attributes;for(let e=0;e<ne.count;e++){let t=ne.getX(e),n=ne.getZ(e),r=t-29,i=n+17,a=Math.hypot(t*.86,n)+.37*Math.sin(t*1.5+n)+.26*Math.cos(n*3),o=1-P.smoothstep(a,3.8,7.36),s=Yn(r,i),c=2.21-.071*t+.052*n,l=Math.min(c,s-.085+o*(.43+.06*Math.cos(t+n*.4)));ne.setY(e,l),re.setX(e,l-s)}te.computeVertexNormals();let ie=new F(te,O);ie.name=`Flooded mill`,ie.position.set(-29,0,17),n.add(ie);let ae=Yi();return(e,t)=>{let n=ae(e,t);return g.rotation.z=n.angle,S.position.y=6.622+.339*n.lift,C.rotation.z=n.lift*4.41,w.value=n.flood?1:n.lift,E.uniforms.fill.value=D.uniforms.fill.value=w.value,T.visible=n.running,n.running&&(j(e,n.angle,n.lift),ee(e,n.angle,n.lift)),A.visible=n.running||n.flood,ie.visible=n.flood,E.uniforms.clock.value=D.uniforms.clock.value=O.uniforms.clock.value=e,n}}var $i=.19;function ea(e,t){return e>=42.5&&e<=44.23&&t>=21.37&&t<=27.41||e>=42.43&&e<=66.96&&t>=26.22&&t<=29.09}function ta({roof:e,put:t,prefab:n,box:r,cyl:i,board:a,planks:o,black:s,timber:c,iron:l,brass:u,wall:d,planting:f,blocks:p}){let m=(e,n,i,a,o,s,l=c,u=0)=>t(r,l,e,n,i,a,o,s,0,u);function h(e,n,r){let a=r?.97:.06;t(i,c,e,(a-4.8)/2,n,.138,a+4.8,.138),t(i,l,e,a-.103,n,.154,.094,.154),t(i,u,e,a+.012,n,.146,.028,.146),r&&p.push([e,n,.126,a])}for(let e=0;e<13;e++)t(a,o,43.366,.10300000000000001,21.728+.339*e,.992,1,.764,Math.PI/2,0,0,e%3?0xffead9:0xe6ccac);for(let e of[42.321,44.411]){m(e,-.074,23.76,.223,.232,4.87,s);for(let t of[22.05,25.64])h(e,t,!0);m(e,.78,23.845,.074,.084,3.664)}for(let e=0;e<74;e++){let n=42.24+e*.34;t(a,o,n,.10300000000000001,27.56,.992,1,1.08,0,0,0,e%5?0xffe6ce:0xdebf99);for(let e of[-1,1])t(i,l,n,$i,27.56+1.33*e,.015,.008,.015)}for(let e of[26.23,28.89])m(54.65,-.08,e,25.2,.22,.186,s);for(let e=0;e<=12;e++){let t=42.44+2.015*e;if(h(t,25.984,e>1),h(t,29.03,!1),e>1&&e%4==0&&(n(`Streetlamp`,t,1.01,25.984,0,.73),p.at(-1)[3]=3.11),e>2){m(t-1,.88,25.984,2.01,.07,.07),m(t-1,.57,25.984,2.01,.048,.048,s);for(let e=1;e<=6;e++)m(t-.288*e,.516,25.984,.041,.687,.042)}}for(let[a,o,l,g]of[[47.08,3.31,5,0xffd0a6],[55.08,5.48,2,0xfff6d5],[63.42,3.97,0,0xd1e8dd]]){let _=32.089999999999996,v=new Se(5.9,o,5.1);Qt(v,2.71);let y=e(a,$i+o,_,l,g);t(v,d,a,$i+o/2,_,1,1,1,0,0,0,g),p.push([a,_,2.58,o+y+$i]),m(a,.073,_,6.42,.23,5.92,s);for(let e of[-2.84,0,2.84]){m(a+e,-.14,_,.234,.29,6.21);for(let t of[-2.41,.2,2.61])h(a+e,_+t,!1)}for(let e of[-2.57,2.57]){let t=_+e,r=e<0?Math.PI:0;m(a,o+.025,t,6.24,.23,.231,s),m(a,.322,t,6.21,.227,.232);for(let i of[-1,1]){for(let e of[1.01,2.92])m(a+i*e,$i+o*.5,t,.165,o,.19);m(a+i*1.94,.76,t,1.87,.128,.21,s),n(l===5?`Fanlight`:`Casement`,a+i*1.97,.965,t,r,.938,l,i),l===2&&(n(`Fanlight`,a+i*1.97,3.51,t,r,.964,l,i),m(a+i*2,3.206,t,1.94,.154,.25),m(a+i*.47,4.17,t,.118,2.34,.16,c,i*.392)),e<0&&(m(a+i*1.967,.887,t-.229,1.46,.162,.443),f.sill(a+i*1.967,.947,t-.24,-1,l%2))}n(l===2?`Oakdoor`:l===5?`QuillPortal`:`SwallowPortal`,a,$i,t,r,.998)}for(let e of[-1,1]){let i=a+e*2.99;for(let t of[-1.23,1.23])n(`Fanlight`,i,1.098,_+t,e*Math.PI/2,.936,l,e),l===2&&n(`Fanlight`,i,3.513,_+t,e*Math.PI/2,.94,l,e);m(i,$i+o*.5,_,.162,o,.158),m(i,.33,_,.185,.217,5.2,s),m(i,o+.056,_,.209,.242,5.42);for(let e of[-1.25,1.25])t(r,c,i,-.39,_+e,.143,1.54,.122,0,0,Math.sign(e)*.89)}if(l===2){let e=a-.95;m(e,1.36,29.38,.19,2.32,.161);for(let[n,r]of[1.09,1.23,1.41,1.56,1.68,1.727].entries())m(e,r,29.298,.104+n*.008,.009,.009,s,(n%3-1)*.056),m(e,r-.006,29.298,.096+n*.008,.003,.008,u),t(i,u,e+.07,r,29.29,.009,.008,.009,0,0,Math.PI/2)}}}var{smoothstep:na}=P,ra=[43.18,21.36],ia=6.4;function aa(e,t){let n=t.getObjectByName(`VigilPaperFerry`).clone();return n.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,e.castShadow=e.receiveShadow=!0)}),e.add(n),n}function oa(e,t,n){let r=n?0:Math.sin(2.04*t);e.position.y+=.007*r,e.rotation.z=n?0:.048*Math.sin(t*2.7+.3),e.rotation.x=.037*r}function sa(e,t,n){let r=na(t,0,ia),i=n?0:t,a=n?0:na(t,5.4,8.4);e.position.set(43.19+1.81*r+.102*a*Math.sin(.82*i),rr+.003,22.17+2.21*r+.33*Math.sin(r*Math.PI)+.084*a*Math.cos(.83*i)),e.rotation.y=.17+.63*r+.081*Math.sin(i*.79),oa(e,i,n)}function ca(e,t){let n=aa(e,t),r;return{tick(e,t,i){t?sa(n,i?ia:r==null?ia+e:e-r,i):sa(n,0,i),!i&&!t&&oa(n,e,!1)},release(e,t,i,a,o){i||(r=e);let{yaw:s,pitch:c,zoom:l}=t,u=(r,d,f)=>{let p=r-(o?.start??e);if(p>7.460000000000001||s!==t.yaw||c!==t.pitch||l!==t.zoom)return!1;if(u.portrait=!!a&&p>(i?1.69:4.96),u.portrait){let e=na(p,i?1.69:4.96,7.46),t=.56-.087*e+.18*Math.max(0,1-d.aspect),n=a.rotation.y-.64+.31*e;return f.copy(a.position),f.y+=1.564+.028*e,d.position.set(f.x-t*Math.sin(n),f.y+.084-.056*e,f.z-t*Math.cos(n)),u.distance=d.position.distanceTo(f)-.075,!0}let m=na(p,.52,ia),h=.68+.41*m+Math.max(0,1-d.aspect)*.59;return f.copy(n.position),f.y+=.089,d.position.copy(f),d.position.x+=h*Math.sin(n.rotation.y-.22+.27*m),d.position.z+=h*Math.cos(n.rotation.y-.22+.27*m),d.position.y+=.233+.21*m,u.distance=d.position.distanceTo(f),!0};return u.paper=!0,u.line=o,u.instrument=!0,u}}}function la(e,t){let n=aa(e,t);n.visible=!1;let r=new N,i=new N;return{update(e){if(n.visible=e?.choice===`still`&&!e.quiet,!n.visible)return;let t=e.elapsed,r=na(t,5.1,13.4);n.position.set(8.43+.58*r+.038*Math.cos(t),-.009,-20.56-.54*r-.041*Math.sin(.73*t)),n.rotation.y=.32+.088*Math.sin(.64*t),oa(n,t,!1)},frame(e,t,a){let o=na(a,6.6,11.63);n.visible&&o&&(i.copy(n.position),i.y+=.032,r.copy(i),r.x+=.145,r.z+=.73+.55*Math.max(0,1-e.aspect),r.y+=.218,e.position.lerp(r,o),t.lerp(i,o))}}}var[ua,da]=Vn,fa=[ua-2.67,da-1.32],pa=[8,Yn(8,-42)+2.16,-42],ma=Math.atan2(fa[0]-pa[0],fa[1]-pa[2]);function ha(e,t,n){let[r,i]=fa,a=pa[0]-r,o=pa[2]-i,s=Math.max(0,Math.min(1,((e-r)*a+(t-i)*o)/(a*a+o*o)));return Math.hypot(e-r-s*a,t-i-s*o)<n}var ga=[[-104,2],[0,4],[105,2],[178,2]];function _a(e,t=3.64){return e*=Math.PI/180,[ua+t*Math.sin(e),da-t*Math.cos(e)]}function va({prefab:e,planting:t,blocks:n,occlude:r}){e(`PorchRoseOfWinds`,ua,Hn,da);for(let[t,i]of ga){for(let r=0;r<i;r++){let i=t+15*r+7.5;e(`PorchPiercedRail`,ua,Hn,da,-i*Math.PI/180);for(let e of[-5,0,5])n.push([..._a(i+e),.151,Hn+.91])}for(let a of[t,t+i*15]){let[t,i]=_a(a);e(`PorchVaseNewel`,t,Hn,i,-a*Math.PI/180),n.push([t,i,.233,Hn+1.57]),r(t,i,.83,.58)}}let[i,a]=_a(32,2.95);e(`PorchQuadrant`,i,Hn,a,-32*Math.PI/180),n.push([i,a,.48,Hn+1.06]),r(i,a,.77,.62);let[o,s]=fa;e(`PorchSpyglass`,o,Hn,s,ma),n.push([o,s,.446,Hn+1.764]);for(let[n,r]of[[-98,5],[6,4],[56,6],[129,5],[184,3],[203,5]]){let[i,a]=_a(n,3.994);e(`Fern`,i,Yn(i,a)-.056,a,n,.72);for(let e=0;e<r;e++){let[i,a]=_a(n+3*Math.sin(e*1.6),4.058-e*.058);t.cluster(i,Hn+.19+.176*e,a,.354,.287,.348,83,e===r-1||e===1?0:-1)}}}function ya(e,t,n=!1){let{yaw:r,pitch:i,zoom:a}=t,o=(s,c,l)=>{let u=s-e;if(u>=9||t.yaw!==r||t.pitch!==i||t.zoom!==a)return!1;let[d,f]=fa;return!n&&u<1.38?(l.set(d,Hn+1.42,f),c.position.set(d+1.58-.18*u,Hn+1.91,f-1.11-.13*u),o.distance=c.position.distanceTo(l)):(l.set(...pa),c.position.set(d,Hn+1.48,f),c.position.lerp(l,1.08/c.position.distanceTo(l)),o.distance=c.position.distanceTo(l),o.zoom=2*Math.tan(c.fov*Math.PI/360)*o.distance/Math.max(4.32,4/c.aspect)),!0};return o.instrument=o.spyglass=!0,o}var ba=[30.63,-23.48],[xa,Sa]=ba,Ca=Yn(xa,Sa)+.198;function wa(e,t=!1){return e.ferry&&t?[`Sight the belfry`,`Pip · Listen. Even the clock has stopped.`]:e.ferry?[`Sight the belfry`,`Pip · The drowned clock! Its hands are still moving.`]:e.lens?e.letter?[`Sight the ferry`,`Pip · The eastern pier. I can see the empty seats.`]:[`Sight the old well`,`Pip · I saw something caught on the rope.`]:[`Sight the watch fire`,`Pip · There, past the arch. The watch fire is out.`]}function Ta(e){return!e.crossing.meridian&&(e.crossing.meridian=!0,e.sparks++,!0)}var{smoothstep:Ea}=P;function Da(e,t,n,r){let{yaw:i,pitch:a,zoom:o}=t,s=(c,l,u)=>{let d=c-e;if(d>=6.5||t.yaw!==i||t.pitch!==a||t.zoom!==o)return!1;s.gateView=!0;let f=Math.max(1,1/l.aspect);if(d<1.73){let e=Ea(d,0,1.73);u.set(xa,Ca+1.384,Sa),l.position.set(xa-(1.4-.26*e)*f,Ca+1.742+.091*e,Sa+(.41+.49*e)*f)}else if(d<4.13){let e=(d-1.73)/2.4;u.set(44,24.41+.36*e,-33),l.position.set(44-(10.27-2.67*e)*f,21.32+5.88*e,-33+(1.46+4.21*e)*f)}else{let e=(d-4.13)/2.37;n.ferry?(r?.(c),r=null,u.set(-4.37,20.411-2.836*e,-62.41),l.position.set(3.21-5.8*e,23.91+.628*e,-42.39-6.47*e)):n.lens?n.letter?(u.set(47.33,1.23,20),l.position.set(55.16-2.41*e,4.95-1.84*e,24.63+.04*e)):(u.set(-6,3.38,1),l.position.set(-7.49+1.53*e,4.41-.72*e,5.21-1.29*e)):(u.set(8,7.88,-42),l.position.set(3.21+1.75*e,9.43-1.54*e,-36.92-.26*e))}return s.distance=l.position.distanceTo(u)+(d>=4.13&&n.ferry?2.53:0),!0};return s.instrument=!0,s}function Oa({archive:e,group:t,span:n,tx:r,tz:i,base:a,h:o,put:s,prefab:c,marble:l,cyl:u,slate:d,box:f}){let p=a+o;c(`ArchiveFrontispiece`,n.tx,n.base,n.tz,n.yaw),c(`ArchiveRose`,n.tx,n.base+11.47,n.tz,n.yaw,.462),c(`ArchiveCornice`,r,p,i);let m=new Nt;m.moveTo(0,0),m.lineTo(.619,0),m.lineTo(.619,-.085),m.bezierCurveTo(.232,-.14,.414,-.59,.049,-.614),m.lineTo(0,-.614),m.closePath();let h=new We(m,{depth:.194,curveSegments:6,bevelSegments:1,bevelSize:.02,bevelThickness:.02});h.translate(0,0,-.097).rotateY(-Math.PI/2),Qt(h,1.3);for(let e of[-4.25,-8.71]){s(u,l,r,p+e,i,3.54,.28,3.54),s(u,d,r,p+e-.22,i,3.47,.16,3.47);for(let t=0;t<10;t++){let n=t*Math.PI/5,a=Math.sin(n),o=Math.cos(n);c(`Fanlight`,r+3.26*a,p+e-2.95,i+3.26*o,n,1.31,3,t%2?1:-1),s(f,l,r+3.38*a,p+e-3.117,i+3.38*o,2.01,.22,.59,n);for(let t of[-.65,.65])s(h,l,r+3.22*a+t*o,p+e-3.19,i+3.22*o-t*a,1,1,1,n)}}let g=e.getObjectByName(`ArchiveMeridian`).clone();g.position.set(r,p+4.934,i);let _=[];g.traverse(e=>{if(!e.isMesh)return;e.geometry.userData.shared=!0;let t=e.material=e.material.clone();t.userData.shared=!1,t.emissiveMap=t.map;let n=t.name===`ArchiveEnamel`;t.emissive.set(n?1242366:0xffae44),t.metalness=n?.22:.61,t.roughness=n?.18:.34,_.push(t)}),t.add(g);let v=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),y=g.clone();y.scale.setScalar(.148),y.position.set(xa,Ca+1.376,Sa),t.add(y);let b=Yn(xa,Sa)-.66;s(u,l,xa,(b+Ca)/2,Sa,.619,Ca-b,.619),c(`ArchiveCornice`,xa,Ca,Sa,0,.171),c(`ArchiveColumn`,xa,Ca+.208,Sa,0,.172),c(`ArchiveCornice`,xa,Ca+.841,Sa,0,.097);let x=-.49,S,C=-1/0,w=0;return{turn(e){C=e,w=0},get turning(){return S-C<6.5},tick:T};function T(e,t,n){let r=S===void 0?0:P.clamp(e-S,0,.05);S=e;let i=t.lens&&!t.ferry;i&&!v?.matches&&(x+=r*.153);let a=e-C;a>=0&&a<6.5&&w<3&&a>=[.47,1.73,4.13][w]&&(n?.([1,3,5][w],.28),w++);let o=v?.matches?1:Ea(a,0,4.12);g.rotation.y=x+Math.PI*2*o,y.rotation.y=-1.24+Math.PI*2*(v?.matches?1:Ea(a,0,1.72));let s=v?.matches?0:Ea(a,0,.83)*(1-Ea(a,3.75,4.92));for(let e of _)e.emissiveIntensity=e.name===`ArchiveEnamel`?(i?.49:.109)+s*1.41:(i?.074:.039)+s*.084}}var ka=[-40.42,5.86];function Aa({prefab:e,moving:t,group:n,solid:r,put:i,box:a,lime:o,planting:s}){let[c,l]=ka,u=Yn(c,l)+.23,d=.862,f=1.19,p=(e,t,n=0)=>[c+d*(e*Math.cos(f)+n*Math.sin(f)),u+d*t,l+d*(n*Math.cos(f)-e*Math.sin(f))];e(`Belltree`,c,u,l,f,d);for(let t of[-1,1]){let[n,,c]=p(1.03*t,0),l=Math.min(u-.24,Yn(n,c)-.36);i(a,o,n,(u+l)/2,c,.62,u-l,.63,f),r(n,c,.32,3.39),s.train([[1.25,0,.24],[1.16,.71,.24],[.89,1.37,.19],[1.04,2.1,.24],[1.32,2.56,.21],[1.11,3.03,.51],[.62,3.21,.58],[.28,3.07,.59]].map(([e,n,r])=>p(e*t,n,r)),+(t<0),t<0?.91:1.28),e(`Fern`,n+.31,Yn(n+.31,c)-.05,c,t*.71,.72)}return dn({moving:t,group:n},c,u,l,f,d)}function ja(e){return{mode:`patrol`,lane:e%3,phase:e*2.41,attention:0,memory:0,turn:0,x:0,z:0,lure:0,scan:0,clear:!1,call:0,answer:0,bank:0,tilt:0,focus:0}}function Ma(e,t){return({grass:5,stone:9,planks:12,water:13}[e]??7)*(.14+.86*P.smoothstep(t,.25,1))}function Na(e,t,n,r,i=!1){Math.hypot(n.x-t.x,n.z-t.z)>r||!i&&(e.mode===`pursue`||e.lure>0)||(i&&(e.lure=7.6,e.answer=.17+e.lane*.39,e.call=8,e.attention=0,e.turn=.26),e.x=n.x,e.z=n.z,e.memory=i?9:4.3,e.scan=0,e.mode!==`search`&&(e.turn=.33),e.mode=`search`)}function Pa(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=i*i+a*a;if(o<.001)return!0;let s=e.y+1,c=t.y+1.29-s;for(let t of n){let n=t[0]-e.x,l=t[1]-e.z,u=t[2],d=P.clamp((i*n+a*l)/o,0,1);if((n-d*i)**2+(l-d*a)**2<u*u&&s+d*c<(t[3]??r(t[0],t[1])+3.6))return!1}let l=Math.ceil(Math.sqrt(o)/.94);for(let t=1;t<l;t++){let n=t/l;if(r(e.x+i*n,e.z+a*n)>s+c*n)return!1}return!0}function Fa(e,t,n,r,i,a,o){let s=Math.atan2(t.x-r,t.z-i),c=Math.atan2(Math.sin(s-n),Math.cos(s-n)),l=n+P.clamp(c,-o*a,o*a);return e.bank=P.damp(e.bank,P.clamp(c*.46,-.29,.29),7,a),l}function Ia(e,t,n,r,i,a){let o=e.watch,s=e.model.position,c=e.model.rotation.y,l=t.x-s.x,u=t.z-s.z,d=Math.hypot(l,u);o.scan-=i,o.call=Math.max(0,o.call-i),o.turn=Math.max(0,o.turn-i),o.lure=e.awake||d<.95?0:Math.max(0,o.lure-i),o.lure||(o.answer=0),o.answer>0&&(o.answer=Math.max(0,o.answer-i),o.answer||a());let f=o.mode===`pursue`,p=-(l*Math.sin(c)+u*Math.cos(c)),m=d<2.8||p>d*(f?-.28:.41),h=!o.lure&&m&&d<(f?18:12.5);h?(o.scan<=0||e.awake)&&(o.clear=Pa(s,t,n,r),o.scan=.095):o.clear=!1;let g=h&&o.clear,_=o.attention;e.awake?(e.awake=!1,o.attention=1,o.memory=3.6,o.x=t.x,o.z=t.z,o.mode=`search`,o.turn=0):o.attention=g?Math.min(1,o.attention+i/(.16+.89*P.smoothstep(d,2.8,12.5))):Math.max(0,o.attention-i*.72),g?(o.x=t.x,o.z=t.z,o.memory=3.6,o.mode=f||o.attention>=1?`pursue`:`search`):o.mode!==`patrol`&&(o.memory-=i,o.memory<=0?(o.mode=`patrol`,o.attention=0):o.mode=`search`),f||o.mode===`patrol`||o.call||_!==0&&o.mode!==`pursue`||(a(),o.call=5.5),o.focus=P.damp(o.focus,+(o.mode===`search`),9,i),o.phase+=i;let v=Math.hypot(o.x-s.x,o.z-s.z),y=!g&&v<1.25?Math.sin(o.phase*3.1):0;o.tilt=o.focus*(.24*Math.cos(4*o.phase)+.31*y);let b=o.x,x=o.z;if(o.lure){let t=o.phase*1.04,n=2.24+.32*(e.id%3);b+=n*Math.cos(t),x+=n*Math.sin(t)}else o.mode===`patrol`&&(b=e.base.x+3.46*Math.sin(o.phase*.57),x=e.base.z+2.6*Math.cos(o.phase*.57));let S=o.mode===`pursue`;return e.charge>0&&(b=e.warning.position.x,x=e.warning.position.z),Math.hypot(b-s.x,x-s.z)>.16?e.model.rotation.y=Fa(o,s,c,b,x,i,S?6.2:o.turn>0?1.6:3.64):o.bank=P.damp(o.bank,0,6,i),o.moveX=b-s.x,o.moveZ=x-s.z,S}function La(e,t){let n=e.watch,r=e.model.position,i=Math.hypot(n.moveX,n.moveZ);if(i<.19||n.turn>0)return;let a=n.lure?3.9:n.mode===`search`?2.78:1.9,o=Math.min(1,a*t/i)*P.smoothstep(i,.19,1.14);r.x+=n.moveX*o,r.z+=n.moveZ*o}var{sin:Ra,cos:za}=Math;function Ba(e,t){return e.map=t.flax||null,e.color.set(0xae8658),e.roughness=.91,e.metalness=0,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 twine=vMapUv;
      vec3 flax=texture2D(map,twine*vec2(1.,1.4)).rgb;
      float winding=(twine.x+twine.y)*18.849556;
      float detail=1.-smoothstep(.85,3.8,fwidth(winding));
      float rib=cos(winding);
      float nap=(1.-smoothstep(.15,.55,fwidth(winding)))*sin(winding*6.+3.*sin(twine.x*6.283185));
      float valley=pow(.5-.5*rib,4.);
      diffuseColor.rgb*=flax*(.91+detail*(.19+.106*rib-.48*valley+.081*nap));
    `).replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec3 n=normal;
      // Use the surface derivatives so the relief follows the twist even
      // where the spring line sags or the coils change direction.
      vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      vec3 u=cross(dy,n),v=cross(n,dx);
      vec3 slope=u*dFdx(winding)+v*dFdy(winding);
      slope*=inversesqrt(max(dot(slope,slope),1.e-19));
      normal=normalize(n+detail*slope*(.61*sin(winding)+.074*nap));
    `)},e}function Va(e,t,n=!1){let r=n?30:54,i=new xe(1,1,r,n?8:16),{position:a,uv:o}=i.attributes,s=new Yt({map:t.flax||null,side:2,roughness:.76});s.name=`Kingfisher pennant`,s.onBeforeCompile=e=>{e.uniforms.silk={value:t.swallows},e.uniforms.gilt={value:t.gilt},e.fragmentShader=`uniform sampler2D silk,gilt;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 st=vMapUv;
      float x=st.x,y=st.y;
      float width=1.-.26*x;
      float outer=(.5-abs(y-.5))*width;
      float fork=(.64+.72*abs(y-.5)-x)*.74;
      float hem=min(min(outer,fork),x*2.9);
      float aa=max(.0004,fwidth(hem));
      float border=1.-smoothstep(.023-aa,.023+aa,hem);
      border+=1.-smoothstep(.004-aa,.004+aa,abs(hem-.042));
      // Turn the upper swallow on the coat to face downwind, clear of the
      // name stitched at its hem. Keep all sampling inside the panel.
      vec2 panel=vec2(.5+(.5-y)*.84,.786+(x-.285)*1.69);
      vec3 bird=texture2D(silk,clamp(panel,vec2(.18,.604),vec2(.81,.966))).rgb;
      float thread=smoothstep(.03,.24,bird.r-bird.b);
      vec3 damask=texture2D(gilt,vec2(x*4.86,y*1.76)).rgb;
      vec3 grain=texture2D(map,vec2(x*5.,y*1.65)).rgb;
      vec3 water=vec3(.007,.115,.126)*(.72+.73*damask.g);
      float braid=1.-smoothstep(.005,.013,abs(hem-.032));
      vec3 colour=mix(water,vec3(.29,.017,.024),braid);
      float gold=max(thread,min(1.,border));
      vec3 stitch=mix(vec3(.91,.515,.14),bird*1.14,thread);
      diffuseColor.rgb*=grain*mix(colour,stitch,gold);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor-=.36*gold;
    `).replace(`#include <opaque_fragment>`,`
      #if NUM_DIR_LIGHTS > 0
        float through=max(0.,-dot(normal,directionalLights[0].direction));
        outgoingLight+=diffuseColor.rgb*(.18+.16*through*directionalLights[0].color);
      #endif
      #include <opaque_fragment>
    `)};let c=new F(i,s);c.name=`Linn’s pennant`,c.position.set(0,4.701,-1.475),c.receiveShadow=c.castShadow=!0,e.add(c),i.boundingSphere=new Ke(new N(0,-.2,-.54),1.26);for(let e=0;e<a.count;e++){let t=o.getX(e),n=o.getY(e);o.setX(e,t-Math.max(0,t-.55)*.8*(1-2*Math.abs(n-.5)))}a.setUsage(Mt);let l=new Float32Array((r+1)*4),u=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),d;function f(e,t=!1){let n=t||u?.matches?0:e;if(n===d)return;d=n;let s=.54+.22*Ra(n*1.04)+.16*Ra(n*1.76-.4),c=0,f=0,p=0;for(let e=0;e<=r;e++){let t=e/r,i=(.29*Ra(7.7*t-3.85*n)+.12*Ra(15.1*t-6.12*n))*t;if(e){let e=.27+.24*Ra(n*.71)+(.23+.28*s)*Ra(11*t-5.3*n)+.14*Ra(23*t-7.9*n),i=-.08-(.96-.99*s)*t+.17*Ra(8.61*t-3.1*n),a=1.38/r;c+=a*Ra(e)*za(i),f+=a*Ra(i),p-=a*za(e)*za(i)}l[4*e]=c,l[4*e+1]=f,l[4*e+2]=p,l[4*e+3]=i}for(let e=0;e<a.count;e++){let t=o.getX(e),i=o.getY(e)-.5,s=Math.min(r-1,Math.floor(t*r)),c=t*r-s,u=s*4,d=l[u+3]*(1-c)+l[u+7]*c,f=i*.474*(1-.26*t),p=(.019*Ra(14*i+3.1*n-9*t)+.011*Ra(21*i-5.3*n+17*t))*t;a.setXYZ(e,l[u]*(1-c)+l[u+4]*c+f*Ra(d)+p,l[u+1]*(1-c)+l[u+5]*c+f*za(d),l[u+2]*(1-c)+l[u+6]*c)}a.needsUpdate=!0,i.computeVertexNormals()}return f(0),f}function Ha(e){let t=e.clone();return t.onBeforeCompile=t=>{e.onBeforeCompile(t);let n=`varying vec2 landing;
`;t.vertexShader=n+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      landing=(modelMatrix*instanceMatrix*vec4(position,1.)).xz;
    `),t.fragmentShader=n+t.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 p=landing;
      float station=39.+1.7*clamp(floor((p.x-39.)/1.7+.5),0.,4.);
      float pile=length(vec2(p.x-station,abs(p.y-20.)-1.48))-.135;
      float cask=min(length(p-vec2(42.37,18.996))-.298,length(p-vec2(43.05,19.018))-.226);
      vec2 local=mat2(.75836,.65183,-.65183,.75836)*(p-vec2(44.92,20.916));
      float rope=abs(length(local*vec2(.82645,1.))-.243)-.122;
      float gap=min(min(cask,pile),rope);
      float stain=texture2D(map,p*.31).g;
      float edge=min(1.57-abs(p.y-20.),45.97-p.x);
      float damp=1.-smoothstep(.02,.44,edge+.67*stain-.18);
      float pool=1.-smoothstep(-.05,.14,gap+.08*stain);
      float wet=clamp(.84*damp+.63*pool+.08,0.,1.);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.46,.51,.57),wet);
      diffuseColor.rgb*=.39+.61*smoothstep(-.025,.105,gap);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.24,.82*wet);
    `)},t}var{lerp:Ua,smoothstep:Wa}=P,Ga=(e,t,n)=>new N(e,t,n),Ka=(e,t,n)=>new ye().setFromRotationMatrix(new qt().makeBasis(e,t,n)),qa=Ka(Ga(0,-1,0),Ga(0,0,1),Ga(-1,0,0));function Ja(e,t,n){let r=t?[[0,-8],[23,-8],[25,-7],[26,-5],[26,-4],[25,-3],[26,1],[28,4],[29,5],[29,7],[30,8],[33,13],[34,14],[34,16],[33,17],[34,21],[35,22],[35,24],[34,25],[32,26],[31,25],[30,22],[25,18],[19,12],[0,12]]:[[0,-8],[22,-8],[24,-7],[25,-5],[24,-3],[25,2],[26,3],[26,5],[25,6],[25,12],[0,12]],i=new ct(r.map(([e,t])=>new Wt(e*.001,t*.001)),40),a=[];for(let e=0;e<i.attributes.position.count;e++){let[n,i]=r[e%r.length],o=t?i>=8&&i<=13||i>=17&&i<=21:i>=-3&&i<=2,s=t&&e%r.length>=20,c=new $t(s?4200480:o?7611434:0xffe7b5);a.push(c.r,c.g,c.b)}i.setAttribute(`color`,new M(a,3));let o=new Yt({vertexColors:!0,map:n.antique,normalMap:n[`antique-n`],roughnessMap:n[`antique-r`],color:0xffde9d,metalness:.78,roughness:.52});o.normalScale.setScalar(.32);let s=new F(i,o);s.castShadow=s.receiveShadow=!0,s.position.copy(e.position),s.scale.setScalar(t?100:1),s.scale.z*=t?1.06:1.13,t&&(s.rotation.z=Math.PI),e.parent.add(s)}function Ya(e,t,n,r,i,a){let o=new Ht,s=xt(r);o.name=n===1?`RightGrip`:`LeftGrip`;let c=i?Ka(Ga(0,0,-n),Ga(0,-1,0),Ga(-n,0,0)):new ye;o.quaternion.copy(c),o.scale.setScalar(i?100:1),s.scale.x*=n,o.add(s),t.add(o),s.traverse(e=>{e.isSkinnedMesh&&(e.frustumCulled=!1)});let l=Array.from({length:5},(e,t)=>[1,2,3].map(e=>s.getObjectByName(`Digit`+(t+1)+`_`+e)));Ja(t,i,a);let u=Ga(),d=Ga(),f=new ye,p=Ga(0,1,0);return(n,r,a,s,m)=>{if(o.quaternion.copy(c),i){let e=.65*(1-r)*(1-a)*(1-(s?.amount||m?.lift||0));t.getWorldPosition(d),t.parent.getWorldPosition(u),u.subVectors(d,u).normalize().applyQuaternion(t.getWorldQuaternion(f).invert()),f.setFromUnitVectors(p,u).multiply(c),o.quaternion.slerp(f,e)}if(s){let{amount:n,read:r,low:i}=s,a=i?-.11+.16*r-.42*(s.turnKey||0):.032+.39*r,c=new ye().setFromEuler(new me(a,-.13-.19*r,i?-.49:-.023,`YXZ`));c.premultiply(e.quaternion);let l=t.getWorldQuaternion(new ye).invert().multiply(c).multiply(qa);o.quaternion.slerp(l,n),s.palm=o.localToWorld(Ga(-.012,-.075,.005));let u=i?.303:-.004,d=i?Ga(-.03237,-.07418,0):Ga(-.01908,-.16318,0);i&&d.addScaledVector(Ga(0,Math.sin(u),Math.cos(u)),.0508),s.touch=o.localToWorld(d),s.tilt=c.multiply(new ye().setFromAxisAngle(Ga(0,1,0),u))}else if(m?.lift){let n=m.point?Math.atan2(m.point.y-e.position.y-1.32,Math.hypot(m.point.x-e.position.x,m.point.z-e.position.z)):0,r=new ye().setFromEuler(new me(.19+.58*n,.07,-.18,`YXZ`)),i=t.getWorldQuaternion(new ye).invert().multiply(e.quaternion).multiply(r).multiply(qa);o.quaternion.slerp(i,m.lift)}Qa(l,n,r,m?.display?.68*m.lift:a,s,i)}}var Xa=[[-.282,-.826,-.504],[-.64,-.783,-.848],[-.699,-.651,-.583],[-.305,-.798,-.22]],Za=[[.21,.168,.065],[.202,.088,.068],[.097,.181,.077],[.201,.152,.072]];function Qa([e,...t],n,r,i,a,o=!1){let s=a?.amount||0,c=a?.lift||0,l=a?1-Wa(a.fade,.55,1):0,u=o?(1-r)*(1-i)*(1-s):0;for(let[e,[o,d,f]]of t.entries()){let t=u*(.124+.013*e)+.018+.009*e+.014*Math.sin(n*1.72+e*.77)+.31*r,p=a?.low?l*Wa(c,.63+.05*e,.97+.01*e):0,m=(t,n,r)=>Ua(Ua(n,r,i),Ua(Za[e][t],Xa[e][t],p),s);o.rotation.x=Ua((.019+.061*u)*(e-1),.072*(e-1),i*(1-s)),o.rotation.z=m(0,-t,.25),d.rotation.z=m(1,-t*1.41,.174),f.rotation.z=m(2,-t*.78,.081)}let d=Wa(c,.63,1)*s*l,f=a?.low;e[0].rotation.set(Ua(-.586*u-.31*r,f?-.442:-.571,d),Ua(.08*i,f?-.177:-.193,d),Ua(-.086*u+.065*i-.36*s,f?-.46:-.752,d)),e[1].rotation.set(Ua(-.156*u-.14*r,f?-.391:-.355,d),0,(f?.172:.03)*d),e[2].rotation.set(-.072*u-.07*r,0,(f?.278:.376)*d)}function $a(e,t,n,{models:r,tex:i},a){let o=Ya(e,t,1,r.Hand,a,i),s=Ya(e,n,-1,r.Hand,a,i);return(e,t,n)=>{o(e,t.run,n,t.reach,t.spell),s(e,t.run,.37*n)}}var eo=(e,t,n)=>new N(e,t,n),to=eo(0,1,0),no=new WeakMap;function ro(e){let t=e.geometry;if(!no.has(t)){let e=t.index.array,n=t.attributes.position,r=[],i=[];for(let t=0;t<e.length;t+=3){let a=e[t],o=e[t+1],s=e[t+2];((n.getY(a)+n.getY(o)+n.getY(s))/3>.139?r:i).push(a,o,s)}e.set(r),e.set(i,r.length),t.index.needsUpdate=!0,no.set(t,r.length)}return e=>t.setDrawRange(0,e?no.get(t):t.index.count)}var io=eo(),ao=eo();function oo(e,t,n,r){io.subVectors(t,e);let i=io.length(),a=.325,o=.294;io.normalize();let s=(a*a-o*o+i*i)/(2*i);return ao.set(n*.61,-1,-.38),ao.addScaledVector(io,-ao.dot(io)).normalize(),r.copy(e).addScaledVector(io,s).addScaledVector(ao,Math.sqrt(Math.max(0,a*a-s*s)))}function so(e,t){let n=[];for(let r=0;r<=26;r++){let i=r/26,a=P.lerp(e,t,i),o=.0038*Math.sin(31*i+1.6*Math.cos(7*i))*Math.sin(Math.PI*i)**2;n.push(new Wt(a+o,i))}for(let t=1;t<=9;t++){let r=Math.PI*t/18;n.unshift(new Wt(e*Math.cos(r),-e*2.83*Math.sin(r)))}return n.push(new Wt(t*.91,1.04),new Wt(0,1.07)),new ct(n,24)}function co(e,t,n,r,i,a){let o=ro(t.getObjectByProperty(`isSkinnedMesh`,!0)),s=new Ht;s.name=`Rowing coat`,e.add(s);let c=new Yt({map:a.antique,color:0xbb8941,roughness:.48,metalness:.65}),l=new Yt({map:a.brown_leather,normalMap:a[`brown_leather-n`],roughness:.79,color:6832946}),u=new F(new ct([[0,.436],[.228,.448],[.235,.473],[.209,.562],[.204,.588],[.213,.603],[.227,.673],[.217,.708],[.221,.724],[.207,.742],[.198,.771],[.17,.803],[0,.81]].map(e=>new Wt(...e)),40),i);u.scale.z=.78,u.position.z=.392,s.add(u);let d=new F(new ct([[.268,.692],[.271,.704],[.269,.748],[.251,.816],[.21,.888],[.138,.93]].map(e=>new Wt(...e)),36,1.43,Math.PI*2-2.86),i);d.position.set(0,0,.368),d.scale.z=.92,s.add(d);let f=new F(new ft(.269,.003,6,36,Math.PI*2-2.86),c);f.rotation.set(-Math.PI/2,0,1.43-Math.PI/2),f.scale.y=.92,f.position.set(0,.701,.368),s.add(f);let p=new F(new Ie(.217,.219,.058,40),l);p.position.set(0,.587,.395),p.scale.z=.86,s.add(p);let m=new ke(.009,16,10),h=new Ie(.014,.013,.224,12),g=new F(h,l);g.position.set(0,.68,.561),s.add(g);for(let e=0;e<4;e++){let t=new F(m,c);t.position.set(0,.633+e*.041,.575),s.add(t)}let _=new F(new ft(.026,.005,8,24),c);if(_.scale.x=1.36,_.position.set(0,.59,.582),s.add(_),!n[0][1]){let e=[];for(let t of[-1,1])for(let n=0;n<3;n++){let r=new ve(Array.from({length:34},(e,r)=>{let i=r/33,a=1.16*i;return eo(t*.235*Math.sin(a),.789+.069*i+n*.012+(n===1?.006*Math.sin(i*29):0),.4+.184*Math.cos(a)+.045*i*i)}));e.push(new Dt(r,48,n===1?.002:.003,6,!1))}let t=new ft(.026,.004,9,38);t.translate(0,.797,.592),e.push(t,new ke(.023,16,12).scale(1,1,.41).translate(0,.797,.592));let n=new F(lt(e),c);s.add(n),e.forEach(e=>e.dispose())}let v=so(.087,.076),y=so(.077,.047),b=new ke(.078,20,16),x=new ft(.053,.0033,8,32),S=eo(),C=new qt,w=eo(),T=eo(),E=eo(),D=n.map(([e,t])=>{let n=xt(r);n.name=e===1?`Port glove`:`Starboard glove`,n.scale.set(1.23,1.23,e*1.23),n.traverse(e=>{e.isSkinnedMesh&&(e.userData.rowingGlove=!0,e.material=l,e.geometry.userData.shared=!0,e.frustumCulled=!1)}),Qa(Array.from({length:5},(e,t)=>[1,2,3].map(e=>n.getObjectByName(`Digit`+(t+1)+`_`+e))),0,0,0,t?{amount:1,lift:1,low:!0,fade:0}:null);let a=new F(v,i),o=new F(y,i),u=new F(b,i);for(let e of[.881,.92]){let t=new F(x,c);t.rotation.x=Math.PI/2,t.scale.z=3.38,t.position.y=e,o.add(t)}s.add(n,a,o,u);let d=u.position,f=eo(e*.21,.862,.394),p=n.position,m=(e,t,n)=>{e.position.copy(t),T.subVectors(n,t),e.scale.y=T.length(),e.quaternion.setFromUnitVectors(to,T.normalize())};return r=>{f.z=.394+.25*Math.sin(r),t?(t.updateMatrix(),w.set(0,.8,0).applyMatrix4(t.matrix),T.set(0,e,0).applyQuaternion(t.quaternion)):(w.set(.134*e,.585,.846),T.set(e,0,-.25).normalize()),E.crossVectors(T,to).normalize(),S.crossVectors(E,T),n.quaternion.setFromRotationMatrix(C.makeBasis(S,E,T)),p.set(.034,.091,0).applyQuaternion(n.quaternion).add(w),oo(f,p,e,d),m(a,f,d),m(o,d,p)}});return s.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),(e,n)=>{if(s.visible=e,o(e),t.rotation.y=e?.646:0,t.rotation.order=`XYZ`,t.rotation.x=e?n:0,e)for(let e of D)e(n)}}var lo=9,uo=1/120,fo=.092;function po(e=0){let t=Array.from({length:lo},(e,t)=>new N(0,-t*fo,0)),n=t.map(e=>e.clone()),r=t.map(()=>new N),i=new N,a=0,o=null,s=0,c=0;function l(){a=s=c=0,o=null,t.forEach((e,t)=>{e.set(0,-t*fo,0),n[t].copy(e),r[t].set(0,0,0)})}function u(l,u,d){if(l<=0)return;let f=d-(o??d),p=P.clamp(Math.atan2(Math.sin(f),Math.cos(f))/l,-7,7);o=d;let m=u.dodge>0?1.72:u.run,h=P.clamp((m-s)/l,-7,7);for(s=m,a+=Math.min(.05,l);a>=uo;){a-=uo,c+=uo;for(let r=1;r<lo;r++){let a=t[r],o=n[r],s=r/8;i.subVectors(a,o).multiplyScalar(.963+e*.007),o.copy(a),a.add(i);let l=e*(.66*Math.sin(c*2.24-s*4.3+1.6*e)+.25*Math.cos(c*3.4+s*1.85));a.x+=uo*uo*(s*(4.17*m*Math.sin(u.stride-s*2.9+e*.84)-p*(2.68+e*.71)+l)-27*a.x),a.y-=9.81*uo*uo,a.z+=uo*uo*(s*((5.79+1.23*e)*m*m+h*1.14+.72*l)-24*a.z)}for(let e=0;e<5;e++)for(let e=1;e<lo;e++){let n=t[e],r=t[e-1];i.subVectors(n,r),i.multiplyScalar((1-fo/Math.max(1e-5,i.length()))*(e===1?1:.5)),n.sub(i),e>1&&r.add(i),n.z=Math.max(0,n.z)}}t.forEach((e,t)=>r[t].set(e.x,Math.max(0,e.y+t*fo),e.z))}return{offsets:r,simulate:u,reset:l}}function mo(){let e=[-1,0,1].map(po);return{offsets:e.flatMap(e=>e.offsets),reset(){for(let t of e)t.reset()},simulate(t,n,r){for(let i of e)i.simulate(t,n,r)}}}var ho=`
        float depth=clamp((-position.y-.079)/.092,0.,7.999);
        float lane=clamp(1.+position.x*8.2,0.,1.999);
        int j=int(depth)+9*int(lane);
        vec3 left=mix(guide[j],guide[j+1],fract(depth));
        vec3 right=mix(guide[j+9],guide[j+10],fract(depth));
        vec3 swing=mix(left,right,smoothstep(0.,1.,fract(lane)));
        float rear=smoothstep(-.02,.08,position.z);
        // Blend out head rotation below the braid. The lower lengths
        // rest on the shoulder blades even during a nod or a spell.
        vec3 resting=(restFall*vec4(position,1.)).xyz;
        transformed+=smoothstep(.15,3.8,depth)*(resting-position)*mix(.73,1.,rear);
        float fine=smoothstep(0.,5.,depth)*sin(13.*position.y+moment*2.35+position.x*21.);
        float curl=sin(position.x*46.+position.z*44.+moment*4.9+position.y*14.);
        float breeze=smoothstep(.6,6.6,depth)*(.003+.12*length(swing))*curl;
        transformed.x+=swing.x*mix(.36,1.,rear)+.009*fine+breeze;
        transformed.y+=swing.y*rear;
        // The chin dips independently of the fall resting against the back.
        transformed.z+=swing.z*rear+.006*fine+rear*(breeze-.018*smoothstep(0.,6.1,depth));
`,go=`
      float rear=step(0.,fallWeight);
      float depth=clamp((1.545-p.y)/.078,0.,7.999);
      float lane=clamp(1.-p.x*7.7,0.,1.999);
      int j=int(depth)+9*int(lane);
      float across=smoothstep(0.,1.,fract(lane));
      vec3 left=mix(guide[j],guide[j+1],fract(depth));
      vec3 right=mix(guide[j+9],guide[j+10],fract(depth));
      vec3 lag=mix(left,right,across);
      float influence=abs(fallWeight)*smoothstep(.2,2.1,depth);
      float sway=sin(21.*p.y+elapsed*2.7+16.*p.x);
      float curl=sin(p.x*39.+elapsed*4.4+p.y*14.+p.z*27.);
      float breeze=(.0028+.071*length(lag))*curl*smoothstep(1.,6.,depth);
      transformed.x+=influence*(.004*sway+breeze-mix(.23,.94,rear)*lag.x);
      transformed.y+=influence*lag.y*mix(.24,.91,rear);
      transformed.z+=influence*mix(.005+.19*lag.z+.003*sway,
                                  -.004-.89*lag.z+breeze-.004*sway,rear);
`,_o;function vo(){if(_o)return _o;let e=new Uint8Array(65536),t=812,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<e.length;t++)e[t]=112+n()*34;for(let[t,r,i]of[[85,26,12],[630,6,9],[310,2.4,-61],[1400,1.3,-24]])for(let a=0;a<t;a++){let t=r*(.29+.71*n()),a=n()*256,o=n()*256,s=i*(i>0?n()*2-1:n()**2),c=Math.ceil(1.6*t);for(let n=Math.floor(o)-c;n<=o+c;n++)for(let r=Math.floor(a)-c;r<=a+c;r++){let i=((r-a)**2+(n-o)**2)/(t*t),c=(n&255)*256+(r&255);e[c]=P.clamp(e[c]+Math.round(s*Math.exp(-2*i)),0,255)}}return _o=new Be(e,256,256,ze),_o.wrapS=_o.wrapT=de,_o.magFilter=St,_o.minFilter=ut,_o.generateMipmaps=!0,_o.needsUpdate=!0,_o}var yo=`
  uniform sampler2D skinTile;
  vec3 pigmentAt(vec3 p){
    vec2 a=vec2(p.x+.41*p.z,p.y-.16*p.z);
    vec2 b=vec2(p.z-.53*p.y,p.x+.69*p.y);
    float variation=texture2D(skinTile,a*7.8125).r-.5;
    variation+=.63*(texture2D(skinTile,b*6.79).r-.5);
    return 1.+variation*vec3(.59,.83,.94);
  }
`,bo=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  // The portrait sits inside several overlapping scans. Probe
  // towards the light past the hair and lashes, while retaining
  // the shelter of the arcade and trees. The shadow camera has
  // an orthographic depth range of 0.5 to 90 metres.
  DirectionalLightShadow keyShadow=directionalLightShadows[0];
  float exposed=getShadow(directionalShadowMap[0],keyShadow.shadowMapSize,
    keyShadow.shadowIntensity,-.31/89.5,1.43,vDirectionalShadowCoord[0]);
  // Only soften the contribution of the key. When the light is
  // behind Mara, the face is already shaded by its surface normals.
  #if defined(MARA) || defined(THROAT)
    vec3 facing=normalize(cross(rightAxis,upAxis));
  #else
    vec3 facing=normal;
  #endif
  float keyWeight=smoothstep(-.32,.37,dot(facing,directionalLights[0].direction));
  float shade=(1.-exposed)*keyWeight*smoothstep(.24,1.52,directionalLights[0].color.r);
  outgoingLight*=mix(vec3(1.),vec3(.53,.585,.65),shade);
#endif
`,xo;function So(){if(xo)return xo;let e=873,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=new Float32Array(16384),r=(e,t)=>(e&127)+128*(t&127);for(let e=0;e<2150;e++){let e=t()*128,i=t()*128,a=.5+t()*.83,o=t()**2*.68+.27;for(let t=-3;t<=3;t++)for(let s=-3;s<=3;s++){let c=Math.round(e)+t,l=Math.round(i)+s,u=((c-e)**2+.81*(l-i)**2)/(a*a);n[r(c,l)]+=o*(u-1)*Math.exp(-1.27*u)}}let i=new Uint8ClampedArray(65536);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let a=n[r(t-1,e)]-n[r(t+1,e)],o=n[r(t,e-1)]-n[r(t,e+1)];i.set([128+107*a,128+107*o,128+n[r(t,e)]*99,255],r(t,e)*4)}return xo=new Be(new Uint8Array(i.buffer),128,128),xo.wrapS=xo.wrapT=de,xo.magFilter=St,xo.minFilter=ut,xo.generateMipmaps=!0,xo.needsUpdate=!0,xo}var Co=`
  float jawBand(vec3 p){
    float left=smoothstep(-21.,21.,p.x);
    float under=p.y-1580.+max(0.,p.z-mix(28.,24.,left))*mix(2.04,1.58,left);
    return (1.-smoothstep(8.,30.,abs(under)))*smoothstep(-36.,-11.,p.z);
  }
  vec3 jawPigment(vec3 p){
    float curve=smoothstep(1529.,1588.,p.y);
    return vec3(.213,.087,.063)*(.76+.41*curve)*pigmentAt(p*.001);
  }
  vec3 jawNormal(vec3 p,vec3 right,vec3 up){
    vec3 forward=normalize(cross(right,up));
    float sweep=smoothstep(10.,56.,p.z);
    return normalize(right*((p.x+4.)/54.)-up*(.17+.54*sweep)+forward*(p.z-12.)*.012);
  }
`,wo=`
  vec3 skinBounce=diffuseColor.rgb*vec3(.195,.161,.148);
  vec3 reflectedJaw=totalDiffuse+skinBounce+.19*totalSpecular;
  reflectedJaw-=.44*smoothstep(.21,1.27,totalDiffuse.r)*reflectedLight.directDiffuse;
  outgoingLight=mix(outgoingLight,reflectedJaw,jawMix);
`,To={Della:[[-32,1558,14,.01],[31.5,1566,13,.125],[7,1498.7,26,.156],22,[.41,.174,.104],[.133,.061,.026]],Remy:[[-43,1691,15,.07],[20,1701,14,.15],[-5,1625,22,.135],69,[.34,.138,.085],[.06,.105,.104]],Linn:[[-9,1551,14,-.07],[48,1553,11,.1],[24,1493,24,.08],67,[.4,.17,.104],[.074,.095,.058]],Ves:[[-32,1637,14,.015],[30,1636,13,-.04],[-1,1573,23,-.025],105,[.398,.189,.117],[.095,.053,.023]],Mara:[[-39,1624,14,-.034],[25,1624,14,.034],[-7,1559,25,0],62,[.38,.158,.09],[.145,.077,.022]],Ivo:[[-43,501,16,.035],[33,505,16,.005],[-1,418,30,.016],85,[.134,.054,.037],[.054,.027,.012]]},Eo={Mara:[4.47,3.27,-.13,6.32],Della:[4.94,3.93,.18,6.08],Ves:[5.06,4.11,.57,6.21],Linn:[4.86,3.86,.32,6.22],Remy:[3.71,3.04,.26,6.2],Ivo:[4.81,4,.48,6.89]},Do=`
  uniform vec4 aperture;
  vec2 eyelids(float u,float blink,float lift,float squint){
    float arc=pow(max(0.,1.-u*u),.79);
    float duct=aperture.z*u-.39*(1.-smoothstep(-.92,-.59,u));
    float low=duct-(aperture.y-.84*u-.68*blink-1.11*squint)*arc;
    float high=duct+(aperture.x-.58*u+.34*lift-.85*squint)*arc;
    return vec2(low,mix(high,low,blink));
  }
`,Oo=new WeakMap;function ko(e){return Oo.has(e)||Oo.set(e,{attention:new st,feeling:new st,articulation:new st}),Oo.get(e)}var Ao=`
 uniform vec4 eyeL,eyeR,lipLine,articulation,attention,feeling;
 uniform vec3 lidTone,irisTone;
 uniform float facePlane;
 varying vec3 feature,restPoint;
 varying vec2 viewpoint;
 vec2 relativeTo(vec3 pt,vec4 center){
   vec2 q=pt.xy-center.xy;
   q.y-=q.x*center.w;
   return q;
 }
`,jo=`
 if(feature.y>lipLine.y-86. && feature.y<eyeR.y+49. && feature.z>facePlane){
   float front=smoothstep(facePlane,facePlane+15.,feature.z);
   vec2 lips=relativeTo(feature,lipLine);
   float spread=1.-smoothstep(lipLine.z*.68,lipLine.z*1.94,abs(lips.x));
   float mandible=spread*front*(1.-smoothstep(-9.,4.,lips.y))*smoothstep(-82.,-41.,lips.y);
   float purse=spread*front*(1.-smoothstep(6.,22.,abs(lips.y)))*articulation.y;
   float gap=articulation.x*9.;
   vec2 brow=relativeTo(feature,feature.x<(eyeL.x+eyeR.x)*.5?eyeL:eyeR);
   float arch=front*(1.-smoothstep(9.,24.,abs(brow.x)))*(1.-smoothstep(4.,17.,abs(brow.y-18.)));
   // Ease the inner brow and lift the corners of Mara's lips at rest.
   // Return to the recorded mouth line as speech opens the jaw.
   float corner=smoothstep(.35,.91,abs(lips.x)/lipLine.z)*spread*front;
   float ease=corner*(1.-smoothstep(4.,25.,abs(lips.y)))*(1.-articulation.x);
   float inner=arch*(1.-smoothstep(13.,35.,abs(feature.x-(eyeL.x+eyeR.x)*.5)));
   float cheek=front*(1.-smoothstep(4.,20.,abs(brow.y+14.)))*(1.-smoothstep(9.,23.,abs(brow.x)));
   feature.y+=arch*articulation.z*2.15-mandible*gap+articulation.w*(3.39*ease+2.3*inner+.81*cheek*(1.-articulation.x));
   feature.y+=inner*feeling.y*3.65+ease*feeling.x*3.21+cheek*feeling.z*1.52;
   feature.x+=ease*feeling.x*1.26*sign(lips.x);
   float contour=dot(lips/vec2(19.,9.2),lips/vec2(19.,9.2));
   float vermilion=front*exp(-contour);
   float roundness=max(0.,articulation.y);
   // Gather the corners and roll the upper lip forward on oo and w.
   // Preserve the volume of the lower lip when the jaw drops.
   feature.x-=purse*lips.x*.218;
   // Some mobile GPUs evaluate tanh via exp(2*x). At forehead height
   // that can overflow, and even a zero lip weight propagates the NaN.
   float roll=tanh(clamp(lips.y*.49,-8.,8.));
   feature.y+=vermilion*gap*(.23*roll-.072);
   feature.z+=purse*2.93-mandible*gap*.25+vermilion*(roundness*1.52+
     articulation.x*(1.06-2.67*exp(-.38*lips.y*lips.y)));
 }
`,Mo=`
 vec4 center=restPoint.x<(eyeL.x+eyeR.x)*.5?eyeL:eyeR;
 vec2 q=relativeTo(restPoint,center);
 if(abs(q.x)<center.z+9. && abs(q.y)<14.){
   float blink=attention.x;
   float signX=sign(center.x-lipLine.x);
   float u=signX*q.x/center.z;
   float dome=pow(max(0.,1.-u*u),.64);
   vec2 lids=eyelids(u,blink,attention.z,feeling.z);
   float lower=lids.x,upper=lids.y;
   float edge=max(abs(q.x)-center.z,max(q.y-upper,lower-q.y));
   float wet=(1.-smoothstep(-.78,.09,edge))*(1.-smoothstep(.72,.99,blink));
   vec2 gaze=q-vec2(attention.y-attention.w*signX,.59+attention.z);
   gaze.x*=clamp(14./center.z,.88,1.21);

   // The pigment lies behind the tear film. Compress its far rim and
   // displace it in the opposite direction to the corneal reflection.
   vec2 irisPoint=gaze+viewpoint*(1.15-.007*dot(gaze,gaze));
   irisPoint+=viewpoint*dot(viewpoint,irisPoint)*.26;
   // Distance to the pupil in iris radii. Let the limbus narrow on
   // the side that turns away and soften the spokes at playing distance.
   float r=length(irisPoint)/aperture.w;
   float a=atan(irisPoint.y,irisPoint.x+.0001);
   float ridge=sin(21.*a+.81*sin(7.*a)+1.62*r);
   float web=sin(9.*a+1.6*ridge+6.*r);
   float fibres=(.24*sin(53.*a+sin(13.*r+a*17.)+ridge)+.16*sin(91.*a+r*5.+ridge))
      *(1.-smoothstep(.2,1.3,pixel));
   vec3 eyeFront=normalize(cross(rightAxis,upAxis));
   vec3 viewRay=normalize(vViewPosition);
   // The world's up vector in view space, independent of the head tilt.
   vec3 skylight=normalize(viewMatrix[1].xyz);
   vec2 lightSide=vec2(0.);
   #if NUM_DIR_LIGHTS > 0
     vec3 keyRay=directionalLights[0].direction;
     lightSide=vec2(dot(keyRay,rightAxis),dot(keyRay,upAxis));
   #endif
   float pupil=mix(.564,.429,day)+.006*sin(3.*a);
   float collar=pupil+.146+.036*ridge+.022*web;
   float lowerRing=smoothstep(-.4,4.,-gaze.y);
   // Soften the spokes towards the centre and vary their direction
   // slightly between eyes. Keep the pupil border round at a distance.
   float structure=smoothstep(.32,.54,r)*(1.-smoothstep(.76,.97,r));
   float spoke=1.+structure*(.21*ridge+.12*web+fibres+.082*sin(31.*a+11.*r+signX));
   float amber=1.-smoothstep(collar-.06,collar+.055,r);
   vec3 iris=irisTone*spoke*(.79+.76*lowerRing);
   iris+=vec3(.067,.029,.006)*amber*(.89+.31*web);
   iris*=1.-.25*smoothstep(.68,.81,r);
   float aa=.028+.047*pixel;
   iris=mix(iris,vec3(.008,.005,.004),smoothstep(.735,.93,r));
   iris=mix(vec3(.002,.001,.001),iris,smoothstep(pupil-aa,pupil+aa,r));
   #ifdef MARA
     iris*=vec3(.69,.525,.49);
   #endif
   float duct=1.-smoothstep(-1.,-.58,u);
   float corner=smoothstep(.29,1.,abs(u));
   vec3 pearl=mix(vec3(.291,.265,.262),vec3(.39,.141,.122),duct);
   pearl*=1.-.55*corner;
   float vein=abs(q.y-.49*q.x*signX-.55*sin(q.x*1.14)-4.5);
   pearl*=1.-vec3(.016,.16,.13)*corner*(1.-smoothstep(.07,.32,vein));
   pearl*=.7+.3*smoothstep(.92,1.43,r);
   vec3 globe=mix(iris,pearl,smoothstep(.96-aa,1.058+aa,r));
   globe*=.22+.78*smoothstep(-.52,4.93,upper-q.y);
   globe*=.72+.28*smoothstep(-.24,2.1,q.y-lower);

   // Corneal cap and outer sclera have different curvature. Pivot the
   // cap with the eye, then trace the reflected ray into the same filtered
   // environment as the skin. No extra image or mesh per eye.
   vec2 look=vec2(attention.y-attention.w*signX,.59+attention.z);
   vec2 radial=mix(gaze/8.1+look/12.,q/12.3,smoothstep(.77,1.17,r));
   float depth=sqrt(max(.036,1.-dot(radial,radial)));
   vec3 film=normalize(eyeFront*depth+rightAxis*radial.x+upAxis*radial.y);
   vec3 ray=reflect(-viewRay,film);
   float horizon=dot(ray,skylight);
   float apertureLight=smoothstep(.02,1.68,upper-q.y);
   float arcLight=smoothstep(-.14,.36,horizon)*(1.-smoothstep(.59,.98,horizon));
   vec3 reflected=vec3(.0);
   #ifdef USE_ENVMAP
     if(wet>.001)reflected=getIBLRadiance(viewRay,film,.125);
   #endif
   float fresnel=pow(1.-clamp(dot(viewRay,film),0.,1.),4.);
   float sky=.005+.017*day;
   vec3 reflection=reflected*(.038+.075*fresnel)+vec3(.66,.83,1.)*sky*arcLight;
   // Broad daylight and a smaller point reflected from the wet surface.
   // Their location follows the camera and key, independent of pupil size.
   vec2 spec=radial*8.1-viewpoint*3.94-lightSide*vec2(1.63,.69)-vec2(-2.01,1.43);
   float radius=length(spec);
   // A curved band of sky under the lash canopy. Spread its energy
   // across a pixel when the face recedes, preserving the smaller glint.
   float skyLine=spec.y+.058*spec.x*spec.x+.069*signX*spec.x;
   float strip=length(vec2(spec.x*.38,skyLine*1.49));
   float pane=(1.-smoothstep(.23,.72+.19*pixel,strip));
   pane*=.92-.51*(1.-smoothstep(.04,.18+.18*pixel,abs(spec.x-.54)));
   float glint=1.-smoothstep(.13,.62+.24*pixel,radius);
   float pin=1.-smoothstep(.08,.51+.12*pixel,length(spec-vec2(1.43,.37)));
   float rim=1.-smoothstep(.06,.41,abs(q.y-lower-.36));
   float water=1.-smoothstep(.12,.58,abs(q.y-lower+.22));
   cornea=wet;
   tearLight=wet*apertureLight*(reflection+vec3(1.,.959,.924)*
     ((.48+.11*day)*glint+(.17+.18*day)*pane+.118*pin)/(1.+.59*pixel*pixel));
   sheen=wet*.053*rim+dome*water*(.027+.024*cos(q.x*1.32))*(1.-blink);
   float crease=upper+3.01*dome+2.7*blink;
   float arch=1.-smoothstep(.16,1.09,abs(crease-q.y));
   float fall=1.-smoothstep(.17,4.3,abs(q.y-upper-.56));
   float socket=1.-smoothstep(.24,4.7,abs(q.y-lower+1.9));
   float soft=smoothstep(.6,9.3,abs(q.y-.5));
   vec3 lid=mix(lidTone*vec3(1.,.96,.97),diffuseColor.rgb,.14+.21*soft);
   lid*=.66+.14*dome+.012*q.y+.22*soft;
   lid*=1.-.4*arch*dome*(1.-.76*blink);
   lid*=1.-.44*fall-.11*socket;
   float fold=abs(q.y-lower+2.42+.2*sin(q.x*.38));
   lid*=1.-.19*(1.-smoothstep(.11,.87,fold))*dome*(1.-blink);
   lid=mix(lid,lidTone*vec3(.88,.49,.5),water*dome*(1.-blink));
   float stroke=.7+.65*smoothstep(-.19,.88,u);
   #ifdef MARA
     // The lower eyelid catches sky along a narrow wet edge, above
     // a rounded roll of skin. Keep this separate from the lash shadow.
     float below=lower-q.y;
     float margin=1.-smoothstep(.12,.77,abs(below-.39));
     float roll=exp(-.51*(below-1.92)*(below-1.92));
     float foldShadow=exp(-.33*(below-3.85)*(below-3.85));
     float hood=1.-smoothstep(.35,3.8,abs(q.y-upper));
     float lowerField=dome*smoothstep(-.61,.86,below)*(1.-smoothstep(4.,8.,below));
     vec3 under=lidTone*vec3(.83,.82,.94)*(1.+.16*roll-.15*foldShadow);
     lid=mix(lid,under,.74*lowerField);
     lid=mix(lid,lidTone*vec3(.77,.575,.64),.64*margin*dome);
     lid*=1.-hood*dome*vec3(.46,.51,.43);
     lid*=vec3(.9,.91,1.04);
     sheen+=.027*margin*dome*(1.-blink);
     lidSlope=dome*(.146*roll-.11*foldShadow-.19*margin)*(1.-.83*blink);
     stroke*=.71;
   #endif
   #ifdef VILLAGER
     // The water line stays just outside the white of the eye. Raise
     // the roll of the lid and let it flatten against the cheek on a blink.
     float rimDistance=q.y-lower;
     float foldHeight=q.y-upper;
     float hood=smoothstep(.04,2.1,foldHeight)*(1.-smoothstep(2.1,5.9,foldHeight));
     float creaseDepth=1.-smoothstep(.15,1.08,abs(foldHeight-4.1-.45*dome));
     float margin=1.-smoothstep(.08,1.28,abs(rimDistance+.6));
     lid=mix(lid,lidTone*vec3(.85,.51,.64),margin*dome*.67);
     lid*=1.+dome*(1.-blink)*(.24*hood-.3*creaseDepth-.17*socket);
     lid*=1.-dome*vec3(.08,.18,.065)*(fall+socket);
     float bag=exp(-.38*(rimDistance+2.56)*(rimDistance+2.56));
     lidSlope=dome*(.24*hood-.26*creaseDepth+.22*bag-.25*margin)*(1.-.71*blink);
     sheen+=.032*margin*dome*(1.-blink);
     #ifdef SCULPT
       float line=exp(-pow(abs(rimDistance+.91),2.)*.43);
       lid*=1.-line*dome*vec3(.08,.27,.25);
       float rollOff=1.-smoothstep(-.65,.32,u);
       float foldOut=1.-smoothstep(.04,1.9,abs(foldHeight-3.63));
       lid*=1.-.24*foldOut*dome*(1.-blink);
       sheen+=.028*wet*rim+.016*rollOff*line;
       // Let the sitter's own socket and fine lines show at the edge of
       // the lid. Keep the centre fully procedural for speech and blinks.
       float orbital=smoothstep(3.6,10.6,abs(q.y))*(1.-.84*blink);
       lid=mix(lid,diffuseColor.rgb,.52*orbital);
       float roll=exp(-pow(abs(rimDistance+1.48),2.)*.86);
       lid*=1.+dome*(.19*roll-.14*bag);
       lidSlope+=dome*.13*(roll-bag);
       float taper=1.-smoothstep(.4,1.12,abs(u));
       float meniscus=1.-smoothstep(.09,.48,abs(rimDistance+.25));
       sheen+=.048*meniscus*taper*(1.-blink);
     #endif
     stroke*=.74;
   #endif
   float lash=(1.-smoothstep(stroke,stroke+.81,abs(q.y-upper-.35)))
       *smoothstep(-1.07,-.38,u)*(1.-smoothstep(.83,1.13,u));
   lid=mix(lid,vec3(.012,.006,.004),lash);
   vec3 eye=mix(lid,globe,wet);
   float outer=smoothstep(.63,1.,u)*(1.-smoothstep(1.,1.29,u));
   float flick=1.-smoothstep(.19,.89,abs(q.y-aperture.z-3.1*max(0.,u-.97)+.68*blink));
   eye=mix(eye,vec3(.026,.01,.007),outer*flick*.94);
   float blend=(1.-smoothstep(1.09,1.57,abs(u)))*(1.-smoothstep(6.65,13.07,abs(q.y)));
   diffuseColor.rgb=mix(diffuseColor.rgb,eye,blend);
 }
`,No=`
 vec2 lips=relativeTo(feature,lipLine);
 float roundness=max(0.,articulation.y);
 float u=lips.x/(lipLine.z*(.821-.239*articulation.y-.164*roundness));
 float opening=articulation.x*(8.92+.84*roundness);
 float arch=pow(max(0.,1.-u*u),.88-.29*roundness);
 if(abs(u)<1.36&&abs(lips.y)<23.){
   float bottom=opening*arch;
   float crest=(1.34*arch-.84*exp(-16.*u*u)+1.4*arch*roundness)*articulation.x;
   float upper=crest+.42*sin(u*3.1)*arch;
   float inside=max(abs(u)*16.-16.,max(lips.y-upper,-lips.y-bottom));
   float mask=(1.-smoothstep(-.98,.97,inside))*smoothstep(.012,.19,articulation.x);
   oral=mask;
   float side=1.-smoothstep(.49,1.,abs(u));
   // View through the opening onto a recessed dental arch. The teeth
   // stay with the skull as the lower lip drops. Rounded lips cover them.
   vec2 bite=lips-viewpoint*3.2;
   float x=abs(bite.x);
   float roof=upper-lips.y;
   float floorGap=bottom+lips.y;
   float throat=smoothstep(.04,1.73,min(floorGap,roof))*side;
   float tongue=smoothstep(3.9,8.48,-bite.y-.021*x*x)*throat;
   vec3 cavity=vec3(.023,.0029,.0038)+vec3(.12,.019,.016)*tongue;
   float incisor=abs(fract(x/(8.65-.087*min(x,19.)))-.5)*2.;
   float depth=3.78-.0069*x*x-.45*pow(incisor,3.)-.38*smoothstep(8.,9.,x);
   float cover=smoothstep(-.24,1.39,roof)*(1.-smoothstep(depth-.4,depth+.44,-bite.y));
   float show=smoothstep(1.4,3.98,opening)*cover*side*(1.-.94*smoothstep(.15,.87,roundness));
   float shadow=smoothstep(0.,4.47,roof)*(.86+.14*throat)*(.48+.52*arch);
   vec3 ivory=vec3(.298,.249,.207)*(.17+.83*shadow)*(1.-.28*smoothstep(.63,1.,incisor));
   float rim=1.-smoothstep(0.,1.47,abs(inside));
   diffuseColor.rgb*=1.-.36*rim*smoothstep(.05,.4,articulation.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(cavity,ivory,show),mask);
   lipSheen=side*(1.-smoothstep(.52,2.52,abs(lips.y+bottom+4.32)));
   sheen+=lipSheen*(.014+.008*sin(lips.x*2.7+sin(lips.x*5.7)))*(1.-mask);
 }

`,Po={Ivo:`
    // The scan includes the blue reflection of the night sky. Separate
    // this baked highlight from the moving light over the brow and cheek.
    float skin=smoothstep(365.,409.,restPoint.y)*smoothstep(27.,77.,restPoint.z)*(1.-max(oral,cornea));
    float luma=dot(diffuseColor.rgb,vec3(.29,.57,.14));
    // Compress the bright end continuously. A luminance-dependent
    // crossfade to a darker colour inverted detail on the forehead.
    float response=luma/(.12+luma);
    vec3 base=lidTone*(.088+1.34*response)+.31*diffuseColor.rgb/(1.+6.2*luma);
    float beard=1.-smoothstep(-68.,-39.,offset.y);
    base*=vec3(1.,1.092,1.148)*(1.-beard*.28);
    diffuseColor.rgb=mix(diffuseColor.rgb,base,skin);
    // The scan caught the lamp twice, as a ring on the forehead and a
    // white patch through the beard. Let the moving lamp light both.
    vec2 highBrow=vec2(offset.x*.014,(offset.y-56.)*.034);
    float forehead=(1.-smoothstep(.48,1.12,length(highBrow)))*smoothstep(66.,97.,restPoint.z);
    vec3 foreheadTone=lidTone*vec3(.86,.95,1.03)*(.88+.43*response);
    diffuseColor.rgb=mix(diffuseColor.rgb,foreheadTone,forehead*.79);
    float whiskers=smoothstep(92.,133.,restPoint.z)*(1.-smoothstep(386.,406.,restPoint.y))
      *smoothstep(337.,363.,restPoint.y)*(1.-smoothstep(32.,63.,abs(offset.x)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.063,.036,.027)*(.22+.92*response),whiskers*.957);
  `,Remy:`
    // Separate the miller's silver hair from the bright studio reflections
    // between the locks. Restrict the correction to the outer scalp.
    float side=smoothstep(51.,76.,abs(offset.x)+.16*max(0.,74.-restPoint.z));
    float grey=1.-smoothstep(.085,.218,diffuseColor.r-diffuseColor.b);
    float hairline=offset.y-.13*offset.x;
    float silver=grey*max(side*smoothstep(-22.,3.,hairline),smoothstep(48.,70.,hairline));
    float jawline=grey*side*smoothstep(-130.,-87.,hairline)*smoothstep(8.,34.,restPoint.z);
    silver=max(silver,jawline);
    float luminance=dot(diffuseColor.rgb,vec3(.3,.56,.14));
    vec3 ash=vec3(1.,.904,.798)*(.036+.64*luminance/(1.+1.06*luminance));
    diffuseColor.rgb=mix(diffuseColor.rgb,ash*(1.-jawline*.23),silver);
    repair=max(repair,silver*.86);
    // Carry the cheek into the temple above the outer brow. The scan
    // has three pale stripes on his left and a grey flare on the right.
    float wing=abs(offset.x);
    float browClearance=smoothstep(42.,55.,wing);
    float fringe=offset.y+.006*wing*wing;
    float temple=smoothstep(23.,47.,wing)*smoothstep(50.,74.,restPoint.z)
      *smoothstep(-15.,2.,offset.y)*(1.-smoothstep(54.,81.,fringe))
      *max(browClearance,smoothstep(18.,33.,offset.y))*(1.-cornea);
    vec3 warmth=lidTone*vec3(1.015,1.065,1.06);
    diffuseColor.rgb=mix(diffuseColor.rgb,warmth*(.87+.34*luminance),temple*.91);
    repair*=1.-temple;
    // Subdue the baked bands underneath the sideburns. The grain
    // sweeps towards the chin and fades out beyond portrait distance.
    float clump=restPoint.z+.43*hairline+.008*pow(max(0.,-hairline-35.),2.);
    float comb=clump+2.6*sin(.132*clump+.119*hairline)+.57*sin(.41*clump-.117*hairline)
      +.22*sin(.35*hairline+clump);
    float fibres=1.-smoothstep(.42,1.64,fwidth(comb));
    float beard=smoothstep(35.,56.,wing)*smoothstep(-2.,21.,restPoint.z)
      *(1.-smoothstep(30.,61.,restPoint.z+.63*hairline))
      *smoothstep(-119.,-92.,hairline)*(1.-smoothstep(-28.,-6.,hairline));
    float strand=sin(3.41*comb+.71*sin(.78*clump))+.61*sin(6.7*comb-.077*hairline);
    vec3 under=vec3(.129,.115,.101)*(.67+.34*min(1.3,1.95*luminance)
      +.21*sin(.82*comb)+.22*fibres*strand);
    diffuseColor.rgb=mix(diffuseColor.rgb,under,beard*.87);
    repair=max(repair,beard);
    // Curl round the side of the jaw. Faint bands from the capture
    // show through the thinner outer hairs in profile.
    float flank=smoothstep(56.,77.,wing)*smoothstep(-10.,10.,restPoint.z)
      *(1.-smoothstep(41.,71.,restPoint.z+.53*hairline))
      *smoothstep(-111.,-77.,hairline)*(1.-smoothstep(-7.,6.,hairline));
    diffuseColor.rgb=mix(diffuseColor.rgb,under,flank*.91);
    repair=max(repair,flank);
    // A soft grey underlayer between the handlebar and the cheek.
    // The centre splits at the philtrum. Leave the lip itself in motion.
    float whiskerX=abs(restPoint.x+5.);
    float whiskerY=restPoint.y-1625.-.135*(restPoint.x+5.);
    float tip=whiskerY+.013*pow(max(0.,whiskerX-12.),2.);
    float wavelet=whiskerX+.49*whiskerY+1.41*sin(.21*whiskerX+.057*whiskerY);
    float whiskers=smoothstep(1.,6.,tip)*(1.-smoothstep(15.,23.,tip))
      *(1.-smoothstep(33.,51.,whiskerX))*smoothstep(64.,87.,restPoint.z)
      *(1.-smoothstep(114.,126.,restPoint.z));
    float threads=1.-smoothstep(.38,1.31,fwidth(wavelet));
    vec3 whiskerTone=vec3(.11,.092,.078)*(.68+.55*min(.75,luminance)+.18*sin(.81*wavelet)
      +threads*(.26*sin(wavelet*3.71)+.14*sin(wavelet*6.92)));
    diffuseColor.rgb=mix(diffuseColor.rgb,whiskerTone,whiskers*.87);
    repair=max(repair,.87*whiskers);
    // Curl the silver undercoat beneath the jaw in profile. The chin
    // shadow was black in the source even in full daylight.
    float chinLine=restPoint.y-1625.-.135*(restPoint.x+5.);
    float chinBase=smoothstep(1516.,1543.,restPoint.y)
      *(1.-smoothstep(-24.,-9.,chinLine))*(1.-smoothstep(62.,82.,whiskerX))
      *smoothstep(43.,67.,restPoint.z);
    float curlPhase=restPoint.x+.11*restPoint.z+3.1*sin(.16*chinLine+whiskerX*.17)
      +1.66*sin(.084*restPoint.z+.31*chinLine);
    float tufts=.64+.18*cos(.54*curlPhase)+.13*sin(1.36*curlPhase+whiskerX*.32)
      +.17*sin(3.71*curlPhase)*(1.-smoothstep(.41,1.31,fwidth(curlPhase)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.143,.126,.112)*tufts,chinBase*.92);
    repair=max(repair,.94*chinBase);
    // The ear sits in front of the swept locks. Clear the dark studio
    // reflection inside the concha without brightening the nape.
    float handed=sign(offset.x);
    vec2 earLocal=vec2((restPoint.z+12.)+.31*(offset.y+21.-handed*10.),offset.y+21.-handed*10.);
    float earRadius=length(earLocal/vec2(16.8,28.));
    float auricle=(1.-smoothstep(.72,1.27,earRadius))*smoothstep(68.,82.,wing);
    float hollow=length((earLocal-vec2(1.,.5))/vec2(9.,14.));
    float bowl=smoothstep(.21,.98,hollow);
    float rimRoll=exp(-92.*(earRadius-.77)*(earRadius-.77));
    vec3 helix=lidTone*vec3(1.,.88,.82)*(.32+.38*bowl+.14*rimRoll+.29*min(luminance,.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,helix,auricle*.79);
    float ridgeLine=earRadius-.77;
    vec2 earSlope=earLocal*ridgeLine*rimRoll*.42;
    repair=max(repair,auricle);
    // Keep the miller's collar and the loose end of his beard clear.
    float neck=smoothstep(1472.,1504.,restPoint.y)*(1.-smoothstep(1555.,1585.,restPoint.y))
      *smoothstep(-25.,8.,restPoint.z)*(1.-smoothstep(38.,64.,restPoint.z))
      *(1.-smoothstep(36.,61.,abs(offset.x)));
    diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*.49,neck*.68);
    repair=max(repair,neck);
  `,Della:`
    // The projected right-hand curl and the forehead share texels but
    // are separated by up to 30 mm in the original head.
    float fall=restPoint.z-(62.5-.59*(restPoint.x-23.)+.19*(restPoint.y-1597.));
    float curl=smoothstep(.4,5.2,fall)*smoothstep(1573.,1579.,restPoint.y)*
      smoothstep(13.,21.,restPoint.x)*(1.-smoothstep(1608.,1628.,restPoint.y));
    float left=restPoint.z-(49.8+.81*(restPoint.x+51.));
    float sweep=smoothstep(-26.,-19.,offset.y)*(1.-smoothstep(24.,38.,offset.y));
    curl=max(curl,smoothstep(.35,4.,left)*sweep*(1.-smoothstep(-53.,-40.,offset.x)));
    float temple=restPoint.z-(51.-.8*(restPoint.x-43.));
    curl=max(curl,smoothstep(-.8,2.1,temple)*smoothstep(37.,43.,restPoint.x)*
      smoothstep(1583.,1587.,restPoint.y)*(1.-smoothstep(1610.,1623.,restPoint.y)));
    float fibre=sin(2.6*restPoint.x+1.68*restPoint.y+.6*restPoint.z+sin(restPoint.x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.059,.023,.013)*(.85+.23*fibre),curl);
    repair=max(repair,curl);
    faceWeight*=1.-curl;
    // The white backdrop is baked into the top of the hairline.
    float line=smoothstep(1613.,1631.,restPoint.y)*smoothstep(42.,55.,restPoint.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*.68,line*smoothstep(.22,.6,diffuseColor.g));
    repair=max(repair,line);
    // Remove the baked gold halo left by the former stud.
    float lobe=restPoint.x>0.?1546.:1528.;
    float piercing=(1.-smoothstep(12.,24.,abs(restPoint.y-lobe)))*
      (1.-smoothstep(15.,26.,abs(restPoint.z+52.)))*smoothstep(62.,74.,abs(restPoint.x));
    float smudge=smoothstep(45.,64.,restPoint.x)*(1.-smoothstep(26.,50.,abs(restPoint.z+21.)))*
      (1.-smoothstep(19.,40.,abs(restPoint.y-1530.)));
    float hinge=smoothstep(29.,44.,-restPoint.x)*(1.-smoothstep(.59,1.27,
      length((restPoint.zy-vec2(-41.,1509.))/vec2(39.,39.))));
    float ringlet=smoothstep(47.,56.,-restPoint.x)*(1.-smoothstep(.41,1.39,
      length((restPoint.zy-vec2(8.,1526.))/vec2(15.,10.))));
    smudge=max(smudge,hinge);
    piercing=max(piercing,smudge);
    diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*vec3(.84,.80,.85)*(1.-.19*hinge),piercing);
    repair=max(repair,piercing);
    // The scan's neck seam falls just below the jaw, above the coat.
    float neck=smoothstep(1450.,1463.,restPoint.y)*(1.-smoothstep(1483.,1504.,restPoint.y))*
      (1.-smoothstep(-1.,18.,restPoint.z))*smoothstep(18.,32.,restPoint.x)*
      (1.-smoothstep(58.,66.,restPoint.x))*(1.-smoothstep(58.,69.,-restPoint.z));
    diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*vec3(.88,.97,1.07),neck*.94);
    repair=max(repair,neck);
  `,Ves:`
    // The spiral falls in front of the right eye. At the cheek it is
    // separated from skin by depth alone. Follow the curl to its tip.
    float part=restPoint.x-.43*(1660.-restPoint.y);
    float depth=restPoint.z-(144.5+.039*(1636.-restPoint.y)-.41*(restPoint.x-23.));
    float curl=smoothstep(.72,4.0,depth)*smoothstep(8.,13.,part)*
      (1.-smoothstep(39.,53.,part))*smoothstep(1606.,1611.,restPoint.y);
    // The projected studio backdrop crosses the lower turn of the
    // ringlet. Match its taper in bind space, outside the lower eyelid.
    float turn=restPoint.x+.134*(restPoint.y-1614.);
    float edge=restPoint.z+.836*(turn-49.);
    float loop=smoothstep(42.,48.,turn)*smoothstep(1601.,1608.,restPoint.y)*
      (1.-smoothstep(1642.,1654.,restPoint.y))*smoothstep(123.,131.,edge);
    float crown=smoothstep(1672.,1691.,restPoint.y)*smoothstep(13.,29.,restPoint.x)
      *smoothstep(144.,154.,restPoint.z);
    curl=max(curl,max(loop,crown));
    float piping=1.-smoothstep(102.,119.,restPoint.z);
    float collar=piping*smoothstep(1496.,1507.,restPoint.y)*(1.-smoothstep(1527.,1537.,restPoint.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.032,.034),collar*.61);
    float wave=sin(2.49*part+sin(restPoint.y*.32)+.41*restPoint.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.019,.011,.009)*(.81+.24*wave),curl);
    repair=max(repair,curl);
    faceWeight*=1.-curl;
  `,Linn:`
    // Saturated highlights baked onto the rain cape read as a white
    // shoulder patch. Recover the indigo dye outside the linen opening.
    float cape=smoothstep(1240.,1320.,restPoint.y)*(1.-smoothstep(1412.,1440.,restPoint.y))
      *smoothstep(40.,61.,abs(restPoint.x));
    float wash=smoothstep(.015,.095,diffuseColor.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.028,.043)*(.89+.22*diffuseColor.g),cape*wash);
    repair=max(repair,cape*.78);
    // The black facing of the scan curls up behind the white pleats.
    float oldEdge=smoothstep(1442.,1459.,restPoint.y)*(1.-smoothstep(1488.,1500.,restPoint.y))
      *(1.-smoothstep(2.,33.,restPoint.z));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.076,.047),oldEdge);
    // The white shirt stands forward of the unlit skin under Linn's jaw.
    float neck=smoothstep(1347.,1373.,restPoint.y)*(1.-smoothstep(1457.,1478.,restPoint.y))
      *smoothstep(-18.,13.,restPoint.z)*(1.-smoothstep(44.,68.,restPoint.z))
      *(1.-smoothstep(37.,53.,abs(restPoint.x-7.)));
    // Her head is turned in the scan. Follow the line from the hollow
    // of the collar to the chin and shade both sternomastoid tendons.
    float midline=6.+.104*(restPoint.y-1400.);
    float throatX=restPoint.x-midline;
    float height=restPoint.y-1390.;
    float band=abs(throatX)-13.-.35*height;
    float fold=exp(-.009*band*band);
    float hollow=1.-.44*smoothstep(1427.,1466.,restPoint.y-.23*abs(throatX));
    float scattering=.81+.37*fold+.26*exp(-throatX*throatX*.002);
    float hollowV=exp(-pow(abs(throatX)*.085,2.)-pow(abs(height+7.)*.044,2.));
    float jawShade=smoothstep(1414.,1468.,restPoint.y-.38*abs(throatX));
    scattering*=1.-.33*hollowV-.28*jawShade;
    float scarf=smoothstep(1350.,1400.,restPoint.y-.34*abs(throatX));
    vec3 throatTone=lidTone*vec3(1.,1.06,1.09)*scattering*hollow*(.72+.28*scarf);
    // Shade the narrow underside of the moving chin. The original scan
    // has a near-black strip just outside the projected portrait.
    float chin=smoothstep(1448.,1458.,restPoint.y)*(1.-smoothstep(1464.,1476.,restPoint.y))
      *smoothstep(35.,55.,restPoint.z)*(1.-smoothstep(31.,54.,abs(throatX)));
    diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*.54,chin*(1.-smoothstep(.018,.075,diffuseColor.g)));
    repair=max(repair,.79*chin);
    float grain=texture2D(pores,restPoint.xy*.024).z;
    throatTone*=vec3(1.,1.-.08*jawShade,1.-.09*jawShade)*(1.+.47*(grain-.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,throatTone,neck*.91);
    repair=max(repair,neck);
    // Bleed from the white collar onto the curled lock beside her left ear.
    float underEar=smoothstep(1469.,1480.,restPoint.y)*(1.-smoothstep(1521.,1528.,restPoint.y))
      *(1.-smoothstep(-46.,-38.,restPoint.x))*smoothstep(14.,27.,restPoint.z)
      *(1.-smoothstep(48.,58.,restPoint.z));
    float fibre=.92+.14*sin(3.2*restPoint.x+1.68*restPoint.y+.51*restPoint.z+sin(restPoint.x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.068,.025,.014)*fibre,underEar);
    repair=max(repair,underEar);
    float curl=smoothstep(83.,90.,restPoint.z)*smoothstep(53.,60.,restPoint.x)*
      smoothstep(1556.,1565.,restPoint.y)*(1.-smoothstep(1587.,1604.,restPoint.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.083,.029,.015)*fibre,curl);
    repair=max(repair,curl);
    faceWeight*=1.-curl;
  `},Fo={Remy:`
    // Follow the swept hairline down behind both ears. Darker roots
    // break up the strip of bright painted highlights beneath the groom.
    float crest=offset.y-.13*offset.x+.005*wing*wing;
    float crown=smoothstep(51.,80.,crest)*smoothstep(45.,74.,wing);
    float rear=1.-smoothstep(-49.,-23.,hp.z);
    float mass=max(crown,rear*smoothstep(1595.,1634.,hp.y))*(1.-auricle);
    mass*=1.-smoothstep(55.,81.,hp.z);
    // Hide the white studio stripes on the front rolls. Follow the
    // receding hairline up to the part over his left eye.
    float part=exp(-.00195*(hp.x-11.)*(hp.x-11.));
    float hairEdge=1775.+hp.x*.119+part*11.-.0052*(hp.x+19.)*(hp.x+19.);
    float waves=hp.x+.085*(hp.y-1780.)+3.1*sin(.079*hp.y+.081*hp.x)
      +1.4*cos(.103*hp.z+.17*hp.x)+.31*sin(.32*hp.y+.13*hp.z);
    hairEdge+=.72*sin(.46*waves)+.33*sin(1.48*waves);
    float forelock=smoothstep(hairEdge-6.,hairEdge+8.,hp.y)
      *smoothstep(4.,44.,hp.z)*(1.-smoothstep(59.,84.,wing));
    float parting=smoothstep(1742.,1780.,hp.y)*smoothstep(57.,85.,abs(hp.x+20.));
    mass=max(mass,max(parting,forelock));
    vec3 baseColour=vec3(.093,.084,.079);
  `,Della:`
    float crownLine=1632.-.0052*pow(max(0.,abs(hp.x+4.)-11.),2.)-.41*max(0.,29.-hp.z);
    float mass=smoothstep(crownLine-6.,crownLine+3.,hp.y);
    float leftLock=smoothstep(1579.,1591.,hp.y)*smoothstep(66.,76.,-hp.x)*smoothstep(8.,24.,hp.z);
    float wisp=smoothstep(1532.,1545.,hp.y)*smoothstep(64.,72.,-hp.x)
      *smoothstep(-15.,16.,hp.z)*(1.-smoothstep(1582.,1608.,hp.y));
    mass=max(wisp,max(max(curl,leftLock),mass));
    float sideburn=smoothstep(64.,72.,hp.x)*(1.-smoothstep(-6.,2.,hp.z))*
      smoothstep(-39.,-31.,hp.z)*smoothstep(1540.,1551.,hp.y)*(1.-smoothstep(1583.,1598.,hp.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*.8,sideburn*.83);
    repair=max(repair,sideburn);
    mass=max(mass,smoothstep(67.,79.,-hp.x)*smoothstep(1556.,1570.,hp.y)*smoothstep(19.,33.,hp.z));
    vec3 baseColour=vec3(.052,.018,.012);
  `,Linn:`
    float parting=abs(hp.x-8.-.28*(hp.z-112.));
    float crownLine=1632.-1.21*parting-.56*max(0.,62.-hp.z);
    float mass=smoothstep(max(1537.,crownLine-6.),max(1551.,crownLine+5.),hp.y);
    // The overlap at Linn's left temple turns underneath her swept lock.
    // Carry auburn fibres around the return, stopping before the brow.
    float leftLock=smoothstep(101.,115.,hp.z)*smoothstep(1547.,1562.,hp.y)*smoothstep(11.,27.,-hp.x);
    float turn=smoothstep(24.,38.,-hp.x)*smoothstep(1541.,1556.,hp.y)
      *smoothstep(82.,99.,hp.z);
    leftLock=max(leftLock,turn);
    mass=max(max(leftLock,curl),max(underEar,mass));
    mass=max(mass,smoothstep(60.,76.,-hp.x)*smoothstep(1497.,1509.,hp.y)*smoothstep(-2.,23.,hp.z));
    vec3 baseColour=vec3(.081,.031,.016);
  `,Ves:`
    float crownLine=1701.-.0084*hp.x*hp.x-.59*max(0.,115.-hp.z);
    float mass=smoothstep(max(1583.,crownLine-5.),max(1593.,crownLine+7.),hp.y);
    mass=max(mass,max(curl,smoothstep(1594.,1610.,hp.y)*smoothstep(60.,78.,abs(hp.x))));
    vec3 baseColour=vec3(.016,.011,.012);
  `},Io=e=>Fo[e]?`
  vec3 hp=restPoint;
  ${Fo[e]}
  float value=dot(diffuseColor.rgb,vec3(.32,.54,.14));
  float groove=hp.y+.39*abs(hp.x)+.23*hp.z+2.7*sin(.15*hp.x+.045*hp.z);
  ${e===`Remy`?`
    float drop=smoothstep(-7.,64.,-hp.z);
    groove=mix(hp.y+.36*hp.z,wing+.14*hp.y,drop);
    groove+=3.8*sin(.119*hp.z+.081*hp.y)+1.4*cos(.17*hp.x-.13*hp.y);
    float swept=hp.y+.37*hp.z+.21*abs(hp.x+20.)+6.6*sin(.062*hp.z+.061*hp.y)+.41*sin(.18*hp.z+.33*hp.y);
    groove=mix(groove,swept,parting);
    groove=mix(groove,waves,forelock);
    baseColour*=1.+forelock*(.16*cos(.61*waves)-.14+.09*sin(.24*waves));
    value=mix(value,.062+.32*value,forelock);
    float silverGrain=1.-smoothstep(.72,2.4,fwidth(groove));
    baseColour*=.91+.14*sin(.42*groove)+.075*cos(.24*groove)+
      silverGrain*(.145*sin(1.86*groove)+.117*cos(3.2*groove+sin(hp.y*.28)));
  `:``}
  float fine=1.-smoothstep(.41,1.31,fwidth(groove));
  float stria=fine*(.13*sin(3.21*groove)+.093*sin(5.4*groove+sin(.39*hp.y)));
  vec3 baseHair=baseColour*(.48+min(1.13,3.8*sqrt(value))+stria);
  diffuseColor.rgb=mix(diffuseColor.rgb,baseHair,mass*.97);
  faceWeight*=1.-mass;
  repair=max(repair,mass);
`:``,Lo=new WeakMap;function Ro(e,t,n,r){let[i,a,o,s]=t,c=e.onBeforeCompile,l=e.customProgramCacheKey();e.customProgramCacheKey=()=>l+`-beard`,e.onBeforeCompile=function(e,t){c.call(this,e,t),Object.assign(e.uniforms,{eyeL:{value:i},eyeR:{value:a},lipLine:{value:o},facePlane:{value:s},articulation:{value:n},feeling:{value:r}}),e.vertexShader=Ao+e.vertexShader.replace(`#include <morphtarget_vertex>`,`
      feature=position*1000.;
      ${jo}
      transformed+=feature*.001-position;
      #include <morphtarget_vertex>
    `)}}function zo(e,t,n,r,i,a){if(Lo.has(e))return Lo.get(e);let o=t===`Gown`?`Mara`:t;o===`Ivo`&&(e.metalness=0,e.roughness=1,e.roughnessMap=null,e.normalScale.setScalar(.32)),o===`Mara`&&(e.defines={...e.defines,MARA:1},e.map&&(e.map.anisotropy=4),e.color.setRGB(.72,.69,.718),e.metalness=0,e.roughness=1,e.roughnessMap=null,e.aoMapIntensity=.2,e.normalScale.setScalar(.28));let s=[`Della`,`Remy`,`Linn`,`Ves`].includes(o),c=s||o===`Ivo`;c&&(e.defines={...e.defines,POROUS:1}),s&&(e.defines={...e.defines,VILLAGER:1});let l=[`Della`,`Linn`,`Ves`,`Mara`].indexOf(o);o===`Remy`&&(e.defines={...e.defines,MILLER:1}),l>=0&&(e.defines={...e.defines,SCULPT:1});let u=To[o],[d,f,p,m,h,g]=u,{articulation:_,attention:v,feeling:y}=ko(e);a&&Ro(a,u,_,y);let b=e.onBeforeCompile,x=e.customProgramCacheKey();e.customProgramCacheKey=()=>x+`-expression-`+t,e.onBeforeCompile=function(e,a){b.call(this,e,a),Object.assign(e.uniforms,{relief:{value:r},aperture:{value:Eo[o]},portraits:{value:n},eyeL:{value:d},eyeR:{value:f},lipLine:{value:p},facePlane:{value:m},lidTone:{value:h},irisTone:{value:g},articulation:{value:_},attention:{value:v},feeling:{value:y}}),c&&(e.uniforms.pores={value:So()}),o===`Mara`&&(e.uniforms.study={value:i}),t===`Mara`&&(e.uniforms.skinTile={value:vo()});let s=`
      #ifdef POROUS
        uniform sampler2D pores;
      #endif
      varying vec3 rightAxis,upAxis;
      #ifdef SCULPT
        uniform sampler2D relief;
        vec2 faceUV(vec2 offset){
          vec2 uv=vec2(128.5,90.5)+vec2(1.25,-1.25)*offset;
          uv=(uv/256.+vec2(${l%2}.,${Math.floor(l/2)}.))*.5;
          return vec2(uv.x,1.-uv.y);
        }
      #endif
    `;e.vertexShader=s+Ao+e.vertexShader.replace(`#include <morphtarget_vertex>`,`
      restPoint=position*1000.;
      feature=restPoint;
      ${o===`Della`?`
        // The last 20 mm of the scanned lock ends in a spike over
        // the eyebrow. Turn it back into the spiral of the fine hair.
        // The brow underneath has a different depth in the bind pose.
        if(restPoint.y>1574. && restPoint.y<1597. && restPoint.x>33. && restPoint.x<46. && restPoint.z>64.){
          float tip=clamp((1597.-restPoint.y)*.05,0.,1.);
          float taper=tip*tip;
          feature.x+=tip*10.-taper*(restPoint.x-40.);
          feature.y+=25.*taper;
          feature.z-=taper*(restPoint.z-73.);
        }
      `:``}
      ${t===`Mara`?`
        // Roll the cut edge of the portrait beneath the riding collar's
        // neck. This edge sits just below the earring in profile.
        float flap=smoothstep(20.,36.,restPoint.x)*(1.-smoothstep(1561.,1586.,restPoint.y))
          *(1.-smoothstep(20.,42.,restPoint.z));
        feature.x-=flap*14.;
        // The studio ear is in front of the stud. Flatten its bowl into
        // the sweep of the cheek, then carry that surface under the lobe.
        float seat=smoothstep(15.,38.,restPoint.x)*smoothstep(1555.,1585.,restPoint.y)
          *(1.-smoothstep(1610.,1634.,restPoint.y))*(1.-smoothstep(30.,49.,restPoint.z));
        feature.x=mix(feature.x,47.+.23*restPoint.z+.14*(restPoint.y-1584.),seat);
        feature.z=mix(feature.z,max(4.,feature.z-6.),seat);
      `:``}
      #ifdef SCULPT
        vec2 local=restPoint.xy-.5*(eyeL.xy+eyeR.xy);
        if(abs(local.x)<62. && local.y<2. && local.y> -104. && restPoint.z>facePlane){
          float offset=textureLod(relief,faceUV(local),0.).a*255.-128.;
          feature.z+=offset*${o===`Mara`?`0.08`:`1.`}*smoothstep(facePlane,facePlane+15.,restPoint.z)/49.;
        }
      #endif
      ${jo}
      transformed+=(feature*.001-position);
      #include <morphtarget_vertex>
    `),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      mat3 headAxes=mat3(modelViewMatrix);
      #ifdef USE_SKINNING
        headAxes*=mat3(skinMatrix);
      #endif
      rightAxis=normalize(headAxes[0]);
      upAxis=normalize(headAxes[1]);
      viewpoint=vec2(dot(normalize(headAxes[0]),normalize(-mvPosition.xyz)),
                     dot(normalize(headAxes[1]),normalize(-mvPosition.xyz)));
    `),e.fragmentShader=(t===`Mara`?yo+Co:``)+s+`uniform sampler2D portraits,study;
`+Do+Ao+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 offset=restPoint.xy-.5*(eyeL.xy+eyeR.xy);
      float faceWeight=smoothstep(facePlane-10.,facePlane+5.,restPoint.z)
        *(1.-smoothstep(48.,70.,abs(offset.x)))
        *smoothstep(-113.,-92.,offset.y)
        *${o===`Remy`?`(1.-smoothstep(54.,73.,offset.y-.13*offset.x+.005*offset.x*offset.x))`:`(1.-smoothstep(34.,59.,offset.y))`};
      // Green irradiance runs from about 2 at the belfry to 5 in
      // Bell Square. Adapt the pupils and skin to the same key.
      float day=0.;
      #if NUM_DIR_LIGHTS > 0
        day=smoothstep(1.65,5.18,directionalLights[0].color.g);
      #endif
      float pixel=clamp(length(fwidth(restPoint.xy)),.1,2.4);
      vec3 tearLight=vec3(0.);
      float lidSlope=0.;
      float sheen=0.,cornea=0.,lipSheen=0.,repair=0.,oral=0.;
      #ifdef POROUS
        vec2 fineSlope=vec2(0.);
      #endif
      #ifdef SCULPT
        vec2 gradient=vec2(0.);
        float skinGloss=0.;
      #endif
      if(faceWeight>.001){
        #ifndef MARA
        // The extra channel records depth in millimetres. Reject a curl
        // projected onto the face behind it, or a collar behind the chin.
        vec2 uv=vec2(256.5,211.5)+offset*vec2(2.5,-2.5);
        uv/=512.;
        vec4 portrait=texture2D(portraits,vec2(uv.x,1.-uv.y));
        #ifdef POROUS
          // Sample the same bind-space pigment mip for a shallow relief.
          // Positive Y in head space points up the atlas. Keep the frame
          // from crossing onto a projecting lock at a depth discontinuity.
          vec2 pos=vec2(uv.x,1.-uv.y);
          vec4 east=textureOffset(portraits,pos,ivec2(1,0));
          vec4 north=textureOffset(portraits,pos,ivec2(0,1));
          vec3 luma=vec3(.31,.53,.16);
          fineSlope=vec2(dot(portrait.rgb-east.rgb,luma),dot(portrait.rgb-north.rgb,luma));
          fineSlope*=1.-smoothstep(vec2(.012),vec2(.036),abs(portrait.a-vec2(east.a,north.a)));
        #endif
        float fit=1.-smoothstep(4.,13.,abs(portrait.a*255.-restPoint.z));
        ${o===`Della`?`
          // The raised curl used to occlude part of the brow in the
          // portrait too. Borrow the matching arch, accounting for tilt.
          float browMix=(1.-smoothstep(4.,8.,abs(offset.x-40.)))*
            smoothstep(10.,15.,offset.y)*(1.-smoothstep(29.,36.,offset.y));
          if(browMix>0.){
            vec2 mirror=vec2(-offset.x,offset.y-8.-.135*(offset.x-31.75));
            vec2 at=(vec2(256.5,300.5)+2.5*mirror)/512.;
            vec3 arch=textureLod(portraits,at,max(0.,log2(pixel*2.5))).rgb;
            portrait.rgb=mix(portrait.rgb,arch,browMix);
            fit=max(fit,browMix);
          }
        `:``}
        ${o===`Linn`?`
          // The side wall of Linn's nose is nearly parallel to a frontal
          // ray. Keep its tint continuous through the depth discontinuity.
          float flank=(1.-smoothstep(5.,11.,abs(offset.x-20.)))*
            (1.-smoothstep(10.,19.,abs(offset.y+29.)));
          fit=max(fit,flank);
          vec3 ala=lidTone*vec3(1.13,1.135,1.18);
          portrait.rgb=mix(portrait.rgb,ala,flank*.82);
        `:``}
        ${o===`Ivo`?`
          // The damp brow and bridge of the nose carry bright flecks
          // from the photograph. Suppress those above the expression
          // lines, leaving eyebrows, lips and stubble untouched.
          float brow=smoothstep(12.,30.,offset.y);
          float bridge=1.-smoothstep(7.,23.,abs(offset.x)+.84*abs(offset.y+32.));
          vec3 soft=textureLod(portraits,pos,1.86).rgb;
          portrait.rgb=mix(portrait.rgb,soft,.59*max(brow,bridge));
        `:``}
        faceWeight*=fit;
        diffuseColor.rgb=mix(diffuseColor.rgb,portrait.rgb,faceWeight);
        #endif
        #ifdef SCULPT
          vec3 reliefSample=texture2D(relief,faceUV(offset)).rgb;
          gradient=(reliefSample.rg*255.-128.)/127.;
          #ifndef MARA
          diffuseColor.rgb*=mix(1.,reliefSample.b,faceWeight);
          #endif
          vec2 p=relativeTo(restPoint,lipLine);
          vec2 nose=p*vec2(.076,.03)-vec2(0.,.94);
          float bridge=exp(-dot(nose,nose));
          float contour=length(vec2((abs(offset.x)-36.)*.054,(offset.y+22.)*.076));
          float cheek=exp(-contour*contour);
          skinGloss=faceWeight*(.14*bridge+.092*cheek);
          diffuseColor.rgb*=1.+faceWeight*(cheek+.56*bridge)*vec3(.074,-.07,-.03);
        #endif
        if(faceWeight>.14 ${t===`Ves`?`&& feature.x<40. && feature.z<146.`:``}){${Mo}}
        ${No}
      }
      #ifdef MARA
        // Landmarks in the original portrait, in pixels at 512 wide.
        // Lock detail to the undeformed face so it follows expressions.
        vec2 st=(vec2(257.,296.)+offset*vec2(2.404,2.52))/512.;
        vec3 pigment=texture2D(study,st).rgb;
        vec3 base=textureLod(study,st,3.55).rgb;
        float fleck=clamp(dot((pigment-base)/(.075+base),vec3(.38,.47,.15)),-.39,.24);
        float fine=1.-smoothstep(.75,4.2,max(length(dFdx(offset)),length(dFdy(offset))));
        float socket=length(vec2((abs(offset.x)-32.)/16.,offset.y/7.));
        float skinField=smoothstep(.99,1.64,socket)
          *smoothstep(.84,1.36,length((restPoint.xy-lipLine.xy)/vec2(27.,14.)))
          *smoothstep(31.,69.,restPoint.z)*(1.-smoothstep(50.,62.,abs(offset.x)))
          *smoothstep(-96.,-81.,offset.y)*(1.-smoothstep(44.,63.,offset.y));
        // Preserve the scanned nostrils, lips, eye film and brow line.
        skinField*=smoothstep(.08,.27,base.r)*(1.-max(cornea,oral));
        float detail=skinField*fine*fleck*.71;
        diffuseColor.rgb*=1.+detail*vec3(.69,.98,1.12);
        // The scan's right cheek is 20–30 sRGB levels darker than
        // the left at matching depths. Lift the pigment in linear space
        // before lighting, keeping the pores, freckles and lip corners.
        float hollow=smoothstep(14.,33.,-offset.x)*smoothstep(40.,68.,restPoint.z)
          *smoothstep(-86.,-58.,offset.y)*(1.-smoothstep(-22.,-7.,offset.y))
          *smoothstep(.88,1.42,length((restPoint.xy-lipLine.xy)/vec2(27.,14.)));
        diffuseColor.rgb*=1.+hollow*vec3(.261,.285,.215);
        // Roll the fading outer cheek into the jaw below the ear.
        float rim=smoothstep(29.,50.,-offset.x)*smoothstep(29.,54.,restPoint.z)
          *(1.-smoothstep(69.,95.,restPoint.z))*smoothstep(-88.,-63.,offset.y)
          *(1.-smoothstep(-22.,-4.,offset.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*vec3(.87,.98,1.08)*(1.+detail),rim*.59);
        // Stray hairs sit just ahead of the forehead. Fade the contact
        // into the roots at the ridge where the two scans meet.
        float ridge=offset.y+.0033*offset.x*offset.x;
        float roots=smoothstep(47.,72.,ridge+1.3*sin(offset.x*.42));
        diffuseColor.rgb*=1.-.69*roots*smoothstep(26.,52.,restPoint.z);
        // A strip of the studio hair lies on the underside of the
        // scan. Roll the skin colour into the crease below each lobe.
        float hinge=1.-smoothstep(17.,53.,restPoint.z);
        hinge*=smoothstep(1516.,1551.,restPoint.y)*(1.-smoothstep(1597.,1633.,restPoint.y));
        // The studio backdrop and a glint from the old setting survive
        // on the scan just in front of the sculpted ear.
        ${t===`Mara`?`
          float side=sign(offset.x);
          vec3 earSeat=side<0.?(restPoint-vec3(-66.,1610.,21.))/vec3(29.,34.,24.)
            :(restPoint-vec3(49.,1595.,19.))/vec3(39.,33.,27.);
          hinge=max(hinge,1.-smoothstep(.76,1.31,length(earSeat)));
        `:``}
        float attachment=smoothstep(3.,52.,restPoint.z);
        ${t===`Mara`?`
          // The recessed attachment receives reflected light from the cheek.
          attachment=mix(.28,.92,smoothstep(-6.,48.,restPoint.z));
          attachment*=.77+.23*smoothstep(1567.,1594.,restPoint.y);
        `:``}
        vec3 underEar=lidTone*mix(.118,.68,attachment);
        ${t===`Mara`?`
          underEar*=vec3(.98,1.03,1.14)*(1.+detail*.45);
        `:``}
        diffuseColor.rgb=mix(diffuseColor.rgb,underEar,hinge);
      #endif
      ${Po[o]||``}
      ${Io(o)}
      // The scans still contain the studio's one-sided key outside the
      // frontal projection. Match cheek pigment through the side plane
      // before applying district lighting, down to the angle of the jaw.
      float cheekSide=0.;
      #ifdef MARA
        cheekSide=max(hinge,.47*rim);
      #else
        float cheekDepth=restPoint.z-facePlane;
        float lateral=abs(offset.x);
        float cheekEdgeMask=max(smoothstep(27.,54.,lateral),1.-smoothstep(-4.,23.,cheekDepth));
        float skinSide=cheekEdgeMask*smoothstep(15.,36.,lateral)*smoothstep(-117.,-85.,offset.y)
          *(1.-smoothstep(-12.,15.,offset.y))*smoothstep(-72.,-34.,cheekDepth);
        ${o===`Della`?`
          // Della's right cheek was in deep shade at capture. Fade
          // into the upper neck below her earring, clear of the collar.
          float throatSide=smoothstep(14.,42.,-offset.x)*smoothstep(-146.,-103.,offset.y)
            *(1.-smoothstep(-92.,-63.,offset.y))*smoothstep(-83.,-47.,cheekDepth)
            *smoothstep(.005,.032,diffuseColor.r-diffuseColor.b);
          skinSide=max(skinSide,throatSide*.42);
          skinSide*=1.-smoothstep(67.,78.,lateral);
          skinSide*=1.-.56*smoothstep(18.,51.,offset.x);
        `:o===`Linn`?`
          skinSide*=smoothstep(8.,45.,restPoint.z)*(1.-smoothstep(63.,78.,lateral))
            *smoothstep(.005,.025,diffuseColor.r-diffuseColor.b)*smoothstep(-97.,-74.,offset.y);
        `:o===`Ves`?`
          skinSide*=(1.-smoothstep(58.,69.,lateral))*smoothstep(.004,.023,diffuseColor.r-diffuseColor.b)
            *smoothstep(-101.,-79.,offset.y+.41*min(0.,cheekDepth));
        `:o===`Remy`?`
          skinSide*=smoothstep(-47.,-20.,offset.y)*(1.-smoothstep(54.,73.,lateral));
          skinSide=max(skinSide,temple);
          skinSide=max(skinSide,smoothstep(34.,56.,offset.x)*smoothstep(47.,72.,restPoint.z)
            *smoothstep(-40.,-22.,hairline)*(1.-smoothstep(-1.,10.,hairline)));
        `:o===`Ivo`?`
          skinSide*=smoothstep(-68.,-31.,offset.y)*(1.-smoothstep(64.,83.,lateral))*.56;
        `:``}
        cheekSide=skinSide*(1.-max(repair,max(oral,cornea)));
        float pigmentValue=dot(diffuseColor.rgb,vec3(.29,.55,.16));
        float contrast=clamp(sqrt(max(0.,pigmentValue)/(lidTone.g*1.35))-.65,-.45,.75);
        vec3 evenTone=lidTone*vec3(1.03,1.08,1.035)*(1.+.26*contrast);
        diffuseColor.rgb=mix(diffuseColor.rgb,evenTone,cheekSide*.94);
        ${o===`Della`?`
          diffuseColor.rgb=mix(diffuseColor.rgb,lidTone*vec3(.89,.88,.92),ringlet);
          smudge=max(smudge,ringlet);
        `:``}
      #endif
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec3 surfaceNormal=normal;
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,surfaceNormal,max(.93*faceWeight,.87*cheekSide)));
      roughnessFactor=mix(roughnessFactor,.63+.34*cornea-.12*lipSheen,faceWeight);
      roughnessFactor=mix(roughnessFactor,.72,repair);
      normal=normalize(mix(normal,surfaceNormal,.91*repair));
      #ifdef SCULPT
        // Directions follow the skinned head instead of the camera. Leave
        // the eye film and the inside of a speaking mouth to their own light.
        float skin=faceWeight*(1.-max(cornea,oral))*(1.-repair);
        vec3 sculpted=normalize(gradient.x*rightAxis+gradient.y*upAxis+
          (1.-abs(gradient.x)-abs(gradient.y))*cross(rightAxis,upAxis));
        ${t===`Mara`?`
          // A few very narrow triangles point up at the key light
          // where the scan turns inside the ear. Round the join.
          float jawTurn=1.-smoothstep(1556.,1601.,restPoint.y);
          vec3 earPlane=normalize(side*rightAxis+cross(rightAxis,upAxis)*(.04+.36*smoothstep(12.,56.,restPoint.z))
            -(.06+.62*jawTurn)*upAxis);
          normal=normalize(mix(normal,earPlane,.994*(1.-smoothstep(.86,1.31,length(earSeat)))));
        `:``}
        float region=(1.-smoothstep(38.,55.,abs(offset.x)))*smoothstep(facePlane+1.,facePlane+14.,restPoint.z);
        region*=smoothstep(-96.,-81.,offset.y)*(1.-smoothstep(5.,22.,offset.y));
        normal=normalize(mix(normal,sculpted,skin*region*${o===`Mara`?`.036`:`.91`}));
        roughnessFactor-=skinGloss*skin;
        #ifdef MARA
          normal=normalize(normal+upAxis*lidSlope*skin);
        #endif
        #ifdef VILLAGER
          // Tangent texels on the steep side of a nostril cover very
          // little of the atlas. Blend back to the smoothed scan there.
          float flankGrazing=1.-smoothstep(.06,.32,dot(sculpted,normalize(cross(rightAxis,upAxis))));
          float alar=1.-smoothstep(.68,1.32,length((offset-vec2(lipLine.x-.5*(eyeL.x+eyeR.x),-35.))/vec2(21.,14.)));
          normal=normalize(mix(normal,surfaceNormal,.39*flankGrazing*alar*skin));
          ${o===`Linn`?`
            // The narrow crease below Linn’s nostril crosses a UV split.
            // Use one tangent plane on its two walls at high incidence.
            vec2 wall=(offset-vec2(21.,-36.))/vec2(6.7,7.1);
            float join=1.-smoothstep(.42,1.21,length(wall));
            vec3 wing=normalize(.81*rightAxis-.14*upAxis+.76*cross(rightAxis,upAxis));
            normal=normalize(mix(normal,wing,.8*join));
          `:``}
        #endif
      #endif
      ${o===`Della`?`
        // A flat strip in Della’s scan runs from the outer corner of her
        // mouth to the point of her jaw. Round it across the UV split.
        vec2 jaw=relativeTo(restPoint,lipLine);
        float chin=(1.-smoothstep(39.,53.,abs(jaw.x)))*smoothstep(-51.,-34.,jaw.y)
          *(1.-smoothstep(-14.,-3.,jaw.y-.52*abs(jaw.x)))*smoothstep(.5,21.,restPoint.z);
        vec3 roundJaw=normalize(rightAxis*(jaw.x*.03+.012)+cross(rightAxis,upAxis)
          -upAxis*(.14+.94*smoothstep(12.,38.,-jaw.y)));
        normal=normalize(mix(normal,roundJaw,chin*.83));
        vec3 throat=normalize(rightAxis*(restPoint.x-8.)+cross(rightAxis,upAxis)*(restPoint.z+68.)-.66*upAxis);
        normal=normalize(mix(normal,throat,neck*.97));
        vec3 cheekEdge=normalize(sign(restPoint.x)*rightAxis+cross(rightAxis,upAxis)*(.15+.004*(restPoint.z+22.))
          -upAxis*(.035+.38*smoothstep(9.,42.,1536.-restPoint.y)));
        normal=normalize(mix(normal,cheekEdge,smudge*.98));
      `:``}
      ${o===`Linn`?`
        float slope=throatX+sign(throatX)*.82*fold*band;
        vec3 throat=normalize(rightAxis*slope+cross(rightAxis,upAxis)*(restPoint.z+13.)-6.*upAxis);
        normal=normalize(mix(normal,throat,neck*.88));
      `:o===`Remy`?`
        float tendon=abs(offset.x)+.31*(lipLine.y-restPoint.y)-49.;
        float slope=offset.x+sign(offset.x)*1.57*tendon*exp(-tendon*tendon*.009);
        vec3 throat=normalize(rightAxis*slope+cross(rightAxis,upAxis)*(restPoint.z+32.)-3.4*upAxis);
        normal=normalize(mix(normal,throat,neck*.74));
      `:``}
      ${o===`Ivo`?`
        // Preserve the silhouette of the hairline, but soften a narrow
        // crease that catches the boat light just above the temple.
        float temple=smoothstep(42.,61.,abs(offset.x))*smoothstep(8.,24.,offset.y)*skin;
        vec3 browPlane=normalize(cross(rightAxis,upAxis)+sign(offset.x)*rightAxis*.84+upAxis*.41);
        normal=normalize(mix(mix(normal,surfaceNormal,.87*skin),browPlane,.78*temple));
        roughnessFactor=mix(roughnessFactor,.635+.19*beard,skin);
        roughnessFactor=mix(roughnessFactor,.865,whiskers);
      `:``}
      #ifdef POROUS
        // Anchor skin and lip detail to the undeformed scan. Preserve
        // the eye film and the moving outline of the mouth at every pose.
        float flesh=max(cheekSide,faceWeight)*(1.-max(repair,max(cornea,oral)));
        ${o===`Della`?`
          // Continue the same grain over the area once covered by metal.
          flesh=max(flesh,.97*piercing);
        `:``}
        vec2 stubble=(offset+restPoint.z*vec2(.34,-.16))/23.;
        vec3 pore=texture2D(pores,stubble).rgb-.502;
        ${o===`Ivo`?`
          // Continue the pores above the portrait border. Add short,
          // downward growing stubble below the lower lip in bind space.
          flesh=max(flesh,forehead*.95);
          vec2 fibreUV=vec2(offset.x*.121,offset.y*.037);
          fibreUV.x-=.00058*offset.x*(offset.y+105.);
          vec3 grain=texture2D(pores,fibreUV).rgb-.502;
          diffuseColor.rgb*=1.+whiskers*(grain.r+1.34*grain.b);
          normal=normalize(normal+whiskers*.44*(rightAxis*grain.r+upAxis*grain.g));
        `:``}
        vec2 mouthPoint=relativeTo(restPoint,lipLine);
        float bow=1.-smoothstep(.64,1.14,length(mouthPoint/vec2(lipLine.z,11.)));
        float detail=1.-smoothstep(.48,1.23,max(length(dFdx(offset)),length(dFdy(offset))));
        float ridge=sin(3.41*mouthPoint.x+.22*mouthPoint.y+1.86*sin(mouthPoint.x));
        float striation=bow*detail*ridge;
        vec2 slopes=pore.xy*.41+vec2(.053*striation,lidSlope);
        slopes+=clamp(fineSlope*1.17,vec2(-.059),vec2(.059))*detail;
        roughnessFactor-=.054*flesh;
        normal=normalize(normal+flesh*(rightAxis*slopes.x+upAxis*slopes.y));
        diffuseColor.rgb*=1.+flesh*((.36+.56*cheekSide)*pore.z+.029*striation);
        roughnessFactor+=flesh*(.13*pore.z-.074*bow);
        // Keep the soft reflection broken across the wet lower lip.
        sheen+=lipSheen*(.029+.019*striation)*flesh;
      #endif
      ${Fo[o]?`
        normal=normalize(mix(normal,surfaceNormal,.91*mass));
        roughnessFactor=mix(roughnessFactor,.88,mass);
      `:``}
      #ifdef MILLER
        vec3 contour=normalize(rightAxis*handed+.18*cross(rightAxis,upAxis)+.023*upAxis*earLocal.y);
        vec3 spiral=normalize(contour+cross(rightAxis,upAxis)*earSlope.x+upAxis*earSlope.y);
        normal=normalize(mix(normal,spiral,.74*auricle));
        roughnessFactor=mix(roughnessFactor,.74,auricle);
      #endif
      roughnessFactor=mix(roughnessFactor,.64,cheekSide);
      float jawMix=0.;
      ${t===`Mara`?`
        jawMix=jawBand(feature);
        diffuseColor.rgb=mix(diffuseColor.rgb,jawPigment(feature),jawMix);
        normal=normalize(mix(normal,jawNormal(feature,rightAxis,upAxis),jawMix));
        roughnessFactor=mix(roughnessFactor,.77,jawMix);
      `:``}
      metalnessFactor*=1.-max(cheekSide,max(faceWeight,repair));
    `).replace(`#include <opaque_fragment>`,`
      #ifdef MILLER
        outgoingLight+=chinBase*vec3(.012,.009,.007)*tufts;
      #endif
      // Remove the scan's hard varnish from the eyes. Tear-film reflections
      // already include the curve of the iris and the angle of the camera.
      ${o===`Ivo`?`
        // The studio capture already includes the sheen of a wet brow.
        // Ease the second highlight when Ivo steps into full sun.
        float gloss=min(.92,.21+.53*temple+.43*day);
        outgoingLight-=skin*(gloss*totalSpecular+(.23+.27*day)*reflectedLight.directDiffuse);
        outgoingLight*=1.-skin*day*vec3(.127,.175,.16);
        outgoingLight+=skin*diffuseColor.rgb*vec3(.197,.21,.237);
      `:``}
      outgoingLight-=max(oral,max(repair*.83,cornea*faceWeight*.91))*totalSpecular;
      // Light reaches the inner lip through a small opening. Avoid
      // carrying a highlight from the scanned skin onto the teeth.
      outgoingLight=mix(outgoingLight,.78*diffuseColor.rgb+.14*outgoingLight,oral);
      outgoingLight+=faceWeight*(.108*diffuseColor.rgb+.015*lidTone+vec3(.92,.97,1.)*sheen);
      #ifdef VILLAGER
        // Warm penumbra on the side facing away from the sky. The key
        // rolls off before the cheek loses its skin colour in direct sun.
        float bounce=1.-smoothstep(.17,.8,totalDiffuse.r);
        vec3 fill=vec3(.073,.051,.056)*bounce;
        #if NUM_DIR_LIGHTS > 0
          float incidence=dot(normal,directionalLights[0].direction);
          float wrap=max(0.,(incidence+.43)/1.43)-max(0.,incidence);
          fill+=wrap*directionalLights[0].color*vec3(.098,.062,.047);
        #endif
        outgoingLight+=flesh*(fill*diffuseColor.rgb-.32*(1.-bounce)*reflectedLight.directDiffuse);
        outgoingLight+=faceWeight*cornea*(vec3(.005,.004,.004)+.27*sheen);
        ${o===`Linn`?`
          float temple=smoothstep(21.,34.,-restPoint.x)*smoothstep(1537.,1550.,restPoint.y)
            *(1.-smoothstep(1577.,1598.,restPoint.y))*smoothstep(73.,94.,restPoint.z);
          outgoingLight+=temple*(1.-cornea)*vec3(.023,.007,.003);
          outgoingLight+=(neck*.24+chin*.19)*throatTone;
        `:``}
      #endif
      #ifdef MARA
        // Soften the transition into shade at the cheek and nose. The
        // small warm lobe vanishes inside the mouth and on the tear film.
        float warmth=smoothstep(14.,55.,restPoint.z)*(1.-max(cornea,oral));
        vec3 bounced=vec3(.092,.075,.069);
        #if NUM_DIR_LIGHTS > 0
          vec3 key=directionalLights[0].direction;
          float incidence=dot(normal,key);
          float wrap=max(0.,(incidence+.39)/1.39)-max(0.,incidence);
          bounced+=wrap*directionalLights[0].color*vec3(.103,.061,.048);
        #endif
        // The studio scan already carries a soft key. Preserve skin colour
        // in direct sunlight without flattening the iris and lip highlights.
        float bright=smoothstep(.21,1.27,totalDiffuse.r);
        outgoingLight+=warmth*(bounced*diffuseColor.rgb-.43*bright*reflectedLight.directDiffuse);
        outgoingLight-=.32*faceWeight*cornea*reflectedLight.directDiffuse;
        // Reduce the reflected glare over sunlit skin. Keep a cooler
        // pink undertone on the lit plane of the face.
        outgoingLight*=1.-warmth*bright*vec3(.176,.149,.032);
        outgoingLight+=warmth*(1.-bright)*diffuseColor.rgb*vec3(.065,.067,.077);
        ${t===`Mara`?wo:``}
        ${bo}
        outgoingLight+=vec3(.004,.003,.003)*faceWeight*cornea;
        outgoingLight+=vec3(.35,.47,.56)*faceWeight*cornea*sheen;
        outgoingLight-=hinge*.8*totalSpecular*(1.-jawMix);
      #endif
      outgoingLight+=tearLight*faceWeight;
      outgoingLight+=diffuseColor.rgb*cheekSide*(1.-faceWeight)*(1.-jawMix)*vec3(.155,.135,.135);
      #include <opaque_fragment>
    `)};let S=e=>{_.set(e.open,e.shape,e.brow,+(u===To.Mara)),y.set(e.smile??0,e.inner??0,e.squint??0,0),v.set(e.blink,e.gaze,e.lift,.42)};return Lo.set(e,S),S}var I=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Bo(e,t=0,n,r){let i=[],a=0,o;for(let[t]of e.toLowerCase().matchAll(/[aeiouy]+|[bmp]+|[.,!?…;:]+|./g)){let e=/[aeiouy]/.test(t),n=/[ou]/.test(t),r=/[.,!?…;:]/.test(t),s=r?t===`,`?3.5:5:e?2.36:t===` `?.56:1,c=r||/[bmp]/.test(t)?0:e?/[a]/.test(t)?.96:n?.74:.55:.125,l=n?1:e?-.38:0;r&&a>9&&o===void 0&&(o=a+s*.4),i.push({t:a+s*.48,open:c,shape:l}),a+=s}n??=Math.max(1.05,a*.044);let s=n/(a+2);for(let e of i)e.t=(e.t+1)*s;i.unshift({t:0,open:0,shape:0}),i.push({t:n,open:0,shape:0});let c=e.endsWith(`?`);return{start:t,duration:n,cues:i,question:c,mood:r??(c?`ask`:`plain`),breath:o===void 0?null:(o+1)*s}}function Vo(e,t=0,n,r=1){let i=e+t,a=e=>I((e+.087)/.081)*(1-I((e-.027)/.146)),o=i%13.76,s=a(o-2.77)+a(o-6.64)+.68*a(o-7.06)+a(o-12.31),c={blink:s,gaze:.67*Math.tanh(Math.sin(i*2.15)*12)+.36*Math.tanh(Math.sin(i*3.1)*12),lift:.31*Math.sin(i*1.72),open:0,shape:0,nod:0,brow:0,lean:0,smile:0,inner:0,squint:0,aside:0};if(!n)return c;let l=e-n.start,{duration:u,cues:d,question:f}=n;if(l<=0||l>=u)return c;let p=d.findIndex(e=>e.t>l),m=d[p-1],h=d[p],g=I((l-m.t)/(h.t-m.t));c.open=m.open+(h.open-m.open)*g,c.shape=m.shape+(h.shape-m.shape)*g;let _=I(l/.27),v=I((u-l)/.35),y=f?I((l-u+.94)/.53):0,b=n.beats?n.beats.reduce((e,t)=>Math.max(e,I((l-t+.18)/.21)*I((t+.32-l)/.29)),0)*1.5-.55:Math.sin(4.4*l+.64*Math.sin(l*2.75));c.nod=_*v*(.032*b-.076*y),c.brow=_*v*(.31+.24*b+.55*y),c.lean=_*v*(.66+.34*Math.cos(2.42*l));let x=_*v,S=n.breath==null?0:I((l-n.breath+.24)/.16)*(1-I((l-n.breath-.12)/.28));switch(n.mood){case`worried`:c.inner=x*(.67+.26*S),c.smile=-.56*x,c.aside=-1.24*S*x,c.nod+=.046*S*x,c.squint=x*(.17+.29*S);break;case`warm`:c.smile=x*(.81+.15*b),c.inner=.16*x,c.squint=.41*x;break;case`guarded`:c.inner=-.53*x,c.squint=.57*x,c.aside=.74*S*x;break;case`ask`:c.inner=(.36+.45*y)*x,c.smile=-.31*x,c.squint=.2*x}if(n.file===`tomorrow`){let e=I((l-1.74)/.61)*I((3.45-l)/.41),t=I((l-3.66)/.74)*I((5.48-l)/.62),n=I((l-8.13)/.8)*v;c.smile+=1.02*e+.74*n,c.inner+=.24*n,c.nod+=.123*t-.043*n,c.aside+=1.36*t,c.turn=-.195*t,c.blink=Math.max(s,a(l-4.91),a(l-8.23))}if(n.file===`upstream`){let e=I((l-.36)/.75)*I((4.55-l)/.52);c.nod+=.113*e,c.aside+=1.36*e,c.turn=.156*e,c.shoulders=.102*e,c.smile+=.44*I((l-4.1)/.92)*v}if(n.file===`afloat`){let e=I((l-.36)/.75);c.smile*=1-1.42*e,c.inner+=.63*e*x,c.lean+=.41*I((l-1.89)/.32)*v}if(n.file===`old-channel`){let e=I((l-2.06)/.52)*I((4.25-l)/.62);c.smile*=.19,c.aside-=1.26*e,c.nod+=.113*e,c.inner+=.41*x,c.blink=Math.max(s,a(l-3.85)),c.lean+=.49*I((l-4)/.86)*v}if(n.file===`northwest`||n.file===`glass-lens`){let e=n.file===`northwest`?4.7:2.72,t=Math.max(-1,Math.min(1,r/1.1)),i=I((l-.18)/.21)*I((e-.42-l)/.28),o=I((l-.32)/.72)*I((e-l)/.8);c.turn=.61*t*o,c.shoulders=.15*t*o,c.focus=t*(4.1*i-1.42*o),c.nod-=.065*o,c.blink=Math.max(s,a(l-e+.56))}if(n.file===`take-crown`){let e=I((l-3.84)/.57)*I((7.07-l)/.66);c.turn=-.13*e,c.nod+=.23*e,c.aside=-3.87*I((l-3.64)/.2)*I((6.82-l)/.41),c.lean+=.76*e,c.inner+=.52*e,c.blink=Math.max(s,a(l-3.85))}if(n.file===`your-promise`){let e=I((l-6.57)/.78)*v;c.inner+=.93*e,c.nod+=.079*e,c.lean+=.62*e,c.squint*=1-.83*e,c.blink=Math.max(s,a(l-7.31))}if(n.file===`mill-key`){let e=I((l-2.46)/.51)*I((6.41-l)/.44),t=I((l-.17)/.54)*I((3.41-l)/.83);c.nod+=.176*e-.047*t,c.brow+=.52*t,c.smile*=.48+.85*t,c.lean+=.63*e,c.turn=.13*e,c.aside=-3.6*I((l-2.27)/.2)*I((6.5-l)/.51),c.blink=Math.max(s,a(l-2.54),a(l-6.21))}if(n.file===`surge`||n.file===`home`||n.file===`lost-mill`){let e=n.file===`home`?2.74:1.04,t=I((l-e)/.46)*I((e+1.86-l)/.64)*x;c.turn=-.26*t,c.shoulders=-.082*t,c.nod+=.079*t,c.smile=-.57*x,c.inner+=.43*t,c.focus=-1.52*t,c.blink=Math.max(s,a(l-e-.31))}if(n.file===`window`||n.file===`mill-creaks`){let e=l-(n.file===`window`?2.31:3.85),t=Math.max(-1,Math.min(1,r/.97)),i=I((e-.15)/.76)*I((3.34-e)/.74);c.focus=t*(3.28*I(e/.18)*I((2.8-e)/.25)-1.21*i),c.turn=.35*i*t,c.shoulders=.082*i*t,c.blink=Math.max(s,a(e-.21))}if(n.file===`no-voice`||n.file===`pulls-cord`){let e=n.file===`no-voice`?1.02:1.75,t=I((l-e)/.41)*I((e+1.66-l)/.52);c.nod+=.124*t,c.blink=Math.max(s,a(l-e-.31)),c.aside+=1.17*t}if(n.file===`laughing`){let e=I((l-5.31)/.74)*v;c.smile*=.48+.92*e,c.squint+=.39*e,c.nod-=.053*e}if(n.file===`whistles`){let e=I((l-2.86)/.16)*I((4.63-l)/.21),t=I((l-2.96)/.57)*I((5.13-l)/.66),n=I((l-3.1)/.7)*I((5.36-l)/.82),i=Math.max(-1,Math.min(1,r/.97));c.grip=I((l-2.59)/.58)*I((5.94-l)/.8),c.turn=.468*i*t,c.shoulders=.112*i*n,c.focus=i*(4.32*e-1.6*t),c.nod+=.046*t,c.blink=Math.max(s,a(l-3.02));let o=I((l-5.22)/.48)*I((6.53-l)/.43);c.inner+=.27*o,c.nod-=.061*o,c.lean+=.32*o}if(n.file===`old-well`||n.file===`dance`){let e=I((l-.59)/.34)*I((1.91-l)/.52);c.grip=I((l-.28)/.55)*I((2.29-l)/.81),c.blink=Math.max(s,a(l-.93)),c.nod+=.086*e,c.aside+=.87*e;let t=I((l-(n.file===`dance`?4.51:6.42))/.81)*v;c.smile+=.61*t,c.squint+=.19*t}if(n.file===`coat`&&(c.grip=I((l-1.08)/.84)*I((3.96-l)/.66)),n.file===`birds`){c.grip=I((l-2.59)/.81)*I((5.39-l)/.91);let e=I((l-3.55)/1.08);c.smile*=1.22*e-.22,c.squint*=e,c.inner+=x*.54*(1-e)}return c}function Ho(e,t){let n=Math.max(-.26,Math.min(.26,t)),r=e.nod+.7*n;return{...e,nod:r,listening:!0,gaze:e.gaze*.36+(e.focus??0),lift:e.lift*.45+12*Math.sin(r-n)+e.aside}}function Uo(e,t,n,r=0){let i=Vo(e);if(!t)return Ho(i,n);let a=e-t.start,o=I(a/.48)*I((t.duration-a)/.52),s=t.mood===`worried`?1:t.mood===`guarded`?.62:0;if(i.inner=o*s*.41,i.smile=o*(t.mood===`warm`?.36:-.37*s),i.squint=o*(t.mood===`guarded`?.47:.09),i.lean=o*.23,(t.file===`old-well`||t.file===`dance`)&&(i.nod+=.049*I((a-1.09)/.34)*I((1.87-a)/.37),i.smile+=.39*o*I((a-5.67)/1.14)),t.file===`two-cups`){let e=I((a-6.94)/.74)*I((9.72-a)/.5);i.blink=Math.max(i.blink,I((a-7.22)/.052)*I((7.47-a)/.139)),n+=.15*e,i.inner+=.44*e,i.smile-=.32*e}else if(t.file===`note-late`){let e=I((a-5.36)/1.07)*o;i.nod+=.051*I((a-6.23)/.33)*I((7.16-a)/.38),i.smile=.86*e,i.squint+=.38*e}else if(t.file===`old-channel`||t.file===`afloat`){let e=t.file===`old-channel`?I((a-1.78)/.73)*I((4.36-a)/.58):0;i.smile=-.36*o,i.inner=.75*o,i.brow=.32*e,i.lean-=.44*e,i.blink=Math.max(i.blink,I((a-2.52)/.062)*I((2.77-a)/.14)),n+=.153*I((a-2.44)/.41)*I((3.91-a)/.45)*e}else if(t.file===`upstream`||t.file===`right-key`){let e=t.file===`upstream`,r=a-(e?5.29:3.06),o=I(r/.48)*I((1.91-r)/.38),s=o*I((r-.22)/.31)*I((1.47-r)/.53);i.smile+=(e?.94:-.46)*o,i.inner+=.47*o,i.squint+=(e?.38:-.13)*o,i.aside=-.82*s,i.nod+=.088*s,n+=.13*s}else if(t.file===`your-promise`){let e=I((a-.57)/.63)*I((3.86-a)/.97),t=I((a-1.58)/.44)*I((3.47-a)/.38);i.inner+=.56*e,i.squint*=1-e,i.brow=.78*e,i.lean-=1.1*e,i.nod-=.063*e,i.aside=-1.42*t,n+=.236*t,i.blink=Math.max(i.blink,I((a-1.65)/.069)*I((1.91-a)/.14))}else if(t.file===`coat`){let e=I((a-5.73)/.69)*I((8.96-a)/.88),t=I((a-6.58)/.57),o=Math.max(r,e*(1-t));i.inner+=.68*e,i.brow=.52*e,i.smile-=.49*e,i.lean+=.58*e,i.nod+=.063*e*(1-t)-.068*e*t,i.aside=-1.24*o-.62*e*(1-t),i.blink=Math.max(i.blink,I((a-6.66)/.078)*I((6.91-a)/.134)),n+=.266*o}else if(t.file===`birds`){let e=I((a-4.02)/1.49);i.inner+=.58*o*(1-e),i.smile=o*(.88*e-.42),i.squint+=.36*e*o,i.nod+=.052*I((a-6.52)/.36)*I((7.42-a)/.44),n+=.26*r}else t.file===`route`&&(i.nod+=.088*I((a-5.62)/.33)*I((6.47-a)/.48));return Ho(i,n)}var Wo=mo(),Go={value:0},Ko={value:new qt},qo={value:new qt};function Jo(e){e.uniforms.guide={value:Wo.offsets},e.uniforms.moment=Go,e.uniforms.restFall=qo,e.vertexShader=`uniform mat4 restFall; uniform float moment; uniform vec3 guide[27];
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    ${ho}
  `)}function Yo(e){e.traverse(e=>{if(!e.isMesh||!e.castShadow)return;let{map:t,alphaTest:n,side:r}=e.material,i=new Zt({depthPacking:je,map:t,alphaTest:n,side:r});i.onBeforeCompile=Jo,e.customDepthMaterial=i})}var Xo;function Zo(e,t=Vo(e)){Go.value=e,Xo?.(t)}var Qo=e=>`
  vec3 shoulderPoint=${e};
  float deltoid=smoothstep(.094,.149,abs(shoulderPoint.x))
    *(1.-smoothstep(.173,.218,abs(shoulderPoint.x)))
    *smoothstep(1.295,1.357,shoulderPoint.y);
  vec3 slope=vec3(shoulderPoint.x*.17,1.6*max(0.,shoulderPoint.y-1.36),shoulderPoint.z-.004);
  objectNormal=normalize(mix(objectNormal,normalize(slope),deltoid));
`;function $o(e,t){let n=e;if(n.name===`Porcelain`&&(n.color.setRGB(1.28,1.159,1.131),n.onBeforeCompile=e=>{e.uniforms.skinTile={value:vo()},e.vertexShader=`varying vec3 skinPoint; attribute float armSide;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        ${Qo(`position+vec3(armSide*.172,1.392,0.)`)}
        skinPoint=shoulderPoint;`),e.fragmentShader=`varying vec3 skinPoint;
`+yo+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec3 pore=texture2D(map,vec2(.67,.59)+.043*sin(vMapUv*17.)).rgb;
        diffuseColor.rgb*=mix(vec3(.534,.259,.175),pore,.16)*.76*pigmentAt(skinPoint);
      `)}),[`Hair cards`,`Hair`,`Chestnut`].includes(n.name)){let e=n.name===`Hair cards`;n.customProgramCacheKey=()=>e?`cards`:`strands`,n.roughness=e?.74:.65,e&&(n.side=2,n.color.set(8947339),n.alphaTest=.38,n.alphaToCoverage=!0,n.map.anisotropy=4),n.onBeforeCompile=t=>{Jo(t),e&&(t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float fibre=vMapUv.x*4923.+sin(vMapUv.y*21.)*2.;
        // Filter subpixel fibres during travel to avoid moving dark specks.
        float resolved=1.-smoothstep(1.3,4.7,fwidth(fibre));
        float grain=.53+resolved*(.24*sin(fibre)+.23*sin(fibre*1.713));
        diffuseColor.a*=.65+.35*grain;
        diffuseColor.rgb*=1.13+.61*grain;
      `).replace(`#include <opaque_fragment>`,`
        vec3 view=normalize(vViewPosition);
        float edge=pow(clamp(1.-abs(dot(normal,view)),0.,1.),2.3);
        #if NUM_DIR_LIGHTS > 0
          // Direction along the curved texture, from screen-space partials.
          vec3 strand=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
          strand*=inversesqrt(max(dot(strand,strand),1.e-19));
          vec3 halfVector=normalize(view+directionalLights[0].direction);
          float theta=dot(halfVector,strand);
          float lobe=exp(-23.*theta*theta);
          float grazing=smoothstep(.05,.73,abs(dot(normal,halfVector)));
          outgoingLight+=(outgoingLight+.011)*lobe*grazing*(.18+.61*grain);
        #endif
        outgoingLight+=vec3(.09,.053,.028)*(.094+edge*.61)*grain;
        #include <opaque_fragment>
      `))}}n.name===`Complexion`&&n.color.set(0xe4c3b4),n.name===`MaraPortrait`?(n.map.anisotropy=4,n.normalScale.multiplyScalar(.52),Xo=zo(n,`Gown`,null,t.relief,t.rider)):n.name===`MaraFace`&&(n.roughness=.72,n.color.setRGB(1.28,1.159,1.131),n.map.anisotropy=4,n.onBeforeCompile=e=>{e.uniforms.jawFrame=Ko,e.uniforms.skinTile={value:vo()},e.vertexShader=`uniform mat4 jawFrame; varying vec3 vFace,jawPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      jawPoint=(jawFrame*vec4(position,1.)).xyz;
      vFace=position;`).replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      ${Qo(`position+vec3(0.,1.01,0.)`)}`),e.fragmentShader=`varying vec3 vFace,jawPoint;
`+yo+e.fragmentShader.replace(`#include <map_fragment>`,`
      // Preserve the neck sculpt and its silhouette. Sample skin in
      // bind space so pores stay still as the shoulders rise and fall.
      vec2 cheek=vec2(.67,.59)+.048*sin(vFace.xy*107.+vFace.z*56.);
      vec3 pore=texture2D(map,cheek).rgb;
      vec3 base=mix(vec3(.534,.259,.175),pore,.15);
      float band=abs(vFace.x)-.013-.029*smoothstep(.396,.529,vFace.y);
      float throat=smoothstep(.366,.428,vFace.y)*(1.-smoothstep(-.044,-.012,vFace.z));
      // Distance to the jaw in skull space changes as the head nods.
      vec3 q=vec3(abs(jawPoint.x),jawPoint.yz)-vec3(0.,.048,-.071);
      vec3 edge=vec3(.053,.023,.039);
      float gap=length(q-edge*clamp(dot(q,edge)/dot(edge,edge),0.,1.));
      float jaw=1.-smoothstep(.016,.095,gap);
      float hollow=exp(-pow(length((vFace.xy-vec2(0.,.397))/vec2(.014,.012)),2.));
      float tendon=exp(-pow(abs(band+.012)*98.,2.));
      base*=.79-.35*jaw-.073*hollow-.035*tendon*throat;
      vec3 armPore=texture2D(map,vec2(.67,.59)+.043*sin(vMapUv*17.)).rgb;
      float shoulder=smoothstep(.104,.144,abs(vFace.x))*(1.-smoothstep(.425,.458,vFace.y));
      base=mix(base,mix(vec3(.534,.259,.175),armPore,.16)*.76,shoulder);
      diffuseColor.rgb*=base*pigmentAt(vFace+vec3(0.,1.01,0.));
    `).replace(`#include <opaque_fragment>`,`
      // Soft light from the dress and breastbone reaches the throat.
      // Ease into the portrait's diffuse response under the lower jaw.
      float neck=smoothstep(.375,.49,vFace.y);
      float lit=smoothstep(.19,.89,totalDiffuse.r);
      vec3 bounce=vec3(.136,.102,.107)+vec3(.183,.155,.14)*(1.-lit);
      outgoingLight+=neck*(diffuseColor.rgb*bounce-.47*lit*reflectedLight.directDiffuse);
      outgoingLight*=1.-.137*jaw;
      float shelter=smoothstep(.001,.069,jawPoint.y+.21*jawPoint.z);
      outgoingLight*=mix(vec3(1.),vec3(.29,.215,.187),shelter);
      #include <opaque_fragment>
    `)})}var es={Della:4792858,Remy:0xaba39a,Linn:4990232,Ves:2169885,Ivo:1643800,Mara:2562066,Gown:2758674},ts=new Set([`Della`,`Linn`,`Ves`,`Ivo`]),ns=new WeakMap;function rs(){let e=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=4*(t*128+n),i=t/128,a=n+.83*Math.sin(i*7+n*.047)+i*i*2.4*Math.cos(n*.17+i*4),o=.56+.26*Math.cos(a*.77)+.17*Math.sin(a*1.63+Math.sin(a*.32)),s=.23*Math.sin(a*2.27)+.49*Math.cos(a*.72)+.28*Math.cos(a*.37),c=Math.round(175+79*s),l=P.smoothstep(Math.min(n,127-n)/128,.008,.24);e.set([c,c,c,Math.round(255*l*(.16+.84*o))],r)}let t=new Be(e,128,128);return t.generateMipmaps=!0,t.magFilter=St,t.minFilter=ut,t.needsUpdate=!0,t}function is(e,t,n){let r=new Yt({name:e+` strands`,color:es[e],map:t,roughness:.72,alphaTest:.14,transparent:!0,forceSinglePass:!0,side:2}),i=e===`Gown`?`waves`:e===`Mara`?`rider`:`short`;(i===`rider`||i===`short`)&&(r.depthWrite=!1),i===`rider`&&(r.alphaTest=.026,r.blending=5,r.blendSrcAlpha=200,r.blendDstAlpha=205),i===`short`&&(r.alphaTest=.034);let a=e===`Remy`,o=ts.has(e);return(o||a)&&(r.depthWrite=!0,r.alphaTest=a?.072:.105),r.customProgramCacheKey=()=>(a?`silver`:o?`ringlets`:i)+`-hair`,r.onBeforeCompile=e=>{e.uniforms.elapsed=n,e.uniforms.restFall=qo,e.uniforms.guide={value:Wo.offsets};let t=i===`waves`;e.vertexShader=`
      ${i===`rider`?`varying float skyAccess; varying vec3 outward;`:``}
      attribute vec3 bundle;
      uniform float elapsed;
      uniform mat4 restFall;
      uniform vec3 guide[27];
      varying float dye;
      ${i===`rider`||o||a?`varying float phase;`:``}
    `+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      dye=bundle.y;
      ${o||a?`phase=bundle.z;`:``}
      ${t?`
        // Short roots over the forehead should sink into the hairline,
        // with no row of bright cut ends in backlight.
        float hairline=smoothstep(.011,.032,position.y)*(1.-smoothstep(.049,.065,position.y))
          *(1.-smoothstep(.046,.068,abs(position.x)))*smoothstep(.072,.093,-position.z);
        dye*=1.-.44*hairline;
      `:``}
      ${i===`rider`?`
        // Use the outward direction of the pinned section to attenuate
        // reflected sky on the underside and light grazing the part.
        vec3 away=normalize((position-vec3(-.007,1.644,-.012))*vec3(1.,.84,.77));
        vec3 headNormal=normalize(normalMatrix*mat3(skinMatrix)*away);
        float pinned=smoothstep(1.528,1.659,position.y);
        // The fall rests against the back and comes forward on one
        // shoulder. Estimate the outward side of each mass separately.
        float drape=smoothstep(1.19,1.43,position.y);
        vec2 centre=position.z>0.?vec2(.09+.026*drape,.115):vec2(.015,-.088);
        vec2 fall=position.xz-centre;
        vec3 radial=normalize(vec3(fall.x*.69,.002,fall.y));
        outward=mix(normalize(normalMatrix*mat3(skinMatrix)*radial),headNormal,pinned);
        float sky=dot(headNormal,mat3(viewMatrix)*vec3(0.,1.,0.));
        skyAccess=mix(.82,clamp(.83+.32*sky,.27,1.12),pinned);
      `:``}
      float moment=elapsed;
      vec3 p=position;
      ${i===`rider`?`
        phase=bundle.z;
        float fallWeight=(1.-2.*step(0.,p.z))*(1.-smoothstep(1.45,1.556,p.y));
      `:``}
      ${i===`waves`?ho:i===`rider`?go:``}
      ${t?`
        // The normal attribute of a bundle stores its tangent. Bend it by
        // the slope of the same two simulation guides that drove its centre.
        vec3 slope=mix(guide[j+1]-guide[j],guide[j+10]-guide[j+9],
                       smoothstep(0.,1.,fract(lane)))/.092;
        slope*=vec3(mix(.36,1.,rear),rear,rear);
        transformedNormal=normalMatrix*(normal-slope*normal.y*smoothstep(0.,1.,depth));
        vNormal=normalize(transformedNormal);
      `:``}
      ${i===`rider`?`
        vec3 slope=mix(guide[j+1]-guide[j],guide[j+10]-guide[j+9],across)/.078;
        slope*=influence*vec3(-mix(.23,.94,rear),mix(.24,.91,rear),mix(.19,-.89,rear));
        transformedNormal=normalMatrix*mat3(skinMatrix)*(normal-slope*normal.y);
        vNormal=normalize(transformedNormal);
      `:``}
      float drift=sin(elapsed*2.46+bundle.z+uv.y*1.9);
      transformed.x+=.00134*drift*uv.y*uv.y;
    `).replace(`#include <project_vertex>`,`
      #include <project_vertex>
      // The centre curve and its tangent have already been skinned. Expand
      // its width across the view ray so a profile retains the same density.
      vec2 side=vec2(-transformedNormal.y,transformedNormal.x);
      mvPosition.xy+=side/max(.08,length(side))*bundle.x;
      gl_Position=projectionMatrix*mvPosition;
    `),e.fragmentShader=(i===`rider`?`varying float skyAccess; varying vec3 outward;`:``)+(i===`rider`||o||a?`varying float phase;`:``)+`varying float dye;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      diffuseColor.rgb*=dye;
      ${i===`rider`?`
        // Vary the spacing along each lock. Resolve broad groups first, then
        // individual hairs. A faraway lock keeps the mean colour and opacity.
        float t=vMapUv.y;
        float u=vMapUv.x+.042*sin(phase+9.*t)+.018*cos(15.*t-phase);
        float fibre=18.6*u+phase;
        float footprint=fwidth(fibre);
        float coarse=1.-smoothstep(1.35,3.35,footprint);
        float fine=1.-smoothstep(.42,1.3,footprint);
        float glint=cos(2.86*fibre+.65*sin(phase+4.*t));
        float thread=.91+coarse*.46*sin(fibre)+fine*.37*glint;
        float edge=min(vMapUv.x,1.-vMapUv.x);
        float fade=smoothstep(.0,.13,t)*(1.-smoothstep(.78,1.,t));
        diffuseColor.a*=fade*smoothstep(.0,.42,edge)*(.96+.27*(thread-1.));
        diffuseColor.rgb*=thread;
      `:i===`short`?`
        // Keep the edges soft even when the fibre map mips down to a single
        // texel across a lock. Let nearby threads catch the light separately.
        float edge=min(vMapUv.x,1.-vMapUv.x);
        float fibre=vMapUv.x*34.+sin(13.*vMapUv.y+dye*9.);
        float detail=1.-smoothstep(1.35,3.8,fwidth(fibre));
        float thread=1.+detail*(.41*sin(fibre)+.27*cos(1.73*fibre+.84));
        diffuseColor.a*=.81*smoothstep(.0,.29,edge)*(.88+.12*thread);
        diffuseColor.rgb*=thread;
      `:``}
      ${i===`short`?`
        // Break up the squared-off roots on the silver temples. Let the
        // scan show through along the taper of each overlapping wisp.
        diffuseColor.a*=smoothstep(.0,.34,vMapUv.y)*(1.-smoothstep(.67,1.,vMapUv.y));
      `:``}
      ${a?`
        // Uneven groups of dark and silver threads inside a lock. Let
        // thin flyaways fade first as the monitor loses their fine lines.
        float shaft=13.*vMapUv.x+phase+.57*sin(vMapUv.y*11.+phase);
        float blend=1.-smoothstep(1.38,4.,fwidth(shaft));
        float scatter=sin(shaft)+.49*cos(shaft*1.86+.84);
        float cover=smoothstep(.03,.31,edge)*smoothstep(.0,.27,vMapUv.y)
          *(1.-smoothstep(.71,1.,vMapUv.y));
        diffuseColor.a=1.-pow(max(0.,1.-diffuseColor.a),1.+cover*(.83+.39*blend*scatter));
        diffuseColor.rgb*=.87+.28*blend*scatter+.16*sin(phase);
      `:o?`
        // Preserve the silhouette of backlit twists. The centre of a
        // small bundle absorbs more light than the threads at its edge.
        float cover=smoothstep(.04,.31,edge)*smoothstep(.0,.21,vMapUv.y)
          *(1.-smoothstep(.77,1.,vMapUv.y));
        diffuseColor.a=1.-pow(max(0.,1.-diffuseColor.a),1.+1.72*cover);
      `:``}
      diffuseColor.a=min(.91,diffuseColor.a*${t?`1.04`:i===`rider`?`1.46`:`1.22`});
      ${t?`diffuseColor.a*=.37+.63*smoothstep(.01,.21,vMapUv.y);`:``}
    `).replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>
      vec3 strand=normalize(vNormal);
      vec3 view=normalize(vViewPosition);
      vec3 axis=normalize(cross(strand,view)+vec3(.00001));
      vec3 barrel=normalize(cross(axis,strand));
      normal=normalize(barrel+axis*(vMapUv.x-.5)*1.34);
    `).replace(`#include <opaque_fragment>`,`
      #if NUM_DIR_LIGHTS > 0
        // Broad reflection along the shaft and a smaller off-axis glint.
        vec3 halfway=normalize(view+directionalLights[0].direction);
        float tilt=dot(strand,halfway);
        float band=exp(-33.*tilt*tilt)+.32*exp(-142.*(tilt-.18)*(tilt-.18));
        ${i===`short`?`
          vec3 pigment=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
          vec3 glint=band*directionalLights[0].color*(.003+.055*diffuseColor.rgb)*dye;
          ${a?`
            // Split the silver highlight between neighbouring fibres.
            float pitch=tilt+.083*sin(phase)+.03*thread;
            float lobe=exp(-92.*pitch*pitch);
            float back=smoothstep(.15,.83,-dot(view,directionalLights[0].direction));
            vec3 cool=vec3(.014,.017,.021)*(.55+exp(-19.*(tilt-.18)*(tilt-.18)));
            vec3 sun=directionalLights[0].color*(.032*lobe+.016*back+.005*band);
            vec3 light=pigment*.84+(cool+sun)*thread*dye;
            outgoingLight=light/(1.+1.72*light);
          `:o?`
            float back=smoothstep(.15,.83,-dot(view,directionalLights[0].direction));
            vec3 tint=vec3(1.,.83,.71);
            float transverse=exp(-19.*(tilt-.18)*(tilt-.18));
            vec3 sky=vec3(.004,.004,.005)*(.42+transverse);
            float pitch=tilt+.046*sin(phase)+detail*.037*sin(fibre+phase);
            float shine=exp(-125.*(pitch-.031)*(pitch-.031));
            float amber=exp(-83.*(pitch+.19)*(pitch+.19));
            float glimmer=dot(strand,normalize(view+vec3(-.14,.93,.32)))-.15;
            float windowSheen=exp(-32.*glimmer*glimmer);
            sky+=vec3(.014,.012,.012)*windowSheen*(.7+.3*sin(phase));
            vec3 warm=directionalLights[0].color*tint*(.003*band+.002*transverse+.003*back+.024*shine);
            warm+=directionalLights[0].color*vec3(.014,.006,.003)*amber*(.6+.4*cos(phase));
            vec3 light=pigment*.91+(sky+warm)*dye*thread;
            outgoingLight=light/(1.+5.*light);
          `:`outgoingLight=.93*pigment+glint;`}
        `:`
          // Warm transmission on backlit flyaways. Use the actual light
          // colour so the same fibres darken in the interiors.
          float back=smoothstep(.15,.83,-dot(view,directionalLights[0].direction));
          float sunlit=clamp(dot(barrel,directionalLights[0].direction),0.,1.);
          vec3 skySheen=vec3(.014,.011,.009)*exp(-9.*tilt*tilt);
          ${i===`rider`?`
            // Each lock reflects the key light at a slightly different angle.
            // Filter subpixel threads with the same footprint as the dye.
            float pitch=tilt+.057*sin(phase)+fine*.061*glint;
            float primary=exp(-118.*pitch*pitch);
            float secondary=exp(-61.*(pitch-.18)*(pitch-.18));
            // Camera-facing strips are only a coverage proxy. A surface
            // highlight on those planes paints a pale band across the chest
            // when the camera orbits. Use the actual shaft tangent instead.
            #if NUM_HEMI_LIGHTS > 0
              // A long, soft reflection of open sky breaks across each wave.
              // Follow the strand tangent, including the moving lower lengths.
              vec3 upper=hemisphereLights[0].direction;
              vec3 dome=normalize(view+.74*upper);
              float wave=dot(strand,dome)+.068*sin(phase)+fine*.045*glint;
              float ribbon=exp(-19.*wave*wave);
              float edgeLight=exp(-51.*(wave-.24)*(wave-.24));
              skySheen+=hemisphereLights[0].skyColor*
                (vec3(.081,.055,.036)*ribbon+vec3(.049,.031,.021)*edgeLight+.008)*
                (.72+.28*cos(phase));
              // A broad band reflected from the horizon stays visible in
              // the shade, where the direct glint has moved off the curl.
              float horizon=dot(strand,normalize(view+.18*upper))+.082*cos(phase);
              skySheen+=hemisphereLights[0].skyColor*vec3(.088,.063,.050)
                *exp(-13.*horizon*horizon)*(.68+.32*sin(phase));
            #endif
            // A glint follows the shaft. Transmitted copper stays on the
            // silhouette, where the head no longer blocks the sun.
            vec3 tint=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
            vec3 sunlight=directionalLights[0].color;
            float exposure=.22+.78*smoothstep(-.25,.78,dot(outward,directionalLights[0].direction));
            vec3 copper=vec3(.34,.14,.059);
            float fibreLight=skyAccess*skyAccess*dye;
            vec3 light=tint*.66+vec3(.013,.0076,.0051)*dye*thread;
            vec3 specular=vec3(.019,.016,.013)*primary+vec3(.008,.0038,.0016)*secondary;
            light+=fibreLight*thread*(skySheen*vec3(.57,.53,.48)
              +sunlight*specular*(.24+.56*sunlit)*(.6+.4*sin(phase)));
            light+=sunlight*copper*(.004+.028*band)*back*thread*fibreLight*exposure;
            outgoingLight=light/(1.+3.*light);
          `:`
            vec3 gleam=vec3(1.,.79,.64)*band*(.0011+.0035*sunlit);
            gleam+=vec3(.014,.007,.0029)*back*(.35+.65*band);
            outgoingLight=outgoingLight*.75+(directionalLights[0].color*gleam+skySheen)*dye;
          `}
        `}
      #endif
      #include <opaque_fragment>
    `)},r}function as(e,t,n,r){let i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=r?.skeleton.bones.findIndex(e=>e.name===`Head`),f=t===`Mara`?[`Head`,`Neck`,`LeftShoulder`,`Spine2`].map(e=>r.skeleton.bones.findIndex(t=>t.name===e)):[d,0,0,0];if(r&&f.some(e=>e<0))throw Error(`Missing hair joint for `+t);let p=t===`Mara`?9:6,m=ts.has(t)||t===`Remy`,h=new N,g=new N,_=new N,v=(n,r)=>(r.set(e.getInt16(n,!0),e.getInt16(n+2,!0),e.getInt16(n+4,!0)).multiplyScalar(25e-5),t===`Gown`&&(r.y-=1.7),r),y=0;for(;y<e.byteLength;){let d=new TextDecoder().decode(new Uint8Array(e.buffer,y,8)).replaceAll(`\0`,``),b=e.getUint16(y+8,!0);y+=10;for(let x=0;x<b;x++){let b=e.getUint8(y),S=e.getUint8(y+3),C=e.getUint8(y+1)*25e-6,w=e.getUint8(y+2)/128,T=y+4;if(y=T+b*(d===`Mara`?9:6),d!==t||n&&S)continue;let E=n&&b>13?2:1;for(let n=0;n<b+E-1;n+=E){let d=Math.min(n,b-1),S=d/(b-1),E=T+d*p;v(E,h);let D=p;do v(Math.max(T,E-D),g),v(Math.min(y-p,E+D),_).sub(g),D+=p;while(!_.lengthSq()&&D<y-T);_.lengthSq()?_.normalize():_.set(0,1,0);let O=t===`Mara`?e.getUint8(E+6)/255:1,k=t===`Mara`?e.getUint8(E+7)/255:0,A=t===`Mara`?e.getUint8(E+8)/255:0,j=1-.946*(t===`Mara`?P.smoothstep(h.y,1.64,1.684)*P.smoothstep(h.z,.028,.056)*(1-P.smoothstep(Math.abs(h.x+.007),.048,.069)):0)*(1-P.smoothstep(h.y,1.684,1.713)),ee=(t===`Remy`?P.smoothstep(h.y,1.695,1.735):0)*(1-P.smoothstep(S,.015,.42)),te=(m?Math.min(C,.00176):C)*j*(1-.94*ee)*(.23+.77*Math.sin(S**.71*Math.PI)**.62)*(1-S**6),ne=i.length/3;for(let e of[0,1])i.push(h.x,h.y,h.z),a.push(_.x,_.y,_.z),o.push(e,S),s.push((e*2-1)*te,w*(1-.64*ee),x*2.39%6.28),r&&(l.push(O,k,A,Math.max(0,1-O-k-A)),u.push(...f));if(n&&c.push(ne-2,ne-1,ne,ne,ne-1,ne+1),d===b-1)break}}if(d===t)break}let b=new oe;if(!i.length)throw Error(`Missing hair guides for `+t);for(let[e,t]of Object.entries({position:i,normal:a,uv:o,bundle:s}))b.setAttribute(e,new M(t,e===`uv`?2:3));return r&&(b.setAttribute(`skinIndex`,new Rt(u,4)),b.setAttribute(`skinWeight`,new M(l,4))),b.setIndex(c),b.userData.shared=!0,b}var os;function ss(e,t,n,r){let i=os??=rs(),a=new DataView(t);for(let t of Object.keys(es)){if(t===(r?`Gown`:`Mara`))continue;let o=e[t===`Gown`?`Mara`:t];if(!o)continue;let s=t===`Mara`?o.getObjectByName(`MaraTripo`):o.getObjectByProperty(`isSkinnedMesh`,!0),c=s?{value:0}:Go,l=as(a,t,n,s),u=is(t,i,c);u.userData.shared=!0;let d=s?new Ue(l,u):new F(l,u);d.name=t+` hair`,d.frustumCulled=!1,d.receiveShadow=!0,s?(d.bind(s.skeleton,s.bindMatrix),s.add(d)):o.getObjectByName(`Waves`).add(d),ns.set(o,{hair:d,clock:c})}}function cs(e,t,n=0){let r=ns.get(e);r&&(r.clock.value=t,r.hair.visible=n<10)}var ls=(e,t,n)=>new N(e,t,n),us=P.smoothstep;function ds(e,t){let n=new st,r=new N,i=new Map,a,o=0;return{keel:n,get flow(){return o},update(s,c,l,u){let d=s-a,f=e.rotation.y,p=Math.sin(f),m=Math.cos(f),h=e.position.x-n.x,g=e.position.z-n.y,_=!u&&d>0&&d<.24&&h*h+g*g<.85,v=(h*p+g*m)/d;o=_?P.lerp(o,P.clamp(v*.53,-1,1),1-Math.exp(-d*5)):0,n.set(e.position.x,e.position.z,p,m),a=s,e.updateMatrix();for(let[n,a]of t){a.updateMatrix(),r.set(0,-1.34,0).applyMatrix4(a.matrix).applyMatrix4(e.matrix);let t=r.y<c;if(_&&i.get(a)!==t&&i.has(a)){let e=t?1.13:.64;l(r.x,r.z,f-n*1.14,e,s)}i.set(a,t)}}}}function fs(e,t,n){let r=t.Ivo;e.add(r),e.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,e.castShadow=e.receiveShadow=!0)}),r.position.set(0,.61,.41);let i=r.getObjectByName(`Head`),a=i.quaternion.clone(),o=zo(r.getObjectByProperty(`isSkinnedMesh`,!0).material,`Ivo`,n[`face-Ivo`]),s=new O(r),c=r.animations[0];s.clipAction(c).play();let l=new Yt({map:n.flax,normalMap:n[`flax-n`],color:2045779,roughness:.897}),u=new Yt({map:n.brown_leather,color:5716274,roughness:.82}),d=new ke(1,16,12),f=(t,n,r,i,a,o,s,c=0)=>{let l=new F(d,t);l.position.set(n,r,i),l.scale.set(a,o,s),l.rotation.x=c,l.castShadow=l.receiveShadow=!0,e.add(l)};f(l,.016,.512,.347,.226,.194,.179);for(let e of[-1,1])f(u,e*.124,.427,.633,.124,.114,.308),f(u,e*.128,.282,.891,.097,.194,.097,-.17),f(u,e*.128,.156,.97,.094,.065,.137);return{actor:r,head:i,rest:a,act:o,mixer:s,idle:c,linen:l,sphere:d}}function ps(e,t,n,r=!1){let i=la(e,t.Vigil),a=new Ht;a.name=`The last crossing`;let o=(t.Ferry??t.Hamlet).getObjectByName(`Ferryboat`).clone();o.scale.setScalar(.85),a.add(o),e.add(a);let{actor:s,head:c,rest:l,act:u,mixer:d,idle:f,linen:p,sphere:m}=fs(a,t,n),h=Va(o,n,r),g=new Ce(0xffc383,1.84,2.4,2);g.position.set(-.65,1.68,1.14),a.add(g);let _=new Ce(0xaccfff,1.86,2.2,2);_.position.set(.66,1.68,-.46),a.add(_);let v=new Ie(.018,.034,1.94,18).translate(0,-.093,0),y=new Yt({map:n.weathered_brown_planks,color:0xad8460});Kt(v,y,n);let b=[];for(let e of[-1,1]){let t=new F(v,y);t.name=e===1?`Port oar`:`Starboard oar`,t.position.set(e*.921,.511,.85),t.rotation.z=e*1.35,t.rotation.x=-.06,a.add(t);let n=new F(m,y);n.scale.set(.074,.312,.046),n.position.y=-1.24,t.add(n),b.push([e,t])}let x=new ye,S=new me,C=ls(0,0,0),w=ds(a,b),T=co(a,s,b,t.Hand,p,n);return{boat:a,wake:w,update(e,t,n){i.update(n),h(e,n?.quiet);let r=t===null?0:us(t,0,5.9),o=n?.elapsed||0,p=n?.choice,m=p===`still`,g=p?n.quiet?1:us(o,0,6.6):0,_=n?.quiet;w.quiet=!!_;let v=_?0:p?us(o,0,.62)*(1-us(o,5.3,6.64)):4*r*(1-r);a.position.set(4.65+.37*Math.sin(e*.49)+g*(m?3.9:-1.6),-.012+.042*Math.sin(e*1.67),-36+11.6*r+g*(m?-10:3.47)),a.rotation.set(.014*Math.sin(e*1.3),-.304+.05*Math.sin(e*.417)+g*(m?.78:-.55),.026*Math.sin(e*1.07));let y=(p?o:t||0)*2.78,C=v*(m?-1:1)*Math.sin(y);for(let[e,t]of b)t.rotation.order=`YXZ`,t.rotation.z=e*(1.35-v*(.145+.201*Math.cos(y))),t.rotation.y=e*(-.022+.212*C);let E=!n||!!p;T(E,.121*C),c.quaternion.copy(l),d.setTime(e*.85%f.duration),l.copy(c.quaternion);let D=Vo(n?o:e,1.83,p?null:n?.line);if(n?.reply){let e=o-n.reply.start;D.open=.67*us(e,.18,.28)*(1-us(e,.31,.4))+.59*us(e,.4,.48)*(1-us(e,.51,.58))+.42*us(e,.59,.65)*(1-us(e,.65,.71))+.73*us(e,.74,.92)*(1-us(e,1.02,1.18)),D.smile=.71*us(e,1.78,2.7)}D.lift+=D.aside,u(D),cs(s,e);let O=_?0:D.nod+.014*Math.sin(e*1.29);S.set(-.127+O+.22*g,.092-(E?.54:0)+(_?0:D.turn||0)+Math.sin(e*.64)*.026,.018*Math.sin(e*.77)),c.quaternion.multiply(x.setFromEuler(S))},shoot(e,t){let n=t.quiet?0:t.elapsed,r=us(n,0,6.7),o=t.choice===`still`;if(t.choice!=null){let t=o?6.74:2.81;e.position.set(t+2.89*r,1.53+.67*r,o?-18.87:-17.87),C.copy(a.position),C.y+=.23,o&&(C.y-=r*1.46,i.frame(e,C,n))}else{let t=e.aspect<1?.997:.941;e.position.copy(a.position).add(ls(-.147+.124*r,1.233,t+.19-.067*r)),C.copy(a.position).add(ls(-.026,1.024-.006*r,.492))}return e.lookAt(C),e.position.distanceTo(C)}}}var ms={home:{x:53.58,z:28.84,flag:`doorstep`,goal:`Find Ivo on the new street beside the east pier`},mill:{x:-20.82,z:20.63,flag:`breakfast`,goal:`Meet Ivo by the reeds downstream of the mill`}},hs={home:{...ms.home,id:`ivo`,title:`The old door`},mill:{...ms.mill,id:`ivo`,title:`Burnt toast`},still:{id:`paper`,flag:`paper`,title:`One for Ivo`,goal:`Launch Ivo’s paper ferry beside the east pier`}};function gs(e){let t=hs[e.ending];if(t)return e.crossing[t.flag]?[null,`✓ `+t.title]:[t.id,t.goal]}function _s({group:e,blocks:t},n,r){let{models:i,tex:a}=n,{x:o,z:s,flag:c}=ms[r],l=r===`home`,u=l?$i:Yn(o,s),d=new Ht;d.name=`The ferryman ashore`,d.rotation.y=Math.PI,d.position.set(o,u-.05,s+.41),e.add(d);let{actor:f,head:p,rest:m,act:h,mixer:g,idle:_,linen:v}=fs(d,i,a);co(d,f,[[-1,null],[1,null]],i.Hand,v,a)(!0,0);let y=new Se,b=new Yt({map:a.weathered_brown_planks,normalMap:a[`weathered_brown_planks-n`],color:0xad7754}),x=(e,t,n,r,i,a)=>{let o=new F(y,b);o.position.set(e,t,n),o.scale.set(r,i,a),o.castShadow=o.receiveShadow=!0,d.add(o)};for(let e of[-1,1]){x(0,.35,.37+e*.119,1.067,.073,.23);for(let t of[-1,1])x(t*.422,.112,.37+e*.154,.067,.448,.069);x(0,.269,.37+e*.15,1,.101,.05)}let S;l||(S=(i.Ferry??i.Hamlet).getObjectByName(`Ferryboat`).clone(),S.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,e.castShadow=e.receiveShadow=!0)}),S.scale.setScalar(.85),S.position.set(-15.27,rr,20.54),S.rotation.y=.037,e.add(S)),t.push([o,s,.546,u+1.26]);let C=new ye,w=new me,T=new Ht;return T.userData.idle=(e,t,n)=>{S&&(S.position.y=rr+.018*Math.sin(e*1.35),S.rotation.z=.017*Math.cos(e*1.41));let r=Math.hypot(t.x-o,t.z-s);if(r>34)return;p.quaternion.copy(m),g.setTime(e*.85%_.duration),m.copy(p.quaternion);let i=Vo(e,1.83,n),a=P.clamp((o-t.x)*.31,-.42,.42),c=1-P.smoothstep(r,2.4,6);i.smile+=.64*c,i.inner+=.96*c,i.lift+=1.02*c;let l=n?e-n.start:0,u=n?.file===`notches`?P.smoothstep(l,0,.26)*(1-P.smoothstep(l,2.33,3.55)):0;return w.set(.041+i.nod-.116*c,-.765+a*c+(i.turn||0)-.29*u,.02*Math.sin(e*.74)),p.quaternion.multiply(C.setFromEuler(w)),i.glance=u,i.gaze-=.38*u,h(i),cs(f,e,r),i},{x:o,z:s,y:u,icon:T,flag:c,actor:f}}function vs(e,t,n){let{x:r,y:i,z:a}=n,o=t.position.clone(),s=t.rotation.y;t.position.set(r+.284,(n.flag===`doorstep`?$i:Yn(r+.284,a-1.6))+.016,a-1.6),t.rotation.y=Math.atan2(.284,-1.6);let c=new N,l=e.position,u=!1;return{pitch:.25,reply(e){u=e},shoot(n,o,s,d,f,p,m){let h=.29*Math.max(0,1-e.aspect),g=m?n-m.start:0;if(m?.file===`notches`&&g>.79&&g<2.78){let e=P.smoothstep(g,.79,2.78);c.set(54.13,1.451+.15*e,29.295),l.set(54.02,1.49+.12*e,28.83-h)}else u?(c.copy(t.position),c.y+=1.558,l.copy(c),l.x+=.22,l.y-=.088,l.z+=.714-.103*s+h):(c.set(r,i+1.002,a-.058),l.set(r+.28-.119*s,i+1.181,a-.734+.094*s-h));return e.lookAt(c),l.distanceTo(c)-.067},end(){t.position.copy(o),t.rotation.y=s}}}var ys={rest:[0,0],m:[0,.13],f:[.083,-.23],s:[.15,-.31],t:[.21,0],r:[.28,.45],w:[.31,1],oo:[.51,.94],oh:[.73,.65],ah:[.92,-.08],uh:[.63,.02],ee:[.39,-.56],eh:[.66,-.48],i:[.81,-.31]};function L(e,t,n,r,i,a,o,...s){let c=[{t:0,open:0,shape:0}];for(let[t,n]of s){let r=n.split(` `);if(r.length!==t.length)throw Error(`Missing lip cue in `+e);t.forEach((e,t)=>{let[n,i]=ys[r[t]];c.push({t:e/1e3,open:n,shape:i})})}return c.push({t:r,open:0,shape:0}),{file:e,actor:t,caption:n,duration:r,beats:i,breath:a,cuff:o,cues:c}}var bs=[`Room thirteen. Two cups, every summer.`,`One for Ivo.`],xs=[`Ivo played this the night we were married.`,`“Please. Just one more day.”`],Ss={...L(`wedding-aria`,`mara`,xs.join(` `),7.52,[.61,1.04,1.67,2.38,4.23,5.86,6.12,6.51,7.01],3.31,null,[[371,493,641,769,855,995,1150,1230,1330,1470,1570,1720,1880,1950,2090,2190,2290,2410,2550,2660,2770,2860],`rest ee f oh m eh t t s t t i t w ee r m eh r ee t rest`],[[3890,4010,4160,4380,4520,4660],`rest m t ee s rest`],[[5590,5700,5810,5930,6040,6130,6240,6330,6440,6560,6700,6790,6940,7090,7240,7340],`rest s uh s t w uh t m oh r t eh ee ee rest`]),start:0,mood:`worried`},Cs=bs.join(` `),ws={home:[[`mara`,`You kept the old door.`],[`ivo`,`Look here. All those little marks where your father measured you.`],[`mara`,`That last one was a lie. I was standing on your boots.`]],mill:[[`ivo`,`Do you know what I missed most, out there?`],[`mara`,`The bells?`],[`ivo`,`Burnt toast. You always read at breakfast.`]]},Ts={windows:`I count three more windows on the water now. Yours is the last to go dark.`,ordinary:`I slept through sunrise. I haven’t done that in forty years.`,upstream:`I saw six streaks of silver, flying upstream. Then I heard you laugh.`,flour:`First flour since the flood. Go on, take some. You can pay me in bread.`,"right-key":`I kept the key. When I build again, I’ll make the door fit.`,kitchen:`My sister remembers everything. This morning she sang our mother’s song, right through to the end.`,"open-window":`I still leave the window open. On clear nights, I hear my sister whistle back.`},Es=[L(`windows`,`ves`,Ts.windows,5.46,[.23,.48,.96,1.43,2.14,2.51,3.44,4.1,4.83],2.96,null,[[84,185,341,450,505,558,667,781,866,945,1066,1173,1255,1310,1392,1468,1557,1649],`rest i t ah oo t rest t r ee m oh r w ee t oh s`],[[1760,1827,1926,1992,2113,2198,2255,2314,2385,2515,2611,2727],`ah t uh w ah t uh r t oh oo rest`],[[3218,3322,3433,3501,3576,3665,3740,3814,3874,3940,4095,4162,4226,4330,4434,4537,4663,4832,4907,4973,5110],`rest ee oo r s ee s t uh t ah s t oo t oh t ah r t rest`]),L(`ordinary`,`ves`,Ts.ordinary,4.96,[.14,.43,.85,1.17,1.47,2.72,3.34,3.8,4.3],2.08,null,[[41,127,264,345,429,486,557,696,781,856,1011,1135,1213,1306,1465,1561,1730],`rest i s t eh m t t r oo s uh t r i s rest`],[[2458,2571,2714,2782,2840,2960,3056,3124,3220,3330,3384,3481,3545,3677,3794,3856,3920,3986,4093,4232,4322,4449,4620],`rest i ah f t t uh t t ah t ee t f oh r t ee ee eh r s rest`]),L(`upstream`,`ves`,Ts.upstream,7.19,[.22,.55,1,1.43,2.08,3.12,3.88,5.25,5.9,6.53],4.64,null,[[93,186,345,504,611,792,840,954,1040,1090,1292,1348,1448,1513,1602,1723,1798,1916,2064,2187,2214,2284,2346,2472],`rest i s oh oo rest s ee t s t r ee t s uh f s ee t f uh r rest`],[[2745,2824,2920,3122,3209,3284,3490,3544,3655,3751,3805,3906,3982,4157],`rest f t i ee t uh m s t r ee m rest`],[[4962,5090,5227,5295,5645,5888,5972,6025,6120,6197,6340,6551,6681,6856],`rest t eh t i eh r t ee oo t ah f rest`]),L(`flour`,`remy`,Ts.flour,6.49,[.31,.92,1.3,1.9,2.79,3.31,3.65,4.83,5.31,6.04],4.39,null,[[80,152,305,364,413,485,643,748,856,933,1015,1203,1314,1369,1430,1578,1640,1734,1790,1871,1985,2106],`rest f uh r s t f t ah oo r s ee t s t uh f t uh t rest`],[[2567,2665,2773,2955,3024,3224,3322,3394,3514,3642,3690,3871],`rest t oh ah t t eh t s uh m rest`],[[4664,4760,4864,4950,5011,5086,5175,5310,5383,5465,5555,5705,5765,5883,5948,6064,6150,6330],`rest ee oo t ah t m eh ee m ee ee t m r eh t rest`]),L(`right-key`,`remy`,Ts[`right-key`],4.95,[.21,.41,.88,1.88,2.21,2.61,3.36,3.56,3.97,4.36],1.3,null,[[68,172,311,406,442,504,634,692,759,870,1051],`rest i t eh m t t uh t ee rest`],[[1648,1787,1888,1931,2035,2152,2220,2281,2363,2453,2517,2610,2681,2810],`rest w eh t i m ee t t uh t eh t rest`],[[3205,3300,3426,3502,3582,3640,3751,3830,3890,4001,4074,4247,4354,4451,4603],`rest i t m eh t t uh t oh r f ee t rest`]),L(`kitchen`,`della`,Ts.kitchen,7.86,[.28,.58,1.16,1.78,2.12,3.33,3.62,4.5,4.97,5.52,6.3,6.65,7.26],2.78,null,[[66,177,295,454,570,621,680,780,841,968,1031,1084,1142,1193,1250,1291,1352,1423,1695,1768,1822,1878,1929,2001,2111,2174,2377],`rest m i s ee s t uh r r ee m eh m m uh r s eh f uh r ee t ee t rest`],[[3110,3210,3313,3377,3484,3595,3659,3703,3758,3820,4027,4160,4256,4409,4528,4607,4723,4791,4840,4887,4964,5014,5084,5136,5191,5306,5502,5614,5810],`rest t ee s m oh r t ee t rest s ee s ah t ah oo r m uh t uh r s s oh t rest`],[[6100,6195,6314,6400,6530,6601,6710,6846,6921,7005,7081,7243,7300,7375,7582],`rest r i t t r oo t oo t uh eh t t rest`]),L(`open-window`,`della`,Ts[`open-window`],5.41,[.19,.42,.67,.95,1.28,2.53,2.84,3.12,3.65,4.06,4.52,4.86],2,null,[[61,187,301,378,441,510,636,718,802,850,908,958,1018,1100,1157,1286,1354,1416,1484,1692],`rest i s t ee t ee f t uh w ee t oh oo oh m uh t rest`],[[2424,2520,2585,2694,2806,2890,3001,3099,3200,3271,3488,3650,3739,3800,3867,3975,4072,4120,4187,4254,4301,4425,4492,4540,4595,4663,4763,4860,4940,5090],`rest ah t t ee r t i t s i ee r m i s ee s t uh r w ee s t uh m ah t rest`]),L(`our-door`,...ws.home[0],1.76,[.39,.9,1.22],null,null,[[92,204,290,380,472,531,604,731,880,976,1050,1210,1320,1500],`rest oo t eh m t t uh oh t t oh r rest`]),L(`notches`,...ws.home[1],3.69,[.14,.36,.91,1.38,1.74,2.52,2.92,3.26],.67,null,[[53,129,205,280,369,430,583],`t oo t uh eh r rest`],[[747,859,955,1060,1160,1220,1300,1370,1410,1500,1580,1660,1740,1820,1910,1990],`rest oh t t oh s t ee t uh m m ah r t s`],[[2060,2130,2230,2320,2420,2550,2640,2700,2820,2890,2960,3040,3100,3170,3250,3470],`w eh r oo f ah t uh m eh s r t ee oo rest`]),L(`boots`,...ws.home[2],4.78,[.34,.66,1.04,1.76,2.93,3.39,4.11],2.42,null,[[120,224,340,389,504,620,730,805,921,1e3,1110,1290,1380,1440,1490,1580,1660,1760,1920,2070],`rest t ah t t ah s t w uh t rest w uh s uh t ah i rest`],[[2790,2910,3020,3100,3180,3280,3410,3500,3590,3660,3720,3780,3860,3930,3980,4100,4170,4260,4430],`rest i w uh s t ah t ee t oh t oo r m oo t s rest`]),L(`first-morning`,...ws.mill[0],3,[.28,.56,.884,1.06,1.47,2.2,2.53],1.98,null,[[122,202,275,394,480,573,667,726,830,898,960,1040,1110,1180,1330,1470,1550,1630,1750],`rest t oo oo t oh w uh t i m ee s t m oh s t rest`],[[2090,2170,2250,2310,2400,2490,2590,2730],`rest ah oo t t eh r rest`]),L(`the-bells`,...ws.mill[1],1.25,[.29,.56],null,null,[[136,223,295,390,458,563,679,798,925],`rest t uh m m eh t s rest`]),L(`breakfast`,...ws.mill[2],2.978,[.12,.52,1.218,1.56,1.85,2.2,2.46],.95,null,[[26,91,173,255,381,499,568,619,680,749],`m uh r t t oh oo s t rest`],[[1070,1160,1230,1330,1380,1440,1490,1560,1630,1750,1830,1890,1980,2030,2080,2140,2190,2260,2330,2450,2520,2580,2700],`rest ee oo rest ah t w eh s r eh t uh t m r eh t f ah s t rest`]),L(`every-summer`,`mara`,Cs,6.89,[.34,1.05,2.83,3.1,3.91,4.29,5.78,6.32,6.54],1.68,null,[[92,187,269,404,483,615,690,784,846,925,1030,1160,1225,1370],`rest r oo oo m rest t eh r t ee ee t rest`],[[2570,2695,2760,2820,2930,3010,3090,3160,3250,3390],`rest t w oo oo t uh m s rest`],[[3740,3835,3906,3965,4020,4075,4170,4265,4330,4440,4490,4620],`rest eh f eh r ee s uh m uh r rest`],[[5530,5650,5730,5850,5970,6060,6140,6280,6340,6410,6530,6670,6800],`rest w uh t f oh r ee ee f oh oo rest`]),L(`whistles`,`della`,`Three whistles mean someone wants to come home. That boat came in empty, Mara.`,6.55,[.57,1.34,2.7,4.07,4.75,5.94],3.29,null,[[327,422,503,578,676,758,840,922,1041,1140,1247,1350,1490],`rest t r ee ee w eh s t s m ee s`],[[1625,1698,1810,1911,1981,2040,2130,2280,2337,2421,2490,2590,2730,2860,2990],`uh m uh t w ah s oo t uh m uh oh m rest`],[[3670,3750,3810,3890,3960,4055,4160,4290,4400,4470,4570,4690,4770,4830,4910,5020,5150],`rest t ah t m oh t t eh m ee eh m m t ee rest`],[[5670,5780,5910,6010,6100,6240],`rest m ah r uh rest`]),L(`ask-coat`,`mara`,`What did you find?`,1.5,[.45,1.03],null,null,[[268,377,451,525,583,651,745,862,990,1070,1165,1260],`rest w ah t ee t oo f i ee t rest`]),L(`coat`,`della`,`My sister’s coat, folded on the seat. Two swallows on the cuff. Why is your name stitched below them?`,9.1,[.62,1.19,2.17,2.9,4.22,4.65,5.42,6.7,7.36,8.29],1.68,[2.97,4.02,5.66,6.54],[[210,260,353,460,542,616,690,795,915,1040,1170,1320,1450],`rest m i ee s eh s r s t oh t rest`],[[2e3,2072,2160,2285,2365,2445,2513,2600,2670,2760,2870,3020,3175],`rest f oh t eh t oh t uh s ee t rest`],[[3990,4090,4210,4410,4510,4605,4710,4825,4930,5030,5130,5200,5290,5380,5520,5650],`rest t oo s w ah t oh s oh t uh t uh f rest`],[[6450,6560,6700,6795,6910,6980,7060,7140,7230,7350,7450,7610,7770,7900,8050,8130,8210,8310,8460,8540,8630,8780],`rest w i ee ee s oo r t eh m s ee s m ee t oh t uh m rest`]),L(`ask-birds`,`mara`,`Why the swallows?`,2.08,[.69,1.26,1.52],null,null,[[390,521,697,815,909,978,1071,1165,1285,1395,1506,1640,1810],`rest w i ee t uh s w ah t oh s rest`]),L(`birds`,`della`,`Yesterday my little girl walked straight past me. Today she saw those birds and ran to me. Linn sewed one for each of us.`,9.58,[.39,.79,1.53,2.45,3.15,4.15,4.67,5.25,5.87,7.34,7.86,8.75,9.12],3.48,[3.46,4.53,5.48,6.45],[[168,288,394,495,589,680,763,840,962,1040,1130,1220,1350,1460,1580,1710,1810,1920,2040],`rest ee eh s r t eh ee m i ee ee t uh r t w ah t`],[[2240,2350,2430,2540,2660,2780,2910,3030,3140,3250],`s r eh ee m ah s m ee rest`],[[3810,3920,3990,4070,4160,4250,4380,4470,4600,4700,4830,4920,5e3,5090,5220,5420,5550,5660,5740,5860,5990,6120,6210,6290,6420],`rest t oo t eh ee s ee s ah t oh s m r s ah t r ah t oo m ee rest`],[[7120,7250,7350,7480,7690,7840,7990,8160,8260,8360,8440,8540,8620,8740,8840,8940,9030,9100,9220,9350],`rest t ee t s oh t w uh t f oh r ee s uh f uh s rest`]),L(`ask-call`,`mara`,`How do we call her back?`,1.79,[.5,.9,1.31],null,null,[[308,466,547,610,675,720,780,840,905,995,1100,1190,1302,1415,1540],`rest ah w t oo w ee t oh t r m ah t rest`]),L(`route`,`della`,`Remy lost his mill key in the western orchard. And we need a light on the ridge. Ask Ves.`,7.53,[.39,.79,1.32,1.65,2.34,2.76,3.78,4.42,4.83,5.31,6.53,6.95],3.38,null,[[169,302,411,495,583,698,801,920,1070,1140,1220,1310,1390,1530,1650,1800,1890,2e3,2100,2160,2230,2320,2410,2500,2580,2710,2820,2930,3050,3190],`rest r eh m ee t ah s ee s m ee t t ee ee rest ee t uh w eh s r t oh s r t rest`],[[3620,3760,3850,4e3,4130,4350,4460,4550,4640,4710,4790,4870,4980,5090,5180,5310,5480,5670],`rest ah t w ee t ee t uh t i t oh t r ee s rest`],[[6350,6510,6640,6760,6850,6950,7090,7260],`rest ah s t f eh s rest`]),L(`ask-mask`,`mara`,`Who wore the gold mask?`,2.3,[.47,.8,1.26,1.67],null,null,[[198,305,459,611,746,827,915,1010,1100,1230,1350,1440,1510,1660,1780,1930,2060],`rest w oo w oh r t uh t oh t t m ah s t rest`]),L(`old-well`,`della`,`Linn. At our first dance she hid a note for me in the old well, north of the village. We’d whistle three times when there was a new one.`,10.26,[.49,1.98,2.25,2.63,3.5,3.8,4.46,4.8,5.43,5.97,7.46,7.91,8.29,9.34],1.28,null,[[217,340,468,594,840],`rest t ee t rest`],[[1560,1770,1860,1960,2030,2110,2200,2280,2390,2490,2610,2750,2840,2960],`rest ah t ah r f r s t t ah t s rest`],[[3110,3200,3300,3420,3520,3620,3700,3760,3850,3910,3990,4060,4130,4230,4310,4380,4470,4550,4660,4780,4880,5080],`rest s ee ee t uh t oh t f oh m ee ee t uh oh t w eh t rest`],[[5250,5320,5410,5490,5590,5660,5740,5820,5890,5950,6020,6110,6240,6460],`rest t oh t uh f t uh f ee t uh s rest`],[[6900,7040,7140,7220,7310,7400,7470,7560,7680,7800,7900,8020,8190,8320,8420,8560,8670,8760,8870,8950,9030,9100,9180,9240,9360,9460,9560,9670,9890],`rest w ee t w ee s t t r ee t i m s w eh t eh w uh s uh t oo w uh t rest`]),L(`after-dance`,`della`,`Linn wore it to the dance. Was the letter still there? Put it in the red box.`,6.37,[.67,.96,1.71,2.81,3.13,3.84,4.85,5.48,5.79],4.36,null,[[375,511,650,738,840,962,1040,1170,1260,1360,1440,1510,1580,1690,1840,1910,2160],`rest t ee t w oh r ee t oo t uh t ah t s rest`],[[2570,2710,2820,2880,2950,3010,3070,3140,3200,3260,3320,3400,3460,3510,3590,3700,3810,3890,4110],`rest w uh s t uh t eh t uh r s t ee t t eh r rest`],[[4580,4730,4870,4960,5020,5100,5160,5240,5310,5380,5460,5560,5650,5780,5910,6010,6210],`rest m oo t ee t ee t uh r eh t m ah t s rest`]),L(`red-box`,`della`,`Linn wore it to the dance. Was the letter still there? Put it in the red box. If I can remember her part, we can sing her home.`,10.15,[.67,.96,1.71,2.81,3.13,3.84,4.85,5.48,5.79,6.91,7.37,7.95,8.67,9.04,9.49],4.36,null,[[375,511,650,738,840,962,1040,1170,1260,1360,1440,1510,1580,1690,1840,1910,2160],`rest t ee t w oh r ee t oo t uh t ah t s rest`],[[2570,2710,2820,2880,2950,3010,3070,3140,3200,3260,3320,3400,3460,3510,3590,3700,3810,3890,4110],`rest w uh s t uh t eh t uh r s t ee t t eh r rest`],[[4580,4730,4870,4960,5020,5100,5160,5240,5310,5380,5460,5560,5650,5780,5910,6010,6210],`rest m oo t ee t ee t uh r eh t m ah t s rest`],[[6500,6690,6780,6930,7010,7090,7180,7280,7350,7440,7520,7600,7700,7800,7950,8040,8110,8300],`rest ee f i t ah r m eh m uh r r m ah r t rest`],[[8420,8560,8670,8740,8810,8890,8960,9030,9100,9200,9300,9480,9600,9820],`rest w ee t ah t s ee t uh r oh m rest`]),L(`dance`,`della`,`Linn. Nobody else at the dance could see past the beak. I knew it was her the minute she whistled.`,8.16,[.63,1.83,2.33,2.9,3.52,3.82,4.36,5.88,6.41,6.86,7.4],4.96,null,[[310,468,601,743,904],`rest t ee t rest`],[[1510,1710,1810,1930,2e3,2070,2140,2260,2330,2390,2480,2550,2630,2700,2770,2900,2990,3070,3170,3250,3330,3420,3530,3650,3770,3860,3980,4100,4170,4230,4340,4450,4630],`rest t oh m ah t ee eh t s ah t t uh t ah t s t oo t s ee m ah s t t uh m ee t rest`],[[5420,5600,5770,5890,6020,6080,6130,6210,6280,6360,6460,6550,6660,6740,6810,6880,6950,7e3,7070,7160,7260,7350,7410,7490,7590,7680,7890],`rest i t oo ee t w uh s uh r t uh m ee t uh t s ee w ee s t uh t rest`]),L(`mill-key`,`remy`,`The key! You found it. See that fan of thorns on the teeth? Twist it free.`,7.78,[.51,2.18,4.2,4.74,5.51,6.53,7.15],1.4,null,[[124,240,360,510,740,1030],`t uh t ee ee rest`],[[1551,1650,1810,1990,2140,2240,2310,2450,2540,2710],`rest r oo f ah oo t ee t rest`],[[3291,3390,3610,3720,3840,3950,4030,4170,4280,4360,4450,4530,4660,4810,4960,5080,5190,5310,5400,5520,5700,5950],`rest s ee t ah t f ah t uh f t oh r s oh t uh t ee t rest`],[[6191,6290,6410,6530,6600,6670,6760,6840,6930,7050,7180,7320,7540],`rest t w ee s t ee t f r ee ee rest`]),L(`roots`,`remy`,`The flock took my key. Look in the roots, just north of the wheel.`,6.03,[.44,.88,1.56,2.48,3.06,4.75,5.51],2.15,null,[[96,200,300,390,488,627,802,885,968,1070,1220,1340,1500,1710,1930],`t uh f t oh t t oo t m i t ee ee rest`],[[2211,2310,2480,2570,2650,2750,2840,2920,3020,3160,3300,3480],`rest t oo t ee t uh r oo t s rest`],[[3811,3910,4090,4220,4300,4630,4750,4960,5070,5150,5230,5310,5490,5620,5820],`rest s uh s t t oh t uh f t w ee t rest`]),L(`sluice`,`remy`,`The sluice is open. Follow the high path to Ves, then take the east road to the ferry.`,7.28,[.56,1.08,2.15,2.7,3.76,4.88,5.7,6.61],1.77,null,[[112,210,318,443,554,730,857,960,1060,1150,1230,1340,1560],`t uh s t oo s ee s oh m eh t rest`],[[1841,1940,2110,2220,2320,2450,2540,2650,2820,3020,3220,3410,3490,3590,3720,3900,4080],`rest f oh t oh t uh i m ah t t oo f eh s rest`],[[4331,4430,4580,4680,4860,4970,5110,5310,5440,5510,5590,5750,5910,6090,6190,6290,6380,6440,6520,6620,6700,6840,7050],`rest t eh t eh t uh ee s t r oh t rest t oo t uh f eh r ee rest`]),L(`lost-mill`,`remy`,`I lost the whole mill. If the voice you saved was worth it, go and find him.`,6.63,[.52,1,1.36,2.77,3.38,4.1,5.18,5.79],2.11,null,[[80,244,355,480,576,653,810,917,1030,1140,1220,1350,1490,1730],`ah i t oh s t uh w oh t m ee t rest`],[[2131,2230,2380,2500,2570,2650,2770,2890,2970,3110,3230,3380,3520,3660,3720,3830,3900,4e3,4130,4250,4360,4470,4630],`rest ee f t uh f oh ee s oo s eh f t w uh s w r t ee t rest`],[[4821,4920,5150,5350,5480,5620,5730,5910,6020,6130,6370],`rest t oh ah t f i t ee m rest`]),L(`ask-ivo`,`mara`,`What happens if I call Ivo?`,2.03,[.22,.44,1.07,1.53],null,null,[[90,213,310,415,495,585,680,745,808,880,988,1090,1210,1350,1460,1590,1700,1870],`w uh t ah m eh s ee f i t oh t ee f oh oo rest`]),L(`ask-flock`,`mara`,`What can stop the flock?`,1.87,[.26,.78,1.31],null,null,[[108,248,330,460,553,636,713,795,866,982,1050,1130,1230,1350,1450,1610],`w uh t ah t s t oh m t uh f t oh t rest`]),L(`surge`,`remy`,`The surge takes my mill. Two people singing together, though… I used to hear that down by the well.`,7.91,[.52,.92,1.59,2.7,3.42,4,4.43,5.54,6.54,7.24],2.37,null,[[100,220,348,511,658,795,913,1040,1160,1310,1430,1560,1700,1940],`t uh s r s t eh s m i m ee t rest`],[[2341,2440,2650,2790,2910,3e3,3100,3190,3290,3430,3510,3620,3750,3890,3990,4080,4160,4320,4430,4590,4850],`rest t oo m ee m uh t s ee t ee t uh eh t r t oh oo rest`],[[5121,5220,5500,5640,5730,5800,5950,6060,6170,6250,6350,6500,6610,6710,6870,6980,7060,7140,7240,7360,7560],`rest i oo s t oo ee r t ah t ah oo m i t uh w eh t rest`]),L(`home`,`remy`,`You saw what happened. That was my home, Mara.`,4.39,[.52,1.05,2.2,2.97,3.82],1.74,null,[[99,236,371,510,695,788,873,997,1090,1170,1280,1500],`r oo s oh w uh t ah m eh t rest`],[[1921,2020,2210,2300,2380,2450,2510,2570,2710,2810,2950,3050,3320,3520,3680,3790,3910,4120],`rest t ah t w uh s m i t oh m rest m ah r uh rest`]),L(`thorn-fan`,`remy`,`The Thorn fan. Wait until their wings spread.`,4.15,[.44,.92,1.98,2.88,3.52],1.65,null,[[62,185,319,439,526,660,757,920,1060,1320],`t uh t oh r t f ah t rest`],[[1651,1750,1910,2040,2180,2280,2390,2520,2620,2710,2790,2900,2980,3110,3320,3410,3530,3650,3860],`rest w eh t uh t ee t eh r w ee t s m r eh t rest`]),L(`trees`,`remy`,`Dash through the trees. They can’t turn as fast as you can.`,4.94,[.31,.72,1.21,2.6,2.91,3.48,4.23],2.04,null,[[95,285,402,572,663,742,923,993,1100,1230,1430,1670],`t ah s t r oo t uh r ee s rest`],[[1991,2090,2250,2420,2540,2710,2920,3060,3150,3220,3310,3470,3570,3640,3750,3810,3960,4110,4240,4370,4610],`rest t eh t ah t r t ah s f ah s t ah s oo t ah t rest`]),L(`take-crown`,`ves`,`You raised the light. The keeper saw you. Here, take my cinder crown.`,7.15,[.575,1.23,2.67,3.2,4.74,5.64,6.18,6.69],4.12,null,[[125,265,409,575,690,816,910,995,1090,1230,1370,1580],`r oo r eh s t t uh t i t rest`],[[2290,2410,2480,2550,2670,2800,2900,3050,3200,3390,3520,3770],`rest t uh t ee m r s oh r oo rest`],[[4400,4580,4740,4870,5060],`rest uh ee r rest`],[[5340,5490,5640,5730,5840,5960,6080,6180,6300,6400,6500,6560,6690,6790,6890,7060],`rest t eh t m i s ee t r t r ah oo t rest`]),L(`ask-keeper`,`mara`,`Who put the keeper there?`,1.66,[.277,.75,1.15],null,null,[[100,277,399,456,505,581,614,670,750,837,928,1040,1150,1240,1460],`r oo m oo t t uh t ee m r t eh r rest`]),L(`ask-lens`,`mara`,`What am I looking for?`,1.47,[.261,.642,1],null,null,[[104,261,353,413,501,568,642,692,762,807,894,1e3,1100,1300],`w uh ah m i t oo t ee t f oh r rest`]),L(`your-promise`,`ves`,`You did. Forty summers ago. You asked me to give you this crown if you came back. You asked me not to tell you why.`,9.86,[.552,1.9,2.32,2.82,3.98,5.49,6.56,7.83,8.43,9.43],1.28,null,[[100,275,433,552,670,894],`r oo t ee t rest`],[[1640,1790,1900,1980,2050,2120,2240,2320,2400,2490,2530,2610,2680,2820,3080],`rest f oh r t ee s uh m r s uh t oh rest`],[[3540,3690,3800,3980,4110,4270,4360,4430,4500,4570,4660,4730,4800,4920,5e3,5070,5130,5250,5350,5490,5570,5660,5780,5860,5980,6110,6210,6300,6430,6560,6700,6940],`rest r oo ah s t m ee t oo t ee f oo t ee s t r ah oo t ee f oo t eh m m ah t rest`],[[7370,7540,7650,7830,7940,8060,8140,8230,8350,8430,8500,8610,8700,8790,8900,9040,9190,9430,9580,9790],`rest r oo ah s t m ee t oh t oo t eh t oo w i ee rest`]),L(`northwest`,`ves`,`Northwest, above those broken arches, the light has gone out. Touch the lens. When the keeper wakes, keep moving. I will be here.`,11.02,[.399,2.18,2.52,3.69,4.16,5.25,5.76,7.81,8.44,8.82,10.5],6.54,null,[[30,99,190,276,399,489,556,752],`t oh t w eh s t rest`],[[1140,1270,1360,1490,1570,1690,1810,1910,2010,2090,2180,2250,2320,2390,2520,2610,2700,2810,2920,3080],`rest uh m ah f t oh s m r oh t eh t ah r s ee s rest`],[[3240,3370,3450,3550,3690,3790,3900,3980,4050,4160,4250,4350,4430,4510,4720],`rest t uh t i t ah s t oh t ah oo t rest`],[[5e3,5130,5250,5360,5480,5550,5650,5760,5850,5960,6170],`rest t uh s t uh t eh t s rest`],[[6770,6920,7020,7090,7190,7290,7390,7470,7570,7690,7810,7920,8020,8300,8440,8550,8700,8820,8890,8970,9050,9280],`rest w eh t uh t ee m r w eh t s t ee m m oo f ee t rest`],[[9670,9830,9930,10030,10110,10190,10270,10380,10500,10630,10850],`rest i w ee t m ee uh ee r rest`]),L(`one-note`,`ves`,`At the landing, you can let the water through or call the voice back. You only get one note.`,6.85,[.644,2.2,2.63,3.41,3.78,4.12,5.39,6.07,6.42],4.8,null,[[120,283,359,420,520,644,754,861,944,1110],`ah t t uh t ah t ee t rest`],[[1270,1380,1460,1540,1610,1670,1780,1860,1960,2020,2100,2200,2280,2350,2440,2520,2630,2850],`rest r oo t ah t eh t t uh w oh t r t r oo rest`],[[2990,3170,3250,3330,3410,3510,3610,3690,3780,3840,3910,4010,4120,4240,4490],`rest oh r t oh t uh f oh ee s m ah t rest`],[[5e3,5150,5260,5390,5500,5610,5700,5780,5860,5980,6070,6150,6310,6420,6530,6770],`rest r oo oh t ee t eh t w uh t t oh t rest`]),L(`glass-lens`,`ves`,`A glass lens in the broken arches. You’ll see the lake through it, even in fog.`,5.95,[.289,.702,1.72,2.01,3.84,5.46],2.8,null,[[35,118,289,449,586,702,786,926,1130],`uh t ah s t eh t s rest`],[[1190,1290,1350,1440,1490,1570,1630,1720,1790,1850,1900,2010,2100,2170,2270,2360,2540],`rest ee t t uh m r oh t eh t ah r s ee s rest`],[[2980,3120,3230,3340,3430,3510,3620,3670,3740,3840,3940,4060,4120,4200,4340,4410,4600],`rest r oo t s ee t uh t eh t t r oo ee t rest`],[[4700,4840,4930,5010,5070,5140,5210,5300,5460,5590,5820],`rest ee f eh t ee t f oh t rest`]),L(`buried-song`,`ves`,`There is another way. Look in the old well between the village and the ridge. Someone tried to bury a song.`,10.18,[.607,1.32,1.75,2.92,4,5.33,6.68,8.71,9.15,9.74],7.55,null,[[93,270,378,607,718,922],`t eh r ee s rest`],[[1040,1160,1200,1320,1430,1510,1580,1750,1970],`rest uh t uh t r w eh rest`],[[2660,2790,2920,3030,3190,3280,3380,3440,3600,3740,3860,4e3,4140,4390],`rest t oo t ee t t uh oh t w eh t rest`],[[4560,4710,4800,4870,4940,5010,5080,5170,5250,5330,5410,5490,5610,5840],`rest m ee t w ee t uh f ee t ee s rest`],[[6080,6240,6330,6440,6560,6680,6810,7010],`rest ah t uh r ee s rest`],[[7830,8e3,8130,8180,8270,8350,8420,8560,8710,8790,8940,9040,9150,9250,9320,9440,9550,9740,9860,10110],`rest s uh m w uh t r i t oo m eh r ee uh s oh t rest`]),L(`six-lights`,`ves`,`The signal went out as the boat touched shore. There are six more lights around this lake. Follow them.`,7.94,[.295,.89,1.53,2.31,4.41,5.09,6.2,7.2],3.4,null,[[36,126,209,295,376,459,525,588,680,750,890,963,1030,1140,1190,1250,1330,1410,1530,1620,1740,1820,1950,2020,2160,2310,2430,2700],`t uh s ee t uh t w eh t ah oo t ah s t uh m oh t t uh s t s oh r rest`],[[3570,3730,3860,3960,4080,4170,4300,4410,4510,4650,4780,4850,4980,5090,5190,5260,5460,5550,5640,5710,5780,5870,5930,6010,6090,6200,6310,6540],`rest t eh r ah r s ee s m oh r t i t s uh r ah oo t t ee s t eh t rest`],[[6950,7100,7200,7270,7350,7450,7520,7590,7830],`rest f oh t oh t eh m rest`]),L(`first-light`,`ves`,`The orchard gate, just northwest of the village. Listen for your husband in the fountain.`,6.33,[.429,.942,2.21,2.53,3.03,4.1,4.88,5.64],3.71,null,[[90,221,429,509,589,670,753,834,942,1050,1280],`t uh oh r s ah t t eh t rest`],[[1440,1600,1730,1810,1930,2100,2210,2290,2410,2530,2610,2670,2740,2800,2850,2900,2980,3030,3100,3190,3270,3490],`rest s uh s t t oh t w eh s t uh f t uh f ee t ee s rest`],[[3880,4040,4100,4180,4260,4310,4410,4490,4570,4660,4720,4880,4940,5010,5080,5180,5290,5350,5440,5520,5640,5700,5780,5870,5950,6180],`rest t ee s eh t f oh r oo r uh s m uh t ee t uh f ah oo t ee t rest`]),L(`afloat`,`sister`,`Your husband was keeping us afloat, Mara.`,2.77,[.34,1.04,1.77,2.24],2.01,null,[[53,119,197,329,422,481,579,663,753,825,888],`t oo r uh s m uh t w uh s`],[[943,1020,1100,1180,1240,1310,1390,1490,1580,1650,1770,1860,1950],`t ee m ee t uh s uh f t oh t rest`],[[2120,2240,2330,2410,2540],`m ah r uh rest`]),L(`ask-save`,`mara`,`Can we still save him?`,1.94,[.299,.887,1.27,1.534],null,null,[[130,206,299,375,470,572,711,795,887,986,1120,1270,1360,1460,1534,1590,1730],`rest t eh t w ee s t ee t s eh f t ee m rest`]),L(`old-channel`,`sister`,`Give the water somewhere else to go. Follow the old channel under the baths.`,7.67,[.14,.539,1.24,1.47,2.07,4.35,4.89,5.27,6.12,6.91],3.18,null,[[46,140,201,293,366,443,539,648,733,829,938,1020,1081,1150,1240,1320,1470,1530,1610,1760,1860,1960,2070,2270,2380],`t ee f t uh w ah t uh r s uh m w eh r eh t s t oo t oh oo rest`],[[4160,4230,4350,4430,4520,4620,4710,4890,4970,5050,5140,5270,5350,5420,5490,5640],`rest f ah t oh t uh oh t t s ah t uh t rest`],[[5950,6120,6200,6250,6340,6430,6620,6710,6780,6910,7040,7140,7310],`rest uh t t uh r t uh m ah t s rest`]),L(`tomorrow`,`ivo`,`“Mara, look at me. If you ring, I can come home. But the lake will follow. Let the bell fall silent and I can row on. Whatever you do, let tomorrow come.”`,11.15,[.27,.61,.94,1.81,2.37,2.93,3.91,4.41,5.83,6.14,6.49,7.63,7.91,8.74,9.12,10.05,10.46],4.94,null,[[106,175,270,352,429,528,609,688,769,816,877,966,1150],`rest m ah r uh t oo t ah t m ee rest`],[[1310,1390,1440,1510,1580,1690,1790,1900,2050],`rest i f ee oo r ee t rest`],[[2200,2310,2390,2460,2510,2590,2660,2730,2860,2950,3060,3190],`rest i t ah t t uh m uh oh m rest`],[[3520,3590,3640,3700,3760,3840,3910,4020,4100,4170,4230,4310,4380,4450,4550,4760],`m uh t t uh t eh t w i t f ah t oh rest`],[[5240,5360,5440,5510,5580,5650,5710,5790,5900,6030,6140,6230,6350,6460,6550,6620,6710,6840],`rest t eh t t uh m eh t f ah t s i t uh t rest`],[[6990,7060,7140,7220,7310,7390,7450,7510,7630,7790,7890,8050],`rest ah t i t ah t r oh ah t rest`],[[8380,8510,8600,8650,8710,8760,8810,8860,8930,9020,9110,9320],`rest w ah t eh f r ee oo t oo rest`],[[9510,9610,9680,9760,9830,9900,9970,10040,10120,10200,10330,10450,10540,10720],`rest t eh t t uh m oh r oh t uh m rest`]),L(`clock-cord`,`della`,`You rang our clock. When we were little, I’d pull the cord and Linn would sing the last note from the well. She left something for me there.`,12.04,[.53,1.16,2.97,3.34,4.56,5.1,6.04,6.76,7.84,8.74,10.28,11.55],2.24,null,[[90,167,254,403,539,672,808,947,1055,1150,1250,1460],`rest ee oo r ah t oh t t ah t rest`],[[2570,2665,2760,2890,2980,3100,3180,3280,3350,3440,3590,3710],`rest w eh w ee r uh t ee t uh rest`],[[4110,4220,4330,4430,4540,4660,4790,4890,5050,5170,5290,5440],`rest i t m oo t uh t oh r t rest`],[[5520,5650,5780,5920,6030,6160,6350,6440,6520,6630,6750,6850,6990,7170,7320,7430,7530,7740,7860,7950,8100],`rest ah t t ee t w oo t s ee t uh t ah s t t oh t rest`],[[8200,8300,8360,8420,8500,8590,8720,8870,9020],`f r uh m uh w eh t rest`],[[9840,9980,10060,10180,10280,10330,10420,10520,10600,10670,10740,10820,10930,11020,11130,11250,11355,11470,11570,11690,11850],`rest s ee t eh f t s uh m t ee t f oh m ee t eh r rest`]),L(`ask-book`,`mara`,`Who signed the guest book?`,2.14,[.34,.79,1.25,1.61],null,null,[[93,218,363,570,755,850,954,1050,1170,1250,1330,1400,1480,1595,1730,1890],`rest w oo s i t t uh t eh s t m oo t rest`]),L(`two-cups`,`della`,`You both did. Same room, same day. Every year I put out two cups, and every year I wash only one.`,9.89,[.46,.82,1.92,2.22,3.14,3.52,4.84,5.18,6.12,6.46,8.06,8.68,9.41],4.17,null,[[90,176,253,350,456,560,685,812,900,1080],`rest ee oo m oh t t ee t rest`],[[1700,1790,1910,2010,2130,2250,2390,2570],`rest s eh m r oo m rest`],[[2880,2990,3130,3240,3380,3520,3640,3780],`rest s eh m t eh ee rest`],[[4590,4710,4770,4850,4940,5120,5220,5400,5540,5630,5700,5780,5840,5950,6050,6150,6310,6440,6520,6610,6820],`rest eh f r ee eh r i m oo t ah oo t w oo t uh m s rest`],[[7210,7350,7460,7610,7690,7780,7870,8030,8170,8450,8570,8690,8780,8930,9030,9120,9290,9390,9490,9640],`rest ah t eh f r ee eh r i w ah s oh t ee w uh t rest`]),L(`already`,`della`,`You’ve been out there already. Did you hear my sister on the water?`,3.69,[.24,.59,1.17,1.92,2.26,2.52,3.16],1.55,null,[[87,186,242,302,379,461,521,582,644,724,778,871,948,1070,1160,1210,1300,1440],`rest ee oo f m ee t ah oo t eh r ah r eh t ee rest`],[[1650,1730,1790,1860,1960,2070,2170,2230,2320,2420,2500,2560,2610,2690,2810,2910,2990,3050,3150,3250,3330,3490],`rest t ee t oo ee r m i s ee s t r ah t uh w ah t r rest`]),L(`wet-letter`,`della`,`Two swallows, like the ones on that page. Put it in our red box. The paper has to dry before I can read it.`,8.06,[.22,.56,1.4,1.82,2.52,3.52,4.17,4.54,5.66,6.58,7.45],3.13,null,[[40,141,247,365,473,561,683,783,922,1100],`t w oo s w ah t oh s rest`],[[1240,1330,1415,1490,1580,1690,1790,1900,2010,2130,2220,2290,2350,2500,2600,2690,2850],`rest t i t uh w uh s ah t ah t m eh ee s rest`],[[3290,3410,3540,3590,3670,3790,3860,3970,4010,4110,4210,4290,4380,4530,4610,4730,4940],`rest m oo t ee ee t ah oo r eh t m ah t s rest`],[[5330,5430,5540,5660,5750,5840,6020,6110,6230,6360,6450,6570,6700,6770,6840,6910,6980,7050,7120,7200,7260,7340,7440,7510,7610,7690,7860],`rest uh m eh m r ah s oo t r i m ee f oh r i t ah t r ee t ee t rest`]),L(`both-birds`,`della`,`You heard both birds! Linn left me the missing note in her letter. We can sing it together now.`,6.51,[.16,.32,.64,1.04,2.12,2.49,3.12,3.4,3.95,4.89,5.18,5.58,6.08],1.79,null,[[40,145,314,406,525,648,762,895,1040,1180,1310,1480],`ee oo eh r m oh t m r t s rest`],[[1890,2010,2110,2200,2340,2420,2480,2550,2620,2690,2790,2870,2950,3040,3120,3230,3310,3400,3500,3610,3700,3800,3890,3970,4030,4130,4270],`rest t ee t t eh f t m ee uh m ee s ee t t oh t ee t r t eh t r rest`],[[4690,4770,4840,4900,4990,5060,5130,5210,5320,5400,5480,5560,5640,5750,5860,5990,6110,6260],`rest w ee t ah t s ee ee t uh t eh r t ah oo rest`]),L(`mill-creaks`,`della`,`I hear my sister every time the mill creaks. She’s still across the water. Go to the orchard. Make this bargain end.`,11.38,[.42,.65,1.17,1.99,2.45,2.9,3.38,4.92,5.34,5.96,6.55,7.7,8.29,9.66,10.27,10.77],4.12,null,[[220,398,555,631,723,810,921,1052,1150,1270,1390,1445,1590],`rest i t ee r m i s ee s t r rest`],[[1800,1910,1990,2060,2120,2230,2400,2550,2630,2700,2770,2870,3010,3140,3210,3390,3560,3770],`rest eh f r ee t i m t uh m ee t t r ee s rest`],[[4610,4740,4900,5040,5180,5350,5500,5680,5770,5830,5940,6090,6190,6260,6350,6530,6630,6750,6920],`rest s ee s t i t uh t r oh s t uh w ah t r rest`],[[7510,7630,7770,7860,7930,8e3,8050,8200,8350,8440,8540,8640,8810],`rest t oh t oo t uh oh r s uh t rest`],[[9370,9480,9610,9730,9820,9910,10030,10110,10270,10390,10470,10560,10640,10760,10940,11140],`rest m eh t t i s m ah r t uh t eh t rest`]),L(`window`,`della`,`You saw how close the swallows came. My sister’s still on the other side. I leave the window open so she can hear me.`,8.04,[.17,.43,.72,1.09,1.61,2.1,3.29,3.73,4.16,4.55,5.78,6.22,6.55,7.1,7.48,7.7],2.56,null,[[45,150,270,427,618,754,850,930,1070,1170,1240,1300,1390,1480,1610,1700,1800,1890,2050,2190,2370],`ee oo s ah ah oo t t oh s t uh s w ah t oh t eh m rest`],[[2920,3040,3150,3240,3310,3380,3440,3510,3590,3730,3840,3900,3980,4050,4130,4200,4290,4360,4530,4720,4950],`m i s ee s t r s t i t ah t uh uh t r s i t rest`],[[5430,5570,5670,5760,5870,5930,6e3,6070,6200,6270,6380,6520,6610,6700,6780,6860,6950,7040,7120,7180,7250,7340,7460,7540,7620,7720,7900],`rest i t ee f t uh w ee t oh oh m uh t s oh s ee t eh t ee r m ee rest`]),L(`ask-where`,`mara`,`Where do I go now?`,1.56,[.32,.63,.83,1.04],null,null,[[115,217,314,409,466,538,633,710,818,913,1040,1170,1360],`rest w eh r t oo i t oh t ah oo rest`]),L(`orchard-road`,`della`,`Follow the orchard road. The wedding clock is still ticking.`,4.52,[.24,.9,1.55,2.76,3.21,3.68,4.07],2.06,null,[[60,181,278,378,494,633,721,891,1020,1110,1190,1260,1340,1510,1660,1810],`rest f ah t oh t uh oh r s uh t r oh t rest`],[[2360,2480,2570,2650,2750,2820,2900,2990,3110,3220,3310,3400,3490,3580,3690,3780,3870,3970,4070,4180,4380],`rest t uh w eh t ee t t ah t ee s t i t ee t ee t rest`]),L(`no-voice`,`della`,`She’s home. She can’t speak. When I close my eyes I hear the tune she’s trying to sing.`,7.63,[.32,.69,2.21,2.71,3.77,4.12,4.86,5.41,5.9,6.68,7.19],1.49,null,[[60,172,319,410,483,676,881,1080],`rest s ee s uh oh m rest`],[[1850,1980,2090,2160,2250,2360,2450,2530,2700,2820,3020],`rest s ee t ah t s m ee t rest`],[[3460,3600,3700,3820,3910,4e3,4120,4220,4300,4450,4630,4800,5e3,5120,5280,5420,5520,5570,5660,5740,5930,6100,6220,6350,6430,6510,6590,6690,6770,6860,6980,7190,7340,7510],`rest w eh i t t oh s m i rest i s i uh ee r t uh t oo t s ee s t r i t oo s ee t rest`]),L(`pulls-cord`,`della`,`Linn can’t sing any more. Each morning she pulls that cord and the birds sing for her.`,6.02,[.36,.67,.99,1.49,2.49,2.79,3.48,4.04,4.88,5.25,5.71],1.89,null,[[90,212,350,490,579,700,801,896,1010,1090,1170,1240,1300,1440,1580,1750],`rest t ee t t ah t s ee t eh ee m oh r rest`],[[2270,2410,2530,2650,2780,2860,2950,3050,3160,3260,3400,3510,3590,3660,3760,3840,3920,4070,4210,4320,4440],`rest ee s m oh r t s ee m oo t s t ah t t oh r t rest`],[[4510,4590,4660,4740,4860,4980,5080,5210,5330,5400,5500,5590,5700,5880],`ah t uh m r t s ee t f oh uh r rest`]),L(`remembers`,`della`,`My sister remembers everything. She says your wedding clock is still ticking inside the orchard.`,8.28,[.5,.83,1.49,2.16,2.61,3.93,4.7,5.16,5.8,6.36,7.07,7.65],3.15,null,[[235,369,517,630,750,857,962,1063,1160,1270,1440,1530,1660,1790,1910],`rest m i s ee s t r ee m eh m r s rest`],[[2050,2160,2250,2370,2460,2650,2810,2960],`eh f r ee t ee t rest`],[[3400,3530,3650,3760,3910,4040,4180],`rest s ee s eh s rest`],[[4340,4460,4550,4610,4710,4790,4870,4960,5050,5190,5320,5420,5570,5690,5820,5950,6070],`ee oh r w eh t ee t t ah t ee s t i t rest`],[[6170,6270,6390,6540,6680,6810,6910,7080,7220,7320,7480,7620,7750,7870,7980,8160],`t ee t ee t ee s i t uh oh r s uh t rest`]),L(`laughing`,`della`,`We rang it together this morning. The birds were still singing when my sister started laughing.`,6.74,[.47,.71,1.23,1.92,3.16,3.8,4.14,4.98,5.55,6.06],2.52,null,[[237,373,491,586,714,807,894,968,1050,1140,1240,1320,1400,1510,1590,1660,1730,1880,1980,2080,2180,2270,2430],`rest w ee r ah t i t uh t eh t r t ee s m oh r t ee t rest`],[[2700,2850,2930,3010,3160,3300,3420,3520,3630,3700,3810,3890,3960,4090,4190,4300,4400,4520,4610,4700,4810,4930,5020,5110,5200,5320,5420,5480,5590,5670,5740,5810,5880,6060,6210,6360,6460,6610],`rest t uh m r t w r s t i t s ee t ee t w eh m i s ee s t r s t ah r t ee t ah f ee t rest`]),L(`note-late`,`della`,`You did. When Linn sang down at the shore, you joined in one note late. Just like your husband.`,9.25,[.36,.66,2.22,2.51,2.89,3.23,3.87,4.69,5.04,5.81,6.09,6.44,7.63,8.51],1.46,null,[[106,265,386,522,659,772,930],`rest ee oo t ee t rest`],[[1930,2060,2180,2280,2370,2510,2640,2720,2880,3e3,3100,3230,3320,3410,3500,3580,3690,3900,4070,4260],`rest w eh t t ee t s ah t t ah oo ah t uh s oh r rest`],[[4440,4550,4680,4820,5030,5180,5270,5350,5470,5580,5700,5800,5900,6070,6190,6270,6440,6590,6790],`rest ee oo s oh ee t ee t rest w uh t oh t t eh t rest`],[[7200,7340,7520,7640,7750,7900,8020,8120,8190,8270,8370,8470,8540,8660,8780,9010],`rest s uh s t t i t oo r uh s m uh t rest`])];function Ds(e,t,n,r,i){let a=Es.find(n=>n.actor===e&&n.caption===t);if(!a)return Bo(t,n,i,r);let o=t.endsWith(`?`);return{...a,start:n,question:o,mood:r??(o?`ask`:`plain`)}}var{smoothstep:Os,clamp:ks}=P;function As(e,t,n){let r=new $e({map:n.flax,blending:2,transparent:!0,depthWrite:!1}),i=new bt(new ke(1,6,4),r,87);i.name=`Three whistles`,i.position.copy(t),i.visible=!1,i.frustumCulled=!1,e.add(i);let a=new ae,o=new $t,s=[0,.49,1.27];return(e,n)=>{if(i.visible=e>=0&&e<3.41,i.visible){for(let r=0;r<i.count;r++){let c=r%3,l=r/87,u=ks((e-s[c]-.31*l)/(c===2?1.8:1.04),0,1),d=c*2.094+8*u,f=Math.sin(Math.PI*u),p=.031*(1-u)+.059*f;a.position.subVectors(n.position,t).multiplyScalar(u),a.position.x+=p*Math.cos(d)+.004*Math.sin(39*r)*f,a.position.z+=p*Math.sin(d),a.position.y+=.015+.072*u+.045*f,a.scale.setScalar(.0026*f**.42*(1-l*.71)),a.updateMatrix(),i.setMatrixAt(r,a.matrix),i.setColorAt(r,o.setRGB(.37,2.1,1.54).multiplyScalar(2.4-l))}i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0}}}function js(e,t,n){let r=t(`LinnShawl`),i=t(`SwallowMask`);e.add(r,i);let a=i.position.clone(),o=new N,s=new N,c=As(e,a,n),l={value:0};r.traverse(e=>{if(e.material?.name!==`LostSilk`)return;let t=e.material.clone();t.userData.shared=!1,e.material=t,t.onBeforeCompile=e=>{e.uniforms.lifted=l,e.uniforms.seat={value:a},e.uniforms.brocade={value:n.gilt},e.vertexShader=`uniform vec3 seat; varying vec3 fold;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        fold=position-seat;
      `),e.fragmentShader=`uniform float lifted; uniform sampler2D brocade; varying vec3 fold;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
          #include <map_fragment>
          // Project in bench space and continue the repeat down each tail.
          vec2 cloth=fold.xz;
          cloth.y+=sign(cloth.y)*max(0.,-fold.y);
          vec3 jacquard=texture2D(brocade,cloth*4.85).rgb;
          float lace=smoothstep(.405,.65,jacquard.g);
          diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.62,.85,.96),vec3(.48,.265,.079),lace*.42);
          vec2 beneath=(cloth-vec2(.01,lifted*.129))/vec2(.076,.124);
          float occlusion=exp(-dot(beneath,beneath)*1.13);
          diffuseColor.rgb*=1.-.88*occlusion*(1.-.88*lifted);
        `)}});let u=0,d=0,f,p,m;function h(){u=0,l.value=0,c(-1),i.position.copy(a),i.rotation.set(0,0,0)}return{get viewing(){return u!==0},select(t){r.visible=i.visible=u!==0||t.distanceToSquared(e.position)<576},get label(){return u===1?`Lift the mask`:`Set it down`},close:h,examine(e){h(),u=1,f=e.yaw,p=e.pitch,m=e.zoom},use(e){return u===2?(h(),!1):u===1&&(u=2,d=e,!0)},shoot(t,n,r,h,g){let _=ks(n.yaw-f,-.45,.45),v=ks(n.pitch-p,-.25,.25),y=t-d,b=u===2?g?1:Os(y,0,.96):0,x=g?0:b*.007*Math.sin(y*3.1);i.position.copy(a),i.position.y+=.133*b+x,i.position.z+=.156*b,i.rotation.set(.061*b,-.31*b,.42*b),l.value=b,c(u===2&&!g?y:-1,i),o.copy(a),o.y+=.036+.035*b,o.z+=.063*b,s.set(-.56+v,.83+v*.46,_-.05).normalize();let S=Math.max(.31+.126*b,(.384+.158*b)/r.aspect);return s.multiplyScalar(S*ks(n.zoom/m,.87,1.34)).add(o),h.position.set(-.14,.33,-.176).add(o).applyMatrix4(e.matrix),h.intensity=.22,o.applyMatrix4(e.matrix),r.position.copy(s.applyMatrix4(e.matrix)),r.lookAt(o),r.position.distanceTo(o)}}}function Ms(e){return!e.crossing.mask&&(e.crossing.mask=!0,e.sparks+=2,!0)}function Ns(e){let t=[],n=[],r=[],i=[],a=e?4:6,o=e?2:4,s=e?14:22;for(let e=0;e<s;e++){let c=e/s,l=e*2.39996323,u=.51*c+.33+.066*Math.sin(l*7),d=.91-.43*c+.044*Math.cos(l*4);for(let e=0;e<=a;e++){let s=e/a,f=.013+Math.sin(Math.PI*s**1.12)**.81*(.22+.109*c);for(let a=0;a<=o;a++){let p=a*2/o-1,m=u*s*(.79+.21*s)+.104*c,h=d*(1-(1-s)**1.6)+.126*p*p*Math.sin(s*Math.PI)-.267-.082*c,g=p*f,_=t.length/3;t.push(m*Math.cos(l)-g*Math.sin(l),h,m*Math.sin(l)+g*Math.cos(l)),n.push(.5+.47*p,.1+.8*s);let v=.115+.98*s**1.14+.143*p*p;r.push(v,v*(.48+.58*s),v*(.33+.65*s)),e&&a&&i.push(_-o-2,_-1,_,_-o-2,_,_-o-1)}}}let c=new oe;return c.setAttribute(`position`,new M(t,3)),c.setAttribute(`uv`,new M(n,2)),c.setAttribute(`color`,new M(r,3)),c.setIndex(i),c.computeVertexNormals(),c}function Ps(e){let t=e.clone();return t.vertexColors=!0,t.roughness=.49,t.normalScale.setScalar(.079),t.customProgramCacheKey=()=>`lily`,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      float p=vMapUv.x-.5;
      float veins=.5+.5*cos(94.*p-4.*vMapUv.y);
      diffuseColor.rgb*=1.24+.19*veins;
    `).replace(`#include <opaque_fragment>`,`
      outgoingLight+=diffuseColor.rgb*(.14+.165*abs(p));
      #include <opaque_fragment>`)},t}var Fs=[-13,-5,4.4,13.8,20.87],Is=Fs.slice(1).map((e,t)=>({z:(Fs[t]+e)/2,scale:(e-Fs[t])/9.4})),Ls=[-1.42,15.78],Rs=[-.4,-13.68],zs=[4.57,-13.81],Bs=[-8.47,-15.08],Vs=[8,7],Hs=[[-10,10,-1.62,18],[-4.71,10,-6.12,-1.62],[-10,-5.78,-11.68,-1.62],[-10,6.11,-16.13,-11.68]],Us=e=>Math.min(1,Math.max(0,e));function Ws(e,t){if(t<=-11.68)return 2.32+.51*Math.max(0,1-(e/5.78)**2);if(e<=-5.22&&t<-1.62)return .13+2.19*Us((-2-t)/8.64);let n=Us((Math.abs(e)-4.5)/.88),r=Us((t-9.82)/4.48);return 1.48*r+(.13*n-.147*(1-n))*(1-r)}function Gs(e,t){return Hs.some(([n,r,i,a])=>e>=n&&e<=r&&t>=i&&t<=a)}function Ks(e){if(Gs(e.x,e.z))return;let t=1/0,n,r;for(let[i,a,o,s]of Hs){let c=Math.max(i,Math.min(a,e.x)),l=Math.max(o,Math.min(s,e.z)),u=(c-e.x)**2+(l-e.z)**2;u<t&&(t=u,n=c,r=l)}e.x=n,e.z=r}var qs=.52;function Js(e){if(e<=0||e>=12)return{swing:0,relative:0};let t=e-qs;return{swing:.303*Math.sin(e*2.63)*Math.exp(-.51*e),relative:-.471*(t<0?Math.sin(Math.PI*.5*(e/qs)**2):Math.exp(-1.3*t)*(Math.cos(t*4.27)-.5*Math.sin(t*4.27)))}}function Ys(e,t){let n=(e/6+t*.5)%1,r=n<.127?.5+.5*Math.cos(Math.PI*n/.127):.5-.5*Math.cos(Math.PI*(n-.127)/.873);return{lift:r,angle:(t?-1:1)*(.78*r+e*Math.PI/216)}}var Xs=[[0,5.02,6.72,7.73,1.12],[1,-5.27,8.2,1.14,.91],[0,-2.6,10.95,10.77,1.14],[1,6.07,7.65,-7.38,.67]].map(([e,t,n,r,i])=>{let a=t+Math.sign(t)*i*1.39;return{i:e,x:t,y:n,z:r,s:i,wx:a,top:Math.min(n+2.42,5.24+Math.sqrt(11.62**2-(Math.abs(a)+3+.3)**2)-.35),low:Math.max(3.43,Ws(a,r-.8*i)+2.96)}}),Zs=(e,t,n)=>Math.min(n,Math.max(t,e)),Qs=(e,t,n)=>e+(t-e)*n,$s=[-.91,15.46],ec=4.62,tc=[[0,-4,14.46]],nc=.872,rc=.643,ic=1.12,ac=[0,-21.09],oc=[.84,-19.94],sc={file:`folded-corner`,duration:3.942,caption:`Mara · He folded the corner. He knew I’d lose my place.`};function cc(e,t,n,r){let i=.5-.5*Math.cos(Math.PI*Zs(e/sc.duration,0,1)),a=Math.max(1,.79/t);return r.set(ac[0]+.064*i,5.268,ac[1]+.072+.019*i),n.set(r.x+(.156-.072*i)*a,r.y+(.49-.194*i)*a,r.z+(.37-.176*i)*a),n.distanceTo(r)}function lc(e){let t=Zs((Math.abs(e)*16-1.81)/.84,0,1);return Qs(16.02,16.76,t*t*(3-2*t))}var uc=[[5.98,7.85],[-5.98,-1.85]],dc=[[-6.48,10.58],[7.12,2.95],[-6.47,-8.25]],fc=[[6.33,5.98],[8.95,-2.62],[2.67,-7.07],[6.85,-13.21],[10.23,12.76]];function pc(){let e=[],t=(t,n,r,i,a,o,s)=>e.push([`Aria`+t,n,r,i,a,o,s]);t(`Piano`,-7.45,-10.51,.413,1.37,1.22,2.77),t(`Chair`,-6.92,-9.41,.413+Math.PI,1.05,.46,1.34),t(`Harp`,7.54,1.37,-.31,1.31,.86,2.51),t(`Cello`,-7.27,11.38,.63,1.26,.37,1.84);for(let[e,n,r,i,a]of[[-8.27,11.82,1.89],[-8.23,3.54,1.61,!0,1],[-8.23,1.26,1.24,!0,1],[-8.23,-.83,1.43,!0],[-7.86,-3.12,.93,!0],[8.14,-1.7,-1.52,!0],[8.02,-4.04,-1.42,!0,-1],[6.55,-8.51,-.72,!0],[5.01,-10.29,-.51,!0,1],[4.13,-13.21,-.37],[-4.26,-14.31,.84,!0],[-2.81,-15.08,.61,!0],[6.61,11.83,-2.41],[8.47,12.42,-1.81,!0],[10.23,14.4,-2.41],[-10.46,11.44,1.39,!0]]){let o=Math.sin(r),s=Math.cos(r);t(`Chair`,e,n,r,1,.45,1.22),i&&t(`Score`,e+.94*o,n+.94*s,r+Math.PI,1,.31,1.4),a&&t(`Cello`,e+.782*s*a+.16*o,n-.782*o*a+.16*s,r-.12*a,.97,.3,1.49)}return e}var mc=[`cello`,`harp`,`piano`],hc=(e,t)=>[(e?1:-1)*(t?15.49:12),t?ec:0,t?-4.86:7.5],gc=(e,t)=>[(e?1:-1)*11.83,t*ec,5.74-9.76*t];function _c(e,t=15.59){return[t*Math.sin(e),-4-t*Math.cos(e)]}function vc(e,t,n){t.set(-2.41+1.93*e,2.92+.86*e,7.18-1.42*e),n.set(0,5.48-.65*e,-13.21)}function yc(e){let t=4.12-8.24*e+1.16*Math.sin(e*Math.PI*2),n=Math.atan2(8.24-2.32*Math.PI*Math.cos(e*Math.PI*2),9.7);return[t,7.85-9.7*e,n*(.43+.57*Math.sin(e*Math.PI)**6)]}function bc(e,t,n){let r=8.24-2.32*Math.PI*Math.cos(e*2*Math.PI),i=(9.7*Math.cos(t)+r*Math.sin(t))/18.32;return(n?-2:2)*Math.sqrt(Math.max(0,e*(1-e)))*i}function xc(e,t=!0){e.z=Math.min(18.64,e.z);let n=Math.hypot(e.x,Math.min(e.z- -4,0));n>13.53&&(e.x*=13.53/n,e.z<-4&&(e.z=-4+(e.z- -4)*13.53/n)),t&&Math.abs(e.x)<5.74&&Math.abs(e.z-3)<9.71&&(5.74-Math.abs(e.x)<9.71-Math.abs(e.z-3)?e.x=Math.sign(e.x||1)*5.74:e.z=3+Math.sign(e.z-3||1)*9.71)}function Sc(e,t){return Math.hypot(e,Math.min(t- -4,0))<=13.49&&t<=18.55&&(Math.abs(e)>=5.76||Math.abs(t-3)>=9.78)}function Cc(){let e=null,t={watch:!0,up:!1,berth:0,progress:0,get moving(){return!!e},get sailing(){return e?.kind===`boat`},get aboard(){return e?.kind===`boat`&&e.t>.18&&e.t<.82},get height(){return e?.y??(t.up?4.62:0)},get camera(){if(!e)return null;if(e.kind===`boat`){let[e,n]=yc(t.progress);return[e*.48+(t.berth?1.79:-1.79),2.14+Math.sin(Math.PI*t.progress)*1.28,n+(t.berth?-3.83:3.83)]}let[n,r,i]=gc(e.id,e.y/ec);return[n*.71,r+2.51,i+2.02]},limit(e){let t=Zs(Math.atan2(e.x,-4-e.z),-Math.PI/2+.033,Math.PI/2-.033),n=Zs(Math.hypot(e.x,e.z- -4),14.84,lc(t));[e.x,e.z]=_c(t,n)},path(e,t){let n=Math.atan2(e.x,-4-e.z),r=Math.atan2(t.x,-4-t.z),i=Math.max(1,Math.ceil(Math.abs(n-r)*32));return Array.from({length:Math.min(30,i)},(e,t)=>{let[a,o]=_c(Qs(n,r,(t+1)/i));return{x:a,z:o}})},enter(n,r){if(e)return;let i=[hc(n,!1)];for(let e=0;e<=28;e++)i.push(gc(n,e/28));i.push([(n?1:-1)*11.83,ec,-5.27],hc(n,!0)),t.up&&i.reverse(),e={kind:`stairs`,pts:i,id:n,y:t.height,i:0}},sail(n){if(e||t.up)return;let[r,i]=uc[t.berth],a=Math.hypot(n.x-r,n.z-i)/(3.2*6.92);e={kind:`boat`,x:n.x,z:n.z,y:0,t:-a,approach:a}},advance(n,r,i){if(e.kind===`boat`){let a=e.t=i?1:Math.min(1,e.t+r/6.92);if(a<0){let[r,i]=uc[t.berth],o=1+a/e.approach;return n.x=Qs(e.x,r,o),n.z=Qs(e.z,i,o),!1}let o=Zs((a-.18)/.64,0,1),s=(1-Math.cos(o*Math.PI))*.5;t.progress=t.berth?1-s:s;let[c,l]=yc(t.progress),[u,d]=uc[a<.5?t.berth:1-t.berth],f=Math.min(1,a/.18,(1-a)/.18);if(n.x=Qs(u,c,f),n.z=Qs(d,l,f),e.y=f*.008+.473*Math.sin(f*Math.PI),a<1)return!1;t.berth=1-t.berth}else{let a=i?1/0:r*3.82;for(;a>0&&e.i<e.pts.length;){let[t,r,i]=e.pts[e.i],o=Math.hypot(t-n.x,r-e.y,i-n.z),s=o?Math.min(1,a/o):1;n.x=Qs(n.x,t,s),n.z=Qs(n.z,i,s),e.y=Qs(e.y,r,s),s===1&&e.i++,a-=o}if(e.i<e.pts.length)return!1;t.up=!t.up}return e=null,!0}};return t}var wc;function Tc(e,t=null,n=null){let r=t===`library`?56:t?46:152,i=r*2+1,a=i*i,o=new Int32Array(a),s=new Uint8Array(a),c=(e,t)=>Math.round(e*2)+r+(Math.round(t*2)+r)*i,l=e=>(e%i-r)/2,u=e=>(Math.floor(e/i)-r)/2;if(!t&&wc)s.set(wc);else for(let e=0;e<a;e++){let n=l(e),r=u(e);t===`library`?Math.abs(n)<15.31&&r<=19.27&&r>=-26.19&&(r>=-17.58||Math.abs(n)<=6.53)&&(s[e]=2):t===`belfry`?Gs(n,r)&&(s[e]=2):t===`opera`?Sc(n,r)&&(s[e]=2):t?(t!==`gallery`||Math.abs(n)<=16&&(Math.abs(n)>=8.6||Math.abs(r)>=18.42))&&Math.abs(n)<17.8&&Math.abs(r)<21.35&&(s[e]=2):Xn(n,r)&&(s[e]=Rn(n,r)<1.9?2:3)}if(!t&&(wc??=s.slice(),n))for(let e=0;e<a;e++)n(l(e),u(e))&&(s[e]=2);for(let[t,n,r]of e){let e=Math.ceil((r+.56)*2);for(let a=-e;a<=e;a++)for(let o=-e;o<=e;o++){let e=c(t,n)+a*i+o;Math.hypot(l(e)-t,u(e)-n)<r+.51&&(s[e]=0)}}let d=[1,-1,i,-i,i+1,i-1,-i+1,-i-1];function f(e,t){let n=c(e,t);if(s[n])return n;let r=-1,a=1/0;for(let o=-6;o<=6;o++)for(let c=-6;c<=6;c++){let d=n+o+c*i,f=(l(d)-e)**2+(u(d)-t)**2;s[d]&&f<a&&(r=d,a=f)}return r}let p=new Int32Array(a),m=-1;function h(e){o.fill(0x7fffffff),p.fill(-1),o[e]=0;let t=[[e]];for(let e=0;e<t.length;e++)if(t[e]){for(let n of t[e])if(o[n]===e)for(let r of d){let a=n+r;if(!s[a])continue;let c=Math.abs(r)!==1&&Math.abs(r)!==i;if(c&&(!s[n+Math.sign(r)*i]||!s[a-Math.sign(r)*i]))continue;let l=e+s[a]*(c?4:3);o[a]<=l||(o[a]=l,p[a]=n,(t[l]??=[]).push(a))}}}return(e,t)=>{let n=f(t.x,t.z),r=f(e.x,e.z);if(n<0||r<0||(m!==n&&(m=n,h(n)),p[r]===-1&&n!==r))return[];let i=[];for(let e=0;e<30&&r!==n;e++)r=p[r],i.push({x:l(r),z:u(r)});return r===n&&i.push(t),i}}var Ec=6.57,Dc=.251,Oc=[[-5.67,7.54],[5.87,-11.2]],kc=[[-12.9,9,`The pressed snowdrop`,`“Mara, the snowdrops opened the morning we married. I’ve kept the first one here.”`],[12.9,-4,`The ferryman’s log`,`“The bell has taken another summer. Open the north vent. Count the blossoms when they reach the water.”`]],Ac=[0,-19.9],jc=(e,t)=>(e>0?0:Math.PI)+(t-40)*Dc;function Mc(e,t){let[n,r]=Oc[e],i=Math.sign(n);if(t<0)return[n-i*2.15,0,r+i*1.78];if(t>1)return[i*10.1,Ec,r];let a=jc(n,40*t);return[n+1.23*Math.cos(a),Ec*t,r+1.23*Math.sin(a)]}var Nc=[...kc.map(([e,t])=>[e,t,1.01]),[...Ac,.77]];function Pc(e,t){for(let[t,n,r]of Nc){let i=Math.hypot(e.x-t,e.z-n);i<r&&(e.x=t+(e.x-t)*r/(i||1),e.z=n+(e.z-n)*r/(i||1))}e.x=Math.max(-16,Math.min(16,e.x)),e.z=Math.max(-21,Math.min(21,e.z)),Math.abs(e.x)<8.6&&Math.abs(e.z)<18.42&&(Math.abs(t.x)>=8.6?e.x=Math.sign(t.x)*8.6:e.z=Math.sign(t.z)*18.42)}function Fc(e=()=>0){let t=Tc(Nc.map(([e,t,n])=>[e,t,n-.35]),`gallery`),n=null;function r(e,t){let[r,i]=Oc[n.id],a=Math.sign(r),o=Math.max(0,Math.min(1,n.y/Ec)),s=Math.max(0,Math.min(1,(a*(t.x-r)-1.23)/2.6))*o**12,c=2.56-1.24*o-.94*s,l=2.84+1.23*s;e.x=r+a*l*Math.cos(c),e.z=i+a*l*Math.sin(c),e.y+=.39+.32*o+.17*Math.sin(Math.PI*2*o)}function i(e){for(let[t,n]of Oc){let r=e.x-t,i=e.z-n,a=Math.hypot(r,i);a>=2.74||(e.x=t+2.74*(a?r/a:-Math.sign(t)),e.z=n+2.74*(a?i/a:0))}}let a={up:!1,get moving(){return!!n},get height(){return n?.y??(a.up?6.57:0)},get perch(){return n?r:a.up?null:i},get subject(){return n?.walker},get camera(){return n?.camera},path:t,enter(t,r){if(n)return;let i=a.up?Ec:e(r.x,r.z),o=[[r.x,i,r.z]],[s,c]=Oc[t],l=Math.sign(s),u=[l*8.74,Ec,c],d=[s-l*1.57,0,c+l*1.3];o.push(a.up?u:d);for(let e=0;e<=40;e++)o.push(Mc(t,a.up?1-e/40:e/40));let f=Mc(t,a.up?-1:2);a.up&&(f[1]=e(f[0],f[2])),o.push(a.up?d:u,f),n={id:t,points:o,i:1,y:i,walker:r,camera:null}},advance(e,t,r){let i=n,o=r?1/0:t*3.67;for(;o>0&&i.i<i.points.length;){let[t,n,r]=i.points[i.i],a=Math.hypot(t-e.x,n-i.y,r-e.z),s=a?Math.min(1,o/a):1;e.x+=(t-e.x)*s,e.z+=(r-e.z)*s,i.y+=(n-i.y)*s,o-=a,s===1&&i.i++}if(i.i===i.points.length)return a.up=!a.up,n=null,!0;let[s,c]=Oc[i.id],l=Math.sign(s),u=i.y/Ec;return i.camera=[s-l*(4.68-.56*u),i.y+1.92,c+l*(1.9-3.1*u)],!1}};return a}var{smoothstep:Ic,lerp:Lc}=P,[Rc,zc]=Ac,Bc=Ec+1.22,Vc=Math.PI*2,Hc=8.55;function Uc(e,t){return Math.min(7.82-Math.abs(e),16.28-Math.abs(t),Math.hypot(e-Oc[0][0],t-Oc[0][1])-2.084,Math.hypot(e-Oc[1][0],t-Oc[1][1])-2.084,Math.max(Math.abs(e-3.21)-1.68,Math.abs(t-5.04)-1.21),Math.max(Math.abs(e+2.73)-1.68,Math.abs(t-.08)-1.21))}function Wc(e,t){return-.163*Ic(Uc(e,t),0,.68)}function Gc({x:e,y:t,z:n}){return t<=.28&&Uc(e,n)>0}var Kc=[[0,`windlass`,0,.66],[.63,`release`,-.2,.48],[1.84,`hinges`,-.32,.38],[2.5,`chime`,-.16,.47],[4.71,`petal`,-.33,.58],[5.16,`petal`,.21,.86],[5.53,`petal`,-.13,.84],[5.94,`petal`,.38,.71],[6.24,`answer`,.04,.61],[6.68,`petal`,-.19,.52],[7.33,`petal`,.24,.63]],qc=17.43,Jc=-.024,Yc=Array.from({length:40},(e,t)=>{let n=t*2.39996323,r=Math.sqrt(t+.46)*.439,i=.96+.053*t,a=4.03+.54*Math.sin(t*1.392);return{a:n,release:i,duration:a,land:i+a,x0:-5.32+Math.cos(n)*1.46,z0:-6+1.7*Math.sin(n),x:.12+r*Math.cos(n),z:-5.23+r*Math.sin(n)*1.14}}),Xc=e=>e-.386*(1-Math.exp(-e/.386));function Zc(e,t,n){let{a:r,release:i,duration:a,land:o,x0:s,z0:c,x:l,z:u}=t,d=P.clamp(e-i,0,a),f=d/a,p=Xc(d)/Xc(a),m=Ic(d,0,.24)*(.097+.034*Math.cos(r*3.1)),h=Math.sin(f*Math.PI),g=Ic(f,0,.98),_=e-o,v=Ic(_,0,.52);n.position.set(Lc(s,l,g)+h*.64*Math.sin(d*2.47+r)+v*.049*Math.sin(r+_*.84),Lc(qc,Jc+m*.335,p)+v*.005*Math.sin(r+_*2.32),Lc(c,u,g)+h*.48*Math.cos(d*2.71+r)+v*.041*Math.cos(r-_*.76));let y=.54*(1-Ic(f,.83,1))+.08*v;n.rotation.set(y*Math.sin(r+e*2.01),r+d*1.97+.1*Math.sin(e*.48),y*Math.cos(r-e*1.36)),n.scale.setScalar(m),n.updateMatrix()}function Qc({put:e,group:t,cyl:n,brass:r,metal:i,wood:a,orb:o,box:s,tex:c,mobile:l}){let u=new Ht;u.position.set(Rc,Bc,zc+.155),t.add(u);let d=(e,t)=>new ft(e,t,l?6:9,l?40:80);e(n,i,Rc,Ec+.598,zc,.119,1.195,.119),e(n,r,Rc,Ec+.093,zc,.421,.186,.421);for(let[t,i,a]of[[.22,.236,.106],[.33,.16,.045],[.98,.145,.062],[1.04,.179,.048]])e(n,r,Rc,Ec+t,zc,i,a,i);e(n,i,Rc,Bc,zc,.177,.34,.177,0,0,Math.PI/2);for(let t=0;t<4;t++){let n=Vc*(t+.5)/4;e(s,i,Rc-.32*Math.sin(n),Bc+.32*Math.cos(n),zc-.045,.044,.436,.059,0,n)}e(d(.534,.045),i,Rc,Bc,zc),e(d(.564,.01),r,Rc,Bc,zc+.026);for(let t=0;t<40;t++){let n=Vc*t/40;e(s,r,Rc-.534*Math.sin(n),Bc+.534*Math.cos(n),zc+.043,.012,t%5?.033:.076,.015,0,n)}let f=new ae;function p(e,t,n){let r=new bt(e,t,n.length);r.castShadow=r.receiveShadow=!0,n.forEach(([e,t,n,i=1,a=i,o=i,s=0,c=0],l)=>{f.position.set(e,t,n),f.rotation.set(c,0,s),f.scale.set(i,a,o),f.updateMatrix(),r.setMatrixAt(l,f.matrix)}),u.add(r)}let m=(e,t,n,r,i)=>Array.from({length:8},(a,o)=>{let s=Vc*o/8;return[-Math.sin(s)*e,Math.cos(s)*e,t,n,r,i,s]}),h=new Yt({map:c.antique,normalMap:c[`antique-n`],color:0xffcc79,metalness:.61,roughness:.31}),g=a.clone();p(d(.418,.032),h,[[0,0,0]]),p(d(.372,.011),h,[[0,0,0]]),p(d(.105,.014),h,m(.24,0,.57,1.25,1)),p(n,g,[[0,.418,.147,.031,.237,.031,0,Math.PI/2]]),p(n,h,[[0,0,.017,.127,.148,.127,0,Math.PI/2],...m(.253,0,.013,.343,.013)]),p(o,h,[[0,.418,.274,.039],[0,.418,.042,.042],...m(.417,0,.046,.039,.037),...m(.103,.091,.012,.012,.012)]),p(o,i,[[0,0,.079,.086,.086,.052]]);let _=new Ce(0xffda86,0,1.71);return _.position.set(Rc-.46,Bc+.462,zc+.748),t.add(_),e=>{u.rotation.z=-Vc*.84*Ic(e,.02,1.45),_.intensity=1.374*(1-Ic(e,1.37,2.4))}}function $c(e){let{group:t,lily:n,petal:r,shutter:i}=e,a=Qc(e),o=Ps(r);o.emissive.set(0xf09b38),o.emissiveIntensity=.062;let s=new bt(n,o,Yc.length);s.name=`Forty summers`,s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0;for(let e=0;e<s.count;e++)s.setColorAt(e,new $t(e%2?0xffbe53:0xffe98a));t.add(s);let c=new ae,l,u=0,d=t.userData.vent={value:0},f=t.userData.summers={count:{value:0},drops:{value:Array.from({length:20},()=>new N)}};return(e,t,n,r)=>{if(s.visible=n,!n)return;l??=t?e-Hc-2:e;let o=e-l;for(t&&(u=Kc.length);u<Kc.length&&o>=Kc[u][0];){let[,e,t,n]=Kc[u++];r?.(e,t,n)}let p=0;a(o),d.value=Ic(o,.46,1.91),i.rotation.z=-1.24*d.value;for(let[e,t]of Yc.entries()){Zc(o,t,c),s.setMatrixAt(e,c.matrix);let n=o-t.land;n>=0&&n<.84&&p<f.drops.value.length&&f.drops.value[p++].set(t.x,t.z,n)}f.count.value=p,s.instanceMatrix.needsUpdate=!0}}function el(e,t,n){if(e<1.37)t.set(Rc+.64-e*.25,Bc+.11+e*.15,zc+1.26),n.set(Rc,Bc+.047,zc+.15);else if(e<3.41){let r=e-1.37;t.set(-.42-r*.53,10.34,-13.21),n.set(-5.4,17.73-r*1.52,-5.98)}else if(e<5.34){let r=e-3.41;t.set(2.1-.63*r,5.11-1.53*r,1.84),n.set(-3.31+r*1.18,10.01-r*4.48,-5.7)}else{let r=e-5.34;t.set(2.71-.69*r,.37+.091*r,-1.12-.63*r),n.set(.05,.46,-5.08)}}var tl=[[`petals`,5.01,`He tucked one behind my ear. I kept finding petals in my hair.`],[`rain`,4.42,`I thought it was rain. He was throwing pebbles at the glass.`],[`tiles`,5.5,`We danced here barefoot. I can still feel the cold tiles.`],[`wedding`,5.37,`Our wedding snowdrops. Ivo pressed one in his log upstairs.`],[`wheel`,2.85,`He left the wheel on the north bridge for me.`],[`forty`,4.63,`Forty summers, Ivo. I remember every one.`]].map(([e,t,n])=>({file:`garden-`+e,duration:t,caption:`Mara · `+n})),nl=e=>tl[e.vent?5:e.records===3?4:3],rl=[{x:-2.95,z:11.92,offset:.312,depth:.041},{x:3.42,z:11.31,offset:-.303,depth:-.514}];function il(e,t,n,r){let{x:i,z:a,offset:o,depth:s}=e,c=Math.sign(i);return r.set(i+o,1.27,a+s),n.copy(r),n.x-=c*(.57-.076*t),n.z+=.21-.11*t,n.y+=.057+.026*t,n.distanceTo(r)}function al({put:e,prefab:t,shadow:n,blocks:r,mapped:i,box:a,cyl:o,orb:s,brass:c,metal:l,wood:u,green:d,leaf:f,mobile:p,lily:m,petal:h,cluster:g,greens:_}){let v=i(`old_sandstone_02`,0xc6b990),y=i(`mossy_cobblestone`,9016191),b=i(`flax`,0xffe6c6),x=i(`brown_leather`,9452582),S=i(`marble_mosaic_tiles`,7781822);S.roughness=.24;let C=i(`flax`,7509823),w=h.clone();w.emissive.set(3156765);let T=i(`antique`,9950414);T.normalScale.setScalar(.024),T.roughnessMap=null,T.roughness=.108,T.metalness=.29,T.transparent=!0,T.depthWrite=!1,T.customProgramCacheKey=()=>`bell-jar`,T.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      outgoingLight+=vec3(.39,.55,.49)*edge;
      diffuseColor.a=clamp(.068+.77*edge+dot(outgoingLight,vec3(.12,.22,.07)),0.,.95);
      #include <opaque_fragment>`)};let E=e=>new ct(e.map(([e,t])=>new Wt(e,t)),p?14:28),D=E([[.206,0],[.212,.013],[.189,.028],[.187,.356],[.181,.419],[.152,.472],[.118,.506],[.062,.528],[.024,.535],[.019,.553],[.034,.57],[.027,.597],[0,.609]]),O=E([[0,0],[.242,0],[.248,.021],[.231,.043],[.223,.048],[0,.048]]),k=E([[0,0],[.139,0],[.146,.035],[.177,.179],[.197,.18],[.194,.211],[0,.211]]),A=new Se(1.13,.97,2.77),j=new Se(1.36,.137,2.98);Qt(A,1.08),Qt(j,.95);let ee=new Dt(new ve([[0,0,0],[.01,.16,0],[.054,.302,.018],[.103,.318,.03],[.123,.281,.03]].map(e=>new N(...e))),p?8:16,.005,5);function te(t,n,r,i,a){e(ee,C,t,n,r,i,i,i,a);let o=t+i*(.123*Math.cos(a)+.03*Math.sin(a)),c=r+i*(.03*Math.cos(a)-.123*Math.sin(a));e(s,C,o,n+i*.279,c,.014*i,.018*i,.014*i);for(let l=0;l<3;l++){let u=l*2.0944+a;e(s,w,o+.021*i*Math.cos(u),n+.237*i,c-.021*i*Math.sin(u),.012*i,.04*i,.022*i,u,.424),e(f,d,t+.041*i*Math.cos(u),n+.074*i,r-.041*i*Math.sin(u),.206*i,.062*i,.062*i,u,1.07)}}function ne(t,n,r){let i=1.04;e(O,u,t,i,n,r),e(o,c,t,i+r*.031,n,.241*r,.009*r,.241*r),e(o,y,t,i+r*.056,n,.174*r,.02*r,.174*r);for(let e=0;e<5;e++)te(t,i+.061*r,n,r*(.73+.27*Math.cos(4*e)),1.257*e);e(D,T,t,i+r*.048,n,r,r,r,0,0,0,0xffffff,!1)}function re(t,n,r,i,o){for(let s of[.006,.067])e(a,x,t,i+s,n,.424,.012,.327,r,0,0,o);e(a,b,t,i+.037,n,.412,.048,.314,r);for(let o of[-.14,.14])e(a,c,t+o*Math.sin(r),i+.074,n+o*Math.cos(r),.39,.002,.003,r);e(s,c,t,i+.073,n,.037,.003,.037);for(let o of[-.141,.141])e(a,c,t+.211*Math.cos(r)+o*Math.sin(r),i+.037,n-.211*Math.sin(r)+o*Math.cos(r),.019,.086,.032,r)}for(let{x:i,z:o,offset:u,depth:p}of rl){let h=Math.sign(i);e(A,v,i,.411,o),e(j,v,i,.971,o),e(j,y,i,.071,o,.97,1,.98),e(a,c,i,.874,o,1.155,.052,2.81),n(i,o,2.38,4.23);for(let t of[-.946,0,.946])r.push([i,o+t,.746,1.53]),e(a,y,i-.575*h,.491,o+t,.062,.61,.759),e(s,l,i-.606*h,.49,o+t,.059,.188,.18),e(s,c,i-.635*h,.49,o+t,.047,.124,.119);let x=i+h*.037;e(k,S,x,1.04,o-1.11,1.34),g(x,1.369,o-1.11,.316,.172,.31,94,_);for(let t=0;t<5;t++){let n=t*2.4;e(m,w,x+.212*Math.sin(n),1.481+.062*Math.cos(3*n),o-1.11+.17*Math.cos(n),.092,.1,.092,n,-.23,-.33,0xffbfd1)}h>0?(ne(i+u,o+p,.88),ne(i+.18,o-.142,1.41),t(`Globe`,i-.307,1.04+.265,o+.393,0,.53)):(ne(i+u,o+p,1.12),t(`Lamp`,i-.232,1.04,o-.463,0,.634));for(let e=0;e<(h>0?2:5);e++)re(i-.189*h,o+.871,e*.053*h,1.04+e*.074,e%2?0xa9d7bd:0xffe994);for(let t=0;t<3;t++){let n=i+.34*h;e(a,b,n,1.042+t*.003,o+.827,.372,.004,.731,t*.046),e(f,d,n,1.06,o+.591+t*.221,.19,.042,.149,t)}}}var ol=(e,t,n)=>new N(e,t,n),sl=P.smoothstep;function cl(e,t,n,r,i,a=1,o){let s=r.clone().sub(e.position),c=t.position.length(),l=n.length(),u=P.clamp(s.length(),Math.abs(c-l)+1e-4,c+l-1e-5);s.normalize();let d=(c*c-l*l+u*u)/(2*u),f=i.addScaledVector(s,-i.dot(s)).setLength(Math.sqrt(Math.max(0,c*c-d*d))).addScaledVector(s,d),p=(e,t)=>new ye().setFromUnitVectors(e.clone().normalize(),t.normalize()),m=p(t.position,f.clone());e.quaternion.slerp(m,a);let h=s.multiplyScalar(u).sub(f).normalize(),g=p(n,h);if(o){let e=(e,t)=>t.clone().cross(e).normalize(),t=(t,n)=>{let r=t.clone().normalize(),i=e(r,n);return new ye().setFromRotationMatrix(new qt().makeBasis(r.clone().cross(i),r,i))};g.copy(t(h,o)).multiply(t(n,ol(1,0,0)).invert())}t.quaternion.slerp(m.invert().multiply(g),a)}var ll={remy:{"mill-key":[1.98,2.88,5.65,6.52,.11,.015,.384],roots:[1.72,2.61,4.58,5.86,.39,.044,.476],flour:[1.44,2.39,3.98,5.11,.162,-.05,.48],"right-key":[.06,.64,1.76,2.51,.045,.107,.232]},sister:{afloat:[.07,.69,1.82,2.69,.062,.105,.23],"old-channel":[3.73,4.58,6.51,7.53,.39,-.089,.386]}};function ul(e,t){let n=ll[t];if(!n)return;let r=e.getObjectByName(`LeftArm`),i=e.getObjectByName(`LeftForeArm`),a=r.quaternion.clone(),o=i.quaternion.clone(),s=t===`sister`?ol(.076,-.277,.026):ol(.084,-.307,.057);return{reset(){r.quaternion.copy(a),i.quaternion.copy(o)},play(e,t,c,l,u){a.copy(r.quaternion),o.copy(i.quaternion);let d=n[t?.file];if(!d||u)return;let[f,p,m,h,g,_,v]=d,y=e-t.start,b=sl(y,f,p)*(1-sl(y,m,h));if(!b)return;let x=Math.sin((y-p)*3.1);cl(r,i,s,ol(g,_+.014*x,v+.017*x),ol(.78,-1,-.38),b)}}}function dl(e,t){let n=t?260:580,r=t?70:150,i=matchMedia(`(prefers-reduced-motion: reduce)`),a=new Float32Array((n+r)*3),o=new Float32Array((n+r)*3);for(let e=0;e<n;e++)a.set([(Math.random()-.5)*36,Math.random()*9,(Math.random()-.5)*44],e*3),o.set([1,.66+.3*Math.random(),.29+.48*Math.random()],e*3);for(let e=0;e<r;e++)a.set([5*Math.sin(e*17),3.29+1.6*Math.cos(e*9.34),33+5*Math.sin(e*2.7)],(n+e)*3),o.set([.81,.59,.22],(n+e)*3);let s=new oe;s.setAttribute(`position`,new Ee(a,3)),s.setAttribute(`color`,new Ee(o,3));let c=new De(s,new _e({uniforms:{time:{value:0}},transparent:!0,vertexColors:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float time;
      varying vec3 tint;
      void main(){
        float phase=position.x*11.+position.z*7.;
        vec3 p=position+vec3(.18*sin(phase+time),.36*cos(phase+time*.66),.12*sin(phase+time*.5));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(34./-mv.z,1.,9.);
        tint=color*(.47+.46*sin(time*1.35+phase))*smoothstep(.65,2.4,-mv.z);
      }`,fragmentShader:`
      varying vec3 tint;
      void main(){float k=1.-length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint,pow(max(k,0.),1.8));}
    `}));return e.add(c),(e,t)=>{fl.value=e,s.setDrawRange(0,t===6?n+r:n),c.visible=!i.matches,c.material.uniforms.time.value=e}}var fl={value:0};function pl(e,t){let n={grass:`float weight=smoothstep(.0,.21,position.y);
      transformed.x+=.019*gust*weight;`,meadow:`float weight=smoothstep(.0,.65,position.y);
      transformed.x+=.046*gust*weight;
      transformed.z+=.029*weight*sin(breeze*1.37+phase);`,leaflet:`float weight=flutter;
      transformed.x+=.0012*gust*weight;
      transformed.y+=.0017*weight*sin(breeze*2.7+phase*3.);`,spray:`float weight=smoothstep(.03,.46,mod(uv.y,.5));
      transformed.x+=.0023*gust*weight;
      transformed.y+=.0015*weight*sin(breeze*3.+phase*2.);`,briar:`float weight=smoothstep(-.28,.94,position.y);
      transformed.x+=.028*gust*weight;
      transformed.z+=.02*weight*sin(breeze*1.91+phase);`,foliage:`float weight=.16+.18*abs(position.x)+.14*abs(position.z);
      transformed.x+=.083*gust*weight;
      transformed.y+=.043*weight*sin(breeze*4.+phase*2.);`,linen:`float weight=pow(max(0.,.964-position.y),2.);
      transformed.z+=.044*weight*gust;
      transformed.y+=.009*weight*abs(gust);`,curtain:`float weight=1.-smoothstep(.2,1.39,position.y);
      transformed.z+=.047*weight*gust;
      transformed.x+=.022*weight*gust;`}[t];return e.customProgramCacheKey=()=>t,e.onBeforeCompile=e=>{(t===`spray`||t===`leaflet`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`
      #include <alphatest_fragment>
      if(length(vViewPosition)<.72) discard;
    `)),t===`leaflet`&&(e.vertexShader=`attribute float flutter;
`+e.vertexShader),e.uniforms.breeze=fl,e.vertexShader=`uniform float breeze;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec3 anchor=instanceMatrix[3].xyz;
      float phase=dot(anchor,vec3(.69,.86,.54))+position.x*2.31;
      float gust=.71*sin(phase+breeze*1.78)+.29*sin(phase*.47+breeze*3.13);
      ${n}
    `)},e}var ml=.052,hl=.182,gl=new N(21,22,-16),_l=gl.clone().normalize(),vl=new N(0,1,0).cross(_l).normalize(),yl=_l.clone().cross(vl);function bl(e,t){let{camera:n,mapSize:r}=e.shadow,i=(n.right-n.left)/(n.zoom*r.x),a=(n.top-n.bottom)/(n.zoom*r.y);e.target.position.copy(vl).multiplyScalar(Math.round(t.dot(vl)/i)*i).addScaledVector(yl,Math.round(t.dot(yl)/a)*a).addScaledVector(_l,Math.round(t.dot(_l)*8)/8),e.position.copy(e.target.position).add(gl)}function xl(e,t,n,r=1/0){let{sky:i,clouds:a,skyline:o}=t;if(o?.image?.width>r){let e=document.createElement(`canvas`);e.width=r,e.height=1,e.getContext(`2d`).drawImage(o.image,0,0,r,1),o.image=e,o.needsUpdate=!0}let s=new F(new ke(130,56,28),new _e({side:1,depthWrite:!1,uniforms:{court:{value:!1},belfry:{value:!1},archive:{value:!1},panorama:{value:i},lunar:{value:null},clouds:{value:a},skyline:{value:o},solar:{value:new N},sunUV:{value:new Wt},breeze:n?.matches?{value:0}:fl,haze:{value:new $t},power:{value:1}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
      }`,fragmentShader:`
      uniform sampler2D panorama,clouds,skyline,lunar;
      uniform vec3 solar;
      uniform vec2 sunUV;
      uniform float breeze;
      uniform vec3 haze;
      uniform float power;
      uniform bool court,archive,belfry;
      varying vec3 ray;
      // atan jumps by a turn on the west meridian. Keep derivatives local
      // there or the GPU selects the coarsest mip along one bright column.
      vec3 wrapped(sampler2D map,vec2 uv){
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        dx.x-=floor(dx.x+.5);
        dy.x-=floor(dy.x+.5);
        return textureGrad(map,uv,dx,dy).rgb;
      }
      vec3 daylight(vec3 dir){
        // Wind aloft tapers out at the sun. The disc, specular highlights
        // and light shafts therefore stay on the same axis even in a mirror.
        float d=distance(dir,solar);
        float wind=.085*sin(.021*breeze)*max(0.,dir.y)*smoothstep(.035,.31,d);
        vec3 q=normalize(dir+vec3(wind,0.,.39*wind));
        float a=max(0.,asin(q.y)*.63661977);
        float lat=a<sunUV.y?.532053*a/sunUV.y:1.-.467947*(1.-a)/(1.-sunUV.y);
        vec2 uv=vec2(atan(q.z,q.x)*.15915494+sunUV.x,lat);
        vec3 rgb=wrapped(clouds,uv);
        vec3 sky=5.*rgb*rgb*rgb;
        float core=1.-smoothstep(.0037,.0056,d);
        return sky+vec3(1.,.845,.623)*(8.*core+.39*exp(-19.*d));
      }
      void main(){
        vec3 dir=normalize(ray);
        float h=dir.y;
        vec2 st=vec2(atan(dir.z,dir.x)*.15915494+.752,
                     max(.539,.547+asin(h)*.34431));
        if(court){
          st.y=.548+.227*max(asin(h),0.)-.009*(1.-exp(min(0.,h)*14.));
        }
        if(belfry){
          st.x+=.276;
          st.y=.539+.243*asin(h);
        }
        if(archive){
          st.x-=.167;
          st.y=max(.538,.55+asin(h)*.31831);
        }
        vec3 light;
        float mist=.078+.78*exp(-max(h,0.)*12.);
        if(archive||court)mist*=.36;
        if(belfry){
          // A separate bank of high cirrus passes in front of the disk.
          // Keep the mountain silhouette fixed when the light or air moves.
          float ridge=1.-(494.+255.*texture2D(skyline,vec2(st.x,.5)).r)/1536.;
          float edge=max(.0006,.65*fwidth(st.y-ridge));
          vec3 slope=wrapped(panorama,vec2(st.x,min(st.y,ridge-.0007)));
          float l=dot(slope,vec3(.28,.61,.11));
          vec3 stone=power*(l*vec3(.39,.89,1.56)+.1*slope);
          vec2 pos=(vec2(atan(dir.x,-dir.z),asin(h))-vec2(${ml},${hl}))/.046;
          float d=length(pos);
          vec2 cloudUV=vec2(st.x-.552+.012*sin(.025*breeze),.042+.91*max(0.,asin(h)));
          vec3 cloud=wrapped(clouds,cloudUV);
          float vapour=smoothstep(.372,.632,cloud.r);
          vec3 night=mix(vec3(.123,.244,.446),vec3(.008,.028,.106),smoothstep(.0,.56,h));
          night+=vec3(.142,.179,.242)*vapour;
          night+=vec3(.64,.586,.519)*exp(-1.22*d);
          // The same disk is seen in the water. Use a derivative-width limb
          // so its outline stays smooth at the reduced reflection resolution.
          float aa=clamp(fwidth(d),.004,.095);
          float albedo=texture2D(lunar,clamp(.5+.5*pos,.002,.998)).r;
          vec3 disc=vec3(1.,.823,.687)*(.39+1.93*albedo)*(1.-.21*min(1.,d*d));
          night=mix(night,disc,(1.-smoothstep(1.-aa,1.+aa,d))*(1.-.48*vapour));
          light=mix(stone,night,smoothstep(-edge,edge,st.y-ridge));
          mist=.071+.287*exp(-max(h,0.)*14.);
        }else{
          float ridge=1.-(494.+255.*texture2D(skyline,vec2(st.x,.5)).r)/1536.;
          float edge=max(.0006,.65*fwidth(st.y-ridge));
          vec3 rock=wrapped(panorama,vec2(st.x,min(st.y,ridge-.001)));
          light=power*mix(rock,daylight(dir),smoothstep(-edge,edge,st.y-ridge));
          // Above the lake the view can dip below the photographed ridge.
          // Let distant foothills fade into the haze before the panorama ends.
          if(court){
            float valley=smoothstep(-.105,.046,h);
            light=mix(haze*vec3(.67,.75,.81),light,valley);
          }
        }
        gl_FragColor=vec4(mix(light,haze,mist),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return s.frustumCulled=!1,s.renderOrder=10,e.add(s),(n,r)=>{let{solar:i,sunUV:a}=s.material.uniforms,o=i.value.subVectors(r.position,r.target.position).normalize();a.value.set(.595157-Math.atan2(o.z,o.x)/(2*Math.PI),P.clamp(2*Math.asin(o.y)/Math.PI,.01,.99)),s.material.uniforms.haze.value.copy(e.fog.color).multiplyScalar(.77),s.material.uniforms.power.value=n,s.material.uniforms.court.value=!!e.userData.court,s.material.uniforms.belfry.value=!!e.userData.belfry,s.material.uniforms.lunar.value=e.userData.belfry?t.lunar:null,s.material.uniforms.archive.value=!!e.userData.archive}}function Sl(){let e=document.createElement(`canvas`);e.width=e.height=96;let t=e.getContext(`2d`),n=t.createRadialGradient(48,48,0,48,48,48);for(let[e,t]of[[0,.85],[.36,.63],[.7,.16],[1,0]])n.addColorStop(e,`rgba(20,12,10,`+t+`)`);t.fillStyle=n,t.fillRect(0,0,96,96);let r=new fe(e);r.colorSpace=Ve;let i=new $e({map:r,transparent:!0,depthWrite:!1});return i.userData.shared=!0,i}function Cl(){let e=[],t=[];for(let n=0;n<3;n++){let r=n*Math.PI/3;for(let[n,i]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])e.push(Math.cos(r)*n*1.53,i,Math.sin(r)*n*1.53),t.push((n+1)/2,i)}let n=new oe;return n.setAttribute(`position`,new M(e,3)),n.setAttribute(`uv`,new M(t,2)),n.computeVertexNormals(),n}var{smoothstep:wl,lerp:Tl}=P,El=(e,t,n)=>new N(e,t,n),Dl=[[`Left`,1],[`Right`,-1]],Ol=.284,kl=.487,Al=.24,jl=e=>Al+kl*(e+.94),Ml=e=>46.421-Ol*e,Nl=e=>e<2?.243:.19;function Pl(e){let t=P.clamp((e-Al)/kl,0,6),n=Math.sin(Math.PI*t),r=Ml(.5*wl(t,0,1)+P.clamp(t-1,0,4)+.5*wl(t,5,6))-.099,i=Tl(Nl(0),Nl(2),wl(t,1.3,2.4))-.046+.018*n*n,a=19.18-.045*n,o=[];for(let[e,n]of Dl){let r=n>0?0:1,i=r+2*P.clamp(Math.floor((t-r)/2),0,2),a=Math.max(0,i-1),s=Math.min(5,i+1),c=wl(t,i+.065,i+.94),l=Math.sin(c*Math.PI);o.push({side:e,k:n,x:Tl(Ml(a),Ml(s),c),y:Tl(Nl(a),Nl(s),wl(c,.78,1))+.093*l,z:19.18+n*.099,pitch:l*(.29-.54*c)})}return{x:r,y:i,z:a,u:t,feet:o}}function Fl(e,t){let{x:n,y:r,z:i,u:a,feet:o}=t;for(let t of o){let{side:o,k:s}=t,c=t=>e.getObjectByName(o+t),l=c(`Thigh`),u=c(`Shin`),d=c(`Boot`);cl(l,u,d.position,El(t.z-i,t.y-r+.131,n-t.x),El(s*.057,0,1)),d.quaternion.copy(l.quaternion).multiply(u.quaternion).invert(),d.rotateX(t.pitch);let f=s*Math.cos((a-.04)*Math.PI)*wl(a,0,.9)*(1-wl(a,5,6));c(`Arm`).rotateX(.195*f),c(`Arm`).rotateZ(s*(.19-.24*wl(a,1,5.3))),c(`ForeArm`).rotateX(-.22+.127*f)}e.getObjectByName(`Spine`).rotateZ(.046*Math.sin(a*Math.PI))}function Il(e,t,n,r,i,a,o){let s=e.getObjectByName(n+`Arm`),c=e.getObjectByName(n+`ForeArm`),l=n===`Left`?1:-1;cl(s,c,t?El(.028*l,-.295,.077):El(.076*l,-.277,.026),s.parent.worldToLocal(r),El((.56+.53*a)*l,-1+.31*a,-.38+.62*a),i,o)}var Ll=3.63;function Rl(e,t,n){let r=t.find(e=>e.id===`della`),i=t.find(e=>e.id===`sister`),a=e===`voice`,o=e===`both`,s=new k,c=a?[[.62,()=>n.cue(`ferry`,.34,.4)]]:Array.from({length:6},(e,t)=>[jl(t),()=>n.footstep(`planks`,t%2?-1:1,t===5?.18:.61)]),l=o?Zr(Ll,!0,n.note):null;!a&&!o&&c.push([2.62,()=>n.note(0)]),c.sort(([e],[t])=>e-t);let u=0;return{duration:a?3.92:7.95,draw(e,t,n,d,f,p,m){for(e>=Ll&&l?.(e);u<c.length&&c[u][0]<=e;)c[u++][1]();let h=[];function g(e){e.visible&&(e.visible=!1,h.push(()=>{e.visible=!0}))}function _({root:e,icon:n},r,i,a,o=0){let s=e.position.clone(),c=n.rotation.y;for(let t of e.children)t!==n&&g(t);let l=[];n.traverse(e=>{e.isBone&&l.push([e,e.quaternion.clone()])}),h.push(()=>{e.position.copy(s),n.rotation.y=c;for(let[e,t]of l)e.quaternion.copy(t)}),e.position.copy(r),n.rotation.y=i;let u=r.clone().sub(El(Math.sin(i),0,Math.cos(i)));n.userData.idle(t,u,null,0,o,a)}let v=(e,t,r,i)=>{let a=Math.max(r,r*1.21/n.aspect);s.position.copy(e).add(t),s.aspect=n.aspect,s.fov=2*Math.atan(.5*a/t.length())*180/Math.PI,s.near=.066,s.far=n.far,s.updateProjectionMatrix(),s.lookAt(e),bl(f,e),d.position.copy(e).add(t.clone().setLength(.896)).add(El(-.14,.36,0)),d.intensity=i,m(s,t.length()-.046)};try{if(p.forEach(g),!a&&e<Ll){let t=Pl(e),n=El(t.x,t.y,t.z),r=wl(e,1.53,3.38);_(i,n,Math.PI/2,t=>{t.nod=.24*(1-r)-.047*r+(o?0:.098*wl(e,2.62,3.54)),t.lift=-1.38+1.67*r,t.inner=.64,t.smile=o?.87*r:-.31,t.open=o?.21+.13*Math.cos(e*4):.73*wl(e,2.1,2.61)*(1-wl(e,2.66,3.12)),o||(t.blink=Math.max(t.blink,wl(e,2.71,2.88)*(1-wl(e,3.05,3.31))))}),Fl(i.icon,t),o||Il(i.icon,!1,`Left`,n.clone().add(El(-.128,1.374,.042)),wl(e,1.74,2.74),0,El(.21,0,1)),e<1.38?v(n.add(El(-.055,.292,.019)),El(-1.04,.021,.38-.39*e),.77,1.08):v(n.add(El(-.085,1.144+.293*r,0)),El(-1.54,.26,.883-.47*r),1.37-.66*r,2.13);return}let t=r.root.position.clone();if(a){let n=wl(e,.83,2.27);_(r,t,-.56,t=>{t.smile=-.56,t.grip=n,t.inner=.38+.49*n,t.lift=-1.62*n,t.blink=Math.max(t.blink,wl(e,1.82,2.22)*(1-wl(e,3.01,3.46)))},n*.87),v(t.add(El(.077,1.449-.042*n,0)),El(1.05-.42*n,.135,-.862),.806-.096*n,1.42);return}let n=e-Ll,s=wl(n,.11,1.38),c=wl(n,.81,2.07),l=wl(n,2.1,3.15),u=t.clone().add(El(.246,0,0)),d=u.clone().add(El(.246,0,0));d.y=Yn(d.x,d.z),_(r,t,-Math.PI/2,e=>{e.nod=-.112*c+.044,e.turn=.19*l,e.blink=Math.max(e.blink,l*.92),e.smile=o?.96*c:.36*l,e.inner=.72,e.squint=.46*l,e.open=o?.46*s*(1-l):.14,e.lean=1.6*c}),_(i,d,Math.PI/2,e=>{e.nod=.118*(1-s)+.064*l-.116*c,e.turn=.28*l,e.smile=o?.98*c:-.36,e.inner=.89,e.open=o?(.39+.22*Math.sin(n*10))*c*(1-l):0,e.blink=Math.max(e.blink,l*.98),e.lean=1.8*c});let f=wl(n,1.33,2.77);for(let[e,t]of[[r,1],[i,-1]]){let t=e.icon.getObjectByName(`Spine`);t.rotateX(.148*f),t.rotateZ(.139*f),e.icon.getObjectByName(`Head`).rotateZ(.132*f)}let m=1.276+.041*c-.052*f;Il(r.icon,!0,`Right`,u.clone().add(El(.133-.036*f,m,.267-.027*f)),s,f);let h=u.clone().add(El(-.14-.073*f,1.056,.258-.009*f));o||h.lerp(d.clone().add(El(-.128,1.374,.042)),1-c),Il(i.icon,!1,`Left`,h,o?c:1,f,o?null:El(.21+.79*c,0,1-c)),Il(r.icon,!0,`Left`,u.clone().add(El(.116+.043*f,1.256,-.261+.098*f)),s,f),Il(i.icon,!1,`Right`,u.clone().add(El(-.113-.086*f,1.105,-.26+.068*f)),c,f),v(u.add(El(0,1.336+.106*l,0)),El(.659-1.49*n/4.32,.186,1.66-.434*l),1.094-.402*l,1.84)}finally{for(let e of h)e()}}}}var{smoothstep:zl}=P,Bl=(e,t,n)=>new N(e,t,n);function Vl(e){let t=e.clone();return t.traverse(e=>{if(!e.isMesh)return;e.castShadow=e.receiveShadow=!1;let t=e=>{let t=e.clone();return t.emissive.set(0xff9a26),t.emissiveIntensity=.9,t};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}),t}function Hl(e,t){let n=new Ht;n.name=`Linn’s swallows`,e.add(n),n.rotation.y=Math.PI;let r=Vl(t.getObjectByName(`SongSwallow`)),i=Vl(t.getObjectByName(`SongWing`)),a=new re(1),o=new $e({color:0xffe7a4});return[1,-1].map(e=>{let t=r.clone(),s=i.clone(),c=i.clone();c.scale.x=-1,t.add(s,c);let l=new bt(a,o,48);l.frustumCulled=!1,n.add(t,l);let u=Bl(),d=Bl(),f=Bl(),p=new qt,m=(t,n)=>{let r=P.clamp(t/2.63,0,1),i=Math.sin(Math.PI*r);return n.set(.301+e*(.041+.051*i)+.026*Math.sin(6*r),1.303+.325*r+.048*i,.272-.076*r+.076*Math.sin(e*5*r)),n.lerp(f,1-zl(t,0,.79))};return(r,i,a)=>{let o=a?1.18:r-1.82-(e<0?.39:0);if(t.visible=o>=0&&o<2.66,l.visible=o>=0&&o<3.41&&!a,t.visible||l.visible){if(o<.79&&f.copy(n.worldToLocal(i.getWorldPosition(u))),t.visible){t.position.copy(m(o,u));let n=.84*zl(o,0,.38)*(1-zl(o,2.1,2.63));t.scale.setScalar(n),t.rotation.set(-.35,-e*(1.16+1.48*zl(o,.51,2.4)),e*(.34-.72*zl(o,.46,1.9)),`YXZ`),c.rotation.z=-(s.rotation.z=.31+.88*Math.sin(o*21+e))}if(l.visible){for(let e=0;e<l.count;e++){let t=(e+.5)/l.count,n=o-.76*t;m(n,u);let r=.008+.047*t;u.add(d.set(r*Math.sin(e*7.7),-.103*t*t,r*Math.cos(e*4.3)));let i=(.0025+.0014*Math.cos(21*n+e))*zl(n,0,.24)*(1-zl(n,2.48,2.64))*(1-t);l.setMatrixAt(e,p.makeScale(i,i,i).setPosition(u))}l.instanceMatrix.needsUpdate=!0}}}})}function Ul(e,t,n,r){let i=e.userData.flights??=Hl(e,t),a=e.getObjectByName(`Swallow stitch`),o=[`LeftArm`,`LeftForeArm`].map(t=>[e.getObjectByName(t),new ye]),s=(t,n,r)=>e.localToWorld(Bl(-t,n,-r)),c=0,l=!1,u=!1,d=!1;function f(){if(u)for(let[e,t]of o)e.quaternion.copy(t);u=!1}return{prepare(e,t){f(),c=e-n,d=t,c>=1.82&&!l&&(r(0),l=!0)},direct(e){if(d)return;let t=zl(c,.59,1.51)*(1-zl(c,2.38,4.14)),n=zl(c,1.93,2.95)*(1-zl(c,4.53,5.64));e.inner+=.63*t,e.nod+=.176*t-.076*n,e.lift+=-.89*t+.45*n,e.turn=.287*n,e.gaze+=1.3*n,e.smile+=.6*zl(c,3.98,5.79)*(1-zl(c,6.42,7.36))},show(t){let n=d?1:zl(c,.48,1.64)*(1-zl(c,4.54,5.87));if(n){for(let[e,t]of o)t.copy(e.quaternion);u=!0;let t=d?1:zl(c,1.63,2.85);Il(e,!1,`Left`,s(.042+.039*t,1.374-.146*t,.128+.104*t),n,0,Bl(.21+.41*t,0,1))}for(let e of i)e(c,a,d);if(d||c<1.53||c>5.04)return;let r=zl(c,1.83,4.39),l=s(.174,1.365+.087*r,.17),f=s(.35-.17*r,1.456,.81),p=f.distanceTo(l);return t.near=.04,t.position.copy(f),t.lookAt(l),t.zoom=2*Math.tan(t.fov*Math.PI/360)*p/Math.max(.655,.855/t.aspect),t.updateProjectionMatrix(),p},end(){f();for(let e of i)e(-1,a,!1)}}}var Wl=2*Math.PI,{smoothstep:Gl}=P;function Kl(e,t,n){if(!e)return 0;let r=Math.sin((n+.5)*Wl/13),i=e===`both`||(e===`voice`?n<6:n>6)?.71:.075;if(t<0)return i;let a=t-1.21-.7*(1+(e===`both`?1-2*Math.abs(r):e===`voice`?r:-r));return Gl(a,0,.27)*(i+2.18*Math.exp(-Math.abs(a-.34)*2.1))}function ql(){let e=[[.196,.912],[.201,1.046],[.123,1.184],[.231,1.221],[.327,1.353],[.386,1.641],[.424,1.81],[.395,1.897],[.317,1.971],[.468,1.992],[.549,2.147],[.559,2.311],[.485,2.428],[.275,2.479],[.308,2.649],[.248,2.818],[.089,2.936],[.006,3.068]],t=new xe(1,1,6,e.length-1),{position:n,uv:r}=t.attributes;for(let t=0;t<n.count;t++){let[i,a]=e[Math.round(r.getY(t)*(e.length-1))],o=2*r.getX(t)-1,s=o*Math.min(i,a*Math.tan(Math.PI/13));n.setXYZ(t,.009-.013*(1-o*o),a,s),r.setXY(t,.5+s/1.2,(a-.912)/2.16)}return t.computeVertexNormals(),t}function Jl(e){let t=e-2.23;return t<=0||e>=5.6?0:.93*Math.sin(t*Math.PI/1.06)*Math.exp(-Math.max(0,t-.53)*.87)*(1-Gl(t,2.4,3.37))}function Yl(e,t){function n(n,r,i,a,o=1,s=0){e.getObjectByName(n).traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,t(e.geometry,e.material,r,i,a,o,o,o,-Math.PI/2,0,s,0xffffff,!1))})}for(let e=0;e<13;e++)n(`Lancet`,92,14.85,26,1,-(e+.5)*Wl/13);n(`Corbel`,92,0,26);for(let e of[-1,1]){for(let[t,r]of[[4.56,.84],[5.98,.56],[6.68,.78]])n(`Spindle`,91.056,12.154,26+t*e,r);for(let[t,r]of[[10.21,.87],[14.4,1.08],[18.67,.67]])n(`Spindle`,91.031,11.202,26+t*e,r)}}function Xl({group:e,tex:t,pulse:n,bell:r,rosette:i,put:a}){i&&Yl(i,a);let o=new $e({map:t.enamel,side:2});o.onBeforeCompile=e=>{e.uniforms.grain={value:t.antique},e.uniforms.pulse=n,e.fragmentShader=`uniform sampler2D grain;uniform vec2 pulse;
`+e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 uvp=vMapUv;
        vec3 cut=texture2D(map,uvp).rgb;
        vec3 tint=diffuseColor.rgb;
        float energy=max(max(tint.r,tint.g),tint.b);
        // Keep the sky visible until each successive note reaches the throat.
        float leading=smoothstep(.0,.30,energy);
        if(uvp.y>leading)discard;
        float grainy=texture2D(grain,uvp*vec2(.82,1.37)).r;
        vec3 copper=vec3(1.,.51,.094)*cut.g;
        vec3 pearl=vec3(.69,.89,1.)*cut.b;
        vec3 pane=tint*cut.r*(.64+.81*grainy);
        float chime=pulse.x<0.?0.:exp(-9.*abs(uvp.y-(pulse.x-2.67)*1.78));
        vec3 light=pane+energy*(copper+pearl)*.89;
        diffuseColor.rgb=light*(.96+1.23*chime)+vec3(.012,.009,.014);
      `)};let s=new bt(ql(),o,13);s.position.set(92,14.85,26),s.name=`Thirteen hours`;let c=new qt,l=new $t;for(let e=0;e<13;e++)c.makeRotationX(-(e+.5)*Wl/13),s.setMatrixAt(e,c),s.setColorAt(e,l);let u=new Ht;u.add(s);let d=r?.clone();d&&(d.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,e.castShadow=!1)}),d.name=`Answering bell`,d.position.set(92,14.58,17.59),d.scale.setScalar(1.28),u.add(d)),e.add(u);let f=new F(new ft(.673,.133,8,48),new $e({map:t.flax}));f.rotation.y=-Math.PI/2,f.position.copy(s.position),f.name=`Last note`;let p=new ke(.465,13,8);p.rotateZ(Math.PI/2);let m=new F(p,new Yt({map:t.antique,emissiveMap:t.flax,roughness:.19,metalness:.27,flatShading:!0}));m.name=`Heart of the rose`,m.position.copy(s.position),m.position.x-=.084,u.add(f,m);let h=Ql(e,t),g,_=!1,v=!1,y=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);return(e,t,r=!1)=>{r&&(g=null,v=_=!1,s.visible=f.visible=m.visible=!1,h(-1),d&&(d.rotation.x=0));let i=n.value.x;if(g===null&&e&&i<0&&!y?.matches||i<0&&v&&e===g||(h(i),d&&(d.rotation.x=y?.matches?0:Jl(i)),v=i<0,e!==g&&(_=!1),g=e,s.visible=!!e,f.visible=m.visible=!!e&&(i<0||i>2.54),!e))return;i>=2.76&&!_&&(_=!0,t?.(`answer`,0,.78));for(let t=0;t<13;t++){let n=e===`voice`||e===`both`&&t<6,r=Kl(e,i,t);n?l.setRGB(.09,2.1,4.2):l.setRGB(4.2,1.42,.061),l.multiplyScalar(r),s.setColorAt(t,l)}s.instanceColor.needsUpdate=!0;let a=i<0?1:Gl(i,2.54,2.84)*(1+6*Math.exp(-Math.abs(i-2.84)*2.31));l.setRGB(...e===`both`?[.22,3.54,2.87]:e===`voice`?[.19,1.46,3.11]:[4.13,1.61,.12]),f.material.color.copy(l).multiplyScalar(a);let o=i<0?1:Gl(i,2.54,2.91);m.scale.set(.55*o,o,o),m.material.color.copy(l).multiplyScalar(.59),m.material.emissive.copy(l).multiplyScalar(.19*a)}}function Zl(e,t,n){let{yaw:r,pitch:i,zoom:a}=t,o=(s,c,l)=>{let u=s-e;if(r!==t.yaw||i!==t.pitch||a!==t.zoom)return!1;if(u>5.47)return n?u-5.47>=n.duration?(o.finished=!0,!1):(o.take=n,o.age=u-5.47,!0):!1;if(u<1.53)return!0;if(o.gateView=!0,u>=3.53){let e=(u-3.53)/1.94,t=Math.max(1,1/c.aspect);return c.position.set(92-(10.61-1.46*e)*t,12.76+1.81*e,22.64+3.67*e),l.set(92,14.85,26),!0}let d=(u-1.53)/3.94;return c.position.set(60.4+9.1*d,1.49+.71*d,20.11+5.73*d),l.set(92,8.48+1.19*d,26),!0};return o.crossing=!!n,o}function Ql(e,t){let n=[],r=[],i=[];for(let e of[-1,1]){for(let[t,a,o,s]of[[.027,.073,-.089,.01],[.139,.128,-.06,.044],[.219,.102,-.083,.058],[.315,.026,-.108,.039],[.393,-.068,-.143,.007],[.465,-.191,-.197,-.054]]){let c=n.length/3;n.push(t*e,s,a,t*e,s+.026,(a+o)*.5,t*e,s-.013,o),r.push(t*2,1,t*2,.5,t*2,0),t>.027&&i.push(c-3,c-2,c,c,c-2,c+1,c-2,c-1,c+1,c+1,c-1,c+2)}let t=n.length/3;n.push(0,.01,-.078,e*.045,.015,-.096,e*.106,-.028,-.315,0,0,-.209),r.push(.11,.33,.31,.33,.42,.04,.14,.08),i.push(t,t+1,t+2,t,t+2,t+3)}for(let[e,t]of[[-.195,.004],[-.1,.044],[.019,.063],[.104,.041],[.163,.006]]){let a=n.length/3;for(let o=0;o<8;o++){let s=o*Wl/8,c=a+o,l=a+(o+1)%8;n.push(t*Math.sin(s),t*Math.cos(s),e),r.push(o/8,e+.5),e>-.195&&i.push(c-8,l-8,c,c,l-8,l)}}let a=new oe;a.setAttribute(`position`,new M(n,3)),a.setAttribute(`uv`,new M(r,2)),a.setIndex(i),a.computeVertexNormals();let o={value:0},s=new $e({map:t.flax,side:2,color:2366753});s.onBeforeCompile=e=>{e.uniforms.flight=o,e.vertexShader=`uniform float flight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float id=float(gl_InstanceID);
      float span=abs(position.x);
      float phase=flight*(28.+3.*sin(id*1.72))+id*4.98;
      float power=smoothstep(-.78,.52,cos(3.2*flight+id*1.19));
      float stroke=.13+power*.78*sin(phase);
      float flex=stroke-.48*power*cos(phase-.4);
      float arm=min(.128,max(0.,span-.067));
      float tip=max(0.,span-.195);
      transformed.x=sign(position.x)*(min(span,.067)+arm*cos(stroke)+tip*cos(flex));
      transformed.y+=arm*sin(stroke)+tip*sin(flex);
    `)};let c=new bt(a,s,9);c.name=`Gate swifts`,c.frustumCulled=!1,c.visible=!1,e.add(c);let l=new ae;return e=>{if(c.visible=e>1.31&&e<5.4,c.visible){o.value=e;for(let t=0;t<c.count;t++){let n=Math.max(0,e-1.31-.092*t),r=n*(.91+.14*Math.sin(t*9.3)),i=34.41+1.47*Math.cos(t)-7.62*r,a=92.14-5.3*r+1.14*r*r,o=12.02+1.17*Math.sin(3.47*t)+(1.12+.79*Math.sin(t*1.77))*r-1.8*Math.sin(1.71*r);l.position.set(a,o,i),l.rotation.set(-.14+.27*Math.cos(1.71*r),Math.atan2(-5.3+2.28*r,-7.62),.38*Math.sin(t+r*1.81),`YXZ`);let s=(.68+.12*Math.cos(4*t))*Gl(n,0,.19);l.scale.setScalar(s*(1-Gl(e,4.87,5.4))),l.updateMatrix(),c.setMatrixAt(t,l.matrix)}c.instanceMatrix.needsUpdate=!0}}}var $l=[[0xffe6bc,2319962,0xffcb72,5569751,7471090],[5400405,1522488,0xf6bd60,0xffaf35,0xffd079],[0xe3c5a5,5451811,0xffdc98,6339327,6672127],[1459803,1270892,0xffbd56,5439439,6487281]],eu=[`Alabaster`,`Verdigris`,`Vermeil`,`Opaline`];function tu(e,t){let n=new xe(3.12,3.54);n.translate(0,1.77,0);let r=new _e({uniforms:{phase:t,tint:{value:new $t($l[e][4])}},side:2,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      varying vec2 place;
      void main(){
        place=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float phase;
      uniform vec3 tint;
      varying vec2 place;
      void main(){
        vec2 p=place;
        float d=1.255-length(vec2(p.x,max(p.y-1.87,0.)));
        if(d<-.19)discard;
        float u=p.x*3.1+.37*sin(2.2*p.y+phase)+.23*sin(5.*p.x-phase);
        float v=.58+.35*sin(2.*u+phase*.85)+.14*sin(6.7*u+phase*.61);
        float curtain=smoothstep(-.05,.08,d)*exp(-1.85*abs(d))*v;
        float inner=abs(d-.11-.013*cos(6.*p.y+phase+4.*p.x));
        float wire=.64*exp(-abs(d)*55.)+.26*exp(-inner*79.);
        float air=.28*exp(-abs(d)*6.)+.27*exp(-p.y*4.)*smoothstep(-.18,.19,d);
        vec3 color=tint*(air+.23*curtain)+vec3(.85,1.,1.)*wire;
        gl_FragColor=vec4(color,smoothstep(0.,.07,p.y)*smoothstep(-.19,-.04,d));
      }`}),i=new F(n,r);return i.name=`Light between hours`,i}function nu(e,t,n){let r=e.material.clone(),i=eu.indexOf(r.name);if(i<0)throw Error(`Missing passage finish `+r.name);r.color.setHex($l[t][i]),r.metalness=[.06,.56,.67,.23][i],r.roughness=[.68,.37,.28,.19][i],r.emissive.copy(r.color),r.emissiveIntensity=[.035,.059,.095,.85][i],i===3&&(r.emissiveMap=r.map),r.onBeforeCompile=e=>{e.uniforms.opening=n,e.vertexShader=`varying vec3 pier;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      pier=position;
    `),e.fragmentShader=`varying vec3 pier; uniform vec3 opening;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      float edge=min(opening.z-pier.y,length(pier.xz-opening.xy)-.47+.84*smoothstep(1.6,2.38,pier.y));
      if(edge<0.)discard;
      totalEmissiveRadiance+=vec3(.32,1.,.79)*2.1*(1.-smoothstep(.0,.08,edge));
    `)},e.material=r,e.castShadow=i!==3,e.receiveShadow=!0}function ru(e,t){let n=new F(new xe(2.42,2.42).rotateX(-Math.PI/2),new _e({uniforms:{phase:t,tint:{value:new $t($l[e][4])}},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      varying vec2 floorPoint;
      void main(){
        floorPoint=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 floorPoint;
      uniform float phase;
      uniform vec3 tint;
      void main(){
        float r=length(floorPoint);
        float a=atan(floorPoint.x,-floorPoint.y)*2.06901426;
        float mark=abs(fract(a+.5)-.5);
        float time=cos(a*.48332195-phase*.64);
        float warm=.23+.37*pow(max(time,0.),6.);
        float d=min(abs(r-1.11),abs(r-.95));
        d=min(d,(abs(r-1.03)+mark*.44)*.81-.032);
        d=min(d,max(abs(r-1.03)-.045,abs(fract(a*5.+.5)-.5)*.11));
        float w=max(.005,fwidth(r));
        float line=1.-smoothstep(.004,.004+w,d);
        vec3 color=mix(tint,vec3(1.,.67,.29),.72*step(.12,mark));
        gl_FragColor=vec4(color,(line*warm+.14*exp(-abs(r-1.04)*8.))*(1.-smoothstep(1.13,1.21,r)));
      }`}));return n.position.y=.021,n.name=`Thirteen hours on the paving`,n}function iu(e,t,n,r,i){let{root:a,icon:o}=e,s={value:0},c={value:new N(10,10,5)},l=new Ht,u=new Ht;l.name=`Passage of the thirteen hours`,t===3&&(l.position.z=.42);let d=tu(t,s),f=ru(t,s);t===3&&(f.position.z=1.392),l.add(d),a.add(l,f),u.add(o);let p=new be().setFromObject(o),m=.57/(p.max.y-p.min.y);o.scale.multiplyScalar(m),o.position.y=-p.max.y*m,u.position.y=2.961,u.visible=!1,l.add(u);let h=!0,g=!1,_,v,y,b=[],x=new xe(1.08,1.08).rotateX(-Math.PI/2);function S(){if(!h)return;let e=n.models.Passage.clone();e.traverse(e=>{e.isMesh&&(nu(e,t,c),b.push(e))});for(let t of[-1,1]){let r=new F(x,n.shade);r.position.set(1.48*t,.019,0),e.add(r)}l.add(e),g=!0}return n.models.Passage?S():n.prepareDetail(`Passage`).then(S,()=>{h&&(v=setTimeout(()=>n.prepareDetail(`Passage`).then(S,()=>{}),1200))}),{update(e,n,o){l.visible=o;let d=r.matches?0:e;s.value=d,g&&_===void 0&&(_=e);let f=e-(_??e);c.value.set(n.x-a.position.x,n.z-a.position.z-l.position.z,r.matches?5:Math.min(5,f*6));for(let e of b)e.castShadow=f>.7&&e.material.name!==`Opaline`;u.visible=g&&c.value.z>=2.96,y??=e,i&&(f>=.75||e-y>=1.55)&&(i(a.position,t),i=null);let p=Math.max(0,f-.493);u.rotation.z=r.matches?0:Math.sin(5.3*p)*(.31*Math.exp(-p*.9)+.035)},dispose(){h=!1,clearTimeout(v);for(let e of[...b,d,f])e.material.dispose(),e.geometry.dispose();x.dispose(),l.removeFromParent(),f.removeFromParent()}}}var au=1,ou=2,su=3;function cu(e){e.layers.disable(au),e.layers.enable(ou)}function lu(e){let t=new Float64Array(6),n=e.planes,r=0;return{align(e,i){r=i;for(let r=0;r<6;r++)t[r]=n[r].normal.dot(e)},hits(e){let i=0,a=1/0;for(let o=0;o<6;o++){let s=n[o].distanceToPoint(e.center)+e.radius+r,c=t[o];if(c>0)s<0&&(i=Math.max(i,-s/c));else if(s<0)return!1;else c<0&&(a=Math.min(a,-s/c));if(i>a)return!1}return!0}}}function uu(e,t){let n=[e.geometry];t&&n.push(t.far),t?.close&&n.push(t.close);let r=(e.geometry.index??e.geometry.attributes.position).count/3;if(!t&&r*e.count<1800&&!e.geometry.userData.viewRange)return;let i=new Map,a=new qt,o=new Ke;for(let e of n)e.boundingSphere||e.computeBoundingSphere();let s=e.geometry.boundingSphere.clone();for(let e of n.slice(1))s.union(e.boundingSphere);let c=t?.cell??(e.count<64?1:e.count<420?3:5);for(let n=0;n<e.count;n++){e.getMatrixAt(n,a),o.copy(s).applyMatrix4(a);let r=t&&!t.cell?n:Math.floor(o.center.x/c)+`,`+Math.floor(o.center.z/c)+`,`+Math.floor(o.center.y/c);i.has(r)||i.set(r,{bounds:new Ke,items:[]});let l=i.get(r);l.bounds.union(o),l.items.push(n),t&&(l.size=Math.max(l.size||0,a.getMaxScaleOnAxis()))}if(i.size<2)return;e.computeBoundingSphere(),e.boundingSphere.radius+=.35;let l=e.instanceMatrix,u=e.instanceColor,d=new Float32Array(l.array.length),f=new Float32Array(u.array.length),p=0;for(let e of i.values()){let n=p;for(let t of e.items)d.set(l.array.subarray(t*16,t*16+16),p*16),f.set(u.array.subarray(t*3,t*3+3),p*3),p++;e.bounds.radius+=t?.padding??.35,e.matrices=d.subarray(n*16,p*16),e.colors=f.subarray(n*3,p*3),e.count=p-n,delete e.items}let m=e.geometry.userData.viewRange;function h(t,r=0){let a=t===au&&r===0?e:new bt(n[r],e.material,e.count);a!==e&&t!==su&&(a.instanceColor=u.clone()),r&&(a.count=0),a!==e&&(a.boundingSphere=e.boundingSphere.clone(),a.receiveShadow=e.receiveShadow,e.parent.add(a)),a.castShadow=t===su,a.layers.set(t);let o=[a.instanceMatrix];a.instanceColor&&o.push(a.instanceColor);for(let e of o)e.setUsage(Mt);let s=1<<t+r*3;return e=>{if(!(e&s))return;let t=0;for(let e of i.values())e.visible&s&&(a.instanceMatrix.array.set(e.matrices,t*16),a.instanceColor?.array.set(e.colors,t*3),t+=e.count);if(a.count=t,a.visible=t>0,t)for(let e of o)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}}let g=e.castShadow,_=[];for(let e=0;e<n.length;e++)g&&e!==2&&_.push(h(su,e)),_.push(h(ou,e),h(au,e));function v(e,n,r){let i=1<<n;if(!t)return i;let a=e.visible??0,o=t.reach*e.size;if(r>o*o*(a&i<<3?1:1.14))return i<<3;if(n!==su&&t.close){let n=t.detail*e.size;if(r<n*n*(a&i<<6?1.16:1))return i<<6}return i}return(e,n,r,a,o,s)=>{let c=0;for(let l of i.values()){let i=l.bounds,u=!m||i.distanceToPoint(a)<=m||i.distanceToPoint(o)<=m,d=0;if(u){let c=t?i.center.distanceToSquared(a):0;e.intersectsSphere(i)&&(d|=v(l,au,c)),n.intersectsSphere(i)&&(d|=v(l,ou,t?i.center.distanceToSquared(o):0)),g&&r.intersectsSphere(i)&&(d||s(i))&&(d|=v(l,su,c))}c|=(l.visible??-1)^d,l.visible=d}if(c)for(let e of _)e(c)}}function du(e,t,n,r=new Map){let i=e.children.filter(e=>e.isInstancedMesh&&e.instanceColor&&e.count>=4).map(e=>uu(e,r.get(e.geometry)??e.geometry.userData.tiers)).filter(Boolean),a=new at,o=new at,s=new qt,c=lu(a),l=lu(o),u=e=>c.hits(e)||l.hits(e),d=new N,f=new N,p=new qt().makeScale(1,-1,1).setPosition(0,2*t,0);return(e,t,r,m)=>{e.layers.enable(au),t.shadow.camera.layers.enable(su),e.updateMatrixWorld(),s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(s),o.setFromProjectionMatrix(s.multiply(p)),n?.(a,o,e,r,m),t.updateMatrixWorld(),t.target.updateMatrixWorld(),t.shadow.updateMatrices(t);let h=t.shadow.getFrustum(),{camera:g,mapSize:_,radius:v,normalBias:y}=t.shadow;d.setFromMatrixColumn(g.matrixWorld,2).negate();let b=Math.max((g.right-g.left)/_.x,(g.top-g.bottom)/_.y)/g.zoom,x=(v+2)*b+Math.abs(y);c.align(d,x),l.align(d,x),f.copy(e.position).applyMatrix4(p);for(let t of i)t(a,o,h,e.position,f,u)}}function fu(e,t,n){let r=(e.x-t.x)/2,i=(e.z-t.z)/2,a=t.x+r,o=t.z+i,s=Math.hypot(r,i);for(let{x:t,z:c,rx:l,rz:u,lip:d}of n){let n=d-.25;if(e.y<=n)continue;let f=a-t,p=o-c,m=Math.max(Math.abs(f)-l-Math.abs(r),Math.abs(p)-u-Math.abs(i),s?(Math.abs(f*i-p*r)-l*Math.abs(i)-u*Math.abs(r))/s:0);m<.88&&(e.y=n+(e.y-n)*P.smoothstep(m,.18,.88))}}function pu(e,t,n,r){let i=e.x-t.x,a=e.z-t.z,o=n.x-t.x,s=n.z-t.z,c=P.clamp((i*o+a*s)/Math.max(1e-4,i*i+a*a),0,1),l=Math.hypot(o-i*c,s-a*c);if(l>=1.08)return e.y;let u=(1-P.smoothstep(l,.46,1.08))*P.smoothstep(c,.04,.48),d=n.y+r+.42,f=t.y+(d-t.y)/Math.max(c,.51);return e.y+u*Math.max(0,f-e.y)}function mu(e,t,n){let r=t.y+.82,i=n(e.x,e.z)+.49;for(let a=1;a<8;a++){let o=a/8,s=t.x+(e.x-t.x)*o,c=t.z+(e.z-t.z)*o;i=Math.max(i,r+(n(s,c)+.2-r)/o)}return i}function hu(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+`-sightline`,e.onBeforeCompile=r=>{n.call(e,r),r.uniforms.sightline=t,r.vertexShader=`uniform vec3 sightline; varying float cover; varying vec3 toMara;
`+r.vertexShader.replace(`#include <project_vertex>`,`
      vec2 path=cameraPosition.xz-sightline.xz;
      vec2 tree=instanceMatrix[3].xz-sightline.xz;
      float along=dot(tree,path)/max(dot(path,path),.001);
      float offset=length(tree-path*clamp(along,0.,1.));
      float radius=length(instanceMatrix[1].xyz)*.031;
      cover=max(1.-smoothstep(-.04,.07,along),smoothstep(radius+.22,radius+.46,offset));
      // A low branch can cut across the camera even if its trunk is
      // metres away. Interpolate the actual offset from the sightline.
      toMara=-(viewMatrix*vec4(sightline+vec3(0.,1.16,0.),1.)).xyz;
      #include <project_vertex>
    `),r.fragmentShader=`varying float cover; varying vec3 toMara;
`+r.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
      #include <clipping_planes_fragment>
      float branch=cover;
      if(vViewPosition.z<toMara.z&&toMara.z>.1){
        float t=vViewPosition.z/toMara.z;
        vec2 lateral=(vViewPosition.xy-t*toMara.xy)*vec2(1.,.65);
        float edge=smoothstep(.71,1.08,length(lateral));
        float nearLens=smoothstep(.76,1.34,vViewPosition.z);
        branch=min(cover,nearLens*max(edge,smoothstep(.89,1.,t)));
      }
      if(branch<1.){
        float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(branch<=threshold)discard;
      }
    `)}}function gu(e,t,n){let r=e.x-t.x,i=e.y-t.y-1.28,a=e.z-t.z,o=n.x-t.x,s=n.y-t.y,c=n.z-t.z,l=P.clamp((o*r+s*i+c*a)/Math.max(1e-4,r*r+i*i+a*a),0,1),u=(o-l*r)**2+(s-l*i)**2+(c-l*a)**2;return P.smoothstep(u,.46**2,1.12**2)}function _u(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=n.x-t.x,o=n.z-t.z,s=a*r+o*i;if(r*r+i*i<1e-4||s<0||s>r*r+i*i)return!0;let c=a*i-o*r;return c*c>1.92**2*(r*r+i*i)}var{sin:vu,cos:yu,hypot:bu,floor:xu}=Math,{smoothstep:Su}=P,Cu=[.46,.69,1],wu=4,Tu=e=>e?31:41;function Eu(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function Du(e){let{position:t,color:n}=e.attributes,r=e.parameters.widthSegments,i=r+1,a=r/e.parameters.width;return(e,o)=>{let s=e*a+r/2,c=o*a+r/2,l=xu(s),u=xu(c);if(l<0||u<0||l>=r||u>=r)return;let d=l+u*i,f=d+i,p=d+1,m=s-l+(c-u)>1,h=m?f+1:d,g=m?f:p,_=m?p:f,v=m?l+1-s:s-l,y=m?u+1-c:c-u;function b(e,t){let n=e.array[h*3+t],r=e.array[g*3+t]-n,i=e.array[_*3+t]-n;return n+v*r+y*i}let x=m?-a:a;return{y:b(t,1),paving:b(n,0),rock:b(n,1),light:b(n,2),sx:(t.getY(g)-t.getY(h))*x,sz:(t.getY(_)-t.getY(h))*x}}}function Ou(e,t){let n=[],r=[],i=[],a=[],o=[],s=Eu(266);function c(e,t,o,s,c,l,u=0,d=0){n.push(e,t,o),a.push(s,c),r.push(...l);let f=bu(u,1,d);return i.push(u/f,1/f,d/f),n.length/3-1}function l(e,t,n,r,i,a,s,l,u,d){c(e-r,t,n-i,0,a,s,u,d);let f=c(e+r,t,n+i,1,a,s,u,d);l&&o.push(f-3,f-1,f-2,f-2,f-1,f)}let u=[.028,.051,.013],d=[.138,.184,.041],f=[.354,.398,.125];if(e===`Sward`)for(let e=0;e<(t?9:13);e++){let t=e*2.39996,n=yu(t),r=vu(t),i=.055+.164*s(),a=i+.031+s()*.103,l=.04+s()*.041,p=.52+s()*.62,m=c(n*i-l*r,0,r*i+l*n,0,0,u);c(n*i+l*r,0,r*i-l*n,1,0,u),c(n*a,p,r*a,.5,1,e%3?f:d,n*.41,r*.41),o.push(m,m+1,m+2)}else if(e===`Fescue`)for(let e=0;e<(t?10:12);e++){let n=e*2.39996+.61*s(),r=yu(n),i=vu(n),a=.038+.172*s(),o=.48+.61*s(),c=.028+.095*s(),p=.0065+.009*s()+(t?.003:0);for(let e=0;e<=2;e++){let t=e/2,s=c+a*t*t,m=p*(1-.97*t*t),h=n+.72*t;l(r*s,t*o,i*s,-vu(h)*m,yu(h)*m,t,[u,d,f][e],e,r*.59,i*.59)}}else{let n=e===`Oats`;for(let e=0;e<(n?2:1);e++){let r=e?-1:1,i=e?.069:-.04,a=e?.81:1;for(let e=0;e<=3;e++){let t=e/3;l(i+.115*t*t*r,t*a,0,.002,.004,t,e?d:u,e)}let f=i+.115*r;if(n)for(let e=0;e<9;e++){let t=e*2.4,n=.021-.0011*e,o=n*yu(t),s=n*vu(t),c=.76+e*.026,u=i+.115*c*c*r;l(u,c*a,0,.002,0,.1,[.39,.225,.037],!1),l(u+o,(c+.05)*a,s,.006,.003,.5,[.82,.542,.122],!0),l(u+o*1.22,(c+.118)*a,s*1.22,7e-4,0,1,[1,.866,.432],!0)}else{let e=t?5:7;for(let t=0;t<e;t++){let n=t*6.28318/e,r=yu(n),i=vu(n),l=.03+.015*s(),u=c(f,a,0,.5,0,[.043,.009,.005]);for(let e=0;e<=3;e++){let t=l*(.73+.27*vu(e*1.0472)),n=(e-1.5)*.011,d=c(f+t*r-n*i,a+.021+s()*.017,t*i+n*r,e/3,1,[1,.161,.048],r*.7,i*.7);e&&o.push(u,d-1,d)}}}}}let p=new zt;p.instanceCount=0,p.name=e;for(let[e,t]of Object.entries({position:n,normal:i,uv:a,color:r}))p.setAttribute(e,new M(t,e===`uv`?2:3));return p.setIndex(o),p}function ku(){let e=new Map;return{add(t,n,r,i){let a=1.41*r,o={x:t,z:n,c:yu(i),s:vu(i),size:r};for(let r=xu((t-a)/wu);r<=xu((t+a)/wu);r++)for(let t=xu((n-a)/wu);t<=xu((n+a)/wu);t++){let n=r+`:`+t;e.has(n)||e.set(n,[]),e.get(n).push(o)}},at:(t,n)=>e.get(t+`:`+n)}}function Au(e,t,n){if(!e)return!1;for(let r of e){let e=t-r.x,i=n-r.z,a=(e*r.c-i*r.s)/1.32,o=e*r.s+i*r.c;if(a*a+o*o<r.size**2)return!0}return!1}function ju(e,t,n,r,i=!1,a){let o=Eu((Math.imul(e,73244475)^Math.imul(t,0x9c128b)^31699)>>>0),s=i?n?8:10:n?17:21,c=Array.from({length:3},()=>[[],[],[]]),l=[];for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=(e+(u+o())/s)*wu,p=(t+(d+o())/s)*wu,m=r(f,p);if(!m||m.y<-.12||m.paving>.78||m.rock>.72||Ji(f,p)||f>39&&Math.abs(p-20)<1.9||Au(a,f,p))continue;let h=Su(Math.max(Math.abs(f-.5)-10,Math.abs(p-31)-9),0,3),g=.5+.24*vu(.87*f+vu(p*1.8))+.17*yu(1.37*p-.43*f)+.09*vu(4.32*f+3.51*p),_=Su(m.y,-.12,.31)*(1-Su(m.paving,.12,.8))*(1-m.rock),v=(.107+.415*g)*(.43+.57*h)*_*(.56+.78*o());if(v<.066)continue;let y=Su(.57*vu(.266*f+.124*p)+.49*yu(.369*p)+.036*m.y,-.03,.86);if(i){let e=Tu(n)*(.78+.22*o());l.push(f,m.y-.048,p,v*1.12,o()*6.2832,m.light*(.77+.39*o()),m.sx,m.sz,y,-e);continue}let b=vu(f*1.46-p*.78)+yu(f*1.83+p*2.48),x=o(),S=o()*6.2832,C=x<.17?2:+(x<.46),w=(n?15:24)*(Cu[C]-.13*o()),T=(e,t,n,r,i)=>c[C][e].push(f,m.y-.018,p,t,n,r,m.sx,m.sz,y,i);if(T(0,v,S,m.light*(.66+.48*o()),w),v>.15&&h>.4){y>.41&&b>-.72&&o()<.32*y&&T(1,v*1.36+.14,S+.4,m.light,w);let e=Su(-f,25,38)*(1-Su(Math.abs(p+7),9,22));if(.46*vu(.43*f+.32*p)+.38*yu(.62*p-.53*f)+.29*b>.5-.32*e&&o()<.17+.33*e){let e=v*1.04+.154+.054*vu(S);c[2][2].push(f,m.y-.018,p,e,S-.86,m.light,m.sx,m.sz,y,(n?15:24)*(.81+.19*x))}}}return i?new Float32Array(l):c.map(e=>e.map(e=>new Float32Array(e)))}function Mu(){let e=Array.from({length:4},()=>new N(0,0,0)),t=0;return{marks:e,step(n,r){let i=Math.max(0,n-t);t=n;for(let t of e)t.z=Math.max(0,t.z-i*1.35);if(!r)return;let{x:a,z:o}=r,s=bu(e[0].x-a,e[0].y-o);if(s>1.5)for(let t of e)t.z=0;if(s>.265||e[0].z===0){for(let t=3;t>0;t--)e[t].copy(e[t-1]);e[0].set(a,o,1)}else e[0].z=1}}}function Nu(e,t,n){let r=new Ne({map:e,side:2,vertexColors:!0});return r.name=`Sunlit field`,r.onBeforeCompile=e=>{e.uniforms.windTime=t,e.uniforms.marks={value:n},e.vertexShader=`
      uniform float windTime;
      uniform vec3 marks[4];
      attribute vec4 root,tilt;
      attribute vec2 season;
    `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      float sa=sin(tilt.x),ca=cos(tilt.x);
      mat2 turn=mat2(ca,sa,-sa,ca);
      vec3 objectNormal=normal;
      objectNormal.xz=turn*normal.xz-tilt.zw*.4;
    `).replace(`#include <begin_vertex>`,`
      float dist=length(cameraPosition.xz-root.xz);
      float fade=1.-smoothstep(.72,1.,dist/abs(season.y));
      if(season.y<0.)fade*=smoothstep(.14,.31,-dist/season.y);
      vec2 offset=turn*position.xz;
      float fraction=position.y;
      float t=windTime;
      vec2 p=root.xz+offset;
      float gust=.083*sin(dot(p,vec2(1.6,.59))-t*1.96)+.046*sin(dot(p,vec2(3.9,-1.62))-t*2.7);
      vec2 push=vec2(.079+gust,.037+gust*.43);
      float pressure=0.;
      if(dist<10.){
        for(int i=0;i<4;i++){
          vec2 away=p-marks[i].xy;
          float d2=dot(away,away);
          float weight=(1.-smoothstep(.012,.28,d2))*marks[i].z;
          if(weight>pressure){
            pressure=weight;
            push=mix(push,away*(.81*inversesqrt(d2+.009)),weight);
          }
        }
      }
      vec3 transformed=root.xyz;
      transformed.xz+=offset*min(1.,fade*6.)+push*fraction*fraction*root.w*fade;
      transformed.y+=dot(tilt.zw,offset)*min(1.,fade*6.)+fraction*root.w*fade*(1.-.7*pressure*fraction);
      // Flower colour follows the patch independently of the straw.
      vec3 pigment=mix(vec3(.79,.89,.92),vec3(1.74,1.16,.65),season.x);
      if(color.r>.98&&color.g<.21){
        float band=sin(root.x*.74+root.z*.51)+cos(root.z*.812);
        vColor.rgb=mix(vec3(.216,.171,.93),vec3(1.,.026,.018),smoothstep(-.51,-.22,band));
        vColor.rgb=mix(vColor.rgb,vec3(1.,.946,.764),smoothstep(.44,.67,band));
        pigment=vec3(1.24);
      }
      vColor.rgb*=tilt.y*pigment;
      vColor.rgb*=.67+.36*fraction;
      vMapUv=uv*vec2(.033,.26)+root.xz*.19;
    `),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 fibres=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=.71+min(vec3(.65),fibres*1.95);
    `).replace(`#include <normal_fragment_begin>`,`
      // The thin lamina scatters light through both faces.
      vec3 normal=normalize(vNormal);
    `)},r}function Pu(e,t,n,r){let i=Ou(e,t),a=new F(i,n);a.frustumCulled=!1,a.receiveShadow=!0,r.add(a);let o;return e=>{let t=e.reduce((e,t)=>e+t.length,0);if(a.visible=t>0,i.instanceCount=t/10,!t)return;if(!o||t>o.array.length){o&&i.dispose();let e=10*P.ceilPowerOfTwo(t/10);o=new tt(new Float32Array(e),10),o.setUsage(Mt);for(let[e,t,n]of[[`root`,4,0],[`tilt`,4,4],[`season`,2,8]])i.setAttribute(e,new rt(o,t,n))}let n=0;for(let t of e)o.array.set(t,n),n+=t.length;o.clearUpdateRanges(),o.addUpdateRange(0,t),o.needsUpdate=!0}}function Fu(e,t,n,r,i){let a=Du(t),o={value:0},s=Mu(),c=Nu(n.leafy_grass,o,s.marks),l=[`Fescue`,`Oats`,`Poppies`].map(t=>Pu(t,r,c,e)),u=Pu(`Sward`,r,c,e),d=Tu(r),f=Math.ceil((d+2.84)/wu),p=new Map,m,h,g,_,v=Cu.map(e=>((r?15:24)*e+2.84)**2),y=[];return(e,t,n,c,b)=>{o.value=c,s.step(c,b);let{x,z:S}=n.position;if(m!==xu(x/wu)||h!==xu(S/wu)){m=xu(x/wu),h=xu(S/wu),y=[];for(let e=m-f;e<=m+f;e++)for(let t=h-f;t<=h+f;t++){let n=e+`:`+t;if(!p.has(n)){let r=(e+.5)*wu,o=(t+.5)*wu,s=a(r,o),c=new Ke(new N(r,(s?.y||0)+.41,o),4.4);p.set(n,{i:e,j:t,sphere:c,bed:i?.at(e,t)})}y.push(p.get(n))}for(let[e,t]of p)(Math.abs(t.i-m)>f+2||Math.abs(t.j-h)>f+2)&&p.delete(e)}let C=[],w=[];for(let n of y){if(!e.intersectsSphere(n.sphere)&&!t.intersectsSphere(n.sphere))continue;let i=n.sphere.center,o=(x-i.x)**2+(S-i.z)**2;if(!(o>(d+2.84)**2)&&(o>(d*.78*.14-2.84)**2&&(n.hill??=ju(n.i,n.j,r,a,!0,n.bed),n.hill.length&&w.push(n.hill)),!(o>v[2]))){n.data??=ju(n.i,n.j,r,a,!1,n.bed);for(let e=0;e<3;e++)o<v[e]&&(n.data[e][0].length||n.data[e][2].length)&&C.push(n.data[e])}}_&&_.length===w.length&&_.every((e,t)=>e===w[t])||(u(w),_=w),g&&g.length===C.length&&g.every((e,t)=>e===C[t])||(g=C,l.forEach((e,t)=>e(C.map(e=>e[t]))))}}function Iu(e,t,n){let r=Math.max(39-e,e-46,Math.abs(t-20)-1.52);if(r>=3)return n;let i=P.clamp(e,39,45.8),a=Math.abs(t-20)-1.48,o=Math.hypot(e-P.clamp(e,42.37,43.05),t-19),s=Math.max(n,.93-.91*Math.max(0,o-.48),Jn(i)-.73*Math.max(0,r-.75));for(let t=0;t<5;t++){let n=39+t*1.7,r=Math.hypot(e-n,a);s=Math.max(s,Jn(n)+.57-.92*Math.max(0,r-.33))}return s}function Lu(e,t,n){if(Math.abs(e.z-20)>n+2.6||Math.abs(e.x-43.25)>n+3.6)return n;let r=Math.hypot(t.x,t.z);if(r<.01)return n;for(let i of[40.7,45.8])for(let a of[18.52,21.48]){let o=i-e.x,s=a-e.z,c=(o*t.x+s*t.z)/(r*r);if(c<=0||c>=n+.85)continue;let l=Math.abs(o*t.z-s*t.x)/r,u=e.y+t.y*c,d=(1-P.smoothstep(l,.29,1.13))*(1-P.smoothstep(u-Jn(i),2.5,3.2));n=P.lerp(n,Math.min(n,Math.max(1.15,c-.85)),d*P.smoothstep(c,0,.85))}return n}function Ru(){let e,t=-1/0,n=!1;return(r,i,a,o=!1)=>{(e===null||o)&&i&&(t=r,n=!1),e=i;let s=r-t;return!n&&s>=.31&&Number.isFinite(s)&&(n=!0,a?.(`crossing`)),{tilt:s<4.2?.77*Math.sin(10.13*s)*Math.exp(-1.28*s):0,pulse:s>=.31&&s<5.91?s-.31:-1}}}function zu(e,t,n){let r=new xe(1,1,8,20),{position:i,uv:a,normal:o}=r.attributes,s=new F(r,t);s.name=`Spring line`,s.castShadow=s.receiveShadow=!0,e.add(s);let c=new N,l=new N,u=new N,d=new N,f=new N(45.8,.643,20+n*1.629),p=new N(-1.087,.715,n<0?-1.48:1.23);r.boundingSphere=new Ke(f,1.14);let m=new N(0,1,0);for(let e=0;e<=20;e++)for(let t=0;t<=8;t++)a.setXY(e*9+t,t/8,e/20*3.97);return e=>{c.copy(p).applyMatrix4(e.matrix),l.subVectors(c,f),u.crossVectors(l,m).normalize();let t=P.clamp((.88-l.length())*.63,.036,.172);for(let e=0;e<=20;e++){let n=e/20;d.copy(l),d.y-=4*t*(1-2*n),d.cross(u).normalize();for(let r=0;r<=8;r++){let a=r*2*Math.PI/8,s=e*9+r,c=Math.cos(a),p=Math.sin(a),m=u.x*c+d.x*p,h=d.y*p,g=u.z*c+d.z*p,_=.021+.0014*Math.cos(a*3+71*n);i.setXYZ(s,f.x+n*l.x+m*_,f.y+n*l.y-4*t*n*(1-n)+h*_,f.z+n*l.z+g*_),o.setXYZ(s,m,h,g)}}i.needsUpdate=o.needsUpdate=!0}}function Bu({ferry:e,group:t,mapped:n,put:r,moving:i,pulse:a,tex:o={},mobile:s}){let c=Ba(n(`flax`),o);c.side=2;let l=Va(e,o,s),u=[];for(let e=0;e<=132;e++){let t=e/132,n=2*Math.PI*4*(t-1);u.push(new N(.155*Math.sin(n),.156*t,.155*Math.cos(n)))}let d=new ve(u),f=new Dt(d,s?88:144,.021,10),p=f.attributes.uv;for(let e=0;e<p.count;e++)p.setXY(e,p.getY(e),p.getX(e)*d.getLength()/.226);let m=[];for(let e of[-1,1]){for(let t of[44.1,45.8])r(f,c,t,.487,20+e*1.48,1,1,1,e<0?Math.PI:0);m.push(zu(t,c,e))}let h=Ru(),g=new Ht;g.name=`Ferry yoke`,g.position.set(0,2.38,-.095),e.add(g);let _=i(`FoundersBell`);_.name=`Crossing bell`,g.add(_),_.scale.setScalar(.423),_.position.y=-1.133217,_.rotation.y=Math.PI/2;let v=n(`weathered_brown_planks`,0xf3cb98),y=n(`antique`,0xab6137);y.metalness=.56;function b(t,n,r,i,a=0){let o=new F(t,n);o.position.set(0,r,i),o.rotation.x=a,o.castShadow=o.receiveShadow=!0,e.add(o)}b(new Se(.091,.106,1.761),v,2.38,-.634),b(new Se(.077,.086,1.055),v,2.064,-.997,-.623);let x=new Se(.111,.129,.054);for(let e of[-1.22,-.394,.196])b(x,y,2.38,e);let S=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);return(t,n,r,i)=>{l(t),e.updateMatrix();for(let t of m)t(e);let{tilt:o,pulse:s}=h(t,n,r,i);g.rotation.z=S?.matches?0:o-e.rotation.z,a.value.set(S?.matches?-1:s,n===`voice`?1:n===`sluice`?2:3)}}function Vu(e){let t=new xe(1,1,e?18:32,3),{position:n,uv:r}=t.attributes,i=[];for(let e=0;e<n.count;e++){let t=r.getX(e),a=(1-r.getY(e))*.993+.007,o=.097+6.068*t,s=1+.096*Math.sin(9*o+.61*a)+.034*Math.cos(21*o),c=a*Math.cos(o)*s,l=a*Math.sin(o)*s;n.setXYZ(e,c,.017+.05*a*a+.03*a*Math.sin(4*o),l),r.setXY(e,.5+.414*c,.5+.414*l);let u=.49+.46*a+.09*Math.sin(6*o);i.push(u,u,u)}return t.setAttribute(`color`,new M(i,3)),t.computeVertexNormals(),t.name=`Lily pads`,t.userData.viewRange=28,t}function Hu({put:e,prefab:t,terrain:n,mapped:r,mobile:i}){let a=Du(n),o=Vu(i),s=r(`leafy_grass`,0xbad669);s.vertexColors=!0,s.side=2,s.normalScale.setScalar(.16),s.roughness=.39;let c=238,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296,u=[[44.3,23.21],[44.58,24.53],[44.34,28],[46.49,17.2],[47.4,16.07],[45.33,30.73]];for(let e of[-35,-24,-17,-14,-2,3,7,16,19,24,27,34,41])u.push([kn(e)+(e%3?-1:1)*2.65,e]);for(let[n,r]of u){let c=[];for(let u=0;u<37;u++){let d=n+(l()-.5)*1.63,f=r+(l()-.5)*2.42,p=.081+.136*l(),m=6.28*l(),h=rr-a(d,f).y;if(!(h<.09||h>1.17||d>45.81&&Math.abs(f-20)<3.86||c.some(([e,t,n])=>Math.hypot(e-d,t-f)<.83*(p+n)))&&(c.push([d,f,p]),e(o,s,d,rr+.003+u%5*.002,f,p*.91,p,p,m,0,0,[0x9ca85e,8435859,0xc0cf85,0xf5f988,0xbdca7c][u%5]),c.length%6==1&&t(`WaterLily`,d,rr+.009,f,m,.67+2.86*p),c.length===(i?9:17)))break}}}var{smoothstep:Uu}=P,[Wu,Gu]=Zn(`post`),Ku=(...e)=>new N(...e),qu=Ku(0,1,0),Ju=e=>e>0?0:Math.PI,Yu=(e,t,n)=>Ku(Wu,e+1.336,Gu+n*t),Xu=`Oh, Linn. I know this part.`;function Zu({prefab:e,moving:t,blocks:n,put:r,tex:i,box:a,brass:o,orb:s}){let c=Yn(Wu,Gu)-.036;n.push([Wu,Gu,.43,c+1.88]),e(`LetterChest`,Wu,c,Gu,Math.PI);let l=t(`LetterSwallows`);l.rotation.y=Math.PI,l.position.set(Wu,c+1.676,Gu),l.visible=!1;for(let e of[-1,1]){r(a,o,Wu+e*.158,c+1.678,Gu,.13,.006,.097);for(let t of[-1,1])r(a,o,Wu+e*.134,c+1.682,Gu+t*.027,.049,.008,.013,0,0,0,0xa5692c)}let u=document.createElement(`canvas`);u.width=1024,u.height=352;let d=u.getContext(`2d`);d.fillStyle=`#132927`,d.fillRect(0,0,1024,352),d.strokeStyle=d.fillStyle=`#ffe2a0`;for(let e of[6,17])d.lineWidth=e===6?8:3,d.strokeRect(e,e,1024-2*e,352-2*e);d.textAlign=`center`,d.font=`bold 92px Georgia, serif`,d.fillText(`FOR LETTERS`,512,159),d.font=`bold 67px Georgia, serif`,d.fillText(`LOST IN THE FLOOD`,512,246);for(let e of[-1,1])d.save(),d.translate(512,0),d.scale(e,1),d.beginPath(),d.moveTo(20,59),d.bezierCurveTo(93,20,225,78,342,59),d.stroke(),d.beginPath(),d.moveTo(0,268),d.bezierCurveTo(64,272,168,315,351,295),d.bezierCurveTo(181,327,75,278,0,294),d.fill(),d.restore();let f=new fe(u);f.colorSpace=Ve,f.anisotropy=4;let p=new Yt({map:f,roughness:.48,metalness:.27,normalMap:i[`antique-n`]});p.normalScale.setScalar(.061),p.addEventListener(`dispose`,()=>f.dispose());let m=new xe(1,1);m.name=`Flood letter enamel`;for(let e of[-1,1]){r(m,p,Wu,c+1.186,Gu+e*.294,.397,.136,1,Ju(e));for(let t of[-1,1]){r(a,o,Wu+t*.241,c+1.399,Gu+e*.286,.012,.09,.024);for(let n of[1.124,1.248,1.395])r(s,o,Wu+t*(n>1.3?.24:.186),c+n,Gu+e*.296,.009);for(let n=0;n<8;n++)r(s,o,Wu+.311*t,c+1.013+n*.071,Gu+e*.265,.0076)}r(a,o,Wu,c+1.354,Gu+e*.292,.497,.013,.046)}return l}function Qu(e,t){let n=Uu(e,.06,.57)*(1-Uu(e,1.18,1.78)),r=Uu(e,.81,1.29),i=1-Uu(t,.92,1.54);return{amount:n,read:1-r*.76,lift:1,fade:r,low:!1,near:i*.68,ledge:0,turn:Uu(e,0,.42),lean:n*(.026+.11*r)*(1-i),glance:n*(.26-.16*r),examine:0}}function $u(e,t,n,r){let i=Yu(r,n,.612),a=i.clone();a.x=t.x,a.y=Math.max(i.y,t.y)+.076;let o=Uu(e,.94,1.78),s=t.clone().lerp(a,o).lerp(a.clone().lerp(i,o),o);return s.z-=n*.464*Uu(e,1.78,2.31),s}function ed(e,t,n,r){let i=t.group.getObjectByName(`OilskinLetter`),a=t.group.getObjectByName(`LetterSwallows`),o=t.group.getObjectByName(`Spindle thread`),s=o.getObjectByName(`Palm light`),c=i.userData.phase,l=e.position.x-Wu,u=e.position.z-Gu,d=u<0?-1:1,f=Yn(Wu,Gu)-.036,p=e.rotation.y,m=Math.hypot(l,u),h=Math.atan2(l,u)-p+.17,g=Math.atan2(Math.sin(h),Math.cos(h)),_=new ye().setFromAxisAngle(qu,Ju(d)),{yaw:v,pitch:y,zoom:b}=n,x=0,S=Ku(),C=new ye;function w(t){x+=t;let n=Qu(x,m);return e.rotation.y=p+g*n.turn,x-t<2.22&&x>=2.22&&r(),n}function T({touch:e,tilt:t}){x<.94&&(S.copy(e),C.copy(t)),i.visible=x>.37&&x<2.31,c.value=1-Uu(x,.37,.74),i.position.copy($u(x,S,d,f)),i.quaternion.slerpQuaternions(C,_,Uu(x,.94,1.58)),i.scale.setScalar(.673),i.traverse(e=>{e.isMesh&&(e.castShadow=c.value===0)});let n=Uu(x,.34,.81),r=Uu(x,.94,1.78),l=Math.sin(n*Math.PI)+.67*Math.sin(r*Math.PI);s.position.copy(i.position),s.position.y+=.057,s.scale.setScalar(.36*l),o.visible=l>.001;for(let[e,t]of o.children.entries()){if(t===s)continue;let n=e/(o.children.length-1);t.position.copy(i.position),t.position.x+=.113*Math.sin(e*3.2+x*7),t.position.y+=.043+.091*Math.cos(e*2.35+x*8),t.position.z+=d*(.33*n*r+.061*Math.cos(e*3.2)),t.scale.setScalar((.024+.044*(e%3==0))*(1-n)*l)}let u=Uu(x,2.17,2.89);a.visible=u>0,a.position.y=f+1.411+.265*u+.022*Math.sin(Math.PI*u)**2}function E(){i.visible=o.visible=!1,c.value=0,a.visible=!0,a.position.y=f+1.676}let D=Math.abs(l)<.16?-d:l>0?-1:1;function O(t,r,i){if(n.yaw!==v||n.pitch!==y||n.zoom!==b||x>=4.92)return!1;let a=Uu(x,2.04,3.26),o=Uu(x,3.35,4.52),s=Math.max(0,1.45-r.aspect)*.45,c=1-Uu(x,1.18,1.86),l=Ku(Wu+D*(.513+.07*a+.29*c),f+1.67+.29*a+.17*c,Gu+d*(1.015+.24*o+s+.26*c)),u=Ku(Wu,f+1.356+.356*a,Gu+d*(.403-.39*a+.296*c));if(x<1.18){let t=t=>Ku(...t).applyAxisAngle(qu,p+g).add(e.position),n=1-Uu(m,.92,1.54);r.position.copy(t([.737,1.705,.16+s])),i.copy(t([.246,1.321,-.416+.11*n])),O.distance=r.position.distanceTo(i)}else r.position.copy(l),i.copy(u),O.distance=l.distanceTo(u);return!0}return O.post=!0,{pose:w,draw:T,finish:E,view:O,posting:!0,get ended(){return x>=4.93}}}var{smoothstep:td,clamp:nd,lerp:rd}=P,id=(e,t,n)=>new N(e,t,n),ad=e=>e.getWorldPosition(id()),od=e=>e.getWorldQuaternion(new ye),sd=id(0,1,0);function cd(e,t,n,r,i){let a=t.clone().sub(e),o=nd(a.length(),Math.abs(r-i)+.014,r+i-.009);a.lengthSq()<1e-10&&a.set(0,0,-1),a.normalize();let s=n.clone().addScaledVector(a,-n.dot(a));s.lengthSq()<1e-8&&s.crossVectors(a,Math.abs(a.y)<.9?sd:id(1,0,0));let c=(r*r-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(0,r*r-c*c));return{elbow:e.clone().addScaledVector(a,c).addScaledVector(s.normalize(),l),wrist:e.clone().addScaledVector(a,o)}}function ld(e,t,n,r){let i=od(e.parent),a=new ye().setFromUnitVectors(t.normalize(),n.normalize()),o=i.clone().invert().multiply(a).multiply(i).multiply(e.quaternion);e.quaternion.slerp(o,r)}function ud(e,t,n,r,i){let a=[t,n,r],o=a.map(()=>new ye),s=!1,c=()=>i?ad(i).sub(ad(r)).multiplyScalar(.78):id(.004,-.078,0).applyQuaternion(od(r));function l(){if(s){for(let[e,t]of a.entries())t.quaternion.copy(o[e]);s=!1}}function u(i){if(!i)return;let{amount:l,read:u,low:d,near:f,ledge:p}=i;for(let[e,t]of a.entries())o[e].copy(t.quaternion);s=!0;let m=ad(t),h=ad(n),g=ad(r),_=id(0,0,-1).applyQuaternion(e.quaternion),v=id(1,0,0).applyQuaternion(e.quaternion),y=rd(rd(.485,.339,u),.117,f),b=m.clone().addScaledVector(_,y).addScaledVector(v,rd(.052,.096,u)+.126*f);b.y=e.position.y+rd(d?.88:1.161,1.254,u),d||(b.y=rd(b.y,Math.max(b.y,p+.136),f)),i.display&&(b.addScaledVector(v,.123),b.y+=.043);let x=cd(m,b,v.clone().multiplyScalar(.61+.45*f).addScaledVector(sd,-1).addScaledVector(_,-.52),m.distanceTo(h),h.distanceTo(g));ld(t,h.sub(m),x.elbow.sub(m),l);let S=ad(n);ld(n,ad(r).sub(S),x.wrist.sub(S),l);let C=_.clone().addScaledVector(v,-.19-.24*u).addScaledVector(sd,.04+.32*u);ld(r,c(),C,l),i.palm=ad(r).add(c())}return{clear:l,apply:u}}function dd(e,t){let n=td(e,.094,.58)*(1-td(e,1.53,1.97)),r=td(e,.718,1.185);return{amount:n,read:r,lift:td(e,.327,.787),fade:td(e,1.287,1.639),low:t,examine:td(e,.04,.913)*(1-td(e,1.35,1.97)),lean:n*rd(t?.323:.184,.029,r),glance:n*rd(t?.424:.254,.293,r),turn:td(e,0,.389)}}function fd(e,t,n){let r=n===`key`,i=t.group.getObjectByName(r?`ThornKey`:`OilskinLetter`),a=ad(i),o=od(i),s=e.position.x-a.x,c=e.position.z-a.z,l=Math.hypot(s,c),[u,d]=Zn(n),f=1-td(r?Math.hypot(e.position.x-u+.64,e.position.z-d+.41)-.81:Math.hypot(e.position.x-u,e.position.z-d)-.99,.35,.873),p=e.rotation.y,m=Math.atan2(s,c)-p+.13,h=Math.atan2(Math.sin(m),Math.cos(m)),g=c<(r?-.04:Math.abs(s)*.24),_=t.group.getObjectByName(`Spindle thread`),v=_.children,y=i.userData.phase,b=i.scale.clone(),x=_.getObjectByName(`Palm light`),S=0;function C(t){S+=t;let n=dd(S,r);return n.seal=S-t<1.287&&S>=1.287,n.near=f,n.ledge=a.y,n.lean*=1-.76*f,e.rotation.y=p+h*n.turn,n}function w(){i.visible=_.visible=!1,y.value=0}function T(e){let{palm:t,lift:n,fade:s,amount:c,touch:u,tilt:d}=e,p=td(n,0,.96),m=a.clone().lerp(u,p);m.y+=(.093+.072*l+.036*f)*Math.sin(Math.PI*p),i.position.copy(m),i.scale.copy(b).multiplyScalar(rd(1,r?.55:.673,p)),i.quaternion.slerpQuaternions(o,d,p),i.visible=s<1,y.value=g?Math.max(s,td(n,.012,.2)*(1-td(n,.76,.978))):s,i.traverse(e=>{e.isMesh&&(e.castShadow=y.value===0)}),_.visible=c>.01;let h=c*(1-td(n,.6,1)),C=c*(.38*Math.sin(Math.PI*n)+.55*Math.sin(Math.PI*s));x.position.copy(t).addScaledVector(sd.clone().applyQuaternion(d),.039),x.scale.setScalar(C);let w=v.length-1;for(let e=0;e<w;e++){let n=v[e],r=(e/w+S*1.35)%1,i=r*10.6+S*9.1,a=Math.sin(r*Math.PI)*(.027+l*.008),o=Math.sin(Math.PI*s);n.position.lerpVectors(m,t,r),n.position.x+=a*Math.cos(i)+o*.23*Math.sin(e*3.1+S),n.position.z+=a*Math.sin(i)+o*.16*Math.cos(e*4.29+S),n.position.y+=a*(Math.sin(i)-1.2)+o*(.412*r-.11),n.scale.setScalar((.056+.05*(e%3==0))*(h+o*.87))}s>=1&&(_.visible=S<1.79)}return{pose:C,draw:T,finish:w,get ended(){return S>=1.97}}}var pd={Della:[[[42.2,41.1,41.9,44.5,49.7],[41.6,41.2,41.7,43.2,48.3],[41.4,41.4,41.9,42.3,47.4],[41.6,42,42.3,42.2,46.9],[42.1,42.6,42.9,42.7,46.7],[42.5,43.1,43.3,43,46.7],[42.8,43.5,43.7,43.5,46.8],[43.1,43.8,44.1,43.8,46.8],[43.3,44,44.3,44.1,47],[43.4,44.2,44.4,44.2,47],[43.3,44.2,44.4,44.2,47.1],[43.2,44.1,44.4,44.1,47.2],[43,44,44.2,43.9,47.2],[42.6,43.7,44,43.7,47.2],[42.2,43.4,43.6,43.5,47.1],[41.7,43,43.2,43,46.9],[41.1,42.4,42.7,42.5,46.7],[40.4,41.7,42.1,42.4,46.7],[39.3,40.5,41.3,42.3,46.6],[38.1,38.9,40.6,42.8,46.8],[36.9,37.4,39.8,43.5,47]],[[41.5,41.2,41.6,43.3,48.6],[41.2,41.3,41.7,42.4,47.5],[41.3,41.8,42,42,46.7],[41.6,42.3,42.5,42.2,46.4],[42.1,42.8,43,42.6,46.2],[42.5,43.3,43.4,43.1,46.1],[42.8,43.6,43.8,43.3,46],[43,43.9,44.1,43.6,45.9],[43.1,44,44.2,43.8,45.8],[43.1,44.1,44.4,43.8,45.6],[43.1,44.2,44.4,43.8,45.5],[43,44.1,44.3,43.7,45.3],[42.8,44,44.2,43.5,45.1],[42.5,43.7,43.9,43.3,44.8],[42.1,43.4,43.6,43,44.5],[41.6,43,43.1,42.6,44.1],[41.1,42.5,42.6,42.1,43.7],[40.4,41.9,42,41.5,43.1],[39.5,40.7,40.5,40.6,42.5],[38.2,38.4,38.1,39.3,41.9],[36.5,35.9,35.4,37.5,41.2]]],Remy:[[[92.4,89.7,89.3,92.9,99.7],[90.3,88.7,88.5,91,98.7],[89.4,88.8,88.7,89.7,97.1],[89.1,89.5,89.5,89.4,95.8],[89.5,90.3,90.4,89.9,94.9],[90,90.9,91,90.5,94.3],[90.4,91.3,91.5,90.8,93.9],[90.7,91.8,91.8,91.2,93.5],[90.9,92,92.1,91.4,93.4],[91,92.2,92.3,91.6,93.5],[91,92.2,92.3,91.6,93.8],[90.9,92.2,92.3,91.6,94.4],[90.7,92,92.1,91.4,94.6],[90.3,91.7,91.8,91.2,94.9],[89.9,91.3,91.4,90.8,95],[89.3,90.8,90.9,90.3,94.8],[88.6,90.2,90.3,89.7,94.5],[87.7,89.2,89.2,89,94.3],[86.2,87.7,87.5,89.6,94.2],[84.5,85.7,85.4,90.2,94.1],[82.6,83.8,83.8,90.5,93.7]],[[88.7,88.1,89.1,92.2,98.5],[88.4,88.4,89,90.9,97.3],[88.6,89.2,89.5,90.1,96.6],[89.1,89.8,90.1,90.1,96],[89.6,90.5,90.7,90.4,95.9],[90.1,91,91.2,90.9,95.9],[90.4,91.5,91.6,91.3,96],[90.7,91.8,91.9,91.6,95.8],[91,92.1,92.1,91.7,95.8],[91.2,92.2,92.3,91.8,95.7],[91.2,92.2,92.3,91.8,95.5],[91,92.2,92.2,91.9,95.2],[90.9,92,92.1,91.7,95],[90.6,91.8,91.9,91.5,94.6],[90.3,91.4,91.5,91.2,94.1],[89.8,90.9,91,90.8,93.5],[89.2,90.3,90.5,90.5,92.9],[88.3,89.6,89.7,90,92.4],[87,88.1,88.5,89.7,91.7],[85.1,85.4,86.6,89.5,91.2],[82.4,82.8,85.2,89.2,90.6]]],Linn:[[[97.1,96.7,96.8,98.3,102.5],[96.7,96.7,96.9,98,102.6],[97,97.3,97.6,97.9,103],[97.6,98.2,98.3,98.1,103.4],[98.5,99,99.1,98.9,103.9],[99.3,99.8,99.9,99.6,104.5],[100,100.5,100.6,100.2,105.2],[100.6,101.1,101.1,100.8,105.8],[101.1,101.6,101.7,101.4,106.3],[101.5,102,102.1,101.8,106.8],[101.8,102.3,102.4,102.2,107.1],[102,102.5,102.7,102.4,107.1],[102.1,102.7,102.8,102.6,107],[102.1,102.7,102.8,102.7,106.8],[102,102.6,102.8,102.7,107],[101.7,102.5,102.7,102.6,106.6],[101.4,102.3,102.4,102.4,106.2],[100.9,101.9,102.1,102.3,105.8],[100.2,101.1,101.8,102.9,105.6],[99.2,100.2,101.6,103.9,105.2],[98.3,98.8,101.3,104.8,105.1]],[[85,84.1,84.1,84.6,93.1],[84.1,84.1,84.2,84.2,91.3],[83.8,84.2,84.4,84.3,90.6],[83.6,84.4,84.6,84.4,90.5],[83.6,84.6,84.7,84.4,90.2],[83.6,84.6,84.8,84.5,89.8],[83.6,84.6,84.8,84.5,89.7],[83.5,84.7,84.8,84.5,89.6],[83.4,84.6,84.8,84.4,89.2],[83.3,84.5,84.6,84.2,88.9],[83.1,84.3,84.4,84,88.6],[82.9,84,84.1,83.8,88.3],[82.6,83.7,83.8,83.5,88],[82.2,83.3,83.4,83.1,87.5],[81.7,82.9,83,82.7,87.1],[81.1,82.4,82.5,82.2,86.5],[80.4,81.8,82,81.7,86.1],[79.8,81.2,81.3,81.1,85.8],[78.9,80.6,80.5,80.5,85.2],[77.8,79.7,79.3,79.9,84.7],[75.4,77.7,76.8,79.4,84.5]]],Ves:[[[132.2,131.9,132.7,135.2,141.1],[131.9,131.5,132.3,133.6,140],[131.7,131.8,132.1,132.4,138.8],[131.9,132.1,132.4,132.4,137.3],[132.1,132.6,132.9,132.6,136.6],[132.5,133,133.4,133.1,136],[132.8,133.5,133.8,133.4,135.6],[133,133.7,134.1,133.7,135.7],[133.2,133.9,134.3,133.9,135.7],[133.2,134.1,134.4,134,135.5],[133.1,134.1,134.5,134.1,135.2],[133,134.1,134.5,134.1,134.9],[132.7,133.9,134.3,134,134.7],[132.4,133.7,134.1,133.7,134.2],[131.9,133.3,133.8,133.4,133.6],[131.3,132.9,133.4,132.9,132.8],[130.5,132.4,132.9,132.4,132.2],[129.7,131.5,132.3,131.8,131.4],[127.9,130.3,131.8,131.2,130.4],[125.5,128.3,131.3,130.3,129.3],[123.5,125.6,130.7,128.7,128]],[[131.6,131.5,132.3,134.1,139.1],[131.3,131.3,131.9,132.6,137.9],[131.2,131.7,132.1,132.5,137.2],[131.6,132.2,132.5,132.8,136.7],[132,132.8,133,132.9,136.6],[132.4,133.2,133.4,133.3,136.5],[132.6,133.5,133.8,133.6,136.7],[132.8,133.8,134.1,133.9,136.6],[132.9,134,134.2,134,136.5],[133,134.1,134.4,134.1,136.5],[133,134.2,134.4,134.2,136.2],[133,134.2,134.4,134.2,136],[132.8,134,134.2,134.2,135.7],[132.6,133.8,134.1,134.1,142.9],[132.3,133.5,133.8,134.5,144.3],[132,133.2,133.6,136.3,145.2],[131.6,132.8,133.4,138.1,146.1],[131.1,132.3,133.4,139.9,146.7],[130.8,131.8,135,142,147],[130.9,134,137.5,143.7,147.1],[135,136.9,140.2,144.7,146.4]]],Mara:[[[89.3,88.3,87.4,90.9,94.8],[89.1,88.2,88,89.2,94.4],[88.7,88.1,88.7,88.5,94],[88.5,88.1,88.1,88.5,93.2],[88.6,88.1,86.4,89.2,90.9],[88.8,87.6,86.2,91.2,90.3],[88.9,86.5,86.8,89.9,89.8],[89.8,86.9,87.3,90.7,90.3],[89.9,87.2,87.6,87.5,90.7],[90,87.5,87.9,87.5,91],[90.3,87.5,87.9,87.6,91.2],[89.5,87.5,87.9,87.6,91.3],[89.3,87.4,87.8,87.4,91.3],[89.7,87.1,87.5,87.1,91.2],[89.3,86.7,87.1,86.8,91],[89,86.1,86.5,89,91],[88.4,85.3,85.7,91.6,91],[88.5,84.3,84.7,91.6,90.9],[88.2,84.2,85.7,88.7,90.7],[87.5,84,88.2,88.5,90.3],[83.6,83.8,88.5,88.4,89.7]],[[89.2,88.4,87.9,89.1,94.6],[88.9,88.3,88.4,88.4,94.1],[88.6,88.2,88.6,88.2,93.6],[88.6,88.2,86.7,89.1,91.9],[88.8,88,85.7,91.5,90.4],[88.9,86.7,86.4,90.2,89.8],[89.1,86.6,87,90.7,90.3],[89.1,87.1,87.5,87.5,90.7],[89.8,87.3,87.7,87.4,91.1],[90,87.5,87.9,87.6,91.3],[90,87.6,87.9,87.5,91.3],[90,87.5,87.9,87.4,91.4],[89.6,87.3,87.6,87.2,91.3],[89,86.9,87.3,86.9,91],[89.3,86.4,86.8,87.4,90.9],[89,85.7,86.1,91.6,91],[88.7,84.9,85.2,91.1,91],[88.2,84.3,85,91.7,90.7],[87.4,84.2,88.4,88.5,90.4],[84.1,83.8,89,88.4,90],[82.6,85.4,89.4,88.2,89.4]]],Ivo:[[[114.6,113.7,110.2,111.7,111],[114.9,114.2,109.1,112.3,111.9],[115.2,114.8,109.4,112.9,113.4],[115.3,115.2,109.8,112.7,114.4],[115.3,115,110.2,111.7,115.6],[115.4,114.8,110.3,110.8,116.7],[115.9,114.6,111.3,111.7,118],[116.1,114.1,112.8,112.8,119.2],[115.9,113.4,113,112.4,120.5],[115.6,113,111.4,110.8,121.4],[115.1,113.1,110.7,110.3,121.9],[114.6,112.9,110.6,110.9,122.1],[114.1,112.3,111.1,110.3,122.1],[113.5,111.5,112.4,111.9,121.7],[112.7,110.6,112.2,113.2,121.4],[112,109.1,111.1,112.5,120.7],[111.1,108.4,109.5,111.3,120.1],[110.1,107.7,107.6,110.5,119.1],[108.8,106.9,105.2,113.1,117.9],[106.8,105.5,103.8,112.9,116.4],[104.1,103.1,104,112.3,114.8]],[[109.6,108.8,108.2,106.5,109],[109.7,109,107.3,107.1,108.2],[109.6,109.2,104.5,107.7,108.9],[109.7,108.8,104,108.3,109.8],[109.8,108.3,104.6,108.4,110.9],[109.9,107.6,105.2,108,111.9],[110.2,106.2,105.7,106.6,113],[110.1,105.3,104.6,105.6,113.9],[109.6,105,102.5,103.9,114.2],[108.8,104.2,101.9,103.1,114.5],[108.1,103.6,101.9,103.5,114.5],[107.2,103.4,101.3,103.2,114.4],[106.3,103.3,101.3,101.9,114.1],[105.4,103.2,102.4,103.1,113.6],[104.4,101.8,102.9,103.4,112.8],[103,99.9,101.6,102.2,112],[101.7,98.1,99.4,102.6,111.2],[100.1,97.2,96,102.8,110.1],[97.7,95.5,91.5,102.5,108.7],[94,91.4,91.7,101.5,106.9],[89.1,86.4,92.3,100.1,104.8]]]},{smoothstep:md,clamp:hd,lerp:gd}=P,_d=()=>new N,vd={della:`Della`,remy:`Remy`,sister:`Linn`,ves:`Ves`,ivo:`Ivo`};function yd(e,t){let n=pd[t].map((e,n)=>{let[r,i]=To[t][n];return new N(r,i,e[10][2]).multiplyScalar(.001)}),{skeleton:r}=e,i=r?.bones.findIndex(e=>e.name===`Head`),a=new qt,o=_d(),s=_d(),c=_d(),l=_d(),u=_d(),d=ko(e.material).attention,f;function p(){if(r){let t=r.bones[i];t.updateWorldMatrix(!0,!1),a.multiplyMatrices(t.matrixWorld,r.boneInverses[i]).multiply(e.bindMatrix)}else e.updateWorldMatrix(!0,!1),a.copy(e.matrixWorld);o.copy(n[0]).applyMatrix4(a),s.copy(n[1]).applyMatrix4(a).sub(o),o.addScaledVector(s,.5),f=.5*s.length(),s.normalize(),c.setFromMatrixColumn(a,1),l.crossVectors(s,c).normalize(),c.crossVectors(l,s)}function m(e,t,n=0){u.subVectors(e,o);let r=u.length();if(r<.08||t<=0)return;u.divideScalar(r);let i=hd(12*u.dot(s)+n,-4.8,4.8),a=hd(12*u.dot(c),-3.85,3.04),l=hd(12*f/r,.08,.91);d.y=gd(d.y,i,t),d.z=gd(d.z,a,t),d.w=gd(d.w,l,t)}return{measure:p,aim:m,centre:o}}function bd(e,t){return yd(e.getObjectByName(t+` lashes`).parent,t)}function xd(e,t,n){let r=bd(e,`Mara`),i=bd(n?.actor||t.icon,vd[t.id]),a=t.icon.getObjectByName(`SeaCoat`),o=t.icon.getObjectByName(`RidgeStar`),s=_d(),c=_d();function l(e,t,n,r,i){if(!n)return;let a=1-md(Math.max(Math.abs(n.turn||0)*6,Math.abs(n.focus||0),Math.abs(n.aside||0)),0,.79),o=hd(i,0,1);c.copy(t.centre).lerp(s,o);let l=hd(n.gaze,-.4,.4)*.63*(1-o);e.aim(c,r*gd(a,1,o),l)}return(e,t,n,c,u)=>{if(n.song)return;r.measure(),i.measure();let d=0;u?.touch?(s.copy(u.touch),d=md(u.amount,.52,.96)):a&&c>0?(a.localToWorld(s.set(.082,1.145,.362)),d=c):o&&n.line?.file===`your-promise`&&!n.turn&&(o.localToWorld(s.set(-.008,.043,-.004)),d=md(-e.aside,0,1.42)),l(r,i,e,1,d),l(i,r,t,1-(t?.glance??0),o?0:d)}}function Sd(e,t,n,r,i){let a=t.x-e.x+n.x*r,o=t.z-e.z+n.z*r,s=a*a+o*o;if(s<1e-8)return 1;let c=1;for(let[n,r,l,u=1/0]of i){if(u<t.y-.05)continue;let i=n-e.x,d=r-e.z,f=i*a+d*o;if(f<=0)continue;let p=i*o-d*a,m=(l+.19)**2*s-p*p;m<=0||(c=Math.min(c,Math.max(0,(f-Math.sqrt(m))/s)))}return c}var Cd=.78,wd=.58,Td=[0,1,2].map(e=>{let t=e?1.69:1.82,n=1.446-.47*e,r=e?.391:.593,i=1.82+1.13*e,a=e?1.803+1.13*(e-1):.55,o=(.52+Math.sqrt(.52**2+4*t*(i-a)))/(2*t);return{reach:r,drop:t,arrival:o,height:a*Cd,radius:(n+o*r)*Cd,point:e=>[n+r*e,i+.52*e-t*e*e]}});function Ed(e){return Td.map((t,n)=>e-(3-n)*wd)}function Dd(e){return e<0?0:Math.min(3,1+Math.floor(e/wd))}function Od(e,t){return Math.min(1,Math.max(0,e)/1.82)*.69/(1+t*t*.058)}var kd={height:.043,inner:2.48,outer:3.33,x:2.92,width:.84,runs:[[-17.13,-14.38],[-13.62,-6.38],[-5.62,-4.05],[4.05,5.62],[6.38,10.17]]};function Ad(e,t){let n=Math.hypot(e,t);return n>=kd.inner&&n<=kd.outer||Math.abs(Math.abs(e)-kd.x)<=kd.width/2&&kd.runs.some(([e,n])=>t>=e&&t<=n)}function jd(e,t,n){return Md(e,t,n,2.277)}function Md(e,t,n,r){let i=-(e.x*t.x+e.z*t.z),a=e.x*t.z-e.z*t.x;if(i<=0||i>=n||Math.abs(a)>=r)return null;let o=Math.hypot(e.x,e.z),s=a>0?1:-1,c=Math.min(.91,Math.max(0,(o-r-.28)/o)),l=Math.sqrt(1-c*c)*s;return{x:(-e.z*l-e.x*c)/o,z:(e.x*l-e.z*c)/o}}var Nd=(e,t,n)=>Math.max(t,Math.min(e,n)),Pd=5.32,Fd=7.6,Id=5.4,Ld=[[8.13,5,-Math.PI/2],[-8.13,-5,Math.PI/2],[5.3,-13.68,0]],Rd=-.115,zd={height:1.718,offset:.79,reach:1.61,drop:1.98,arc:.42},{height:Bd,offset:Vd,reach:Hd,drop:Ud,arc:Wd}=zd,Gd=(Wd+Math.sqrt(Wd*Wd+4*(Ud+Wd)*(Bd-Rd)))/(2*(Ud+Wd)),Kd=Ld.map(([e,t,n])=>[e+(Vd+Hd*Gd)*Math.sin(n),t+(Vd+Hd*Gd)*Math.cos(n)]),qd=[[9.49,5],[-9.49,-5],[5.3,-14.97]];function Jd(e,t){return-.45*Nd(Math.min(7.85-Math.abs(e),13.3-Math.abs(t))/1.17,0,1)}function Yd(e,t,n=Fd){let r=t*Math.PI/2;return[(e?1:-1)*(Id+n*Math.cos(r)),t*Pd,-10.4-n*Math.sin(r)]}function Xd(e,t){let n=e?1:-1;return t?[n*4.29,Pd,-18]:[n*13,0,-9]}var Zd=[3.24,15.28];function Qd(){let e,t={up:!1,watch:!0,get moving(){return!!e},get height(){return e?.y??(t.up?5.32:void 0)},get camera(){if(!e)return null;let[t,n,r]=Yd(e.id,e.y/Pd,2.6999999999999993);return[t,n+3.46,r+1.66]},limit(e){e.x=Nd(e.x,-5.27,5.27),e.z=Nd(e.z,-19.79,-16.97)},enter(n,r){if(e)return;let i=[Xd(n,!1)];for(let e=0;e<=32;e++)i.push(Yd(n,e/32));i.push(Xd(n,!0)),t.up&&i.reverse(),e={id:n,points:i,k:0,y:r.y}},advance(n,r,i){if(!e)return!1;let a=i?1/0:r*3.86;for(;a>0&&e.k<e.points.length;){let[t,r,i]=e.points[e.k],o=Math.hypot(t-n.x,r-e.y,i-n.z),s=o?Math.min(1,a/o):1;n.x+=(t-n.x)*s,n.z+=(i-n.z)*s,e.y+=(r-e.y)*s,s===1&&e.k++,a-=o}return e.k<e.points.length?!1:(t.up=!t.up,e=null,!0)}};return t}function $d(e){let t=Ld.map((t,n)=>Number(e.includes(n)));return{diverted:t,fall:1-.26*t.reduce((e,t)=>e+t,0)}}var ef=-12.77;function tf(){let e=-1,t=0,n=!1;return{get radius(){return e<0?-10:(e-1.24)*5.11},tick(r,i,a,o,s){let c=Jd(i.x,i.z)<-.14;if(a.length===3){e=-1;return}if(e<0){if(!c)return;e=0,o(!0)}e+=r,e>=7-1e-9&&(e=Math.max(0,e-7),n=!1,o(!1));let l=Math.hypot(i.x,i.z-ef)-this.radius;!n&&l<=.21&&t>.21&&c&&(n=!0,s(16-a.length*4,i.x,i.z-ef)),t=l}}}var nf=2.46,rf=[.21,1.53],af=1.14,of=3.03;function sf(){let e=-1,t=!1,n=rf.map(()=>({point:null,hit:!1}));return{get active(){return e>=0},get strength(){return e<0?0:Math.min(1,e*3,(of-e)*3)},begin(){return!t&&(t=!0,e=0,!0)},cancel(){e=-1},tick(t,r,i,a){if(!(e<0)){e+=t;for(let[t,o]of n.entries())if(!(e<rf[t])&&(o.point||(o.point=r.clone(),i(t,o.point)),!o.hit&&e>=rf[t]+af)){o.hit=!0;let e=o.point;a(t,e,Math.hypot(e.x-r.x,e.z-r.z)<nf)}e>=of&&(e=-1)}},progress(t){return e<0?0:P.clamp((e-rf[t])/af,0,1)}}}function cf(e,t,n,r,i){let a=sf(),o=i?32:58,s=new xe(.31,.43,4,6),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e);c.setZ(e,.038*Math.sin(13*n+3*t)+.47*t*t+.32*t*n)}s.computeVertexNormals();let l=new Yt({map:n,side:2,roughness:.71,emissive:0xffc475,emissiveIntensity:.42});l.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 q=vMapUv;
      // Ragged ink, gaps between words and a rubric at the top of each leaf.
      vec2 margin=abs(q-.5);
      float edge=max(margin.x,margin.y);
      float frame=1.-smoothstep(.002,.005,abs(edge-.428));
      float row=floor(q.y*18.);
      float strokes=fract(q.x*59.+row*.31);
      float word=step(.13,fract(q.x*6.37+row*.43));
      float line=smoothstep(.18,.25,fract(q.y*18.))*(1.-smoothstep(.46+.22*strokes,.73,fract(q.y*18.)));
      float ink=word*line*(.55+.45*step(.31,strokes))*step(.125,q.x)*step(q.x,.77+.11*sin(46.*row))*step(2.,row)*step(row,13.);
      float flourish=step(.812,q.y)*step(q.y,.881)*step(margin.x,.239)*step(.15,fract(q.x*21.));
      diffuseColor.rgb*=mix(vec3(1.,.84,.62),vec3(.17,.04,.01),ink);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.47,.055,.018),max(frame,flourish));`)};let u=new bt(s,l,o);u.visible=!1,u.frustumCulled=!1,e.add(u);let d=new ae,f=rf.map(()=>{let e=new Ht;t.add(e),e.visible=!1,r.ring(e,0xd66aff,nf,.086);let n=r.ring(e,0xffacda,nf,.108),i=[];for(let t=0;t<13;t++){let n=t*Math.PI*2/13,a=r.glow(e,0xc086ff,.33,.13);a.position.set(nf*Math.cos(n),.13,nf*Math.sin(n)),i.push(a)}return{group:e,inner:n,stars:i}});function p(){a.cancel(),u.visible=!1;for(let e of f)e.group.visible=!1}return{get active(){return a.active},get strength(){return a.strength},begin:a.begin,cancel:p,tick(e,t,n,r,i,s){if(a.tick(e,r,(e,t)=>{let{group:n}=f[e];n.position.copy(t),n.visible=!0,i(t)},(e,t,n)=>{f[e].group.visible=!1,s(t,n)}),!a.active)p();else{for(let[e,n]of f.entries()){if(!n.group.visible)continue;let r=a.progress(e);n.inner.scale.setScalar(nf*(1-r)),n.group.rotation.y=t*1.12;for(let[e,i]of n.stars.entries())i.position.y=.13+r*(.29+.21*Math.sin(t*7+e))}u.visible=!0;for(let e=0;e<o;e++){let r=e%2,i=f[r],o=a.progress(r),s=t*(2.4+.84*Math.cos(e))+e*2.39996,c=.95+.41*Math.sin(e*13.3+t);if(d.position.copy(n),d.position.x+=Math.cos(s)*c,d.position.z+=Math.sin(s)*c,d.position.y+=.46+1.68*Math.sin(s*.51+e*1.24),i.group.visible&&e%3){let t=i.group.position,n=P.smoothstep(o,.03,.77),r=1.98+.51*Math.sin(e*3.1);d.position.x=P.lerp(d.position.x,t.x+r*Math.cos(s),n),d.position.z=P.lerp(d.position.z,t.z+r*Math.sin(s),n),d.position.y=P.lerp(d.position.y,t.y+.12+3.89*(1-o*o*o),n)+1.2*Math.sin(o*Math.PI)}d.rotation.set(s+e,s*.68,Math.cos(s)*1.32),d.scale.setScalar(a.strength*(.69+.38*Math.cos(e*2.41))),d.updateMatrix(),u.setMatrixAt(e,d.matrix)}u.instanceMatrix.needsUpdate=!0}}}}var lf=[[-85,83],[-39,33],[-35,-26],[4,-65],[91,-92],[50,-8],[-1,22],[-39,33],[36,-49]],uf=-.384,df=new N(0,1,0),ff=new N(0,0,1),pf={x:1.216,y:1.768,z:-12.61,yaw:.52};function mf([e,t]){let n=Math.PI*2*(2.5/12+e/2048),r=Math.PI*(292+t)/1024;return new N(-Math.cos(n)*Math.sin(r),Math.cos(r),Math.sin(n)*Math.sin(r)).multiplyScalar(.205).applyAxisAngle(ff,uf).applyAxisAngle(df,pf.yaw).add(pf)}function hf(e){let t=document.createElement(`canvas`);t.width=e?1024:2048,t.height=t.width/2;let n=t.getContext(`2d`);n.scale(t.width/2048,t.height/1024);let r=n.createLinearGradient(0,0,0,1024);for(let[e,t]of[[0,`#1c323b`],[.3,`#15484f`],[.6,`#133449`],[1,`#362639`]])r.addColorStop(e,t);n.fillStyle=r,n.fillRect(0,0,2048,1024);let i=`#efc47b`,a=`#ffedad`;function o(e,t,r=1){n.beginPath();for(let t of e)n.lineTo(...t);n.lineWidth=r,n.strokeStyle=t,n.stroke()}function s(e,t,r){n.translate(e,t),n.fillStyle=a,n.beginPath();for(let e=0;e<8;e++){let t=e*Math.PI/4,i=e%2?r*.27:r;n.lineTo(i*Math.cos(t),i*Math.sin(t))}n.fill(),n.translate(-e,-t)}let c=812,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<18e3;e++)n.fillStyle=e%2?`#ebd7971a`:`#0a1a1f2c`,n.fillRect(l()*2048,l()*1024,1+l()*4,1+l()*3);for(let e=0;e<1700;e++)s(l()*2048,l()*1024,1+l()**5*4);for(let e=0;e<48;e++){let t=e*2048/48;o([[t,0],[t,1024]],e%4?`#d8b57656`:`#debb79ab`,e%4?1:2)}for(let e=1;e<24;e++){let t=e*1024/24;o([[0,t],[2048,t]],e%4?`#ecc78452`:`#e9c585b7`,e%4?1:2)}for(let e of[106,512,918]){for(let t of[-1,1])o([[0,e+t*12],[2048,e+t*12]],i,2.4);for(let t=0;t<360;t++){let n=t*2048/360;o([[n,e+12],[n,e+(t%5?3:-12)]],i,t%5?1.3:2.7)}}let u=[[`THE PEAR`,[[-62,-67],[-23,-33],[-51,38],[-9,68],[59,42],[28,-34],[-23,-33],[21,-87]]],[`WISTERIA`,[[-79,-34],[-19,-87],[68,-58],[80,11],[37,62],[22,4],[32,-67],[-30,23],[-53,85]]],[`THE QUILL`,lf],[`THE FAN`,[[-87,-8],[-52,-50],[0,-73],[65,-56],[91,14],[1,74],[-87,-8],[1,74],[0,-73]]],[`THE LYRE`,[[-75,-77],[-62,30],[2,72],[64,27],[75,-71],[46,-36],[-39,-38],[-75,-77]]],[`THE BELL`,[[-79,43],[-45,11],[-33,-55],[4,-86],[40,-43],[50,15],[87,43],[-79,43],[0,77],[87,43]]],[`THE OWL`,[[-76,-81],[-34,-61],[61,-83],[82,-27],[19,64],[-72,-22],[-76,-81],[0,-3],[61,-83]]],[`THE OAR`,[[-64,75],[18,-8],[40,-65],[89,-92],[61,-39],[18,-8]]],[`THE WHEEL`,[[0,-80],[63,-48],[67,34],[1,79],[-58,36],[-69,-37],[0,-80],[1,79]]],[`THE ROSE`,[[11,84],[6,-8],[-44,-55],[-23,-94],[25,-84],[58,-38],[6,-8]]],[`THE FERRY`,[[-97,5],[-71,42],[38,60],[88,29],[-97,5],[30,-79],[32,19]]],[`THE BEACON`,[[-46,67],[-24,-41],[4,-88],[47,-43],[-24,-41],[47,-43],[74,68],[-46,67]]]];for(let e=0;e<u.length;e++){let[t,r]=u[e];n.save(),n.translate((e+.5)*2048/12,e%2?705:292),o(r,i,2.8);for(let[e,t]of r)n.beginPath(),n.arc(e,t,10,0,Math.PI*2),n.strokeStyle=`#e7c78c`,n.lineWidth=1.5,n.stroke(),s(e,t,14);n.textAlign=`center`,n.font=`bold 23px Georgia, serif`,n.fillStyle=a,n.fillText(t,0,128),n.restore()}let d=new fe(t);return d.colorSpace=Ve,d.wrapS=de,d.anisotropy=4,d}function gf({put:e,prefab:t,tex:n,mobile:r}){let i=hf(r),a=new Yt({map:i,normalMap:n[`flax-n`],normalScale:new Wt(.124,.124),metalness:.16,roughness:.48});a.name=`Ivo’s sky`,a.addEventListener(`dispose`,()=>i.dispose());let o=new ke(.203,r?32:52,r?18:32);return o.rotateZ(uf),(n,r,i,s)=>{t(`ArchiveMeridianStand`,n,r,i,s),e(o,a,n,r+.332,i,1,1,1,s)}}function _f(){let e=[];for(let t=1;t<lf.length;t++){let[n,r]=lf[t-1],[i,a]=lf[t];for(let t=0;t<12;t++)e.push(mf([n+(i-n)*t/12,r+(a-r)*t/12]))}e.push(mf(lf.at(-1)));let t=new ve([e.at(-1),new N(1.135,2.025,-12.452),new N(.714,1.78,-12.573),new N(.41,1.525,-12.32),new N(.101,1.25,-12.414)]);return(n,r)=>{if(n>1.55)return t.getPoint(P.smoothstep(n,1.55,3.21),r);let i=P.clamp(n/1.55,0,1)*(e.length-1);return r.lerpVectors(e[Math.floor(i)],e[Math.ceil(i)],i%1)}}function vf(e){let t=_f(),n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32);for(let[e,t]of[[0,`#fffffc`],[.067,`#ffffdd`],[.14,`#ffd77cb9`],[.41,`#f798483d`],[1,`#ffb43c00`]])i.addColorStop(e,t);r.fillStyle=i,r.fillRect(0,0,64,64);let a=new fe(n),o=new oe,s=new Ee(new Float32Array(72),3),c=new Ee(new Float32Array(72),3);o.setAttribute(`position`,s),o.setAttribute(`color`,c);let l=new se({map:a,size:.059,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2});l.addEventListener(`dispose`,()=>a.dispose());let u=new De(o,l);u.name=`Quill of the ferryman`,u.frustumCulled=u.visible=!1,e.add(u);let d=new N;return e=>{if(u.visible=e>.12&&e<3.86,u.visible){for(let n=0;n<24;n++){let r=Math.max(0,e-.17-n*.009);t(r,d),s.setXYZ(n,d.x,d.y,d.z);let i=(n===0?2.36:.46*(1-n/24)**2)*P.smoothstep(r,0,.19)*(1-P.smoothstep(e,3.31,3.86));c.setXYZ(n,i,i*.91,i*.64)}c.needsUpdate=s.needsUpdate=!0}}}var yf=Math.PI,bf={x:-.064,z:-12.661,y:1.005,scale:1.09,yaw:-.046};function xf(e,t,n){return[e*(.012+t*.516),.156+.074*Math.sin(yf*t)+.044*t+.006*Math.cos(n*5)*t,.352-.704*n]}function Sf(e,t,n,r,i=!1){let a=P.smoothstep(e,.28,5.1),o=Math.max(1.043,1.42/t);if(r.set(bf.x+.037*(a-.5),bf.y+.228,bf.z+.013),n.copy(r),n.x-=.024-.019*a,n.y+=o*(1.021-.053*a),n.z+=.28-.11*a,i&&e<3.48){let i=P.smoothstep(e,1.975,3.48),a=Math.max(.56,.59/t),o=.83-.53*P.smoothstep(e,0,2.5),s=new N().copy(pf),c=s.clone().addScaledVector(new N(Math.sin(o),.85,Math.cos(o)),a);return n.lerp(c,1-i),n.y+=.291*Math.sin(yf*i),r.lerp(s,1-i),n.distanceTo(r)-.184*(1-i)}return n.distanceTo(r)}function Cf(e,t){let n=document.createElement(`canvas`),r=t&&e!==`pact`?.5:1;n.width=1536*r,n.height=1024*r;let i=n.getContext(`2d`);i.scale(r,r);let a=`#812817`,o=`#301c12`,s=`#985c15`,c=`#264639`,l=i.createLinearGradient(0,0,1536,0);for(let[e,t]of[[0,`#cd995d`],[.076,`#f3d9a2`],[.39,`#efd197`],[.5,`#b78353`],[.57,`#efd69c`],[.93,`#f0d7a1`],[1,`#c89054`]])l.addColorStop(e,t);i.fillStyle=l,i.fillRect(0,0,1536,1024);for(let e=0;e<14e3;e++)i.fillStyle=e%3?`#46240813`:`#fffcdd50`,i.fillRect(768+764*Math.sin(21.33*e),512+510*Math.sin(4.02*e),1+e%4,1+e%3);function u(e,t=o,n=3){i.strokeStyle=t,i.lineWidth=n,i.stroke(new Path2D(e))}function d(e,t,n,r=o,a=`italic`){i.font=a+` `+n+`px Georgia, serif`,i.fillStyle=r,i.textAlign=`center`,i.fillText(e,0,t,574)}for(let t of[-1,1]){i.save(),i.translate(768+384*t,0),i.strokeStyle=s,i.lineWidth=3,i.strokeRect(-330,52,660,920),i.strokeStyle=a,i.lineWidth=1.5,i.strokeRect(-318,64,636,896);for(let e of[-1,1])for(let t of[-1,1])i.save(),i.translate(318*e,512+448*t),i.scale(-e,-t),u(`M0 83 Q32 35 81 0 M18 0 Q28 83 59 51 Q66 25 37 38 Q12 60 0 16`,a,4),i.fillStyle=s,i.beginPath(),i.arc(17,17,7,0,2*yf),i.fill(),i.restore();if(d(`L A K E   V E S P E R`,136,25,s,`bold`),u(`M-246 262 H-19 L0 252 L19 262 H246 M-19 262 L0 272 L19 262`,s,3),e===`pact`){if(d(t<0?`The ferryman’s oath`:`Renewals`,225,57,a,`bold`),t<0)[`For one year I shall`,`hold back the lake.`,`When the last bell`,`sounds, let me go.`].forEach((e,t)=>d(e,378+t*82,61)),d(`Ivo`,814,109),u(`M-138 818 Q-45 779 128 775 L-116 798 L122 805`,a,8);else{d(`Year XL   ·   Night 365`,360,40,c,`bold`);for(let e=-16;e<=16;e++)u(`M`+e*16+` 403 l-4 42`,o,2);for(let e=-3;e<=2;e++)u(`M`+(e*80-7)+` 440 l76 -31`);d(`One more night.`,573,64),d(`Just until morning.`,655,61),d(`Mara`,836,118,a),u(`M-175 869 Q-26 821 168 841 C239 855 67 886 123 841 Q159 822 210 820`,a,5)}}else{let n=e===`flora`;if(d(n?[`Winter flora`,`Snowdrop`][+(t>0)]:[`The narrows`,`Lake survey`][+(t>0)],222,55,c,`bold`),t<0)(n?[`Glasshouse`,`Pear blossom`,`Wild rose`,`Snowdrop`,`Crocus`,`White lily`]:[`East jetty`,`Bell Square`,`The mill`,`Orchard`,`Old sluice`,`Ferry`]).forEach((e,t)=>{let n=362+t*95;d(e+`    ·    `+(t+1),n,49),u(`M-259 `+(n+22)+`h518`,s,1.4)});else if(n)for(let e of[-.47,0,.4])i.save(),i.translate(0,856),i.rotate(e),u(`M0 0 Q-88 -608 64 -486 Q79 -475 82 -444 M0 0 Q-181 -328 -172 -239 Q-154 -215 0 0 M0 0 Q132 -248 150 -208 Q130 -184 0 0`,c,6),u(`M82 -444 Q36 -434 22 -331 Q57 -340 80 -383 Q107 -338 147 -333 Q136 -435 82 -444`,s,6),i.restore();else{for(let e=0;e<7;e++)i.save(),i.translate(0,594),i.scale(1-e*.057,1-e*.057),u(`M-240 -212 Q-72 -386 26 -171 T226 -146 Q286 -83 121 44 Q63 66 66 218 Q-164 334 -105 137 T-181 6 Q-285 -7 -240 -212Z`,c,2),i.restore();u(`M-224 -148 L83 94 M-59 -82 L-61 24 L20 -75 L-112 -4 L-16 -23Z`,a,4)}}d(t<0?`xlii`:`xliii`,932,25,a),i.restore()}let f=new fe(n);return f.colorSpace=Ve,f.anisotropy=4,f}function wf(){let e=[],t=[],n=[];for(let r of[-1,1])for(let i=0;i<=6;i++)for(let a=0;a<=16;a++){let o=e.length/3;if(e.push(...xf(r,a/16,i/6)),t.push(.5+r*a/32,i/6),a<16&&i<6){let e=[o,o+1,o+18,o,o+18,o+17];n.push(...r>0?e:e.reverse())}}let r=new oe;return r.setAttribute(`position`,new M(e,3)),r.setAttribute(`uv`,new M(t,2)),r.setIndex(n),r.computeVertexNormals(),r.name=`Illuminated vellum`,r}function Tf({models:e,put:t,tex:n,mobile:r}){let i=wf(),a=new Map,o={value:0};function s(e){if(a.has(e))return a.get(e);let t=Cf(e,r),i=new Yt({map:t,normalMap:n[`flax-n`],normalScale:new Wt(.08,.08),color:0xd9cfbf,roughness:.92,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return i.name=e,i.addEventListener(`dispose`,()=>t.dispose()),e===`pact`&&(i.onBeforeCompile=e=>{e.uniforms.recalled=o,e.fragmentShader=`uniform float recalled;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        // The red signature writes itself into the fibres left to right.
        float x=vMapUv.x;
        float mark=smoothstep(.599,.617,x)*(1.-smoothstep(.891,.912,x))*
          smoothstep(.124,.139,vMapUv.y)*(1.-smoothstep(.287,.31,vMapUv.y));
        float front=.55+.4*recalled;
        float stroke=mark*(1.-smoothstep(.22,.54,diffuseColor.g));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.43,.21),stroke*smoothstep(front-.018,front,x));
        totalEmissiveRadiance+=vec3(.8,.33,.06)*stroke*(1.-smoothstep(.001,.023,abs(front-x)));
      `)}),a.set(e,i),i}function c(n,r,a,o,c,l){e.Archive.getObjectByName(`ArchiveLedger`).traverse(e=>{e.isMesh&&e.material.name!==`ArchiveInk`&&(e.geometry.userData.shared=e.material.userData.shared=!0,t(e.geometry,e.material,n,r,a,o,o,o,c))}),t(i,s(l),n,r,a,o,o,o,c,0,0,0xffffff,!1)}return{place:c,progress:o}}var Ef=[13,6],Df=4.34,Of=[5.25,14.58],kf=[-4.57,16.98],Af=[5.24,17.51],jf=[3.04,15.28],Mf=e=>Math.PI/2+(e-26)*.17;function Nf(e,t=1.27){return[Of[0]+t*Math.cos(Mf(e)),Df*e/26,Of[1]+t*Math.sin(Mf(e))]}function Pf(e){let t=e/Df,n=t*t*(3-2*t);return[1.32+4.82*n,e+1.94+.9*n+.66*Math.sin(Math.PI*t),10.36+2.47*(1-t)**3+1.91*t**4]}function Ff(e,t){let n=Math.max(0,Math.min(1,t.y/Df));e.x=2.19+.87*n+.23*Math.cos(Math.PI*2*n),e.z=14.85+1.79*n*n-1.42*Math.sin(Math.PI*n),e.y+=.36+.65*n}function If(e){e.x=Math.max(-15.27,Math.min(15.27,e.x)),e.z=Math.max(-26.19,Math.min(19.27,e.z)),e.z<-17.58&&(Math.abs(e.x)>6.53&&e.z>-18.3?e.z=-17.58:e.x=Math.max(-6.53,Math.min(6.53,e.x)))}function Lf(e){let t=e.descended||e.lit.length||e.kills.length||e.feather||e.treasure,n=null;return{up:!t,get height(){return n?.y??(this.up?4.34:0)},get camera(){return n?Pf(n.y):null},get moving(){return!!n},get perch(){return n?Ff:null},limit(e){e.x=Math.max(-5.95,Math.min(6.09,e.x)),e.z=Math.max(16.99,Math.min(19.22,e.z));let[t,n]=kf,r=Math.hypot(e.x-t,e.z-n);r<.89&&(e.x=t+(e.x-t)*.89/r,e.z=n+(e.z-n)*.89/r)},enter(e,t){if(n)return;let r=[[t.x,this.height,t.z],[jf[0],0,jf[1]]];for(let e=0;e<=26;e++)r.push(Nf(e));r.push([Af[0],Df,Af[1]]),this.up&&r.splice(1,r.length-1,...r.slice(1).reverse()),n={points:r,y:this.height,k:1}},advance(e,t,r){let i=r?1/0:t*2.86;for(;i>0&&n.k<n.points.length;){let[t,r,a]=n.points[n.k],o=Math.hypot(t-e.x,r-n.y,a-e.z),s=o?Math.min(i/o,1):1;e.x+=(t-e.x)*s,e.z+=(a-e.z)*s,n.y+=(r-n.y)*s,s===1&&n.k++,i-=o}return n.k<n.points.length?!1:(n=null,this.up=!this.up,!0)}}}var Rf=[{file:`log-snowdrop`,duration:5.43,breaks:[[0,0],[1.16,1],[3.58,3]],lines:[`Mara,`,`the snowdrops opened`,`the morning we married.`,`I’ve kept the first`,`one here.`]},{file:`log-summer`,duration:6.69,breaks:[[0,0],[2.43,2],[4.12,3]],lines:[`The bell has taken`,`another summer.`,`Open the north vent.`,`Count the blossoms`,`when they reach`,`the water.`]}],{smoothstep:zf}=P;function Bf(e,t){let n=e.breaks.findLastIndex(([e])=>e<=Math.max(0,t)),r=e.breaks[n][1],i=e.breaks[n+1]?.[1];return`Ivo · `+e.lines.slice(r,i).join(` `)}var Vf=.104,Hf=Ec+1.052,Uf=.799,Wf=.526,Gf=2*Math.PI;function Kf(e){let t=Math.abs(e);return .011+.019*Math.sin(Math.PI*t)+.014*(1-Math.exp(-19*t))}function qf(e,t,n,r,i){let[a,o]=kc[e],s=zf(t,.14,Rf[e].duration),c=Math.max(.923,1.08/n);return i.set(a+Vf+(.037+.078*s)*zf(n,.83,1.52),Hf+.035,o+.048),r.copy(i).add(new N(-.019+.038*s,c*(.969-.11*s),.286-.094*s)),r.distanceTo(i)}function Jf(e){let t=document.createElement(`canvas`);t.width=1536,t.height=1024;let n=t.getContext(`2d`),r=`#89311d`,i=`#392113`,a=`#244034`,o=n.createRadialGradient(787,526,26,782,470,954);o.addColorStop(0,`#fff2ca`),o.addColorStop(.79,`#efd098`),o.addColorStop(1,`#b67743`),n.fillStyle=o,n.fillRect(0,0,1536,1024);for(let e=0;e<13300;e++)n.fillStyle=e%3?`#46240810`:`#fffcdd50`,n.fillRect(768+764*Math.sin(21.33*e),512+510*Math.sin(4.02*e),1+e%4,1+e%3);let s=n.createLinearGradient(650,0,886,0);for(let[e,t]of[[0,`#43210b00`],[.4,`#43210b46`],[.5,`#2c1203bd`],[.6,`#43210b46`],[1,`#43210b00`]])s.addColorStop(e,t);n.fillStyle=s,n.fillRect(650,0,236,1024);let c=(e,t,r,i,a,o=!1)=>{n.textAlign=`center`,n.fillStyle=a,n.font=(o?`italic `:``)+i+`px Georgia, serif`,n.fillText(e,t,r,605)};for(let e of[0,768]){for(let t of[38,49])n.lineWidth=t===38?3:1.75,n.strokeStyle=`#a37027`,n.strokeRect(e+t,t,768-t*2,1024-t*2);for(let t of[65,959])for(let r of[-1,1])n.beginPath(),n.arc(e+384+319*r,t,11,0,Gf),n.stroke()}c(e?`THE NORTH VENT`:`GALANTHUS`,384,156,48,a),c(e?`Winter Garden`:`The morning we married`,384,899,43,r,!0),c(e?`THE FERRYMAN’S LOG`:`LAKE VESPER`,1152,158,43,r);let l=Rf[e].lines;for(let[e,t]of l.entries()){let r=275+100*e;n.fillStyle=`#775b343e`,n.fillRect(858,r+18,589,2),c(t,1155+10*Math.sin(e),r,61,i,!0)}if(c(`Ivo`,1311,874,88,a,!0),e){n.save(),n.translate(384,517);for(let e of[56,67,211,239,254])n.beginPath(),n.strokeStyle=e===239?r:a,n.lineWidth=e===239||e===56?8:4,n.arc(0,0,e,0,Gf),n.stroke();for(let e=0;e<40;e++)n.rotate(Gf/40),n.fillStyle=i,n.fillRect(-2,-236,4,e%5?13:24),e%5||(n.beginPath(),n.moveTo(0,-68),n.bezierCurveTo(35,-102,72,-157,0,-209),n.bezierCurveTo(-72,-157,-35,-102,0,-68),n.stroke(),n.fillStyle=r,n.fillRect(-4,-202,8,138));c(`N`,0,24,76,r),n.restore()}else{n.lineWidth=4,n.strokeStyle=`#40583493`;for(let[e,t]of[[264,-39],[506,34],[421,-18]])n.beginPath(),n.moveTo(352,796),n.bezierCurveTo(366,676,e+t,532,e,442),n.bezierCurveTo(e+4,519,e+35,656,352,796),n.stroke()}let u=new fe(t);return u.colorSpace=Ve,u.anisotropy=4,u}function Yf({put:e,box:t,orb:n,wood:r,brass:i,mapped:a,tex:o,mobile:s,prefab:c}){let l=a(`brown_leather`,9911081),u=a(`flax`,0xffebc3),d=a(`flax`,8204317),f=a(`flax`,7639875),p=a(`flax`,0xfffae9),m=new xe(Uf,Wf,s?32:64,2);m.rotateX(-Math.PI/2);let h=m.attributes.position;for(let e=0;e<h.count;e++)h.setY(e,Kf(2*h.getX(e)/Uf));m.computeVertexNormals();for(let[a,[s,h]]of kc.entries()){let g=s+Vf;e(t,r,s,Ec+.48,h,1.28,.96,.81),e(t,i,s,Ec+.921,h,1.31,.031,.84);for(let r of[-1,1]){e(t,i,s,Ec+.962,h+r*.377,1.24,.004,.006),e(t,i,s+r*.619,Ec+.962,h,.006,.004,.762);for(let a of[-1,1]){let o=s+a*.58,c=h+r*.337;e(t,i,o,Ec+.963,c,.043,.004,.043,.785),e(n,i,o,Ec+.965,c,.011,.008,.011)}}c(`Lamp`,s-.49,Ec+.96,h-.13,0,.33),e(t,l,g,Hf-.077,h,.848,.029,.561);for(let n of[-1,1]){let r=g+n*.202;e(t,u,r,Hf-.027,h,.397,.077,.523);for(let n=0;n<4;n++)e(t,u,r,Hf+.012+n*.003,h,.398,.003,.521-n*.001,0,0,0,n%2?0xc58548:0xffe6bc);for(let r of[-1,1])e(t,i,g+.395*n,Hf-.062,h+r*.259,.056,.006,.035)}let _=Jf(a),v=new Yt({map:_,normalMap:o[`flax-n`],roughness:.89,emissiveMap:_,emissive:7562052});v.normalScale.setScalar(.074),v.addEventListener(`dispose`,()=>_.dispose()),v.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        outgoingLight=diffuseColor.rgb*(.54+.46*min(vec3(2.),reflectedLight.directDiffuse+reflectedLight.indirectDiffuse));
        #include <opaque_fragment>`)},v.name=`Ivo’s log `+(a+1),e(m,v,g,Hf,h);for(let n=-4;n<=4;n++)e(t,d,g,Hf+.015,h+n*.051,.004,.004,.019);if(e(t,d,g-.028,Hf-.024,h+.254,.029,.004,.157),a)continue;let y=(e,t,n=0)=>new N(g+e,Hf+Kf(2*e/Uf)+.003+n,h+t),b=new ve([y(-.211,.148),y(-.215,.068),y(-.241,-.102),y(-.205,-.143),y(-.147,-.129),y(-.138,-.098)]);e(new Dt(b,24,.0032,6,!1),f,0,0,0);let x=y(-.138,-.094,.005);e(n,f,x.x,x.y,x.z,.014,.006,.019);for(let t=0;t<6;t++){let r=(t-2.5)*.331,i=t%2?.037:.029;e(n,p,x.x+i*Math.sin(r),x.y+t*.001,x.z+i*Math.cos(r),.014,.0038,i,r,0,0,t%2?0xfff8dd:0xe6e1aa)}let S=y(-.214,.076,.004);e(t,u,S.x,S.y,S.z,.061,.003,.023,-.15)}}var{smoothstep:Xf}=P;function Zf(e,t){let n=t.getObjectByName(`RidgeStar`).clone(),r=t.getObjectByName(`Focus2`).clone();e.add(n),n.position.set(-.057,.234,.136),n.rotation.set(1.335,-.15,.095,`YXZ`),r.name=`Crown in socket`,n.add(r);let i=[],a={value:0};r.traverse(e=>{if(!e.isMesh||e.material.name!==`Sunstone`)return;e.material=e.material.clone();let t=e.material;t.onBeforeCompile=e=>{e.uniforms.phase=a,e.fragmentShader=`uniform float phase;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float centre=max(0.,dot(normal,normalize(vViewPosition)));
        vec2 st=vMapUv*.39;
        float lava=texture2D(roughnessMap,st+vec2(.02,.031)*phase).r;
        float flame=texture2D(roughnessMap,2.*st+lava*.39-vec2(.037,.021)*phase).r;
        float heat=pow(centre,3.)*smoothstep(.26,.87,flame*.7+lava*.3);
        totalEmissiveRadiance*=vec3(.39,.027,.014)+heat*vec3(2.24,2.4,1.3);
      `)},i.push(t)});let o=!1,s=!0;function c(e){o=e.lens,s=!e.signal,r.visible=s}function l(e,t,c,l){if(n.visible=c,!s||!c)return;let u=t?.file===`take-crown`?e-t.start:-1,d=l?0:Xf(u,3.8,5.92)*(1-Xf(u,6.42,7.14));r.position.y=.025+.046*d,r.scale.setScalar(.226+.093*d),a.value=l?0:e,r.rotation.set(-.65*d,1.8*d,.86*d,`ZXY`);for(let e of i)e.emissiveIntensity=o?.84+1.43*d:0,e.color.set(o?0xc53204:5447722)}return{state:c,update:l}}function Qf(e,t){if(e?.file!==`take-crown`)return!1;let n=t-e.start;return n>=4.21&&n<6.96}var $f=[-.175,-.255,.104];function ep(e){let t=e.getObjectByName(`RightArm`),n=e.getObjectByName(`RightForeArm`),r=t.quaternion.clone(),i=n.quaternion.clone(),a=n.position.clone().normalize(),o=new N(...$f).normalize(),s=new ye,c=new ye,l=new N,u=new N;function d(){t.quaternion.copy(r),n.quaternion.copy(i)}function f(e,d,f,p,m){if(r.copy(t.quaternion),i.copy(n.quaternion),m||d?.file!==`northwest`&&d?.file!==`glass-lens`)return;let h=e-d.start,g=d.file===`northwest`?4.48:2.59,_=Xf(h,.27,1.21)*(1-Xf(h,g-.8,g+.16));if(_===0)return;let v=Xf(h,.51,1.38)*(1-Xf(h,g-.69,g+.04)),y=P.clamp(f*.54,-.84,1.43),b=P.clamp(f-y,-1.62,1.14),x=Xf(-b,-.39,1.35),S=.054*Math.sin(3.2*h);u.set(-.076-.82*x,-.23+S,.89-.65*x).normalize(),s.setFromUnitVectors(a,u),t.quaternion.slerp(s,_),l.set(Math.sin(b),.58+S,Math.cos(b)).normalize(),l.applyQuaternion(s.invert()),c.setFromUnitVectors(o,l),n.quaternion.slerp(c,v),p.turn-=y*.53*_,p.shoulders+=(y-p.shoulders)*_}return{reset:d,play:f}}function tp(e){return e.ferry===`voice`?`You saw how close the swallows came. My sister’s still on the other side. I leave the window open so she can hear me.`:e.ferry===`sluice`?`Linn can’t sing any more. Each morning she pulls that cord and the birds sing for her.`:e.ferry===`both`?`We rang it together this morning. The birds were still singing when my sister started laughing.`:e.delivered?`You heard both birds! Linn left me the missing note in her letter. We can sing it together now.`:e.letter?`Two swallows, like the ones on that page. Put it in our red box. The paper has to dry before I can read it.`:`You rang our clock. When we were little, I’d pull the cord and Linn would sing the last note from the well. She left something for me there.`}function np(e,t,n=null){let r=rp(e,t,!!n&&!!e.ferry);return!n||!e.ferry||(t===`della`?(e.ferry===`both`&&(r.line=Ts.kitchen),e.ferry===`voice`&&(r.line=Ts[`open-window`])):t===`remy`?r.line=e.ferry===`voice`?Ts[`right-key`]:Ts.flour:t===`ves`&&(r.line=Ts[{home:`windows`,mill:`upstream`,still:`ordinary`}[n]])),r}function rp(e,t,n){if(t===`sister`){let t=e.ferry===`both`;return{name:`Linn`,line:t?`Your husband was keeping us afloat, Mara.`:`Two swallows lift from Linn’s cuff. A bell rings in place of her voice.`,questions:t&&!n?[[`Can we still save him?`,`Give the water somewhere else to go. Follow the old channel under the baths.`]]:[]}}let[r,,i]=En(e,t),a=r.split(` · `)[0];return t===`della`?{name:a,line:e.ferry?i:e.key||e.lens?`You’ve been out there already. Did you hear my sister on the water?`:`Three whistles mean someone wants to come home. That boat came in empty, Mara.`,questions:[[`What did you find?`,`My sister’s coat, folded on the seat. Two swallows on the cuff. Why is your name stitched below them?`],[`Why the swallows?`,e.swallows?tp(e):`Yesterday my little girl walked straight past me. Today she saw those birds and ran to me. Linn sewed one for each of us.`],...e.mask?[[`Who wore the gold mask?`,e.delivered?`Linn. Nobody else at the dance could see past the beak. I knew it was her the minute she whistled.`:e.letter?e.ferry?`Linn wore it to the dance. Was the letter still there? Put it in the red box.`:`Linn wore it to the dance. Was the letter still there? Put it in the red box. If I can remember her part, we can sing her home.`:`Linn. At our first dance she hid a note for me in the old well, north of the village. We’d whistle three times when there was a new one.`,`maskStory`]]:[],...e.register?[[`Who signed the guest book?`,e.ferry===`both`?`You did. When Linn sang down at the shore, you joined in one note late. Just like your husband.`:`You both did. Same room, same day. Every year I put out two cups, and every year I wash only one.`,`witness`]]:[],...n?[]:[[e.ferry?`Where do I go now?`:`How do we call her back?`,e.ferry?`Follow the orchard road. The wedding clock is still ticking.`:`Remy lost his mill key in the western orchard. And we need a light on the ridge. Ask Ves.`]]]}:t===`remy`?{name:a,line:e.mill?i:e.key?`The key! You found it. See that fan of thorns on the teeth? Twist it free.`:`The flock took my key. Look in the roots, just north of the wheel.`,questions:[...n?[]:[[`What happens if I call Ivo?`,e.ferry===`voice`?`You saw what happened. That was my home, Mara.`:`The surge takes my mill. Two people singing together, though… I used to hear that down by the well.`]],[`What can stop the flock?`,e.key?`The Thorn fan. Wait until their wings spread.`:`Dash through the trees. They can’t turn as fast as you can.`]]}:{name:a,line:e.lens&&!e.signal?`You raised the light. The keeper saw you. Here, take my cinder crown.`:i,questions:[[`Who put the keeper there?`,`You did. Forty summers ago. You asked me to give you this crown if you came back. You asked me not to tell you why.`],...n?[]:[[`What am I looking for?`,e.ferry?`The orchard gate, just northwest of the village. Listen for your husband in the fountain.`:e.lens?`At the landing, you can let the water through or call the voice back. You only get one note.`:`A glass lens in the broken arches. You’ll see the lake through it, even in fog.`]]]}}function ip(e,t,n){if(e?.file!==`mill-key`||n)return null;let r=t-e.start,i=P.smoothstep,a=i(r,2.38,3.37)*(1-i(r,6.12,6.93));return a?{low:!0,read:1,amount:a,lean:.04*a,near:0,glance:.19*a,lift:1,fade:0,turnKey:i(r,4.49,5.84),insert:r>=3.39&&r<6.11}:null}function ap(e,t){let[n,r,i,a]=t??[.28,1.24,3.54,4.52];return P.smoothstep(e,n,r)*(1-P.smoothstep(e,i,a))}function op(e,t,n){if(n||!e)return!1;let r=t-e.start;return e.file===`upstream`?r>=5.29&&r<7.16:e.file===`right-key`?r>=3.06&&r<4.88:e.file===`two-cups`?r>=6.9&&r<9.46:e.file===`note-late`?r>=4.36&&r<7.2:e.file===`old-channel`?r>=2.23&&r<4.02:e.file===`your-promise`?r>=.89&&r<3.64:e.file===`coat`&&r>=5.78&&r<8.48}function sp(e,t,n,r,i=1.61){let a=t.position.clone(),o=t.rotation.y,s=e.near,c=a.clone().sub(n.root.position).setY(0),l=c.length();l<.001&&c.set(Math.sin(o),0,Math.cos(o)),c.normalize(),l<1.12&&t.position.addScaledVector(c,1.12-l);let u=Math.atan2(c.x,c.z);t.rotation.y=u,n.icon.rotation.y=u+Math.PI;let d=new N(c.z,0,-c.x),f=t.position.clone(),p=n.root.position.clone();f.y+=i,p.y+=n.icon.userData.eyeHeight;let m=1.12,h=f.distanceTo(p),g=e=>(.55*e+.102)*m/h,_=()=>P.clamp(e.aspect*.85,1.1,1.86),v=r.filter(([e,t,n,r=1/0])=>r>Math.min(f.y,p.y)-.49&&Math.hypot(e-p.x,t-p.z)<n+7);n.id===`remy`&&v.push([...ka,.47,1/0,`bell`]);function y(e,t,n){let r=0;for(let i of[1,.68]){let a=n*g(i*_()),o=(t.x-e.x)*(1+m/h)+a*d.x,s=(t.z-e.z)*(1+m/h)+a*d.z,c=Math.hypot(o,s);for(let[t,n,i,,a]of v){let l=((t-e.x)*o+(n-e.z)*s)/c,u=Math.abs((t-e.x)*s-(n-e.z)*o)/c;if(l<0){(a===`lamp`||a===`bell`)&&(r+=Math.max(0,i+.29-.094*l-u));continue}let d=Math.hypot(u,Math.max(0,l-c+m*.69))-i;r+=12*Math.max(0,.27-d)}}return r}let b=e=>y(p,f,e)+y(f,p,e);b(-1)<b(1)&&d.negate();let x=new N,S=new N,C=n.icon.getObjectByName(`RidgeStar`),w=C&&n.icon.getObjectByName(`RightForeArm`),T=n.icon.getObjectByName(`SeaCoat`),E=new N,D=!1;return{pitch:Math.atan2(f.y-p.y,Math.hypot(f.x-p.x,f.z-p.z)),reply(e){D=e},shoot(n,r=0,i=0,a=!1,o=0,s,l){if(C&&l?.file===`upstream`&&n-l.start>=1.12&&n-l.start<4.64){let t=P.smoothstep(n-l.start,1.14,4.52),r=.064+.052*t;C.parent.localToWorld(x.set(r,.219-.028*t,.122-.021*t)),C.parent.localToWorld(S.set(r+.193,.284,.509-.014*t));let i=S.distanceTo(x);return e.near=.04,e.position.copy(S),e.lookAt(x),e.zoom=2*Math.tan(e.fov*Math.PI/360)*i/Math.max(.174,.306/e.aspect),e.updateProjectionMatrix(),i}if(C&&l?.file===`northwest`){let t=n-l.start;if(t>=2.17&&t<5.73){let n=P.smoothstep(t,2.17,5.73);x.set(...pa),S.set(fa[0],p.y+.05,fa[1]).lerp(x,.082+n*.057);let r=S.distanceTo(x);return e.near=.15,e.position.copy(S),e.lookAt(x),e.zoom=2*Math.tan(e.fov*Math.PI/360)*r/Math.max(5.2-.84*n,5.5/e.aspect),e.updateProjectionMatrix(),r}}if(C&&Qf(l,n)){C.localToWorld(x.set(-.008,.043,-.004));let t=P.smoothstep(n-l.start,4.21,6.96);C.localToWorld(S.set(.135+.069*t,.326,-.062));let r=S.distanceTo(x);return x.y-=e.aspect<1?.045:.027,e.near=.04,e.position.copy(S),e.lookAt(x),e.zoom=2*Math.tan(e.fov*Math.PI/360)*r/Math.max(.207,.22/e.aspect),e.updateProjectionMatrix(),r}if(s?.insert){x.lerpVectors(s.palm,s.touch,.61),S.set(.196-.072*s.turnKey,.278,.344).applyQuaternion(t.quaternion).add(x),x.y-=.044;let n=S.distanceTo(x);return e.near=.04,e.position.copy(S),e.lookAt(x),e.zoom=2*Math.tan(e.fov*Math.PI/360)*n/Math.max(.461,.553/e.aspect),e.updateProjectionMatrix(),n}let u=D||a,v=u?f:p,y=u?p:f,b=u?-1:1,O=_(),k=P.smoothstep(e.aspect,.93,1.42)*(a?.358:D?.135+.098*i:.038+.159*i+.178*o);O*=1-k,S.copy(y).addScaledVector(c,b*m).addScaledVector(d,g(O)),S.y=y.y+(y.y-v.y)*m/h+.018+.008*Math.sin(n*.7),x.copy(v).addScaledVector(d,-O*.145),x.y-=e.aspect<1?.36:.112-.19*k;let A=S.distanceTo(v);if(!u&&w&&(l?.file===`northwest`||l?.file===`glass-lens`)){let e=n-l.start,t=l.file===`northwest`,r=P.smoothstep(e,.25,1.27)*(1-P.smoothstep(e,t?3.11:1.75,t?4.55:2.81));r>0&&(w.localToWorld(E.set(...$f)),S.addScaledVector(d,.4*r),x.lerp(E,.38*r),O+=.18*r,A=S.distanceTo(x))}return!u&&T&&r>0&&(S.addScaledVector(d,.26*r),T.localToWorld(E.set(.082,1.145,.362)),A=P.lerp(A,S.distanceTo(E),r),E.y-=e.aspect<1?.19:.097-.027*P.smoothstep(e.aspect,1.33,1.72),x.lerp(E,r),O=P.lerp(O,Math.max(.54,.44*e.aspect),r)),e.near=m*.69,e.position.copy(S),e.lookAt(x),e.zoom=2*Math.tan(e.fov*Math.PI/360)*A*e.aspect/O,e.updateProjectionMatrix(),A},end(){e.near=s,e.zoom=1,e.updateProjectionMatrix(),t.position.copy(a),t.rotation.y=o}}}var cp=new N(0,-1,0),lp=e=>new N(e*.062,.5964,-.047);function up(e,t=lp(e)){let n=new N,r=new N,i=new N,a=new N,o=new N,s=new N,c=new N,l=new N,u=new N,d=new Je,f=new ye,p=new qt,m=new ye,h=!1;function g(g,_){if(_<=0)return;r.copy(t).applyMatrix4(g),m.setFromRotationMatrix(g).invert(),(!h||_>.12||n.distanceToSquared(r)>.64)&&(n.copy(r),s.setScalar(0),c.setScalar(0),i.setScalar(0),o.setScalar(0),h=!0),a.subVectors(r,n).divideScalar(_),u.subVectors(a,i).divideScalar(_).clampLength(0,14),o.lerp(u,1-Math.exp(-14*_)),n.copy(r),i.copy(a),l.copy(cp).addScaledVector(o,-.046).applyQuaternion(m),l.y=0,l.clampLength(0,.32);let v=Math.ceil(120*_),y=_/v;for(let t=0;t<v;t++)u.subVectors(l,c).multiplyScalar(488).addScaledVector(s,-10.7),s.addScaledVector(u,y),c.addScaledVector(s,y).clampLength(0,.36),e*c.x<-.125&&(c.x=-.125*e,s.x=0);f.setFromUnitVectors(cp,u.copy(cp).add(c).normalize()),d.setFromMatrix4(p.makeRotationFromQuaternion(f))}return{move:g,rotation:d,reset(){h=!1,d.identity()}}}function dp(e,t=!1){let n=t?new N(-.0727,1.5865,.01973):lp(-1),r=t?new N(.0657,1.5865,.01473):lp(1),i=up(-1,n),a=up(1,r),o={leftDrop:{value:i.rotation},rightDrop:{value:a.rotation},leftLink:{value:n},rightLink:{value:r}},s=t?`(1.-smoothstep(1.586,1.591,position.y))`:`(1.-step(.5972,position.y))`,c=new qt,l,u;t&&(l=e.getObjectByProperty(`isSkinnedMesh`,!0).skeleton,u=l.bones.findIndex(e=>e.name===`Head`));let d=e=>{Object.assign(e.uniforms,o),e.vertexShader=`uniform vec3 leftLink,rightLink; uniform mat3 leftDrop,rightDrop;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        float swing=${s};
        mat3 turn=position.x<0.?leftDrop:rightDrop;
        objectNormal=mix(objectNormal,turn*objectNormal,swing);
      `).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vec3 link=position.x<0.?leftLink:rightLink;
        transformed=mix(position,link+(position.x<0.?leftDrop:rightDrop)*(position-link),${s});
      `)};for(let n of e.children)(t?[`PinGold`,`PinGlass`]:[`Gilt edge`,`Azurite`]).includes(n.material?.name)&&(n.material=n.material.clone(),n.material.onBeforeCompile=d,n.customDepthMaterial=new Zt({depthPacking:je}),n.customDepthMaterial.onBeforeCompile=d);return{move(n){if(t){let e=l.bones[u];e.updateWorldMatrix(!0,!1),c.multiplyMatrices(e.matrixWorld,l.boneInverses[u])}else e.updateWorldMatrix(!0,!1),c.copy(e.matrixWorld);i.move(c,n),a.move(c,n)},reset(){i.reset(),a.reset()}}}var{smoothstep:fp}=P,pp=1.70975,mp=.24,hp=e=>fp(e,0,.255)*(1-fp(e,.395,.844));function gp(e,t){let n=e=>.39*e+.61*fp(e,0,1),r=Math.max(0,1-e/mp);return 3.24*(n(Math.min(1,r+t/mp))-n(r))}function _p(e){return{weight:fp(e,0,.103)*(1-fp(e,.173,.563)),time:(e<.138?5+11*e/.138:16+19*Math.min(1,(e-.138)/.425))/30,lift:.136*Math.sin(Math.PI*Math.min(1,e/mp))**2}}function vp(){let e=new N,t=new N,n=new N,r=new N,i=new N,a=new N,o=new N(0,1,0),s=new qt,c=new qt,l=new ye,u=new ye,d=new ye;function f(e,t,n){s.multiplyMatrices(t,e.matrixWorld),n.setFromRotationMatrix(c.extractRotation(s))}function p(e,t,n,r){u.setFromUnitVectors(t.normalize(),n.normalize()),f(e.parent,r,l),e.quaternion.premultiply(u.multiply(l).premultiply(l.invert()))}return(s,{top:c,knee:m,foot:h},g,_,v,y)=>{let b=1-P.smoothstep(h.y,.13,.38),x=P.clamp(s.x*h.x+s.y*h.z,-.31,.31);if(!b||s.lengthSq()<1e-4)return;f(v,y,d);let S=c.distanceTo(m),C=m.distanceTo(h);e.copy(h),e.y+=x*b,t.subVectors(e,c);let w=P.clamp(t.length(),Math.abs(S-C)+.001,S+C-1e-4);t.normalize(),e.copy(c).addScaledVector(t,w);let T=(S*S-C*C+w*w)/(2*w),E=Math.sqrt(Math.max(0,S*S-T*T));i.subVectors(h,c).normalize(),n.subVectors(m,c),n.addScaledVector(i,-i.dot(n)),n.lengthSq()<8e-5&&n.set(0,0,-1),n.addScaledVector(t,-t.dot(n)).normalize(),r.copy(c).addScaledVector(t,T).addScaledVector(n,E),p(g,i.subVectors(m,c),a.subVectors(r,c),y),_.getWorldPosition(m).applyMatrix4(y),v.getWorldPosition(h).applyMatrix4(y),p(_,i.subVectors(h,m),a.subVectors(e,m),y),v.getWorldPosition(h).applyMatrix4(y),f(_,y,l),u.setFromUnitVectors(o,i.set(-s.x*b,1,-s.y*b).normalize()),v.quaternion.copy(l.invert()).multiply(u).multiply(d)}}var yp=[[43,1429],[72,1447],[98,1423],[131,1431],[148,1402],[181,1386]];function bp(e){return e.reduce((e,t,n)=>t.feather?e|1<<n:e,0)}function xp(){let e=document.createElement(`canvas`);e.width=1024,e.height=768;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,1024,768),t.setTransform(2,0,0,-2,512,3072),t.lineCap=t.lineJoin=`round`;let n=(e,t=0,n=0)=>`rgb(`+e+`,`+t+`,`+n+`)`,r=(e,n,r,i=[])=>{t.lineWidth=n,t.strokeStyle=r,t.setLineDash(i),t.beginPath();for(let[n,r]of e)t.lineTo(n,r);t.stroke()};function i(e,r,i,a=0){t.fillStyle=n(246,0,a?255:0),t.beginPath();for(let n=0;n<16;n++){let a=n*Math.PI/8,o=n%2?i*.213:n%4?i*.49:i;t.lineTo(e+Math.cos(a)*o,r+Math.sin(a)*o*1.25)}t.fill(),t.beginPath(),t.arc(e,r,i*.331,0,Math.PI*2),t.fillStyle=n(255,a?215:0,a?255:0),t.fill()}let a=(e,t,a=!1)=>{r(e,1.04,n(170)),r(e,1.69,n(224),[.9,3.8]),e.forEach(([e,n],r)=>i(e,n,t[r%t.length],a?r+1:0))};for(let e of[[[-224,1357],[-201,1352],[-174,1354],[-139,1350],[-114,1351],[-97,1388],[-82,1416]],[[12,1413],[45,1399],[75,1383],[101,1363],[129,1343],[153,1310],[174,1274],[206,1236]]]){let t=t=>e.map(([e,n])=>[e,n+t]);r(t(2),1.16,n(179,111)),r(t(5),1.66,n(227),[.7,2.1]),r(t(9),.79,n(106));for(let[t,n]of e.slice(1,-1))i(t,n+5.4,3.6)}for(let[e,t,i]of[[-149,1412,45],[117,1429,64],[0,1203,125],[0,1203,115],[0,1203,108]])r(Array.from({length:141},(n,r)=>[e+i*Math.sin(r*Math.PI/70),t+i*Math.cos(r*Math.PI/70)]),.76,n(123,91),i===115?[1.6,4.4]:[]);a([[-189,1394],[-168,1407],[-144,1397],[-116,1418],[-135,1449],[-168,1438],[-168,1407]],[3.6,5.3,3.9,6.6]),a([[-88,1321],[-62,1306],[-37,1310],[-7,1286],[30,1304],[48,1344],[68,1338]],[3,4,3.8,8,4.5,5]),a([[-78,1222],[-40,1247],[-27,1224],[1,1219],[31,1231],[67,1204]],[3,4,3,7,5]),a([[40,1372],[17,1362],[4,1332],[-15,1340],[17,1362]],[3,5,4,3]);let o=903,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<292;e++)i(s()*444-222,1164+s()*322,s()**3*1.82+.58);a(yp,[6.7,4.5,7.3,4.7,5.1,7.1],!0),t.globalCompositeOperation=`lighter`;for(let[e,r]of yp){let i=t.createRadialGradient(e,r,0,e,r,13);for(let[e,t]of[[0,225],[.26,107],[.66,22],[1,0]])i.addColorStop(e,n(0,0,t));t.fillStyle=i,t.fillRect(e-13,r-13,26,26)}let c=new fe(e);return c.anisotropy=4,c}function Sp(e,t){let n=e.onBeforeCompile,r={value:0},i={value:-1},a=xp();return e.onBeforeCompile=function(e,o){n.call(this,e,o),Object.assign(e.uniforms,{silk:{value:t[`velour_velvet-r`]},atlas:{value:a},lightsFound:r,threadTime:i}),e.fragmentShader=`uniform sampler2D silk,atlas; uniform float lightsFound,threadTime;
`+e.fragmentShader.replace(`#include <alphamap_fragment>`,`
        #include <alphamap_fragment>
        float shoulder=smoothstep(1152.,1192.,restPoint.y)*(1.-smoothstep(1484.,1509.,restPoint.y));
        float hem=smoothstep(27.,62.,restPoint.z)*(1.-smoothstep(216.,240.,abs(restPoint.x)));
        float indigo=smoothstep(.01,.25,(diffuseColor.b-diffuseColor.r)/max(.001,diffuseColor.b));
        vec2 clothUV=(restPoint.xy+vec2(.48,-.17)*restPoint.z)/144.;
        float tuft=texture2D(silk,clothUV).r;
        float pile=texture2D(silk,clothUV*2.7).r;
        float cloth=shoulder*max(indigo,hem*smoothstep(1338.,1367.,restPoint.y));
        vec3 dye=vec3(.007,.012,.046)+min(diffuseColor.rgb,vec3(.08,.091,.18))*vec3(.26,.34,.62);
        float twill=texture2D(silk,clothUV*8.6).r;
        vec2 weave=vec2(dot(restPoint.xy,vec2(4.6,1.9)),dot(restPoint.xy,vec2(-2.2,5.1)));
        float nap=cos(weave.x)*sin(weave.y)*(1.-smoothstep(.15,.83,fwidth(restPoint.x)));
        dye=mix(dye,vec3(.014,.028,.088),.8*smoothstep(1338.,1367.,restPoint.y)*hem);
        diffuseColor.rgb=mix(diffuseColor.rgb,dye*(1.94-.64*tuft-.61*pile-.41*twill+.087*nap),cloth);
        float socket=distance(restPoint,vec3(-57.,1444.,136.));
        diffuseColor.rgb*=.24+.76*smoothstep(28.,53.,socket);
        vec2 paper=(restPoint.xy-vec2(-256.,1152.))/vec2(512.,384.);
        vec3 stitch=texture2D(atlas,paper).rgb;
        float coverage=shoulder*hem*smoothstep(.0,.56,indigo+.58*smoothstep(1339.,1370.,restPoint.y));
        float leftSleeve=smoothstep(105.,145.,-restPoint.x)*(1.-smoothstep(1343.,1354.,restPoint.y));
        float rightSleeve=smoothstep(95.,167.,restPoint.x)*(1.-smoothstep(1205.,1260.,restPoint.y));
        coverage*=1.-max(leftSleeve,rightSleeve);
        float metalThread=coverage*stitch.r;
        float twist=.5+.5*cos(dot(restPoint.xy,vec2(5.,2.8)));
        twist=mix(twist,.5,smoothstep(.24,1.35,fwidth(restPoint.x)));
        vec3 silver=mix(vec3(.48,.594,.69),vec3(.77,.44,.142),stitch.g)*(.65+.44*twist);
        diffuseColor.rgb=mix(diffuseColor.rgb,silver,metalThread);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.62+.24*tuft,cloth);
        roughnessFactor=mix(roughnessFactor,.32+.14*twist,metalThread);
      `).replace(`#include <metalnessmap_fragment>`,`
        #include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.78,metalThread);
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,nonPerturbedNormal,.78*cloth));
      `).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        // The thread filters into the background at the edge of a star.
        // Recover its number from the projected position at that edge.
        float lamp=step(.024,stitch.b)*(1.+step(58.,restPoint.x)+step(85.,restPoint.x)
          +step(114.,restPoint.x)+step(140.,restPoint.x)+step(165.,restPoint.x));
        float lit=mod(floor(lightsFound/exp2(max(0.,lamp-1.))),2.);
        float sweep=1.-smoothstep(.0,1.53,abs(threadTime-lamp));
        float glow=step(.5,lamp)*lit*stitch.b*coverage;
        totalEmissiveRadiance+=glow*(.22+1.09*sweep)*(1.+metalThread)*vec3(.073,.8,1.);
      `)},{chart(e){r.value=bp(e)},play(e,t,n){i.value=!n&&e?.file===`upstream`?(t-e.start-1.03)*2.12:-2}}}var Cp=[[229,6],[255,4],[320,4],[356,3],[684,5],[751,6]],wp=e=>1-(e/1024-.02)/.92;function Tp(e){let t=e?10:18,n=[[0,-.32],[.92,-.32],[1.13,-.04],[1.09,.21],[1,.32],[.87,.31],[.82,.21]],r=[[.82,.21],[.79,.32],[.66,.52],[.39,.65],[0,.7]],i=new ct([...n,...r].map(([e,t])=>new Wt(e,t)),t);i.rotateX(Math.PI*.5);let{uv:a,position:o}=i.attributes,s=[];for(let e=0;e<o.count;e++){let t=e%(n.length+r.length)>=n.length;a.setY(e,+!!t),s.push(...t?[.009,.143,.112]:[.86,.446,.14])}return i.setAttribute(`color`,new M(s,3)),i}function Ep(e,t,n){let{position:r,normal:i}=t.attributes,{widthSegments:a,heightSegments:o}=t.parameters,s=a+1,c=Cp.map(([e,t])=>{let n=wp(e),r=(1-n)*o,i=Math.floor(r);return{start:i*s+a/2,t:r-i,scale:.00115*(t+1.85),v:n}}),l={value:c.map(({v:e})=>new Wt(e,0))},u=new Yt({vertexColors:!0,metalness:.78,roughness:.27});u.onBeforeCompile=e=>{e.uniforms.gleam=l,e.vertexShader=`uniform vec2 gleam[6]; varying vec2 stone;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 stone=vec2(uv.y,gleam[gl_InstanceID].y);`),e.fragmentShader=`varying vec2 stone;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
        #include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.18,stone.x);
      `).replace(`#include <opaque_fragment>`,`
        float faceLight=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        outgoingLight+=stone.x*vec3(.034,.65,.49)*(.04+stone.y)*(.62+faceLight*faceLight);
        #include <opaque_fragment>
      `)};let d=new bt(Tp(n),u,c.length);d.name=`Six lake opals`,d.frustumCulled=!1,d.instanceMatrix.setUsage(Mt),d.receiveShadow=!0,e.add(d);let f=new N,p=new N,m=new N,h=new qt,g=new ye,_=new N,v=new N(0,0,1),y=0,b=-1,x=0;return{gleam:l,chart(e,t,n=-1){y=bp(e),b=n,x=t},fit(e){for(let t=0;t<c.length;t++){let{start:n,t:a,scale:o}=c[t];f.fromBufferAttribute(r,n).lerp(m.fromBufferAttribute(r,n+s),a),p.fromBufferAttribute(i,n).lerp(m.fromBufferAttribute(i,n+s),a).normalize(),g.setFromUnitVectors(v,p),h.compose(f,g,_.setScalar(o)),d.setMatrixAt(t,h);let u=t===b?Math.exp(-((e-x-.32)**2)/.104):0;l.value[t].y=y&1<<t?.81+1.7*u:0}d.instanceMatrix.needsUpdate=!0}}}var{smoothstep:Dp,clamp:Op,lerp:kp}=P,Ap=7,jp=12,Mp=1/120;function Np(){let e=new Float32Array(84),t=new Float32Array(e.length),n=0;function r(){e.fill(0),t.fill(0),n=0}function i(r,i,a){if(!(r>0))return;let o=i.dodge>0?1.18:i.run,s=Math.max(a.x,a.y);for(n+=Math.min(.05,r);n>=Mp;){n-=Mp;for(let n=0;n<jp;n++){let r=(n+.5)/jp,c=Dp((i.waterline?.x||0)-(.95-.803*r),-.046,.03),l=Dp(r,.68,1),u=Dp(r,.06,.55)*(1-l),d=25-15*r;for(let f=0;f<Ap;f++){let p=n*Ap+f,m=2*f/6-1,h=e[p],g=kp(a.x,a.y,Dp(m,-.85,.85)),_=Math.max(g,.68*s),v=m*Math.sin((i.stride||0)-4*r),y=o*o*(.036+.29*u+.14*r*v)*(1-.59*c),b=_*(.71+.48*u-.36*l)+y,x=(f>0?e[p-1]-h:0)+(f<6?e[p+1]-h:0),S=(n>0?e[p-Ap]-h:0)+(n<11?e[p+Ap]-h:0),C=d*d*(b-h+.51*x+.39*S);t[p]+=Mp*(C-11.9*Math.sin(h)-d*(1.12+.92*c)*t[p])}}for(let n=0;n<e.length;n++)e[n]=Op(e[n]+Mp*t[n],-.18,1.3)}}function a(t,n){let r=Op((t+1)*.5*6,0,5.99999),i=Op(n*jp-.5,0,10.99999),a=Math.floor(r),o=Math.floor(i),s=o*Ap+a;return kp(kp(e[s],e[s+1],r-a),kp(e[s+Ap],e[s+Ap+1],r-a),i-o)}return{advance:i,tilt:a,reset:r}}function Pp(){let e,t,n,r,i,a,o,s,c;function l({knee:l,foot:u},d){e=u.x,t=u.y,n=u.z,r=l.x-e,i=l.y-t,a=l.z-n,o=Math.sin(d),s=Math.cos(d),c=r*r+i*i+a*a}function u(l,u,d){let f=l.x-e,p=l.y-t,m=l.z-n;if(Math.abs(f)>.27+Math.abs(r))return;let h=u*f+d*(p*o+m*s),g=u*r+d*(i*o+a*s),_=f*r+p*i+m*a,v=Op((_-h*g)/Math.max(1e-5,c-g*g),0,1),y=f*f+p*p+m*m,b=.113-3.54*(y-h*h)-h,x=h-g*v,S=.099-3.45*(y-2*v*_+v*v*c-x*x)-x,C=Math.max(b,S);if(C<-.045)return;let w=.5*(C+Math.sqrt(C*C+676e-6));l.x+=u*w,l.y+=o*d*w,l.z+=s*d*w}return{pose:l,fit:u}}function Fp(e){let t=new Yt({map:e.velour_velvet,normalMap:e[`velour_velvet-n`],side:2,color:6762555,roughness:.65});return t.normalScale.setScalar(.52),t.onBeforeCompile=t=>{t.uniforms.goldwork={value:e.goldwork},t.fragmentShader=`uniform sampler2D goldwork;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec2 st=vMapUv;
        float scallop=min(st.y,abs(st.y-.14));
        float wire=1.-smoothstep(.006,.023+fwidth(st.y)*.45,scallop);
        vec2 motif=vec2(fract(4.*st.x+.5),.72-.45*st.y);
        vec3 stitch=texture2D(goldwork,motif).rgb;
        float pearl=length(vec2((fract(st.x*104.)-.5)*.136,st.y-.067));
        float beads=(1.-smoothstep(.014,.025+fwidth(st.y)*.3,pearl));
        float filigree=stitch.r*smoothstep(.15,.21,st.y)*(1.-smoothstep(.22,.31,abs(motif.x-.5)));
        float metal=max(wire,max(beads,filigree));
        diffuseColor.rgb*=(.73+.72*stitch.g)*mix(.34,1.,smoothstep(.15,.23,st.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.283,.096),metal);
      `).replace(`#include <metalnessmap_fragment>`,`
        #include <metalnessmap_fragment>
        metalnessFactor=.63*metal;
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor-=.27*metal;
      `).replace(`#include <opaque_fragment>`,`
        outgoingLight+=metal*vec3(.095,.047,.015);
        #include <opaque_fragment>
      `)},t}function Ip(e,t,n,r,i,a,o){let s=n.parameters.widthSegments,c=i+2,l=s+1,u=new xe(1,1,s,c),d=new F(u,Fp(t));d.name=`Scalloped riding sash`,d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,e.add(d);let f=u.attributes.position.setUsage(Mt),p=[];for(let e=0;e<=s;e++){let{a:t,length:a}=r[e],o=.069+.054*(1-Math.abs(Math.sin(2*t)));for(let t=0;t<=c;t++){let r=t/c,s=o*r,u=s<.084?i*s/.084:i+(s-.084)/a*(n.parameters.heightSegments-i),d=Math.floor(u),f=-.004+.015*P.smoothstep(r,0,.52)+.002*Math.sin(6*Math.PI*r)*r;p.push({id:t*l+e,src:d*l+e,f:u-d,radius:f})}}let m=new N,h=new N,g=new N,{position:_,normal:v}=n.attributes,y=Lp(e,t,o),b=new qt,x=new N,S=new N,C=Math.round(s*.117),w=i+(o?5:8);return()=>{for(let{id:e,src:t,f:n,radius:r}of p)m.fromBufferAttribute(_,t).lerp(g.fromBufferAttribute(_,t+l),n),h.fromBufferAttribute(v,t).lerp(g.fromBufferAttribute(v,t+l),n),m.addScaledVector(h,r),f.setXYZ(e,m.x,m.y,m.z);f.needsUpdate=!0,u.computeVertexNormals();for(let e=0;e<2;e++){let t=e?s-C:C,n=(c-1)*l+t;h.fromBufferAttribute(v,i*l+t),m.fromBufferAttribute(f,n).addScaledVector(h,.005),g.fromBufferAttribute(_,w*l+t).addScaledVector(h,.026);let r=a.offsets[e?33:31].x;x.subVectors(m,g).normalize(),S.crossVectors(x,h).normalize(),x.addScaledVector(S,S.y*.73+r*3.1).normalize(),h.crossVectors(S,x).normalize(),S.crossVectors(x,h),y.setMatrixAt(e,b.makeBasis(S,x,h).setPosition(m))}y.instanceMatrix.needsUpdate=!0}}function Lp(e,t,n){let r=[],i=[],a=[],o=[],s=[];function c(e,t){let n=r.length/3,c=new $t(t),l=e.attributes;r.push(...l.position.array),a.push(...l.normal.array),i.push(...l.uv.array);for(let e=0;e<l.position.count;e++)o.push(c.r,c.g,c.b);for(let t of e.index.array)s.push(t+n);e.dispose()}let l=0xd79853,u=0xffcf83,d=(e,t)=>new ft(e,t,n?4:6,n?10:18);c(d(9,1.8),l),c(new ke(7,10,7).scale(.97,1,.76),3726023);for(let e=0;e<6;e++)c(d(6,1.55).scale(.79,1,1).rotateY(e%2?.32:1.26).translate(0,-12-e*9,0),u);c(new ct([[0,-60],[4,-61],[6,-64],[6,-67],[10,-70],[11,-77],[12,-83],[16,-89],[16,-92],[14,-93],[12,-90],[9,-79],[0,-78]].map(([e,t])=>new Wt(e,t)),n?12:24),l);for(let[e,t]of[[6,-65],[11,-77],[13,-85],[16,-91]])c(d(e,1.1).rotateX(Math.PI/2).translate(0,t,0),u);c(new ke(5,10,6).translate(0,-93,0),l);let f=new oe;for(let[e,t]of[[`position`,r],[`normal`,a],[`uv`,i],[`color`,o]])f.setAttribute(e,new M(t,e===`uv`?2:3));f.setIndex(s),f.scale(85e-5,94e-5,85e-5);let p=new Yt({map:t.antique,vertexColors:!0,metalness:.65,roughness:.36}),m=new bt(f,p,2);return m.name=`Vesper bells`,m.instanceMatrix.setUsage(Mt),m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,e.add(m),m}var Rp=[[-64,0,-31,-31,-31,0],[-60,20,-62,-41,28,0],[-54,29,-67,-44,42,0],[-39,36,-68,-45,54,0],[-18,40,-68,-45,60,0],[6,42,-68,-43,62,0],[10,42,-66,-42,62,0],[13,42,-51,-41,62,0],[17,41,-49,-40,61,0],[30,39,-48,-39,57,0],[42,38,-50,-40,46,0],[52,38,-53,-41,34,0],[66,39,-59,-44,19,1],[81,41,-64,-47,4,2],[95,44,-67,-49,-6,3],[108,46,-68,-50,-10,3],[119,47,-68,-50,-13,3],[131,47,-68,-49,-14,2],[142,45,-67,-48,-15,1],[156,42,-66,-47,-16,0],[169,37,-64,-45,-16,-2],[181,30,-61,-42,-17,-5],[191,21,-58,-40,-19,-7],[197,13,-55,-38,-22,-9],[200,0,-38,-38,-38,-10]];function zp(e){let t=[],n=[],r=[],i=[],a=new $t;for(let[o,[s,c,l,u,d,f]]of Rp.entries())for(let p=0;p<=32;p++){let m=p/32,h=m*Math.PI*2,g=Math.sin(h),_=Math.cos(h),v=_>0,y=u+(v?d-u:u-l)*Math.sign(_)*Math.abs(_)**(v?.94:.46),b=c*(1+.075*Math.exp(-_*_*120)-.054*Math.sin(Math.PI*_));t.push((g*b+f*e)*.001,y*.001,-s*.001),n.push(m,(s+64)/264);let x=p===8||p===24,S=o===17?0xd4a15b:o===16?5779747:0x996953;if(a.set(x?0xd99e55:v?S:4269859),r.push(a.r,a.g,a.b),o&&p){let e=o*33+p,t=e-1,n=t-32-1,r=n+1;i.push(n,r,t,t,r,e)}}let o=new oe;for(let[e,i,a]of[[`position`,t,3],[`uv`,n,2],[`color`,r,3]])o.setAttribute(e,new M(i,a));o.setIndex(i),o.computeVertexNormals();let s=o.attributes.normal,c=new N,l=new N;for(let e=0;e<t.length/3;e+=33){c.fromBufferAttribute(s,e).add(l.fromBufferAttribute(s,e+32)).normalize();for(let t of[e,e+32])s.setXYZ(t,c.x,c.y,c.z)}return o}function Bp(e,t,n,r){let i=n.x-t.x,a=n.y-t.y,o=n.z-t.z,s=Math.hypot(i,o),c=Math.atan2(-i,Math.max(.052,-o)),l=P.clamp(Math.atan2(a,s)+.495,-1.23,.99),u=r?r.x*Math.cos(c)-r.y*Math.sin(c):0,d=t.y-(r?t.x*r.x+t.z*r.y:0),f=1-P.smoothstep(d,.078,.164),p=r?-Math.atan(r.x*Math.sin(c)+r.y*Math.cos(c)):0;e.position.copy(t),e.rotation.set(P.lerp(l,p,f),c,Math.atan(u)*f,`YXZ`)}function Vp(e,t,n,r){e.y=t;let i=t>0?t+.052+.078*n:0;e.x=i>e.x?P.damp(e.x,i,11,r):Math.max(i,e.x-r*.017)}function Hp(e,t){if(e.name!==`MaraTripo`){let t=e.material;e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,e.material.customProgramCacheKey=t.customProgramCacheKey}let n=e.material,r=e.geometry,i=r.getAttribute(`position`),a=new Float32Array(i.count);for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e);a[e]=i.getY(e)+.012*Math.sin(33*t+25*n)+.007*Math.sin(91*n-58*t)}r.setAttribute(`dryHeight`,new Ee(a,1));let o=n.customProgramCacheKey(),s=n.onBeforeCompile;n.customProgramCacheKey=()=>o+`-wet-hem`,n.onBeforeCompile=function(e,n){s.call(this,e,n),e.uniforms.waterline={value:t},e.vertexShader=`attribute float dryHeight;varying float weaveHeight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weaveHeight=dryHeight;`),e.fragmentShader=`uniform vec2 waterline;varying float weaveHeight;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
        float wet=smoothstep(.0,.051,waterline.x)*(1.-smoothstep(waterline.x-.049,waterline.x+.013,weaveHeight));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.46,.54),wet);
        roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.31),wet);
        #include <metalnessmap_fragment>
      `).replace(`#include <opaque_fragment>`,`
        float rimWet=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
        outgoingLight+=wet*rimWet*rimWet*vec3(.033,.048,.057);
        #include <opaque_fragment>
      `)}}var{smoothstep:Up,lerp:Wp}=P;function Gp(e,t){let n=t.map(e=>e.endsWith(`ForeArm`)),r=t=>n[e.attributes.skinIndex.getX(t)],i=e.attributes.position,a=e.index.array,o=[];for(let e=0;e<a.length;e+=3){let t=a[e],n=a[e+1],s=a[e+2],c=(i.getY(t)+i.getY(n)+i.getY(s))/3;c<.946||c<1.052&&!r(t)&&!r(n)&&!r(s)||o.push(t,n,s)}e.setIndex(o)}function Kp(e,t){let n=new Yt({map:t.brown_leather,normalMap:t[`brown_leather-n`],color:0xffffff,vertexColors:!0,roughness:.65,side:2});n.normalScale.setScalar(.55),n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 leather=diffuseColor.rgb;
      #include <map_fragment>
      diffuseColor.rgb=leather*(.095+diffuseColor.rgb*2.35);
    `)};let r=new N(0,1,0),i=new N;function a(t,a){let o=new ct(t.map(([e,t])=>new Wt(t*.001,e)),28),s=[];for(let e=0;e<o.attributes.position.count;e++){let n=new $t(t[e%t.length][2]);s.push(n.r,n.g,n.b)}o.setAttribute(`color`,new M(s,3));let c=new F(o,n);return a&&(c.name=a),c.castShadow=c.receiveShadow=!0,e.add(c),(e,t)=>{c.position.copy(e),i.subVectors(t,e),c.scale.y=i.length(),c.quaternion.setFromUnitVectors(r,i.normalize())}}let o=0x996953,s=0xffd690,c=6764356;return[-1,1].map(t=>{let r=new F(zp(t),n);r.name=t<0?`Left riding boot`:`Right riding boot`,r.castShadow=r.receiveShadow=!0,e.add(r);let i=a([[-.138,0,c],[-.12,35,c],[-.085,55,c],[-.04,62,c],[.06,65,c],[.25,68,c],[.65,78,c],[1,63,c]],t<0?`Left stocking`:`Right stocking`),l=a([[-.064,0,o],[-.046,32,o],[0,42,o],[.045,46,o],[.088,51,o],[.099,53,s],[.109,54,o],[.163,56,o],[.19,64,o],[.225,57,o],[.26,65,o],[.32,60,o],[.47,66,o],[.65,76,o],[.735,73,o],[.74,80,o],[.76,82,s],[.769,83,o],[.83,85,o],[.845,86,s],[.855,84,o],[.867,72,o],[.881,65,c],[1,65,c],[1.064,59,c],[1.11,41,c],[1.14,0,c]]);return(e,t,n)=>{i(t.knee,e),l(t.foot,t.knee),Bp(r,t.foot,t.toe,n)}})}function qp(e,t){let n=new te({map:e.velour_velvet,normalMap:e[`velour_velvet-n`],color:7878979,sheen:1,sheenColor:7676716,sheenRoughness:.57,roughness:.71,side:2});return n.normalScale.setScalar(.45),n.onBeforeCompile=n=>{n.uniforms.gleam=t,n.uniforms.goldwork={value:e.goldwork},n.vertexShader=`attribute float crease; varying float shelter;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shelter=crease;`),n.fragmentShader=`uniform vec2 gleam[6]; varying float shelter; uniform sampler2D goldwork;
`+n.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec2 panel=vec2((vMapUv.x-.5)*3.05+.5,.98-.92*(1.-vMapUv.y));
        vec3 stitch=texture2D(goldwork,panel).rgb;
        float back=(1.-smoothstep(.325,.48,abs(panel.x-.5)))*float(gl_FrontFacing);
        float seam=1.67*min(vMapUv.x,1.-vMapUv.x);
        vec2 edgeUV=vec2(.5+seam*2.9,.97-.92*(1.-vMapUv.y));
        vec3 braid=texture2D(goldwork,edgeUV).rgb*(1.-smoothstep(.09,.15,seam))*float(gl_FrontFacing);
        float hem=min(vMapUv.y,seam);
        float thread=max(back*stitch.r+braid.r,
          1.-smoothstep(.0008,.003+.6*fwidth(hem),min(abs(hem-.009),abs(hem-.032))));
        float bead=stitch.b*back+braid.b;
        float brocade=stitch.g;
        // Filter the fine diagonal ribs as they shrink to a pixel. The
        // small glints are woven into the cloth, so they turn with the seam.
        vec2 yarn=vMapUv*vec2(1840.,1024.);
        float rib=dot(yarn,vec2(.65,.41));
        float twill=cos(rib*6.283)*(1.-smoothstep(.15,.55,fwidth(rib)));
        vec3 base=diffuseColor.rgb;
        diffuseColor.rgb*=1.+.41*brocade+.063*twill;
        if(!gl_FrontFacing)diffuseColor.rgb*=vec3(.39,.21,.23);
        diffuseColor.rgb*=mix(vec3(.71,.64,.72),vec3(1.),smoothstep(.03,.055,hem));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.363,.118)*(1.+.18*twill),thread);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.23,.157),bead);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor-.11*brocade,.32+.087*twill,clamp(thread+bead,0.,1.));
      `).replace(`#include <metalnessmap_fragment>`,`
        #include <metalnessmap_fragment>
        metalnessFactor=.67*thread;
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        // Height in metres, reconstructed on the deformed cloth. Use the
        // same tangent plane at a grazing angle and head on.
        float relief=.00138*thread+.00031*brocade+.0017*bead+.00009*twill;
        vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
        vec3 across=cross(dy,normal),down=cross(normal,dx);
        float det=dot(dx,across);
        vec3 gradient=(dFdx(relief)*across+dFdy(relief)*down)*sign(det);
        normal=normalize(normal-gradient/max(abs(det),.00000042));
      `).replace(`#include <opaque_fragment>`,`
        float nap=1.-abs(dot(normal,normalize(vViewPosition)));
        outgoingLight+=thread*(.053+.066*nap)*vec3(1.,.51,.163)+bead*vec3(.002,.07,.045);
        outgoingLight+=base*.082;
        #if NUM_HEMI_LIGHTS > 0
          // The nap scatters the sky along grazing folds. Keep the low points
          // dark, and let the scattered light follow the weave as it moves.
          float cloth=(1.-clamp(thread+bead,0.,1.))*(1.-wet);
          vec3 sky=hemisphereLights[0].skyColor;
          float roll=smoothstep(.03,.81,nap);
          float fibres=.83+.94*brocade;
          float tilt=dot(normal,hemisphereLights[0].direction);
          vec3 lint=vec3(.105,.029,.026)*roll*(.81+.65*tilt);
          vec3 dye=base*(.24+.54*brocade+.21*tilt);
          outgoingLight+=sky*(lint*fibres+dye)*cloth*float(gl_FrontFacing);
          outgoingLight+=sky*thread*vec3(.21,.12,.038)*(.36+.64*roll);
        #endif
        outgoingLight*=shelter;
        // A little light from a recovered feather catches the wire and
        // neighbouring velvet. Its position follows the sewn centre line.
        if(abs(panel.x-.5)<.104&&gl_FrontFacing){
          float bounce=0.;
          for(int i=0;i<6;i++){
            vec2 d=vec2(.51*(panel.x-.5),vMapUv.y-gleam[i].x);
            bounce+=gleam[i].y*pow(max(0.,1.-422.*dot(d,d)),4.);
          }
          outgoingLight+=vec3(.023,.264,.198)*bounce*(.27+thread+.79*bead);
        }
        #include <opaque_fragment>
      `)},n}function Jp(e,t,n,r,i){let a=Kp(e,t),o=r?88:144,s=r?28:44,c=r?5:8,l=new xe(1,1,o,s+c),u=l.attributes.position,d=Ep(e,l,r),f=new F(l,qp(t,d.gleam));f.name=`Travelling silk`,f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,e.add(f);let p=new Wt;u.setUsage(Mt);let m=new Ee(new Float32Array(u.count),1).setUsage(Mt);l.setAttribute(`crease`,m);let h=[];for(let e=0;e<=o;e++){let t=e/o*2-1,n=t*Math.PI,r=Math.cos(n),i=Math.sin(n),a=Up(r,-.28,.97),l=.438+.365*a+.094*Up(Math.abs(t),.88,1),d=13*n+.72*Math.sin(5*n)+.52*Math.cos(3*n),f=P.clamp(2+i*2,0,3.999),p=Math.floor(f),m=Up(r,.05,.79)*Math.PI*.5,g=Math.sign(t)*Math.cos(m),_=Math.sin(m);h.push({s:t,a:n,c:r,side:i,back:a,length:l,phase:d,j:p,w:f-p,lateral:g,rear:_});for(let t=-c;t<=s;t++){let n=(t+c)*(o+1)+e;u.setY(n,.94-(t<0?t*.084/c:l*t/s))}}Hp(f,p);let g=Ip(e,t,l,h,c,n,r),_=new N,v=new N,y=[new N,new N],b=y.map(()=>new jt),x=y.map(()=>new jt),S=new N,C=new N,w=n.offsets,T=Np(),E=[Pp(),Pp()],{bones:D,boneInverses:O}=i.skeleton,k=[`Spine`,`Spine2`,`Hips`].map(e=>{let t=D.findIndex(t=>t.name===e);return{bone:D[t],bind:O[t].clone().multiply(i.bindMatrix),matrix:new qt}}),A=new N,j=new N;function ee(e,t,n,r,i,f,D){T.advance(D,e,r),k[1].bone.updateWorldMatrix(!0,!1);for(let{bone:e,bind:t,matrix:n}of k)n.multiplyMatrices(f,e.matrixWorld).multiply(t);e.waterline&&p.copy(e.waterline);for(let i=0;i<2;i++){let o=n[i],s=y[i].copy(o.top).lerp(t,.51);s.y-=.03,a[i](s,o,e.grade),E[i].pose(o,r.getComponent(i)),b[i].set(o.knee,s),x[i].set(o.foot,o.knee)}for(let a=0;a<=o;a++){let{s:l,a:d,c:f,side:p,back:g,length:D,phase:O,j:ee,w:te,lateral:ne,rear:re}=h[a],ie=n[l<0?0:1],ae=y[l<0?0:1],oe=Wp(r.y,r.x,Up(-p,-.58,.58)),se=g*Math.max(oe,.73*Math.max(r.x,r.y)),ce=1-g,le=Math.max(0,t.z-ie.knee.z-.096),ue=ce*(.73+.27*Math.abs(f))*le,de=Math.sin(i*4.6+O)*e.run,fe=D/s,pe=0,me=0;for(let n=-c;n<=s;n++){if(n>0){let e=g?g*T.tilt(p,(n-.5)/s):0;me+=fe*Math.sin(e),pe+=fe*Math.cos(e)}let r=Math.max(0,n/s),i=r*D,h=n<0?.084*(1+n/c):.084+i,y=i/.105,oe=Math.floor(y),ce=oe*5+ee;_.lerpVectors(w[ce],w[ce+1],te),v.lerpVectors(w[ce+5],w[ce+6],te),_.lerp(v,y-oe);let le=Up(i,0,.139),he=Up(r,.04,.96),ge=O+.89*(Math.sin(3*d+5.1*r)+.43*Math.sin(7*d-6.2*r))+.71*r*de+.58*se*Math.sin(5.1*r+d*3)+_.x*6,_e=Math.sin(ge),ve=le*(.53+.47*he),ye=.63+.37*Math.sin(5*d-r*4.1),be=(.27*Math.sin(2*ge)+_e)*(.011*le+.029*he)*(.67+.53*ye),xe=Up(-_e,-.25,1)*ye;m.setX((n+c)*(o+1)+a,1-xe*ve*.51-.21*(1-Up(h,.08,.19)));let Se=.165+.036*le+.054*he+be,Ce=d-l*Up(h,.132,.276)*(.24+.16*he),we=t.x+Math.sin(Ce)*Se+_.x*(.47+.53*g),Te=t.z+Math.cos(Ce)*(.116+.038*le+.072*he+be)+me-ue*Up(i,.03,.43)-_.z*(.81-.66*g),Ee=t.y+.051-pe+ue*.33*he+_.y*(1-.82*g)+he*(.011*Math.cos(d*6.2)+.005*de);if(h<.238){let e=1.114-h,t=Up(h,-.024,.176),n=.004*Math.sin(ge)*t,r=.098+.099*t+n,i=.092+.088*t+n;A.set(-Math.sin(Ce)*r,e,.047-.016*t-Math.cos(Ce)*i),j.copy(A).applyMatrix4(k[e>1.024?1:2].matrix),A.applyMatrix4(k[0].matrix).lerp(j,e>1.024?.58*Up(e,1.025,1.12):.84*Up(1.024-e,0,.112));let a=Up(h,.083,.238);we=Wp(A.x,we,a),Ee=Wp(A.y,Ee,a),Te=Wp(A.z,Te,a)}let De=l<0?-1:1,Oe=Ee>ie.knee.y?ae:ie.foot,ke=Oe.y-ie.knee.y,Ae=P.clamp((Ee-ie.knee.y)/(ke||1e-5),0,1),je=Te-Wp(ie.knee.z,Oe.z,Ae),Me=Ee-Wp(ie.knee.y,Oe.y,Ae),Ne=.107-3.1*je*je-4.9*Me*Me,Pe=De*Wp(ie.knee.x,Oe.x,Ae)+Ne-De*we,Fe=Up(Math.abs(Math.sin(Ce)),.18,.68)*Up(i,0,.089);we+=De*Fe*.5*(Pe+Math.sqrt(Pe*Pe+8e-4));let Ie=we-Wp(ie.knee.x,Oe.x,Ae),Le=je+.117-3.68*Ie*Ie-4.9*Me*Me;if(Te-=Up(-Math.cos(Ce),.14,.67)*Up(i,0,.094)*.5*(Le+Math.sqrt(Le*Le+4e-4)),f<-.18&&i>.02)for(let e=0;e<2;e++){let t=b[e];S.set(we,Ee,Te);let n=t.closestPointToPointParameter(S,!0);C.subVectors(S,t.at(n,C));let r=C.length(),i=.081+.014*n-r;if(i<=0)continue;let a=i*i/Math.max(1e-5,(i+.012)*r);we+=a*C.x,Ee+=a*C.y,Te+=a*C.z}if(f<.22&&i>.13){let e=x[l<0?0:1];S.set(we,Ee,Te),e.closestPointToPoint(S,!0,C),C.subVectors(S,C);let t=C.lengthSq();if(t<.011881){let e=Math.sqrt(t),n=.109-e;S.addScaledVector(C,n*n/Math.max(1e-6,(n+.01)*e)),we=S.x,Ee=S.y,Te=S.z}}if(f>-.02&&i>.14){S.set(we,Ee,Te),E[0].fit(S,ne,re),E[1].fit(S,ne,re);let e=Up(f,-.02,.21)*Up(i,.14,.32);we=Wp(we,S.x,e),Ee=Wp(Ee,S.y,e),Te=Wp(Te,S.z,e)}let Re=e.grade?P.clamp(we*e.grade.x+Te*e.grade.y,-.32,.32):0;u.setXYZ((n+c)*(o+1)+a,we,Math.max(.038+Re,Ee),Te)}}m.needsUpdate=!0,u.needsUpdate=!0,l.computeVertexNormals(),g(),d.fit(i)}return ee.chart=d.chart,ee.reset=T.reset,ee}var{sin:Yp,cos:Xp,abs:Zp,PI:Qp,exp:$p}=Math,{lerp:em,smoothstep:tm}=P,nm=[[1074,104,121,-39],[1098,125,155,-57],[1117,119,154,-54],[1145,113,153,-49],[1170,112,151,-43],[1196,120,150,-46],[1230,133,150,-58],[1264,144,152,-74],[1298,151,154,-86],[1322,151,154,-92],[1347,139,150,-85],[1370,114,128,-68]];function rm(e){let t=nm.findIndex(t=>t[0]>=e),n=nm[t-1],r=nm[t],i=(e-n[0])/(r[0]-n[0]);return[1,2,3].map(e=>{let a=t=>{let n=nm[Math.max(0,t-1)],r=nm[Math.min(t+1,nm.length-1)];return(r[e]-n[e])/(r[0]-n[0])};return em(n[e],r[e],i*i*(3-2*i))+(r[0]-n[0])*i*(1-i)*((1-i)*a(t-1)-i*a(t))})}var im=e=>$p(-e*e);function am(e,t){let n=t?88:144,r=t?30:48,i=new xe(1,1,n,r),{position:a,uv:o}=i.attributes,s=e.indexOf(`Spine`),c=e.indexOf(`Spine2`);if(s<0||c<0)throw Error(`Missing riding coat spine joints`);let l=new Uint16Array(a.count*4),u=new Float32Array(a.count*4);for(let e=0;e<=n;e++){let t=e/n,i=2*Qp*t,d=Yp(i),f=Xp(i),p=Math.min(t,1-t),m=tm(f,.26,.99),h=d**4;for(let g=0;g<=r;g++){let _=1-g/r,v=g*(n+1)+e,y=em(1078,1354-11*h,_),[b,x,S]=rm(y),C=Yp(5*i+2.14*_)+.5*Yp(18*i+3*_),w=2.2*Yp(13*i+.62*C-.32*_)+.91*Yp(25*i+C+1.4*_)+.84*Yp(51*_+5*i),T=4.2*im((p-.055)/.011)+2.4*im((p-.134)/.013),E=3.1*im((y-1174+2.6*d)/4.3)+2.5*im((y-1118+2*d)/4),D=w*(1-.86*m)+T+E*(1-m),O=(b+D)*d*(1+.19*f*f),k=em(S,x,.5+.5*f)+f*D+m*((26-10*im((y-1145)/45))*d*d-2.7*d);a.setXYZ(v,O*.001,y*.001,k*.001),o.setXY(v,2+t,(y-1080+.086*O)/275);let A=tm(y,1020,1170);l[4*v]=s,l[4*v+1]=c,u[4*v]=1-A,u[4*v+1]=A}}i.setAttribute(`skinIndex`,new Rt(l,4)),i.setAttribute(`skinWeight`,new M(u,4)),i.computeVertexNormals();let{normal:d}=i.attributes,f=new N,p=new N;for(let e=0;e<=r;e++){let t=e*(n+1),r=t+n;f.fromBufferAttribute(d,t).add(p.fromBufferAttribute(d,r)).normalize(),d.setXYZ(t,f.x,f.y,f.z),d.setXYZ(r,f.x,f.y,f.z)}return i}function om(e,t,n){cm(e,t);let r=am(e.skeleton.bones.map(e=>e.name),n),i=new Ue(r,t.material);i.bind(e.skeleton,e.bindMatrix),i.name=`Brocade stays`,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,e.add(i)}function sm(e,t){let n=e.geometry,r=n.attributes.position,i=new M(new Float32Array(r.count*3),3);for(let e=0;e<r.count;e++){let n=t(r.getX(e)*1e3,r.getY(e)*1e3,r.getZ(e)*1e3,e);n?i.setXYZ(e,n[0]*.001,n[1]*.001,n[2]*.001):i.setXYZ(e,r.getX(e),r.getY(e),r.getZ(e))}let a=new oe;a.index=n.index,a.attributes={...n.attributes,position:i},e.geometry=a}function cm(e,t){let{skinIndex:n,skinWeight:r,_fall:i}=e.geometry.attributes,a=e.skeleton.bones.map(e=>e.name),o=a.indexOf(`Spine`),s=a.indexOf(`Spine2`),c=new M(new Float32Array(i.count),1);for(let e=0;e<i.count;e++)c.setX(e,i.getX(e));sm(e,(e,t,a,l)=>{if(t<1024||t>1358)return;let u=0;for(let e=0;e<4;e++){let t=n.getComponent(l,e);(t===s||t===o)&&(u+=r.getComponent(l,e))}let d=Zp(e),f=Math.sign(e),p=tm(-e,98,124)*(1-tm(t,1270,1320))*tm(-a,40,65)*tm(u,.18,.38);if(Zp(i.getX(l))>.016&&!p)return;c.setX(l,(1-p)*i.getX(l));let m=tm(t,1024,1086)*(1-tm(t,1273,1320)),h=1-tm(a,-24,52),g=tm(d,4,36)*(1-tm(a,86,143)),_=tm(a,48,129)*(1-tm(d,103,145)),v=(Zp(i.getX(l))>.016?p:m)*Math.max(g,_,tm(d,60,103))*tm(u,.022,.21),y=1-tm(u,.012,.095),b=tm(t,1109,1150)*(1-tm(t,1260,1321))*y;if(!v&&!b)return;let x=em(e,f*Math.min(74,d*.81),v),S=em(a,em(101,-8,h),v*.94);return x=em(x,f*(197-.19*(t-1200)),b*.81),S=em(S,-26+f*12,b*.84),[x,t,S]}),e.geometry.setAttribute(`_fall`,c),sm(t,(e,t,n)=>{let r=Math.sign(e),i=tm(t,1249,1305),a=Yp(16*Math.atan2(e-r*187,n+22)+t*.031),o=1-.32*i+.02*a,s=r*(196-(t-1200)*.19);return[s+(e-s)*o,t,-26+r*12+(n+26-r*12)*o]})}var lm=5,um=9,dm=.095,fm=1/120;function pm(){let e=[],t=[],n=[];function r(n,r,i){let a=e[n],o=e[r];t.push({a,b:o,k:i,length:a.home.distanceTo(o.home)})}for(let t=0;t<um;t++)for(let i=0;i<lm;i++){let a=(i-2)/2,o=t/8,s=new N((i-2)*dm,-.105*t,0),c=e.length;e.push({home:s,p:s.clone(),last:s.clone(),side:a,u:o}),n.push(new N),t&&(r(c,c-lm,.98),i&&r(c,c-1,.52),i&&r(c,c-lm-1,.14),i+1<lm&&r(c,c-lm+1,.14),t>1&&r(c,c-10,.19))}let i,a=0,o=0,s=0,c=0,l=new N;function u(r,u,d){if(r<=0)return;let f=d-(i??d);i=d,o=P.damp(o,P.clamp(Math.atan2(Math.sin(f),Math.cos(f))/r,-8,8),17,r);let p=u.dodge>0?1.38:u.run,m=P.clamp(4.7*(p-a)/r,-24,24);for(a=p,s+=Math.min(.05,r);s>=fm;){s-=fm,c+=fm;for(let t=lm;t<e.length;t++){let{p:n,home:r,last:i,side:a,u:s}=e[t],d=.934+r.y,f=P.smoothstep((u.waterline?.x||0)-d,-.046,.03),h=P.smoothstep((u.waterline?.y||0)-d,-.046,.03);l.subVectors(n,i).multiplyScalar(.968-.048*f-.126*h),i.copy(n),n.add(l);let g=Math.sin(6.6*c-6*s+2.7*a),_=Math.sin((u.stride||0)-s*2.7),v=p*p*(6.8+1.62*a*_+1.5*g)+.23*g,y=o*2.45+p*3.16*_+.36*Math.cos(2.15*c-s+a);n.x+=fm*fm*(y*s*(1-.39*f)-32*(n.x-r.x)),n.y-=fm*fm*9.81,n.z-=fm*fm*((v*(1-.36*f)+.38*m+h*5*p)*s+21*n.z)}for(let n=0;n<5;n++){for(let{a:e,b:n,k:r,length:i}of t)l.subVectors(e.p,n.p),l.multiplyScalar(r*(1-i/Math.max(1e-4,l.length()))*(n.u?.5:1)),e.p.sub(l),n.u&&n.p.add(l);for(let t=lm;t<e.length;t++){let{p:n,u:r,home:i}=e[t];n.z=P.clamp(n.z,-.29*r,.006*r),n.x=i.x+P.clamp(n.x-i.x,-.14*r,.14*r)}}}for(let t=lm;t<e.length;t++)n[t].subVectors(e[t].p,e[t].home)}function d(){i=void 0,a=o=s=c=0,e.forEach(({p:e,last:t,home:r},i)=>{e.copy(r),t.copy(r),n[i].set(0,0,0)})}return{simulate:u,offsets:n,reset:d}}function mm(e,t){let n=t.y-e.y,r=t.z-e.z,i=Math.max(0,t.y-.16)*P.smoothstep(r,.06,.33);return i?Math.atan2(n,r)-Math.asin(P.clamp((n-i*.68)/Math.hypot(n,r),-1,1)):0}function hm(e,t,n){let r=t.z-e.z-.113,i=e.y+.042-t.y;return i<=0?0:Math.max(0,Math.atan2(r,i)+Math.asin(Math.min(.97,n/Math.hypot(r,i))))}function gm(e,t){let n=t.models.Mara,r={value:0},i=pm(),a=new N,o=new Wt,s=new qt,c=new O(n),l={},u={};for(let e of n.animations){let t=e=>/^(Hips|Left(UpLeg|Leg|Foot|Toe\w*)|Right(UpLeg|Leg|Foot|Toe\w*))\./.test(e.name),n=t=>c.clipAction(new gt(e.name,e.duration,t)).play();l[e.name]=n(e.tracks.filter(e=>!t(e))),e.name!==`Cast`&&(u[e.name]=n(e.tracks.filter(t)))}for(let e of[`Walk`,`EvadeLeft`,`EvadeRight`])for(let t of[l[e],u[e]])t.paused=!0,t.weight=0;let d=c.clipAction(n.animations.find(e=>e.name===`Idle`)).play();d.paused=!0,d.weight=0,l.Cast.paused=!0;let f=0,p=1;n.rotation.y=Math.PI,e.add(n);let m=n.getObjectByName(`MaraTripo`);m.frustumCulled=!1;let h=m.geometry,g=m.userData.compact??h.attributes.position.count<9e4,_=m.skeleton.bones.map(e=>e.name);m.userData.tailored||(m.geometry=Object.assign(new oe,{attributes:{...h.attributes},index:h.index}),Gp(m.geometry,_));let v=Jp(e,t.tex,i,g,m),y=m.material,b=n.getObjectByName(`Gathered`);b.frustumCulled=!1,om(m,b,g),y.map.anisotropy=4,y.normalScale.setScalar(.28),y.metalness=.09,y.aoMapIntensity=.42,y.side=2,y.onBeforeCompile=e=>{e.uniforms.skinTile={value:vo()},e.uniforms.backThread={value:t.tex.goldwork},e.uniforms.pile={value:t.tex[`velour_velvet-r`]},e.fragmentShader=`varying float locksMask; varying vec3 p; uniform sampler2D pile,backThread;
`+yo+e.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec3 dye=diffuseColor.rgb;
        float claret=(1.-locksMask)*smoothstep(.43,.69,1.-dye.g/max(.006,dye.r))
          *(1.-smoothstep(.15,.26,dye.r))*smoothstep(.003,.012,dye.r)
          *smoothstep(134.,230.,(p.y*1000.))*(1.-smoothstep(1398.,1452.,(p.y*1000.)));
        // Lift the baked occlusion on the gathered elbow as it opens.
        float elbow=smoothstep(.129,.153,abs(p.x))*smoothstep(1.054,1.10,p.y)
          *(1.-smoothstep(1.224,1.274,p.y))*(1.-locksMask);
        claret=max(claret,elbow*(1.-smoothstep(.007,.036,dye.r)));
        float tuft=texture2D(pile,vMapUv*5.7).r;
        vec3 silk=dye*vec3(2.17,1.38,1.55)+vec3(.019,.003,.004);
        silk+=elbow*vec3(.047,.003,.006);
        diffuseColor.rgb=mix(dye,silk*(1.73-tuft),claret);
        // White studio backdrop trapped between the curls, and the strip
        // of old forehead above the separate portrait, both follow the scalp.
        float crown=max(smoothstep(1.655,1.687,p.y),smoothstep(1.45,1.55,p.y)*smoothstep(.06,.099,-p.z));
        float fall=smoothstep(1.06,1.19,p.y)*smoothstep(.014,.064,-p.z);
        float studio=1.-smoothstep(.024,.135,dye.r-dye.b);
        float strand=max(crown,fall*studio)*smoothstep(.046,.13,dye.g);
        vec3 chestnut=vec3(.033,.014,.009)*(1.8-tuft);
        diffuseColor.rgb=mix(diffuseColor.rgb,chestnut,strand);
        // Both scanned lobes sit in shadow behind the sculpted ears.
        // Suppress the baked skin and highlights there, keeping the curls.
        vec3 temple=(p-vec3(.085,1.612,.002))*vec3(19.,23.,20.);
        float oldEar=1.-smoothstep(.72,1.09,length(temple));
        diffuseColor.rgb=mix(diffuseColor.rgb,chestnut*.42,oldEar);
        // Remove the red reflection baked into the detached tips.
        vec3 gloss=vec3(.024,.0095,.005)*(.4+tuft);
        diffuseColor.rgb=mix(diffuseColor.rgb,gloss,locksMask*.33);
        // Darken the painted imitation of the brooch directly under
        // the raised wirework. Leave the outer embroidery visible.
        vec2 d=1000.*p.xy-vec2(-9.,1388.);
        float ribbon=(1.-smoothstep(47.,78.,abs(d.x)))*(1.-smoothstep(20.,36.,abs(d.y)));
        float tail=(1.-smoothstep(12.,31.,abs(d.x)))*smoothstep(-133.,-104.,d.y)*(1.-smoothstep(-34.,0.,d.y));
        vec2 belt=d+vec2(12.,245.);
        float clasp=(1.-smoothstep(38.,80.,abs(belt.x)))*(1.-smoothstep(31.,46.,abs(belt.y+.086*belt.x)));
        float velvet=smoothstep(.098,.131,p.z)*(1.-locksMask)*max(clasp,max(tail,ribbon));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.058,.006,.008)*(1.77-tuft),velvet*.77);
        // Use the exposed shoulders on the Tripo scan. Exclude the
        // enamel, hair, embroidery and deep folds of the velvet.
        float shoulder=smoothstep(1.377,1.426,p.y)*(1.-smoothstep(1.47,1.51,p.y))
          *smoothstep(.19,.42,dye.r)*smoothstep(.09,.21,dye.g)*smoothstep(.052,.109,dye.b)
          *(1.-locksMask)*(1.-smoothstep(.19,.225,abs(p.x)));
        diffuseColor.rgb*=mix(vec3(1.),pigmentAt(p)*vec3(.94,.88,.92),shoulder);
        // Fast turns uncover an unpainted panel below the moving hair.
        // Lay the same couched thread down the spine in bind coordinates.
        float yoke=smoothstep(1.162,1.193,p.y)*(1.-smoothstep(1.376,1.431,p.y))
          *(1.-smoothstep(.102,.156,abs(p.x)))*smoothstep(.004,.045,-p.z)
          *(1.-smoothstep(.02,.23,locksMask));
        vec3 braid=texture2D(backThread,vec2(.5+1.93*p.x,.5+3.1*(p.y-1.253))).rgb;
        vec3 napDye=vec3(.132,.009,.014)*(1.73-tuft)*(.74+.71*braid.g);
        napDye=mix(napDye,vec3(.48,.228,.064),braid.r);
        diffuseColor.rgb=mix(diffuseColor.rgb,napDye,yoke);
        float bootGlare=smoothstep(.081,.24,min(dye.r,min(dye.g,dye.b)))*(1.-smoothstep(.19,.34,p.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.017,.011)*(1.57-tuft),bootGlare);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(max(.67,roughnessFactor),.49+.34*tuft,claret);
      `).replace(`#include <opaque_fragment>`,`
        // The scan contains studio highlights on the waves. Compress
        // their peaks before adding the in-game rim light.
        float darkHair=max(locksMask,smoothstep(1.37,1.52,p.y)*(1.-smoothstep(.052,.15,dye.g)));
        // Soften the blue-black studio ridges between the fitted locks.
        // Leave the embroidery, bare shoulders and the collar untouched.
        float hair=max(locksMask,smoothstep(1.505,1.58,p.y)*darkHair);
        vec3 undercoat=outgoingLight/(1.+outgoingLight*5.);
        float sheen=dot(undercoat,vec3(.3,.6,.1));
        vec3 walnut=vec3(1.,.61,.42)*(.005+.69*sheen);
        #if NUM_HEMI_LIGHTS > 0
          // Scattered light within the deeper locks. Follow the sculpted
          // ridges, keeping the recesses darker than the fibres above them.
          float facing=dot(normal,hemisphereLights[0].direction);
          float crest=smoothstep(-.44,.74,facing);
          float glossEdge=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
          float scattered=mix(.68,1.,smoothstep(1.3,3.8,vViewPosition.z));
          walnut+=hemisphereLights[0].skyColor*vec3(.047,.027,.017)*scattered*
            (.31+.69*crest+.73*glossEdge*glossEdge)*(.45+tuft);
        #endif
        outgoingLight=mix(outgoingLight,mix(undercoat,walnut,.78),hair*(1.-yoke));
        outgoingLight+=.31*yoke*napDye;
        float nap=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
        #if NUM_HEMI_LIGHTS > 0
          // Soft daylight reaches the underside of the embroidered
          // shoulder band. Exclude the hair and bare shoulder above the seam.
          float metal=smoothstep(.012,.068,dye.r)*smoothstep(.41,.69,dye.g/max(.006,dye.r))
            *(1.-smoothstep(.72,.93,dye.b/max(.003,dye.g)));
          float coat=(1.-smoothstep(1.37,1.416,p.y))*(1.-hair)*(1.-shoulder);
          vec3 glint=metal*vec3(.123,.067,.024)*(.44+.56*nap);
          vec3 velvetGlow=claret*vec3(.09,.021,.022)*nap;
          outgoingLight+=hemisphereLights[0].skyColor*coat*(glint+velvetGlow);
        #endif
        outgoingLight+=claret*(1.73-tuft)*(.21*diffuseColor.rgb+vec3(.19,.035,.032)*nap*nap);
        #include <opaque_fragment>
      `),x(e)},m.customDepthMaterial=new Zt({depthPacking:je,side:2}),m.customDepthMaterial.onBeforeCompile=x;function x(e){Object.assign(e.uniforms,{elapsed:r,guide:{value:Wo.offsets}}),e.vertexShader=`attribute float _fall; varying float locksMask; varying vec3 p; uniform float elapsed; uniform vec3 guide[27];
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      p=position;
      // Tuck the old atlas edge into the moving sash in both render passes.
      if(p.y<1.112 && (skinIndex.x==${_.indexOf(`Spine`)}. || skinIndex.x==${_.indexOf(`Spine2`)}.)){
        float fold=(1.-smoothstep(1.05,1.112,p.y))*.48;
        transformed.xz=mix(p.xz,vec2(0.,.042),fold);
        float sideAllowance=smoothstep(.103,.146,abs(p.x));
        transformed.x*=1.-.21*sideAllowance;
      }
      // Recess the remaining studio earring behind the sculpted lobe.
      // Keep the depth pass on the same side of the neck as the colour.
      if(p.y>1.55 && p.y<1.644){
        // Fit both sides of the old head inside the throat. The original
        // scan is turned, so the two hinges sit at different depths.
        float seat=smoothstep(1.55,1.571,p.y)*(1.-smoothstep(1.617,1.644,p.y));
        if(p.x<0.){
          float rim=smoothstep(-.046,-.024,p.z)*(1.-smoothstep(.019,.046,p.z));
          transformed.x+=seat*rim*.041*smoothstep(.031,.067,-p.x);
        }else{
          float rim=smoothstep(-.012,.013,p.z)*(1.-smoothstep(.038,.063,p.z));
          transformed.x-=seat*rim*.038*smoothstep(.024,.051,p.x)*(1.-smoothstep(.085,.106,p.x));
        }
      }
      float fallWeight=_fall;
      locksMask=abs(fallWeight);
${go}
    `)}let S=n.getObjectByName(`Cameo`);S.frustumCulled=!1;let C=zo(S.material,`Mara`,null,t.tex.relief,t.tex.rider),w=dp(n.getObjectByName(`VesperPin`),!0),T=n.getObjectByName(`Head`),E=n.getObjectByName(`Spine`),D=n.getObjectByName(`Spine2`),k=ud(e,...[`RightArm`,`RightForeArm`,`RightHand`,`RightHandIndex1`].map(e=>n.getObjectByName(e))),A=$a(e,n.getObjectByName(`RightHand`),n.getObjectByName(`LeftHand`),t,!0),j=[`Left`,`Right`].map(e=>[n.getObjectByName(e+`UpLeg`),n.getObjectByName(e+`Leg`)]),ee=[`LeftFoot`,`RightFoot`].map(e=>n.getObjectByName(e)),te=n.getObjectByName(`Hips`),ne=new qt,re=new qt,ie=[`LeftToeBase`,`RightToeBase`].map(e=>n.getObjectByName(e)),ae=j.map(()=>({toe:new N,top:new N,knee:new N,foot:new N})),se=new ye,ce=new ye,le=new ye,ue=new N(1,0,0),de=vp();function fe(t,n){e.updateWorldMatrix(!0,!1),s.copy(e.matrixWorld).invert(),te.getWorldPosition(a).applyMatrix4(s);for(let e=0;e<2;e++){let{top:r,knee:i,foot:c}=ae[e],l=j[e][1];j[e][0].getWorldPosition(r).applyMatrix4(s),l.getWorldPosition(i).applyMatrix4(s),ee[e].getWorldPosition(c).applyMatrix4(s);let u=mm(i,c)*P.smoothstep(n.run,.02,.4);u>0&&(ce.setFromRotationMatrix(re.extractRotation(ne.multiplyMatrices(s,l.parent.matrixWorld))),se.setFromAxisAngle(ue,u),l.quaternion.premultiply(se.multiply(ce).premultiply(ce.invert())),ee[e].getWorldPosition(c).applyMatrix4(s)),n.grade&&!n.kneel&&de(n.grade,ae[e],j[e][0],l,ee[e],s),ie[e].getWorldPosition(ae[e].toe).applyMatrix4(s);let d=Math.max(hm(a,i,.092),hm(a,c,.095)),f=o.getComponent(e);o.setComponent(e,Math.max(d,P.damp(f,d,7.8,t)))}}let pe=[`Right`,`Left`].map((e,t)=>({arm:n.getObjectByName(e+`Arm`),wrist:n.getObjectByName(e+`Hand`),sign:t?-1:1})),me=new N,he=new N,ge=new N(0,0,1),_e=[T,E,D,...j.flat(),...ee,...pe.map(e=>e.arm)],ve=_e.map(e=>e.quaternion.clone());function be(e){if(!(e<=0))for(let{arm:t,wrist:n,sign:r}of pe){n.getWorldPosition(he).applyMatrix4(s),me.setFromMatrixPosition(t.matrixWorld).applyMatrix4(s);let i=.251-r*(he.x-a.x);if(i<=0)continue;let o=Math.min(.26,i/Math.max(.35,me.y-he.y));ce.setFromRotationMatrix(re.extractRotation(ne.multiplyMatrices(s,t.parent.matrixWorld))),se.setFromAxisAngle(ge,r*e*o),t.quaternion.premultiply(se.multiply(ce).premultiply(ce.invert()))}}function xe(t,m,h,g,_=Vo(m)){k.clear();for(let e=0;e<_e.length;e++)_e[e].quaternion.copy(ve[e]);C(_),cs(n,m),r.value=m,i.simulate(t,h,e.rotation.y),p=h.attack>f?0:p+t,f=h.attack;let y=P.smoothstep(p+.03,0,.115)*(1-P.smoothstep(p,.145,.43));l.Cast.time=.795+Math.min(p,.43)*1.58,l.Cast.weight=y,d.weight=_.listening?.79:0;let b=h.evasion,x=b?_p(b.age):null,S=x?.weight||0,O=hp(h.run),ee=h.run*(1-O),te=(h.stride||0)/(Math.PI*2);for(let e of[u,l]){let t=(1-d.weight)*(e===l?1-y:1),n=t*(1-S);if(e.Walk.time=e.Walk.getClip().duration*((te+25/35)%1),e.Idle.weight=(1-O-ee)*n,e.Run.weight=ee*n,e.Walk.weight=O*n,e.EvadeLeft.weight=e.EvadeRight.weight=0,x){let n=b.side>0?e.EvadeRight:e.EvadeLeft;n.time=x.time,n.weight=S*t}}if(Number.isFinite(h.stride)){let e=u.Run.getClip().duration;l.Run.timeScale=u.Run.timeScale=0,l.Run.time=u.Run.time=e*((h.stride/(Math.PI*2)+19/22)%1)}else l.Run.timeScale=u.Run.timeScale=.84+.26*h.run;c.update(t);for(let e=0;e<_e.length;e++)ve[e].copy(_e[e].quaternion);let{recoil:ne=0,kneel:re=0,side:ie=0}=h,oe=O*(1-S)*(1-y),se=S*(1-y);E.rotateX(-.21*ne+.56*re+.087*oe+.103*se),D.rotateZ(.19*ie*ne),D.rotateX(.31*re-.09*ne),T.rotateX(.34*re-.18*ne+_.nod+.109*oe+.291*se),D.rotateX(.042*_.lean);for(let[e,t]of j)e.rotateX(.53*re),t.rotateX(-2.01*re);if(n.position.y=(x?.lift||0)-.49*re,fe(t,h),v(h,a,ae,o,m,s,t),be((1-h.run)*(1-S)*(1-y)*(1-re)),h.spell?.display&&(k.apply(h.spell),T.rotateX(.153*h.spell.amount),T.rotateY(-.151*h.spell.amount)),h.reach){let{amount:e,lean:t,glance:n}=h.reach;E.rotateX(.49*t),D.rotateX(.51*t),D.rotateY(-.115*e),T.rotateX(n),T.rotateY(-.122*e),k.apply(h.reach)}A(m,h,y),T.quaternion.multiply(le.setFromAxisAngle(ue,-(g?.15:.074)*(1-h.run)*(1-y))),w.move(t)}return xe.chart=v.chart,xe.reset=()=>{w.reset(),i.reset(),v.reset(),o.set(0,0)},xe}var _m=e=>e.boss&&e.core?e.core.getWorldPosition(new N):e.model.position.clone().add(new N(0,e.boss?1.84:1,0));function vm(e,t,n){let r=new N().subVectors(n,e.origin),i=r.dot(e.direction);if(i<0)return 1/0;let a=t*t-(r.lengthSq()-i*i);return a<0?1/0:Math.max(0,i-Math.sqrt(a))}function ym(e,t,n,r,i,a,o,s){e.updateMatrixWorld();let c=new N(t,n,.5).unproject(e).sub(e.position).normalize(),l=new j(e.position,c),u=r.clone().sub(e.position).dot(c)+.22,d=65,f=null;for(let e of i){let t=vm(l,e.boss?1.33:.77,_m(e));t>u&&t<d&&(d=t,f=e)}let p=o?vm(l,.55,o):1/0;p>u&&p<d&&(d=p,f=null);let m=bm(l,a,s);m>u&&m<d&&(d=m,f=null);let h=new N;for(let e=Math.max(.35,u);e<d;e+=.28)if(l.at(e,h),h.y<a(h.x,h.z)){d=e,f=null;break}return{point:f?_m(f):d===p?h.copy(o):l.at(d,h),focus:f}}function bm(e,t,n,r=1/0){if(n==null||e.direction.y>=0||e.origin.y<n)return 1/0;let i=(n-e.origin.y)/e.direction.y;if(i>r)return 1/0;let{x:a,z:o}=e.at(i,new N);return t(a,o)<n?i:1/0}function xm(e,t,n,r,i,a,o){let s=t.clone().sub(e),c=s.length(),l=new j(e,s.normalize()),u=1/0,d=null;for(let e of n){let t=vm(l,e.boss?1.13:.64,_m(e));t<u&&(u=t,d=e)}let f=a?vm(l,.54,a):1/0;f<u&&(u=f,d=null);let p=bm(l,i,o,c);p<u&&(u=p,d=null);let m=new N,h=Math.min(c,u),g=Math.ceil(h/.23);for(let e=1;e<=g;e++){let t=h*e/g;if(l.at(t,m),m.y<i(m.x,m.z)||r.some(([e,t,n,r])=>Math.abs(m.x-e)<n&&Math.abs(m.z-t)<n&&(m.x-e)**2+(m.z-t)**2<n*n&&m.y<(r??i(e,t)+3.6)))return{point:m,victim:null}}return u>c?null:u===p?{point:l.at(u,m),victim:null,water:!0}:{point:l.at(u,m),victim:d,bell:!!a&&!d}}function Sm(e,t,n=!1){let r=e.yaw,i=e.pitch,a=r,o=i,s=0;return(c,l,u,d,f)=>{if(e.yaw!==a||e.pitch!==o||e.aiming)return!1;let p=_m(t).sub(l),m=Math.hypot(p.x,p.z);if(m<.05)return!1;let h=Math.asin(Math.max(-.9,Math.min(.9,u/m))),g=Math.atan2(-p.x,-p.z)+h-a,_=a+Math.atan2(Math.sin(g),Math.cos(g)),v=Math.atan2(d-p.y,m*Math.cos(h))-f;s+=c;let y=n?1:Math.min(1,s/.32),b=y*y*(3-2*y);return e.yaw=a=r+b*(_-r),e.pitch=o=i+b*(Math.max(-.71,Math.min(.93,v))-i),y<1}}function Cm(e,t){let n=_m(t).applyMatrix4(e.matrixWorldInverse);return n.z>=0?n.x<0?`↙`:`↘`:(n.applyMatrix4(e.projectionMatrix),Math.abs(n.x)>.95?n.x<0?`←`:`→`:Math.abs(n.y)>.94?n.y<0?`↓`:`↑`:``)}function wm(e,t,n,r,i){let a=[],o=[],s=[];for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=l/t;if(a.push(...n(u,d).toArray()),o.push(u*r,d*i),c&&l){let e=c*(t+1)+l,n=e-t-1;s.push(n-1,n,e-1,e-1,n,e)}}let c=new oe;return c.setAttribute(`position`,new M(a,3)),c.setAttribute(`uv`,new M(o,2)),c.setIndex(s),c.computeVertexNormals(),c}function Tm(e,t,n){let r=new $t(n),i=new Float32Array(t.attributes.position.count*3);for(let e=0;e<i.length;e+=3)r.toArray(i,e);t.setAttribute(`color`,new Ee(i,3)),e.push(t)}function Em(e,t,n,r,i,a=5){let o=Array.from({length:n+1},(e,r)=>t(r/n)),s=new ve(o);Tm(e,new Dt(s,n,r,a,!1),i)}function Dm([e,t,n,r,i,a]){let o=lt(t);return o.scale(.001,.001,.001),{name:e,geometry:o,map:n,metalness:r,roughness:i,strength:a}}function Om(e,t,n,r){let i=e.skeleton.boneInverses[e.skeleton.bones.indexOf(t)];for(let{name:a,geometry:o,map:s,metalness:c,roughness:l,strength:u}of r){o.applyMatrix4(e.bindMatrix).applyMatrix4(i);let r=new Yt({name:a,map:n[s],vertexColors:!0,normalMap:n[s+`-n`],normalScale:new Wt(u,u),metalness:c,roughness:l,side:2});o.userData.shared=r.userData.shared=!0;let d=new F(o,r);d.name=a,t.add(d)}}var{PI:km,sin:Am,cos:jm,hypot:Mm}=Math,{lerp:Nm,smoothstep:Pm}=P,Fm=(e,t,n)=>new N(e,t,n);function Im(e){for(let t=0;t<e.count;t++){let n=1e3*e.getX(t)-5,r=1e3*e.getY(t),i=1e3*e.getZ(t);if(r<1275||r>=1471)continue;let a=Mm(n,i);if(i>50&&r<1385){let a=9*Pm(r,1275,1319)*(1-Pm(r,1340,1385))*Pm(i,50,91)*(1-Pm(Math.abs(n),99,141));a&&e.setZ(t,(i-a)*.001)}if(a<=41||a>144||r<=1340)continue;let o=Pm(-i,8,50),s=Pm(r,1340,1385+17*o)*(1-Pm(r,1451,1471))*(1-Pm(a,114,144))*(1-Pm(r,1446,1456)*Pm(i,57,72)),c=Nm(1,Math.min(1,(44+7*o)/a),s);e.setXYZ(t,.001*(5+n*c),.001*(r-15*s),e.getZ(t)*c)}e.needsUpdate=!0}function Lm(e,t,n){let r=Nm(.52*(1-n)**1.22,km,t),i=Am(r)*e,a=jm(r),o=(1+a)*.5,s=Am(r*39+e+n*1.6+.6*Am(9*r)),c=o**4,l=Nm(1504-50*o-14*c+1.6*s+e*2*c,1390-41*c,n),u=58+(1-n)*(3.1*s+3.4*jm(6.6*n)+1.4*Am(11*r))+n*(7+24*c);return Fm(5+i*u,l,a*(u+4)+n*5)}function Rm(e,t,n){let r=Nm(.88-.57*n,km,t),i=e*Am(r),a=jm(r),o=((1+a)*.5)**3,s=75+3.1*jm(5*n)+n*(15+11*o)+1.4*Am(7*r+n);return Fm(4+i*s,Nm(1484-87*o,1402-66*o,n),s*a)}function zm(e){let t=t=>new ve(t.map(([t,n,r])=>Fm(e*t+3,n,r))),n=t([[56,1416,61],[31,1373,88],[3,1332,115],[e*8,1290,139]]),r=t([[100,1396,54],[114,1343,86],[78,1317,112],[e*8,1290,139]]);return(e,t)=>n.getPoint(e).lerp(r.getPoint(e),t).add(Fm(0,0,(1-e)*Am(km*t)*(12+2*Am(7*e))))}function Bm(){let e=[],t=[],n=[],r=0xe6d6ba,i=1517110,a=0xbb965e;for(let o of[-1,1]){let s=(e,t)=>Lm(o,e,t),c=(e,t)=>Rm(o,e,t),l=zm(o);Tm(e,wm(96,10,s,1.8,.72),r),Em(e,e=>s(e,0),124,1.25,0xfff9df),Em(e,e=>s(0,e),32,1.5,r),Em(e,e=>s(.029,e).add(Fm(0,0,.4)),32,.72,0xffefcf),Tm(t,wm(38,9,c,2,.56),i),Tm(t,wm(38,3,(e,t)=>{let n=Nm(.88,km,e);return c(e,0).add(Fm(-o*12*t*Am(n),-6*t,-12*t*jm(n)))},2,.2),i),Tm(t,wm(16,3,(e,t)=>c(0,e).add(Fm(-o*9*t,-3*t,-12*t)),.68,.22),i),Tm(e,wm(32,3,(e,t)=>s(0,e).lerp(Fm(o*(18-12*e)+5,1433-84*e,23+25*e),t),.73,.27),0xc7b394),Em(t,e=>c(0,e),32,2.1,i),Em(t,e=>c(e,0),64,2.1,i),Em(n,e=>c(e,.092),64,.85,a),Em(t,e=>c(e,.17),64,.56,6771765,4),Em(n,e=>c(0,e),28,1.28,a),Tm(t,wm(24,10,l,1.15,.85),2373709),Tm(t,wm(24,2,(e,t)=>l(e,1).add(Fm(-6*o*t,-8*t,-27*t)),1.15,.17),i),Tm(t,wm(24,2,(e,t)=>l(e,0).add(Fm(0,3*t,-29*t)),1.15,.22),i),Tm(t,wm(16,2,(e,t)=>l(0,e).add(Fm(-o*t*15,-10*t,-25*t)),.85,.2),i),Em(t,e=>l(0,e),32,1.8,i),Em(n,e=>l(.043,e).add(Fm(0,0,.4)),32,.71,a),Em(t,e=>l(e,1),44,2.1,i),Em(t,e=>l(e,0),44,1.73,i),Em(n,e=>l(e,.93).add(Fm(0,0,.4)),48,.79,a)}let o=[],s=(e,t,n,r,i)=>Tm(o,new ke(r,16,10).scale(1,1,.41).translate(e,t,n),i);Tm(n,new Ie(2.4,2.4,17,12).rotateX(km/2).translate(4,1352,99),i),s(0,0,0,12,7423271),s(0,0,2,9,1141873),Tm(o,new ft(9.7,1.08,6,36).translate(0,0,3),0xffcf76);for(let e of[-1,1])for(let t=0;t<4;t++){let n=23-3*t;Em(o,r=>Fm(e*(9+n*r),3-t*2+(12-t*3)*r*r+2*Am(km*r),.1-3.1*r*r),14,1.35,a)}for(let e of o)n.push(e.rotateX(-.54).translate(4,1352,107));return[[`Ferry linen`,e,`flax`,.01,.88,.48],[`Ferry lapels`,t,`flax`,.055,.74,.36],[`Ferry braid`,n,`antique`,.45,.42,.12]].map(Dm)}function Vm(e,t,n){Im(e.geometry.attributes.position),Om(e,t,n,Bm());let r=t.getObjectByName(`Ferry braid`);return e=>{r.visible=e<8}}var{sin:Hm,cos:Um,PI:Wm}=Math,{lerp:Gm,smoothstep:Km}=P,qm=2*Wm;function Jm(e){for(let t=0;t<e.count;t++){let n=e.getY(t)*1e3;if(n<1390||n>1560)continue;let r=e.getX(t)*1e3-1,i=e.getZ(t)*1e3-30,a=Math.hypot(r,i);if(Math.abs(r)>115&&n<1500){let i=Km(Math.abs(r),115,203)*Km(n,1390,1488);e.setY(t,(n-19*i)*.001);continue}if(n<1458||a<=56||a>=145)continue;let o=Km(i,-14,44),s=Km(n,1458,1503)*(1-Km(n,1553-31*o,1560-31*o))*(1-Km(a,100,145))*(1-Km(i,73,84));if(!s)continue;let c=Gm(1,56/a,s);e.setXYZ(t,(1+r*c)*.001,(n-10*s)*.001,(30+i*c)*.001)}e.needsUpdate=!0}function Ym(e,t,n=0){let r=e*qm,i=Um(r),a=Hm(r),o=1561-24*i-8*Math.exp(-15*(1-i)),s=n+3.4*Um(5.2*t)+6*t*t;return new N(1+a*(62+s),o-t*65,30+i*(68+s))}function Xm(e,t,n=0){let r=e*qm,i=Um(r),a=Hm(r),o=Math.exp(-2.8*(1-Um(r+.46))),s=Gm(1537-17*i-10*o,1466+16*a*a-11*o,t)+4*Hm(2*r+.5+t),c=n+Hm(Wm*t)*(12+4.1*Hm(15*t+1.6*a+.52*Hm(3*r+t))+2.7*Hm(4*r+5*t))+t*27-6*t**5;return new N(1+a*(73+c),s,30+i*(72+c+t*7))}function Zm(){let e=[],t=[],n=2106444,r=0xffdb94,i=0xe5eaff;Tm(e,wm(72,10,Ym,3,.36),n),Tm(e,wm(72,6,(e,t)=>Ym(e,0,-18*t).add(new N(0,-6*t*t,0)),3,.14),n),Tm(e,wm(96,24,Xm,4.2,.43),2832227),Tm(e,wm(96,5,(e,t)=>Xm(e,0,-15*t).add(new N(0,-6*t*t,0)),4.2,.12),n),Tm(e,wm(96,5,(e,t)=>Xm(e,1,-41*t).add(new N(0,-23*t,0)),4.2,.21),n),Em(t,e=>Ym(e,.018,.2),96,1.3,r),Em(t,e=>Ym(e,.24,.8),96,.71,i);for(let e of[-1,1])Em(t,t=>Ym(t,.13+e*.076*Hm(13*qm*t),.85),260,.64,r,4);return Em(t,e=>Xm(e,.965,.35),128,1.25,r),Em(t,e=>Xm(e,.89,.55),128,.67,i),[[`Signal silk`,e,`flax`,.065,.6,.42],[`Keeper braid`,t,`antique`,.52,.38,.09]].map(Dm)}function Qm(e,t,n){Jm(e.geometry.attributes.position),Om(e,t,n,Zm());let r=t.getObjectByName(`Keeper braid`);return e=>{r.visible=e<8}}var $m=[[-64,1464],[-67,1406],[-75,1347],[-87,1290],[46,1420],[63,1364],[83,1306],[109,1245]],eh=new N(0,0,1),th=2*Math.PI;function nh(e){let{position:t,skinWeight:n,skinIndex:r}=e.attributes,i=e.index.array,a=new N,o=new N,s=new N,c=new N,l=new j(new N,new N(0,0,-1)),u=$m.map(([e,t])=>({x:e*.001,y:t*.001,z:-1/0}));for(let e=0;e<i.length;e+=3){let d=i[e],f=i[e+1],p=i[e+2];if(a.fromBufferAttribute(t,d),a.y<1.17||a.y>1.55||Math.abs(a.x)>.19||a.z<-.06)continue;o.fromBufferAttribute(t,f),s.fromBufferAttribute(t,p);let m=Math.min(a.y,o.y,s.y),h=Math.max(a.y,o.y,s.y);for(let e of u){if(e.y<m||e.y>h||(l.origin.set(e.x,e.y,.44),!l.intersectTriangle(a,o,s,!1,c)||c.z<=e.z))continue;e.z=c.z;let t=Xe.getNormal(a,o,s,new N);t.z<0&&t.negate(),e.direction=t.lerp(eh,.27).normalize();let i=Xe.getBarycoord(c,a,o,s,new N),u=new Map;for(let[e,t]of[[d,i.x],[f,i.y],[p,i.z]])for(let i=0;i<4;i++){let a=r.getComponent(e,i);u.set(a,(u.get(a)||0)+t*n.getComponent(e,i))}let g=[...u].sort((e,t)=>t[1]-e[1]).slice(0,4),_=g.reduce((e,[,t])=>e+t,0);for(;g.length<4;)g.push([0,0]);e.joints=g.map(([e])=>e),e.weights=g.map(([,e])=>e/_)}}return u}function rh(e){let t=[],n=[],r=[],i=[],a=[],o=[],s=0xc79655,c=6043170,l=0xb47c44,u=[[2,-6,c],[4,1,c],[11,2,c],[12,3,l],[12.35,4,s],[11.63,5.2,s],[10.45,5.4,l],[9.93,4.5,c],[8.49,4.6,2641995],[7.77,5.62,l],[4,6.65,l],[3,6.5,c],[2.5,7.26,s],[.01,8,s]];for(let c of nh(e)){if(!c.direction)throw Error(`Missing miller vest surface`);let e=new ye().setFromUnitVectors(eh,c.direction);for(let[l,[d,f,p]]of u.entries())for(let u=0;u<32;u++){let m=u*th/32,h=(l===9||l===10)&&u%4==0,g=d*Math.cos(m),_=d*Math.sin(m),v=f+(h?1.39:0),y=new N(g,_,v).applyQuaternion(e).multiplyScalar(.001),b=t.length/3,x=u+1===32?b+1-32:b+1;t.push(c.x+y.x,c.y+y.y,c.z+y.z),n.push(.5+g*.024,.5+_*.024),r.push(...new $t(h?s:p).toArray()),i.push(...c.joints),a.push(...c.weights),l&&o.push(b-32,x-32,b,b,x-32,x)}}let d=new oe;for(let[e,i,o]of[[`position`,t,3],[`color`,r,3],[`uv`,n,2],[`skinWeight`,a,4]])d.setAttribute(e,new M(i,o));return d.setAttribute(`skinIndex`,new Rt(i,4)),d.setIndex(o),d.computeVertexNormals(),d}function ih(){let e=document.createElement(`canvas`);e.width=e.height=600;let t=e.getContext(`2d`);t.fillStyle=`black`,t.fillRect(0,0,600,600),t.globalCompositeOperation=`lighter`;for(let[e,n]of $m){let r=300+e,i=1600-n+2,a=t.createRadialGradient(r,i,6,r,i,21);a.addColorStop(0,`blue`),a.addColorStop(.52,`#000068`),a.addColorStop(1,`black`),t.fillStyle=a,t.fillRect(r-21,i-21,42,42)}for(let[e,...n]of[[[195,23],[203,94,260,116,249,193],[237,289,228,314,145,392]],[[373,18],[358,113,309,134,334,207],[362,313,383,332,481,404]],[[58,102],[101,169,102,192,93,298]],[[540,109],[491,178,481,206,498,300]]]){t.beginPath(),t.moveTo(...e);for(let e of n)t.bezierCurveTo(...e);t.lineCap=`round`;for(let[e,n,r]of[[6,`#008800`,[]],[2.5,`#006600`,[]],[1.3,`red`,[3,3.8]]])t.strokeStyle=n,t.lineWidth=e,t.setLineDash(r),t.stroke()}return new fe(e)}function ah(e,t){let n=rh(e.geometry),r=new Yt({name:`Mill brass`,map:t.antique,vertexColors:!0,normalMap:t[`antique-n`],normalScale:new Wt(.11,.11),metalness:.63,roughness:.36,side:2});n.userData.shared=r.userData.shared=!0;let i=new Ue(n,r);i.name=r.name,i.bind(e.skeleton,e.bindMatrix),i.frustumCulled=!1,i.receiveShadow=!0,e.add(i);let a=ih(),o=e.material.onBeforeCompile;e.material.onBeforeCompile=function(e,n){o.call(this,e,n),Object.assign(e.uniforms,{welt:{value:a},hideGrain:{value:t[`brown_leather-r`]}}),e.fragmentShader=`uniform sampler2D hideGrain,welt;
`+e.fragmentShader.replace(`#include <alphamap_fragment>`,`
        #include <alphamap_fragment>
        float chestArea=smoothstep(1130.,1180.,restPoint.y)*(1.-smoothstep(1490.,1540.,restPoint.y))
          *smoothstep(-10.,35.,restPoint.z)*(1.-smoothstep(236.,266.,abs(restPoint.x)));
        float leather=chestArea*smoothstep(.22,.54,1.-diffuseColor.g/max(.009,diffuseColor.r));
        vec2 warp=(restPoint.xy+vec2(.31,-.23)*restPoint.z)/144.;
        float grain=texture2D(hideGrain,warp).r;
        vec3 seam=texture2D(welt,(restPoint.xy-vec2(-300.,1000.))/600.).rgb*chestArea;
        vec2 thread=vec2(dot(warp,vec2(720.,104.)),dot(warp,vec2(-86.,676.)));
        float linen=cos(thread.x)*sin(thread.y)*(1.-smoothstep(.15,.83,fwidth(restPoint.x)));
        diffuseColor.rgb*=1.+leather*(.35-.57*grain)+.12*linen*(chestArea-leather);
        diffuseColor.rgb*=1.-.56*seam.g-.76*seam.b;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.445,.21,.062),seam.r);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.41+.38*grain,leather);
      `)}}var{sin:oh,cos:sh,PI:ch}=Math,lh=(e,t,n)=>new N(e,t,n),{smoothstep:uh,lerp:dh}=P;function fh(e,t,n){let r=dh((1-n)**3*.265,ch,t),i=oh(r)*e,a=sh(r),o=Math.exp(-r*r*1.36),s=Math.max(0,a),c=1496+14*uh(-a,0,.7)-37*o-27*s-9*i*i+15*o*s,l=1404-13*s+18*i*i,u=4.2*sh(n*ch*1.58)+3.6*n+6*n**4,d=11-6*n+(74+u+5*n)*i,f=-81+(78+u+n*5)*a+n*n*(1.8+20*i*i);return lh(d,dh(c,l,n)+1.4*oh(5*r+e)*n,f)}function ph(e,t){let n=2*e-1,r=1394-85*t,i=1.8*Math.cos(n*3.1+t*1.7)+2.6*Math.sin(n*23+1.86*t)*n*n,a=fh(n<0?-1:1,Math.asin(.898*Math.abs(n))/ch,1),o=lh(6-6*t+n*(78+12*t),r-6*n*n,1+41*t-17*t**9+i+7*n-23*n**4-12*n**8),s=uh(t,0,.47);return a.add(lh(0,1.8,-1)).lerp(o,s)}function mh(e){let t=new ve((e<0?[[-85,1304,12],[-88,1324,18],[-93,1366,-9],[-96,1407,-45],[-99,1424,-84],[-99,1424,-121],[-96,1390,-161]]:[[81,1311,31],[86,1334,42],[99,1371,11],[108,1413,-23],[111,1429,-60],[110,1427,-102],[108,1393,-142]]).map(e=>lh(...e)));return(e,n,r=0)=>{let i=t.getPoint(e),a=t.getTangent(e),o=lh(0,-a.z,a.y).normalize(),s=lh().crossVectors(a,o),c=r-3.1*n*n-.83*Math.exp(-((Math.abs(n)-.79)**2)*130);return i.addScaledVector(s,n*22.2).addScaledVector(o,c)}}function hh(){let e=[],t=[],n=[];function r(e,n,r){let i=new ke(n,n>4?14:7,n>4?8:4).scale(1,1,.46);Tm(t,i.translate(...e.toArray()),r)}let i=0xeaa454,a=0xffdb94,o=0xd1ad64,s=2179146;Tm(e,wm(32,16,ph,1.3,1.5),s);for(let c of[-1,1]){let l=mh(c);Tm(n,wm(36,12,(e,t)=>l(e,t*2-1),1.37,.28),0xb89376);for(let e of[-1,1])Tm(n,wm(34,1,(t,n)=>l(t,e*(1-.16*n),-23*n),1.37,.076),9004112),Em(n,t=>l(t,e),46,1.48,0xb18466),Em(n,t=>l(t,e*.809,1.26),54,.62,0xffdb94,4);for(let e of[-1,1])Em(t,t=>l(.38+.061*e,2.1*t-1.05,4),12,2.1,i),Em(t,t=>l(.319+.122*t,1.05*e,4),8,2.1,i);Tm(n,wm(16,6,(e,t)=>l(.321+.118*e,(t*2-1)*.92,1.96*oh(ch*e)),.27,.23),9918775),Em(t,e=>l(.323+.137*e,0,2.4+3.1*oh(e*ch)),12,1.6,a);for(let e of[.188,.24,.523])r(l(e,0,1.2),3.12,i);let u=(e,t)=>fh(c,e,t);Tm(e,wm(48,10,u,3.8,.72),s),Tm(e,wm(44,4,(e,t)=>{let n=u(e,0),r=u(e,.07);return r.x=10+(r.x-10)*.55,r.z=-81+(r.z+81)*.53,r.y-=3,n.lerp(r,t),n.y+=2*oh(ch*t),n},3.8,.38),1321269),Tm(e,wm(40,2,(e,t)=>{let n=u(e,1);return n.lerp(lh(n.x*.62,n.y-22,-72+.6*(n.z+72)),t)},3.8,.4),1716275),Tm(e,wm(6,22,(e,t)=>{let n=u(0,t);return n.lerp(lh(n.x*.62,n.y-4,n.z-29),e)},.38,.68),1913912),Em(e,e=>u(e,1),66,1.97,1979191),Em(t,e=>u(e,.953),66,.93,i),Em(e,e=>u(e,0),58,2.1,4483190),Em(e,e=>u(0,e),16,2,2769216),Em(t,e=>u(e,.067),56,.79,i),Em(t,e=>u(.008,e),18,.77,a),Em(e,e=>u(e,.23),54,.94,o),Em(e,e=>u(e,.154+.056*oh(ch*54*e)),222,.67,o,4),Em(e,e=>ph(.5+c*.048,e),25,1.73,2114901),Em(e,e=>ph(.5+c*.072,e),25,.64,o)}for(let e of[.287,.625]){let t=ph(.5,e);t.z+=2,r(t,5.6,i),r(t.add(lh(0,0,2.2)),3.6,9517088)}function c(e,t){let n=2*e-1,r=8*n*n+5*n+1.6*oh(7*n),i=41+3*t-12*t*t-7*n*n+15*n;return lh(89*n+2,1326+r-21*t,i+1.25*oh(6*n+3*t))}Tm(n,wm(32,4,c,1.38,.26),0xc19371),Em(n,e=>c(e,0),62,3.4,0xb87b51),Em(n,e=>c(e,.317),74,.8,0xffd69a,4),Tm(n,wm(32,2,(e,t)=>c(e,0).add(lh(0,-t*7,-t*27)),1.12,.18),9655859);let l=lh(8,1402,9);for(let e of[-1,1])Em(t,t=>l.clone().add(lh(e*31*t,7*oh(t*ch)+8*t,-7*t*t)),18,1.1,i),Em(t,t=>l.clone().add(lh(e*31*t,-6*oh(t*ch)+8*t,-7*t*t)),18,1.1,a),r(l.clone().add(lh(e*31,8,-7)),2.55,a);r(l,11,0xac672b),Tm(t,new ft(9.8,1.12,6,36).translate(8,1402,12),a),r(l.clone().add(lh(0,0,4)),7.9,0x9e1520);for(let e=0;e<16;e++){let t=e*.125*ch;r(l.clone().add(lh(9.6*sh(t),9.6*oh(t),4)),1.31,a)}return[[`Foundry linen`,e,`flax`,.01,.92,.59],[`Apron straps`,n,`brown_leather`,.01,.71,.52],[`Foundry clasp`,t,`antique`,.63,.32,.11]].map(Dm)}function gh(e){for(let t=0;t<e.count;t++){let n=e.getY(t)*1e3;if(n<1300||n>1504)continue;let r=e.getX(t)*1e3-12,i=e.getZ(t)*1e3+82,a=Math.hypot(r,i),o=(r>0?r-89:r+104)+Math.sign(r)*(1390-n)*.12;if(Math.abs(o)<34&&n<1441){let a=(1-uh(Math.abs(o),15,34))*uh(n,1300,1327)*uh(i,-35,-5);e.setXYZ(t,(r+12)*.001,(n-4*a)*.001,(i-82-6*a)*.001)}if(n<1351)continue;if(Math.abs(r)<85&&i>14&&n<1421){let a=(1-uh(Math.abs(r),30,85))*uh(n,1351,1389);e.setZ(t,(i-82-a*21)*.001)}if(a<38||a>=119)continue;let s=uh(-i,-8,24),c=uh(n,1380+14*Math.abs(r/a),1420)*(1-uh(n,1460+s*30,1471+s*36))*(1-uh(a,82,119));if(!c)continue;let l=dh(1,Math.min(1,(49-6*s)/a),c);e.setXYZ(t,(12+r*l)*.001,(n-6*c)*.001,(i*l-82)*.001)}e.needsUpdate=!0}function _h(e,t,n){gh(e.geometry.attributes.position),Om(e,t,n,hh())}var{smoothstep:vh}=P,{abs:yh,sin:bh,cos:xh,exp:Sh,PI:Ch}=Math,wh=(e,t,n)=>1-vh(e,t,n),Th=new WeakSet;function Eh(e,t){if(!Th.has(e)){Th.add(e);for(let n=0;n<e.count;n++){let r=e.getX(n)*1e3;if(yh(r)<54)continue;let[i,a,o]=t[r>0?0:1],s=e.getY(n)*1e3-a,c=o-e.getZ(n)*1e3;if(i<0&&yh(s)<12&&yh(c+60)<17){let t=wh(yh(s+2),3,10)*wh(yh(c+60),6,17),i=63+.76*s+.23*(c+60);e.setX(n,-P.lerp(yh(r),Math.min(yh(r),i),t)*.001);continue}if(s<-49||s>54||c<-36||c>29)continue;if(s<0&&i<0){let t=wh(yh(c+9),12,27)*vh(s,-49,-34)*wh(s,-9,0),i=74+.72*s-.17*(c+9);e.setX(n,-P.lerp(yh(r),Math.min(yh(r),i),t)*.001);continue}let l=(s-21)/28,u=(c-s*.16)/(16+2*l),d=wh(u*u+l*l,.61,1.42)*vh(c,-14,-5)*wh(yh(r)-yh(i),16,24);if(!d)continue;let f=yh(i)-13+.22*c+(i<0?.21:.018)*s;e.setX(n,Math.sign(r)*P.lerp(yh(r),Math.min(yh(r),f),d)*.001)}e.needsUpdate=!0}}function Dh(e){let t=[],n=[],r=[],i=[],[a,o,s]=To.Della[4];for(let[c,l,u]of e){let e=Math.sign(c),d=(t,n,r)=>e>0?i.push(t,n,r):i.push(t,r,n),f;for(let i=0;i<=34;i++){let p=(i<=27?i/27:1+(i-27)/7)*Ch*.5,m=bh(p),h=xh(p),g=vh(h,0,.36),_=t.length/3;for(let d=0;d<(i&&i<34?60:1);d++){let i=d*2*Ch/60,f=21+28*m*bh(i),p=.16*f+(13.1+4.4*vh(f,1,29))*m*xh(i),_=(e,t,n,r)=>Sh(-(((p-e)/n)**2+((f-t)/r)**2)),v=vh(f,1,15)*Sh(-(((m-.88)/.107)**2)),y=vh(f,4,19)*Sh(-(((m-.704)/.089)**2)),b=_(8.7-.022*(f-23)**2,21,3.8,12.7),x=_(9-.65*(f-25),31,2.64,8)+.53*_(10.3,34,2.41,7),S=_(-.64,18,6.94,8.52),C=_(-4,15,3.2,3.98),w=_(-7.62,14,3.25,4.14),T=_(1,8.6,4.6,2.82),E=_(-2+.56*(26-f),25.7,6.2,2.65),D=3.12*v-1.42*y+3.46*b+2.86*x-4.47*S-2.27*C+3.9*w+2.21*T+2.38*E,O=wh(p,-14,5)*vh(f,-6,9)*wh(f,30,46),k=-4.82+h*8.46+g*D+1.6*_(.1,0,5,6)-O*11*wh(h,-.15,.84)-10*wh(h,-.72,.35);t.push((c+e*(.35*p+(e<0?.168:.028)*f+k))*.001,(l+f)*.001,(u-p)*.001),r.push((p+.3*k)/23,f/23);let A=g*(.31*S+.37*C+.24*y),j=.26*v+A+.18*_(0,1,8,7),ee=(.47+.53*g)*(1-A)*(1-.43*vh(f,18,45))*(e<0?.69:.89);n.push(a*ee,o*ee*(1-.41*j),s*ee*(1-.38*j))}if(i)for(let e=0;e<60;e++){let t=(e+1)%60;i===1?d(f,_+e,_+t):i===34?d(f+e,_,f+t):(d(f+e,_+e,_+t),d(f+e,_+t,f+t))}f=_}}let c=new oe;return c.setAttribute(`position`,new M(t,3)),c.setAttribute(`color`,new M(n,3)),c.setAttribute(`uv`,new M(r,2)),c.setIndex(i),c.computeVertexNormals(),c.userData.shared=!0,c}function Oh(e,t,n,r){Eh(e.geometry.attributes.position,n);let i=new Yt({name:`Founder skin`,map:So(),vertexColors:!0,roughness:.74});i.userData.shared=!0,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      float pigment=texture2D(map,vMapUv).b-.502;
      diffuseColor.rgb*=1.+pigment*1.08;
    `).replace(`#include <opaque_fragment>`,`
      outgoingLight+=diffuseColor.rgb*vec3(.17,.115,.098);
      #include <opaque_fragment>
    `)};let a=new F(Dh(n),i);return a.name=`Auricles`,a.geometry.applyMatrix4(e.bindMatrix).applyMatrix4(r),t.add(a),a}var kh=[[81.4,1546,-52],[-78,1528,-52]],Ah=new WeakSet,{clamp:jh,smoothstep:Mh}=P;function Nh(e){if(!Ah.has(e)){Ah.add(e);for(let t=0;t<e.count;t++){let n=e.getX(t)*1e3,r=e.getY(t)*1e3,i=e.getZ(t)*1e3,[a,o,s]=kh[n>0?0:1];if(r>o+6||r<o-44||Math.abs(n-a)>23||Math.abs(i-s)>28)continue;let c=Mh(Math.abs(n),Math.abs(a)-15,Math.abs(a)-4)*(1-Mh(r,o-10,o+6))*(1-Mh(Math.abs(i-s),13,28)),l=n+(a-n)*c*.76,u=r+(o-r)*c*.89,d=i+(s-i)*c*.69;e.setXYZ(t,l*.001,u*.001,d*.001)}e.needsUpdate=!0}}function Ph(){let e=[];function t(t,n,r,i,a){t.translate(r,i,a);let o=new $t(n),s=new Ee(new Float32Array(t.attributes.position.count*3),3);for(let e=0;e<s.count;e++)s.setXYZ(e,o.r,o.g,o.b);t.setAttribute(`color`,s),e.push(t)}let n=0xffcf82,r=(e,r,i,a)=>t(new ft(e,r,7,32),n,0,i,a),i=(e,n,r,i,a)=>t(new ke(i,10,7),a,e,n,r);i(0,0,0,3.8,n),i(0,0,2.4,2.11,0xc02527),r(3.21,.86,-5,0),r(7.84,.85,-16,0),r(6.26,.94,-16,1.32),t(new ke(6.9,22,14).scale(1,1,.54),0x9d5425,0,-16,0),t(new ke(5.35,22,14).scale(1,1,.71),0x9c0c18,0,-16,1.82);for(let e=0;e<16;e++){let t=e*Math.PI/8;i(7*Math.cos(t),7*Math.sin(t)-16,1.54,e%2?.63:1.04,0xffe6ab)}r(1.9,.55,-25,0),i(0,-29,0,2.45,n);let a=lt(e);return a.scale(.001,.001,.001),a.userData.shared=!0,a}function Fh(e,t,n,r,i){let a=jh(Math.atan2(n,.99),-.31,.31),o=jh(-Math.atan2(t,.99),-.16,.16);if(i||r<=0||r>.2){e.pitch=a,e.roll=o,e.dx=e.dz=0;return}let s=Math.ceil(120*r),c=r/s;for(let t=0;t<s;t++)e.dx+=c*(376*(a-e.pitch)-12*e.dx),e.dz+=c*(376*(o-e.roll)-12*e.dz),e.pitch=jh(e.pitch+c*e.dx,-.38,.38),e.roll=jh(e.roll+c*e.dz,-.2,.2)}function Ih(e,t,n){Nh(e.geometry.attributes.position);let r=Ph(),i=new Yt({name:`Foundry garnet`,map:n.antique,vertexColors:!0,metalness:.64,roughness:.32,normalMap:n[`antique-n`],normalScale:new Wt(.11,.11)});i.userData.shared=!0;let a=e.skeleton.boneInverses[e.skeleton.bones.indexOf(t)],o=Oh(e,t,kh,a),s=kh.map(([n,o,s])=>{let c=new F(r,i);return c.name=`Bell drop`,t.add(c),c.position.set(n+Math.sign(n)*2.34,o,s+1).multiplyScalar(.001).applyMatrix4(e.bindMatrix).applyMatrix4(a),c}),c=new ye,l=new N,u={dx:0,dz:0,pitch:0,roll:0},d=-1;return(e,n,r)=>{o.visible=n;for(let e of s)e.visible=n;if(n){l.set(0,1,0).applyQuaternion(t.getWorldQuaternion(c).invert()),Fh(u,l.x,l.z,e-d,r),d=e;for(let e of s){let t=Math.sign(e.position.x);e.rotation.set(u.pitch,t*.88,u.roll+t*.085,`ZXY`)}}}}var Lh=(e,t,n)=>new N(e,t,n);function Rh(e,t,n,r,i){let a=e.getObjectByName(t+`Arm`),o=e.getObjectByName(t+`ForeArm`),s=new ye().setFromUnitVectors(o.position.clone().normalize(),r.normalize()),c=new ye().setFromUnitVectors(n.normalize(),i.normalize()),l=s.clone().invert().multiply(c),u=Lh(0,0,1).applyQuaternion(s.clone().invert()),d=new ye;return(e,t=0)=>{e?(a.quaternion.copy(e).multiply(s),d.setFromAxisAngle(u,t),o.quaternion.copy(d).multiply(l)):(a.quaternion.identity(),o.quaternion.identity())}}function zh(e){let t=[`LeftForeArm`,`RightForeArm`].map(t=>e.skeleton.bones.findIndex(e=>e.name===t)),n=e.material,r={value:0},i=n.onBeforeCompile;return n.onBeforeCompile=function(e,n){i.call(this,e,n),e.uniforms.touch=r,e.vertexShader=`varying float handSide; uniform float touch;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      handSide=skinIndex.x==${t[0]}.?1.:skinIndex.x==${t[1]}.?-1.:0.;
      if(handSide<0. && position.y<.793){
        // Curl towards the fabric, first the shorter fingers then the index.
        float little=smoothstep(.018,.083,-position.z);
        float bend=(1.-smoothstep(.702+.026*little,.79,position.y))*touch;
        transformed.x+=.006*bend*(1.+.32*little);
        transformed.y+=.004*bend;
      }
    `),e.fragmentShader=`
      varying float handSide;
      float nail(vec3 p,vec3 bed,float slope,float width){
        vec3 q=p-bed;
        float back=smoothstep(-5.4,-1.7,q.x-slope*q.y);
        vec2 uv=abs(q.zy)/vec2(width*.93,5.18);
        float edge=pow(dot(uv*uv,uv*uv),.25);
        return (1.-smoothstep(.8,1.22,edge))*back;
      }
    `+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      float plate=0.;
      if(abs(handSide)>.95 && restPoint.y<875.){
        vec3 p=vec3(abs(restPoint.x),restPoint.yz);
        float wrist=handSide>0.?838.-.28*p.z:836.-.26*p.z;
        float red=diffuseColor.r-diffuseColor.g;
        float palm=(1.-smoothstep(wrist-5.,wrist+5.,p.y))*smoothstep(.006,.033,red);
        if(p.y<759.){
          if(handSide<0.){
            plate=max(nail(p,vec3(287.,715.,-11.),.86,5.4),nail(p,vec3(275.,716.,-31.),1.56,5.3));
            plate=max(plate,nail(p,vec3(279.,723.,-51.),1.41,4.87));
            plate=max(plate,nail(p,vec3(272.,735.,-74.),1.18,4.14));
          }else{
            plate=max(nail(p,vec3(262.,714.,41.),.87,5.3),nail(p,vec3(258.,712.,17.),1.36,5.22));
            plate=max(plate,nail(p,vec3(260.,718.,-3.),1.44,4.74));
            plate=max(plate,nail(p,vec3(258.,733.,-24.),1.32,4.15));
          }
        }
        // Compress captured occlusion without losing the knuckle texture.
        vec3 warm=vec3(.46,.19,.108)*(.34+1.15*sqrt(diffuseColor.r));
        warm=mix(warm,vec3(.535,.26,.191),.73*plate);
        diffuseColor.rgb=mix(diffuseColor.rgb,warm,palm*.89);
      }
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.48,plate);
    `)},r}function Bh(e){let t=e.getObjectByName(`SeaCoat`),n=e.getObjectByName(`Spine2`);n.add(t);let r=Lh(0,1.337,-.106),i=r.clone().sub(n.getWorldPosition(Lh())),a=Lh(1,0,0),o={value:0};t.traverse(e=>{e.isMesh&&[`Petrol wool`,`Braid`].includes(e.material.name)&&(e.material.onBeforeCompile=e=>{e.uniforms.gravity=o,e.vertexShader=`uniform float gravity;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        float loose=max(0.,.985-position.y);
        transformed.z+=loose*gravity;
      `)})});let s=Rh(e,`Left`,Lh(.022,-.227,.115),Lh(.044,-.19,.186),Lh(-.178,-.068,.176)),c=Rh(e,`Right`,Lh(-.052,-.224,.075),Lh(-.06,-.18,.201),Lh(.115,.09,.19));return(e,n,l=0,u=0)=>{if(!n&&t.visible&&(s(null),c(null)),t.visible=!!n,!n)return;let d=-.16*l+.014*Math.sin(1.74*e),f=t.quaternion.setFromAxisAngle(a,d);t.position.copy(r).negate().applyQuaternion(f).add(i),o.value=-d+.062*Math.sin(2.7*e),s(f),c(f,-.034-.143*l-.063*u+.022*Math.cos(2.16*e))}}var Vh={"Petrol wool":`flax`,"Coat lining":`flax`,Turnback:`brown_leather`,Batiste:`flax`,Braid:`antique`,Swallows:`swallows`};function Hh(e,t){let n=Vh[e.name];return n?(e.map=t[n],e.normalMap=t[n+`-n`],(n===`brown_leather`||n===`antique`)&&(e.roughnessMap=t[n+`-r`]),e.normalScale.setScalar(e.name===`Swallows`?.94:.52),e.side=2,!0):!1}function Uh(e,t,n){let r=new ke(.0064,16,10),i=new Yt({color:0xffc15a,metalness:.45,roughness:.38,map:n.antique,normalMap:n[`antique-n`],roughnessMap:n[`antique-r`]});i.normalScale.setScalar(.32);for(let[t,n]of[[`Left`,[[300,919,31],[317,922,15],[327,922,-2]]],[`Right`,[[-297,928,18],[-316,932,4],[-325,931,-16]]]]){let a=e.getObjectByName(t+`ForeArm`),o=new bt(r,i,n.length);if(o.name=t+` cuff buttons`,o.castShadow=o.receiveShadow=!0,n.forEach(([t,n,r],i)=>{let s=a.worldToLocal(e.localToWorld(Lh(t,n,r).multiplyScalar(.001)));o.setMatrixAt(i,new qt().makeTranslation(s))}),a.add(o),t===`Left`){let t=new Ht;t.name=`Swallow stitch`,t.position.copy(a.worldToLocal(e.localToWorld(Lh(.288,1.014,.002)))),a.add(t)}}t.onBeforeCompile=e=>{e.uniforms.stitch={value:n.swallows},e.vertexShader=`varying vec3 sleeve;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      sleeve=position;
    `),e.fragmentShader=`varying vec3 sleeve; uniform sampler2D stitch;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      if(abs(sleeve.x)>.15&&sleeve.y>.84&&sleeve.y<1.17){
        vec3 p=vec3(abs(sleeve.x)-.274,sleeve.y-.969,sleeve.z+(sleeve.x>0.?.026:.038));
        float rise=dot(p,normalize(vec3(-.406,1.,-.24)));
        vec2 radial=p.xz+p.y*vec2(.406,.24);
        float mask=1.-smoothstep(.064,.074,length(radial));
        float around=atan(radial.x,radial.y);
        vec2 st=vec2(.5+(around-.76)/3.45,(rise+.023)/.157);
        if(sleeve.x<0.)st.x=1.-st.x;
        vec2 edge=min(st,1.-st);
        float panelWeight=smoothstep(.0,.11,edge.x)*smoothstep(.0,.038,edge.y)*mask;
        vec3 thread=texture2D(stitch,st).rgb;
        diffuseColor.rgb=mix(diffuseColor.rgb,thread,panelWeight);
        float bands=abs(rise+(sleeve.x>0.?.067:.057));
        float line=abs(abs(bands-.028)-.0028);
        float trim=(1.-smoothstep(.0004,.0011+min(.003,fwidth(rise)),line))
          *(1.-smoothstep(1.38,1.58,around));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.38,.095),.83*trim*mask);
      }
    `)}}var Wh={della:[`Della`,1.562,1.04,1.3,.01,-.092],remy:[`Remy`,1.696,.83,4.7,-.034,-.088],ves:[`Ves`,1.637,.92,2.4,.046,.017],sister:[`Linn`,1.552,1.07,6.1,-.289,-.015]},Gh=e=>Wh[e][0];function Kh(e,t){let[n,r,i,a,o,s]=Wh[t],c=e.models[n];if(c.parent)return c.parent;let l=new Ht,u=mn.find(([e])=>e===`boat`),d=mn.find(([e])=>e===`lens`);c.rotation.y=Math.PI,l.add(c),l.userData.eyeHeight=r;let f=new O(c),p=c.animations[0];f.clipAction(p).play();let m=c.getObjectByName(`Head`),h=c.getObjectByName(`Spine2`),g=c.getObjectByProperty(`isSkinnedMesh`,!0),_=t===`ves`?Zf(h,e.models.Crossing):null,v=_?ep(c):ul(c,t);_&&(l.userData.signal=_.state);let y=t===`della`?zh(g):null;t===`della`&&_h(g,h,e.tex);let b=_&&Qm(g,h,e.tex);t===`remy`&&ah(g,e.tex);let x=t===`della`?Ih(g,m,e.tex):null,S=g.material,C=t===`sister`?Vm(g,h,e.tex):null;C&&Uh(c,S,e.tex);let w=t===`remy`?c.getObjectByName(`Remy hair`)?.material:null,T=_&&Sp(S,e.tex);_&&(l.userData.constellation=T.chart);let E=zo(S,n,e.tex[`face-`+n],e.tex.relief,void 0,w),D=t===`della`?Bh(c):null;D&&(l.userData.holdCoat=e=>{l.userData.carry=e,D(0,e)});let k=m.quaternion.clone(),A=h.quaternion.clone(),j=new ye,ee=new me;return l.userData.idle=(e,n,g,S,w=0,O,te=!1)=>{let ne=l.parent.position.x-n.x,re=l.parent.position.z-n.z,ie=Math.hypot(ne,re),ae=e*i+a,oe=(ie<6.85?Math.atan2(ne,re):Math.PI+.36*Math.sin(ae*.49))-l.rotation.y;if(l.rotation.y+=Math.atan2(Math.sin(oe),Math.cos(oe))*.086,cs(c,e,ie),b?.(ie),C?.(ie),_?.update(e,g,ie<8,te),T?.play(g,e,te),ie>24){x?.(e,!1,te);return}m.quaternion.copy(k),h.quaternion.copy(A),v?.reset(),f.setTime(ae%p.duration),k.copy(m.quaternion),A.copy(h.quaternion);let se=Math.atan2(l.parent.position.y+r-n.y-1.61,ie),ce=ie<3.6?P.clamp(se,-.26,.26):0,le=0;if([`whistles`,`northwest`,`glass-lens`,`window`,`mill-creaks`].includes(g?.file)){let e=t===`ves`?d:u,n=Math.atan2(e[1]-l.parent.position.x,e[2]-l.parent.position.z)-l.rotation.y-Math.PI;le=Math.atan2(Math.sin(n),Math.cos(n))}let ue=Vo(e,a,g,le),de=S===void 0?ue:Ho(ue,S);return O?.(de),D&&(y.value=l.userData.carry?de.grip??0:0,de.nod+=.26*w,de.lift-=1.4*w),v?.play(e,g,le,de,te),E(de),ee.set((S===void 0?ce:0)+de.nod,o+(de.turn??0)+.022*Math.sin(ae*1.14),s+.021*Math.cos(ae*.91)),m.quaternion.multiply(j.setFromEuler(ee)),h.rotateX(.04*de.lean),D?.(e,l.userData.carry,w,y?.value),h.rotateY(.036*Math.cos(a)*de.lean+(de.shoulders??0)),x?.(e,ie<8,te),de},l}var qh=[[`Briar`,`Parapet`,`Pier`,`Arc`,`Feast`,`Headland`,`Spire`,`Basin`,`Sentinel`,`Boughs`,`Fern`,`Lamp`],[`Briar`,`Lancets`,`Conservatory`,`Fern`,`Lamp`,`Book`,`Vase`,`Globe`],[`Archive`,`Parapet`,`Lamp`,`Armillary`,`Conservatory`,`Fern`],[`Bath`,`Sentinel`],[`Aria`,`Vase`,`Sentinel`,`Lamp`,`Music note`],[`Vigil`,`Reliquary`,`Rose`,`Ferry`,`Ivo`],[`Briar`,`Vigil`,`Pavilions`,`Archive`,`Rosette`,`Headland`,`Hamlet`,`Pier`,`Arc`,`Carillon`,`Boughs`,`Fern`,`Narrows`,`Spire`,`Ivo`,`Della`,`Remy`,`Ves`,`Linn`,`Clock`]],Jh=[`Mara`,`Hand`,`Winding`,`Shade`,`Automaton`,`Crossing`];function Yh({level:e,ferry:t,ending:n},r){return e===6&&!t&&!n&&(!r||r===`della`)}function Xh(e,t){let n=new Set;return e.forEach(([,,e],r)=>{t.includes(r)||n.add(e?`Warden`:`Shade`)}),n}function Zh(e,t){let n=e===void 0?qh.flat():qh[e],r=new Set([...Jh,...n]);if(e!==6)for(let e of[`Crown`,`Silver feather`,`Bell`])r.add(e);if([0,1,3].includes(e)||r.add(`Warden`),t?.survivors)for(let e of[`Shade`,`Warden`])t.survivors.has(e)||r.delete(e);return e===6&&t&&(t.bellStart&&(r.delete(`Remy`),r.delete(`Ves`),r.delete(`Warden`)),[`home`,`mill`].includes(t.ending)||r.delete(`Ivo`),[`both`,`sluice`].includes(t.ferry)||r.delete(`Linn`)),[...r]}function Qh(e,t){let n=new Map;function r(r){if(n.has(r))return n.get(r);let i=t(r).then(t=>{e[r]=t}).finally(()=>n.delete(r));return n.set(r,i),i}return t=>{let n=t.filter(t=>!e[t]);if(n.length)return Promise.all(n.map(r))}}function $h(e,t,n=e,r=!1){let i=Qh(e,t);return(e,t,a=Zh(e,t))=>i(n.Hamlet&&!r?a.filter(e=>e!==`Ferry`):a)}function eg(e,t=!1){let n=e.width/3;if(e.height!==(t?n:e.width)||n!==512)throw Error(`Invalid lake radiance atlas`);let r=document.createElement(`canvas`);r.width=e.width,r.height=e.width;let i=r.getContext(`2d`,{willReadFrequently:!0});if(i.drawImage(e,0,t?2*n:0),t)for(let t=0;t<6;t++){let r=t%3*n,a=Math.floor(t/3)*n;i.drawImage(e,r/2,a/2,n/2,n/2,r,a,n,n)}let a=[];for(let e=0;e<6;e++){let t=[];for(let r=n;r>=8;r/=2){let a=(r===n?0:3*n-6*r)+e%3*r,o=(r===n?0:2*n)+Math.floor(e/3)*r,{data:s}=i.getImageData(a,o,r,r);t.push({width:r,height:r,data:new Uint8Array(s.buffer)})}a.push({width:n,height:n,mipmaps:t})}return r.width=r.height=0,a}function tg(e,t=!1){let n=new A(eg(e,t),en,yt);return n.isPMREMTexture=!0,n.colorSpace=Ve,n.needsUpdate=!0,n}var ng={hair:{Della:`./assets/hair-Della-aca8ee9be71b.bin`,"Della-compact":`./assets/hair-Della-compact-7530e2ce856c.bin`,Remy:`./assets/hair-Remy-b1f21294e1dd.bin`,"Remy-compact":`./assets/hair-Remy-compact-cf32ea093343.bin`,Linn:`./assets/hair-Linn-3dee5c18e9a0.bin`,"Linn-compact":`./assets/hair-Linn-compact-8e16fe5ebdf6.bin`,Ves:`./assets/hair-Ves-e5571a405fe4.bin`,"Ves-compact":`./assets/hair-Ves-compact-e7dd5cf8a6fc.bin`,Ivo:`./assets/hair-Ivo-80d0d0927984.bin`,"Ivo-compact":`./assets/hair-Ivo-compact-c1412187950f.bin`,Mara:`./assets/hair-Mara-9465be5ff0e5.bin`,"Mara-compact":`./assets/hair-Mara-compact-37ef65980184.bin`,Gown:`./assets/hair-Gown-2f2c9e3d440e.bin`,"Gown-compact":`./assets/hair-Gown-compact-8de9ec94fe02.bin`},maps:{antique:[`./assets/grain-0123456-35c70d01be7a.bin`,0,10864],"antique-n":[`./assets/grain-0123456-35c70d01be7a.bin`,10864,1196],"antique-r":[`./assets/grain-0123456-35c70d01be7a.bin`,12060,3950],flax:[`./assets/grain-0123456-35c70d01be7a.bin`,16010,8702],"flax-n":[`./assets/grain-0123456-35c70d01be7a.bin`,24712,1202],"flax-r":[`./assets/grain-0123456-35c70d01be7a.bin`,25914,4040],gilt:[`./assets/grain-0123456-35c70d01be7a.bin`,29954,11394],"gilt-n":[`./assets/grain-0123456-35c70d01be7a.bin`,41348,9322],"gilt-r":[`./assets/grain-0123456-35c70d01be7a.bin`,50670,4118],quill:[`./assets/grain-0123456-35c70d01be7a.bin`,54788,16338],"quill-n":[`./assets/grain-0123456-35c70d01be7a.bin`,71126,8560],"quill-r":[`./assets/grain-0123456-35c70d01be7a.bin`,79686,4510],velour_velvet:[`./assets/grain-0123456-35c70d01be7a.bin`,84196,1906],"velour_velvet-n":[`./assets/grain-0123456-35c70d01be7a.bin`,86102,1832],"velour_velvet-r":[`./assets/grain-0123456-35c70d01be7a.bin`,87934,3346],brown_leather:[`./assets/grain-0123456-35c70d01be7a.bin`,91280,7238],"brown_leather-n":[`./assets/grain-0123456-35c70d01be7a.bin`,98518,2470],"brown_leather-r":[`./assets/grain-0123456-35c70d01be7a.bin`,100988,5802],wood_table_001:[`./assets/grain-0123456-35c70d01be7a.bin`,106790,8518],"wood_table_001-n":[`./assets/grain-0123456-35c70d01be7a.bin`,115308,262],"wood_table_001-r":[`./assets/grain-0123456-35c70d01be7a.bin`,115570,2332],metal_plate:[`./assets/grain-0123456-35c70d01be7a.bin`,117902,12896],"metal_plate-n":[`./assets/grain-0123456-35c70d01be7a.bin`,130798,7900],"metal_plate-r":[`./assets/grain-0123456-35c70d01be7a.bin`,138698,5930],marble_mosaic_tiles:[`./assets/grain-0123456-35c70d01be7a.bin`,144628,22444],"marble_mosaic_tiles-n":[`./assets/grain-0123456-35c70d01be7a.bin`,167072,2424],"marble_mosaic_tiles-r":[`./assets/grain-0123456-35c70d01be7a.bin`,169496,6920],old_sandstone_02:[`./assets/grain-0123456-35c70d01be7a.bin`,176416,8642],"old_sandstone_02-n":[`./assets/grain-0123456-35c70d01be7a.bin`,185058,10390],needlework:[`./assets/grain-0123456-35c70d01be7a.bin`,195448,51102],orchard:[`./assets/grain-0123456-35c70d01be7a.bin`,246550,42344],ripples:[`./assets/grain-0123456-35c70d01be7a.bin`,288894,25538],sky:[`./assets/grain-0123456-35c70d01be7a.bin`,314432,118302],radiance:[`./assets/grain-0123456-35c70d01be7a.bin`,432734,45550],clouds:[`./assets/grain-0123456-35c70d01be7a.bin`,478284,15404],fir_tree_01:[`./assets/grain-01256-5a5d64b8aea1.bin`,0,19816],island_tree_01:[`./assets/grain-0126-a3459eb89a0c.bin`,0,58456],bark_brown_01:[`./assets/grain-0126-a3459eb89a0c.bin`,58456,21294],"bark_brown_01-n":[`./assets/grain-0126-a3459eb89a0c.bin`,79750,12896],sprays:[`./assets/grain-016-e1c6ddbb8851.bin`,0,237848],leafy_grass:[`./assets/grain-026-c7044bc03957.bin`,0,24518],"leafy_grass-n":[`./assets/grain-026-c7044bc03957.bin`,24518,12954],roof_slates_02:[`./assets/grain-06-a162c8315e3d.bin`,0,20020],"roof_slates_02-n":[`./assets/grain-06-a162c8315e3d.bin`,20020,10772],"roof_slates_02-r":[`./assets/grain-06-a162c8315e3d.bin`,30792,3180],marble_cliff_02:[`./assets/grain-012356-75a53fa96e19.bin`,0,27834],"marble_cliff_02-n":[`./assets/grain-012356-75a53fa96e19.bin`,27834,17274],monastery_stone_floor:[`./assets/grain-023456-ff4ba58b798d.bin`,0,12272],"monastery_stone_floor-n":[`./assets/grain-023456-ff4ba58b798d.bin`,12272,10340],"monastery_stone_floor-r":[`./assets/grain-023456-ff4ba58b798d.bin`,22612,1840],white_sandstone_bricks_03:[`./assets/grain-0356-a2a0a8a44c23.bin`,0,19632],"white_sandstone_bricks_03-n":[`./assets/grain-0356-a2a0a8a44c23.bin`,19632,7552],"white_sandstone_bricks_03-r":[`./assets/grain-0356-a2a0a8a44c23.bin`,27184,2422],worn_mossy_plasterwall:[`./assets/grain-012456-5197cb597b7d.bin`,0,20208],"worn_mossy_plasterwall-n":[`./assets/grain-012456-5197cb597b7d.bin`,20208,408],"worn_mossy_plasterwall-r":[`./assets/grain-012456-5197cb597b7d.bin`,20616,2200],weathered_brown_planks:[`./assets/grain-0156-a95d9e01a3f1.bin`,0,12804],"weathered_brown_planks-n":[`./assets/grain-0156-a95d9e01a3f1.bin`,12804,2372],"weathered_brown_planks-r":[`./assets/grain-0156-a95d9e01a3f1.bin`,15176,3300],ganges_river_pebbles:[`./assets/grain-16-9b17192a3841.bin`,0,21434],"ganges_river_pebbles-n":[`./assets/grain-16-9b17192a3841.bin`,21434,18894],mossy_cobblestone:[`./assets/grain-16-9b17192a3841.bin`,40328,22918],"mossy_cobblestone-n":[`./assets/grain-16-9b17192a3841.bin`,63246,9144],"mossy_cobblestone-r":[`./assets/grain-16-9b17192a3841.bin`,72390,1480],quatrefoil_jacquard_fabric:[`./assets/grain-1246-9e0980ac9b98.bin`,0,988],"quatrefoil_jacquard_fabric-n":[`./assets/grain-1246-9e0980ac9b98.bin`,988,2574],swallows:[`./assets/grain-56-ae1f32a5a1e6.bin`,0,18466],"swallows-n":[`./assets/grain-56-ae1f32a5a1e6.bin`,18466,9058],workrooms:[`./assets/grain-6-88741d43c2a4.bin`,0,55776],meadow:[`./assets/grain-6-88741d43c2a4.bin`,55776,170322],goldwork:[`./assets/grain-rider-e9409c7e79c2.bin`,0,47574]},landmarks:[`Archive`,`Vigil`],approaches:{Hamlet:{Race:[`MillWheel`,`ThornRoot`],Ferry:[`Ferryboat`],EastBank:[`SwallowMask`,`LinnShawl`,`Watergate`,`OrchardBay`,`Belvedere`],Well:[`Wellhead`,`Windlass`,`WellPail`],Beacon:[`WatchRuin`,`SignalPedestal`]},Pavilions:{Observatory:[`PorchRoseOfWinds`,`PorchSpyglass`,`PorchQuadrant`,`PorchPiercedRail`,`PorchVaseNewel`],Glasshouse:[`PorchWinter`,`PorchSnowdrop`],Playhouse:[`PorchTheatre`,`PorchLyre`,`PorchHarp`]},Carillon:{Peal:[`Carillon`]}},embedded:{Boughs:{tree_small_02_branch_nor_gl:`./assets/bark-c473283722c0.webp`,tree_small_02_branch_diff:`./assets/bark-785c4cc9fb18.webp`,tree_small_02_branch_rough:`./assets/bark-d7a512759c9c.webp`,tree_small_02_nor_gl:`./assets/bark-78ebfa616c73.webp`,tree_small_02_diff:`./assets/bark-fc48cff2cc56.webp`,tree_small_02_rough:`./assets/bark-a6b3bf319b53.webp`},"Della-compact":{"NormalGL_27ff4d16-fd89-4f17-b7e7-a3ce59fc7da1":`./assets/founder-d0f971ebae53.webp`,"Color_27ff4d16-fd89-4f17-b7e7-a3ce59fc7da1":`./assets/founder-a89d5cf240e9.webp`,"ORM_27ff4d16-fd89-4f17-b7e7-a3ce59fc7da1":`./assets/founder-c23ec196514e.webp`},Della:{"NormalGL_27ff4d16-fd89-4f17-b7e7-a3ce59fc7da1":`./assets/founder-bef05e36dfc6.webp`,"Color_27ff4d16-fd89-4f17-b7e7-a3ce59fc7da1":`./assets/founder-c1c5c7566f0f.webp`,"ORM_27ff4d16-fd89-4f17-b7e7-a3ce59fc7da1":`./assets/founder-1e22aea1b043.webp`},"Fern-compact":{fern_02_nor_gl:`./assets/fern-f6fdb6d86ad7.webp`,"fern_02_diff-fern_02_alpha":`./assets/fern-e993350bf8cf.webp`,fern_02_rough:`./assets/fern-4e25e7468aae.webp`},Fern:{fern_02_nor_gl:`./assets/fern-f6fdb6d86ad7.webp`,"fern_02_diff-fern_02_alpha":`./assets/fern-e993350bf8cf.webp`,fern_02_rough:`./assets/fern-4e25e7468aae.webp`},Hand:{skin:`./assets/hand-e367454f5ae2.webp`},"Rider-compact":{"silk-colour":`./assets/silk-colour-dad17be7c29d.webp`,"silk-normal":`./assets/silk-normal-2c56bab481f3.webp`,"silk-finish":`./assets/silk-finish-ab9e88bc0f59.webp`},Rider:{"silk-colour":`./assets/silk-colour-8a8dd78b78d2.webp`,"silk-normal":`./assets/silk-normal-264829227deb.webp`,"silk-finish":`./assets/silk-finish-077964f30f2c.webp`}}},rg=ng?.approaches;function ig(e,t){let n=t===void 0?[`Court`,`Hall`]:t===6?[`Court`]:[`Hall`],r=new Map;for(let t of ng?.landmarks??[])if(e.includes(t))for(let e of n)r.set(t+e,t);return r}function ag(e,t){let n={},r=Qh(n,Ye);function i(n){if(!ng)return`./src/realm/grooms.bin`;let r=n===`Mara`&&!t?`Gown`:n;return ng.hair[r+(e?`-compact`:``)]}return{prepare:e=>r([...new Set(e.map(i).filter(Boolean))]),get:e=>n[i(e)]}}async function og(e,t){let n=new Image;n.fetchPriority=`low`,n.decoding=`async`;let r=()=>n.removeAttribute(`src`);t.addEventListener(`abort`,r,{once:!0}),n.src=e;let i=setTimeout(r,2e4);try{return await n.decode(),n}finally{clearTimeout(i),t.removeEventListener(`abort`,r)}}function sg(e=requestAnimationFrame,t=og){let n=new Set,r=[],i=0,a=!1;function o(){!a&&(r.length||n.size&&i+r.length<2)&&(a=!0,e(s))}function s(){a=!1;let e=r.shift();if(e){let{job:t,image:n}=e,{texture:r}=t;r.removeEventListener(`dispose`,t.remove),r.onUpdate=null,r.dispose(),r.image=n,r.needsUpdate=!0}for(;i+r.length<2&&n.size;){let e=n.values().next().value;n.delete(e);let a=e.request=new AbortController;i++,t(e.path,a.signal).then(t=>{if(!a.signal.aborted)return e.decode?e.decode(t):t}).then(t=>{a.signal.aborted||r.push({job:e,image:t})},()=>{a.signal.aborted||(e.request=null,e.active&&e.retries<2&&(e.timer=setTimeout(e.enqueue,1500*4**e.retries++)))}).finally(()=>{i--,o()})}o()}return(e,t,i)=>{let a={texture:e,path:t,decode:i,retries:0};return a.enqueue=()=>{a.request||(a.active=!0,n.add(a),o())},a.remove=()=>{a.active=!1,n.delete(a),a.request?.abort(),a.request=null;let e=r.findIndex(e=>e.job===a);e!==-1&&r.splice(e,1),clearTimeout(a.timer),a.retries=0},e.addEventListener(`dispose`,a.remove),e.onUpdate=a.enqueue,e}}function cg(){return!!ng&&location.protocol!==`capacitor:`&&!window.Capacitor?.isNativePlatform?.()}async function lg(e,t,n){let r=ng?.embedded?.[n];if(!r)return;let i=new Set;e.traverse(e=>{if(!e.isMesh)return;let{roughnessMap:t,metalnessMap:n}=e.material;t&&t.source===n?.source&&(e.material.metalnessMap=t);for(let t of[`map`,`normalMap`,`metalnessMap`,`roughnessMap`]){let n=e.material[t];n&&r[n.name]&&i.add(n)}}),await Promise.all([...i].map(async e=>{let n=r[e.name];cg()?t(e,n):(e.image=await new Ze().loadAsync(n),e.needsUpdate=!0)}))}function ug(e,t){let n=(t,n)=>t===`radiance`?new Ze().loadAsync(n).then(e=>tg(e)):e.loadAsync(n);if(!cg())return n;let r=new Map;async function i([e,t,n]){r.has(e)||r.set(e,Lt(e).catch(t=>{throw r.delete(e),t}));let i=await r.get(e),a=URL.createObjectURL(i.slice(t,t+n,`image/webp`));try{return await new Ze().loadAsync(a)}finally{URL.revokeObjectURL(a)}}return async(e,r)=>{let a=ng.maps[e];if(!a)return n(e,r);let o;try{o=await i(a)}catch{return n(e,r)}if(e===`radiance`)return t(tg(o,!0),r,eg);let s=t(new wt(o),r);return s.needsUpdate=!0,s}}var{smoothstep:dg}=P,fg=(e,t,n)=>new N(e,t,n),pg=fg(0,1,0),mg=.086,hg=[..._n.map(e=>e.color),8509695,0xffd071];function gg(e){return{kind:e,display:!0,age:0,lift:0,opened:0,amount:0,read:1,near:0,ledge:0}}function _g(e,t){return{kind:e,point:t?.clone(),age:0,lift:0,opened:0}}function vg(e,t){let n=e.age,r=e.age+=t;if(e.display){let t=dg(r,0,.52)*(1-dg(r,2.77,3.37));return e.amount=e.lift=t,e.opened=dg(t,.25,.96),e.read=.92+.038*Math.sin(r*3.1),null}return e.lift=dg(r,0,.082)*(1-dg(r,.183,.36)),e.opened=dg(r,.022,.087)*(1-dg(r,.135,.271)),n<.086&&r>=.086&&e.point?r-mg:null}function yg(e,t){let n=e.getObjectByName(`RightGrip`),r=_n.map((n,r)=>{let i=t.models.Crossing.getObjectByName(`Focus`+r).clone();return e.add(i),i}),i=new ye().setFromRotationMatrix(new qt().makeBasis(fg(0,0,-1),fg(0,-1,0),fg(-1,0,0))),a=new ye,o=new ye,s=fg(),c=fg(),l=fg();return(t,u,d)=>{(u?.point||u?.display)&&(t=u.kind);for(let[e,n]of r.entries())n.visible=e===t&&!d;let f=r[t],p=u?.opened||0;return c.copy(n.localToWorld(fg(-.015,-.077,0))),s.copy(n.localToWorld(fg(-.117,-.131,0))),l.copy(n.localToWorld(fg(.011,-.044,.003))),f.position.lerpVectors(l,s,p),e.worldToLocal(f.position),f.scale.setScalar(.155*(1-dg(p,.04,.32))+(u?.display?.58:.48)*dg(p,.46,1)),a.copy(e.quaternion).invert().multiply(n.getWorldQuaternion(o)).multiply(i),u?.display?o.setFromEuler(new me(.16*Math.sin(u.age*3),u.age*2.15,.22*Math.sin(u.age*1.6))):o.setFromAxisAngle(pg,(u?.age||0)*6.8+.34),f.quaternion.copy(a).slerp(o,p),{origin:s,palm:c}}}var{sin:bg,cos:xg,PI:Sg}=Math,{smoothstep:Cg,clamp:wg}=P,Tg=(e,t,n)=>new N(e,t,n),Eg=Tg(0,1,0),Dg=Tg(1,0,0),Og=hg.map(e=>new $t(e)),kg=[1433541,4905832,0xff5418,4431100,0xffae41].map(e=>new $t(e)),Ag=new $t(0xffc76a),jg=new $t(0xdcfffc),Mg;function Ng(){if(Mg)return Mg;let e=new Uint8Array(16384),t=341,n=new Float32Array(16384);for(let e of[4,8,16,32,64]){let r=Float32Array.from({length:e*e},()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296-.5),i=(t,n)=>r[t%e+n%e*e];for(let t=0;t<n.length;t++){let r=t%128*e/128,a=Math.floor(t/128)*e/128,o=Math.floor(r),s=Math.floor(a),c=Cg(r-o,0,1),l=Cg(a-s,0,1);n[t]+=((i(o,s)*(1-c)+i(o+1,s)*c)*(1-l)+(i(o,s+1)*(1-c)+i(o+1,s+1)*c)*l)/Math.sqrt(e)}}for(let t=0;t<n.length;t++)e[t]=wg((n[t]+.5)*255,0,255);let r=new Be(e,128,128,ze);return r.wrapS=r.wrapT=de,r.magFilter=r.minFilter=St,r.needsUpdate=!0,Mg=r,r}function Pg(e){let t=new oe,n=8192,r=(e,r)=>{let i=new Ee(new Float32Array(n*r),r).setUsage(Mt);return t.setAttribute(e,i),i},i=r(`position`,3),a=r(`along`,3),o=r(`uv`,2),s=r(`dye`,4),c=r(`edge`,3),l=new Ee(new Uint16Array(n*3),1).setUsage(Mt);t.setIndex(l);let u=new _e({transparent:!0,blending:2,depthWrite:!1,side:2,uniforms:{mist:{value:Ng()},clock:{value:0}},vertexShader:`
      attribute vec3 along,edge;
      attribute vec4 dye;
      varying vec4 tint;
      varying vec2 st,smoke;
      void main(){
        vec3 p=(viewMatrix*vec4(position,1.)).xyz;
        vec3 t=mat3(viewMatrix)*along;
        vec3 side=cross(t,p);
        p+=side*edge.x*inversesqrt(max(1.e-10,dot(side,side)));
        gl_Position=projectionMatrix*vec4(p,1.);
        tint=dye;
        st=uv;
        smoke=edge.yz;
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec2 st,smoke;
      uniform sampler2D mist;
      uniform float clock;
      void main(){
        float x=st.x;
        vec2 q=vec2(st.y-clock*.53+smoke.y,.25*x+smoke.y+clock*.079);
        float noise=texture2D(mist,q).r;
        float curl=texture2D(mist,q*2.83+noise*.61-clock*.13).r;
        float wave=(noise+.57*curl-.774)*smoke.x;
        float d=abs(x+wave*.89);
        float veil=exp(-4.4*d*d)*(.16+noise*.39);
        float thread=exp(-39.*d*d);
        float core=exp(-270.*d*d);
        float a=(veil+.67*thread+.51*core)*(1.-smoothstep(.68,1.,abs(x)));
        a*=max(0.,1.+wave*2.65)*tint.a;
        vec3 fire=mix(tint.rgb,tint.rgb+.64*core*(1.-smoke.x*.75),.7);
        gl_FragColor=vec4(fire*max(1.,a),min(1.,a));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});u.forceSinglePass=!0;let d=new F(t,u);d.name=`Spell threads`,d.frustumCulled=!1,e.add(d);let f=0,p=0,m,h=Tg(),g=Tg(),_=Tg();function v(){m=f}function y(e,t,r,u,d,h,v){if(!(f+2>n)){if(f!==m){g.fromBufferAttribute(i,f-2),_.subVectors(e,g);for(let e=f-2;e<f;e++)a.setXYZ(e,_.x,_.y,_.z);let t=f;l.setXYZ(p,t-2,t-1,t),l.setXYZ(p+3,t,t-1,t+1),p+=6}for(let n of[-1,1]){let l=f++;i.setXYZ(l,e.x,e.y,e.z),a.setXYZ(l,_.x,_.y,_.z),o.setXY(l,n,d),s.setXYZW(l,r.r,r.g,r.b,u),c.setXYZ(l,n*t,h,v)}}}function b(e,t,n,r,i,a){v(),h.copy(e).addScaledVector(t,-n),y(h,r*.17,i,0,0,0,0),y(e,r,i,a,.5,0,0),h.copy(e).addScaledVector(t,n*.44),y(h,r*.19,i,0,1,0,0)}function x(e){if(d.visible=p>0,u.uniforms.clock.value=e,t.setDrawRange(0,p),p){for(let e of Object.values(t.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,f*e.itemSize),e.needsUpdate=!0;l.clearUpdateRanges(),l.addUpdateRange(0,p),l.needsUpdate=!0}p=f=0}return{begin:v,point:y,spark:b,finish:x,mesh:d}}function Fg(e,t){let{begin:r,point:i,spark:a,finish:o,mesh:s}=Pg(e),c=Tg(),l=Tg(),u=Tg(),d=Tg(),f=Tg(),p=[];function m(e){p.push({shot:e,start:e.p.position.clone(),fade:0})}function h(e,n,o,s){let f=e.age,p=e.kind,m=kg[p],h=p===2,g=e.display?e.opened*(.81+.074*bg(f*4.3)):Cg(f,0,.056)*(1-Cg(f,.136,.346));if(!g)return;l.subVectors(o,n).normalize(),u.crossVectors(l,Dg).normalize(),d.crossVectors(u,l).normalize();let _=s?.26:1,v=e.display?f*.42:f,y=s?3:t?8:13,b=t?13:19;for(let e=0;e<y;e++){let t=e*2.39996,a=e%3==0,s=(h?.55:.645)*(.67+.34*bg(t*3))*(.45+.55*g);r();for(let r=0;r<=b;r++){let l=r/b,f=t+(4+3*bg(t))*l+10*v,h=l**1.63,y=(.012+.061*bg(l*Sg)+.085*h)*(.9+.42*bg(t+17*l-21*v));c.lerpVectors(n,o,1-(1-l)**3),c.y+=s*h,c.addScaledVector(u,xg(f)*y).addScaledVector(d,bg(f)*y),c.x+=.057*h*bg(13*l+t-v*12),c.z+=.041*h*xg(21*l+t+v*9);let x=bg(Sg*l)**.6,S=(a?.131:.019)*x*(.67+.55*l);i(c,S,e%5==1?Og[p]:m,_*g*x*(a?.151:.313),l*1.3,a?1.14:.68,t)}}if(s)return;let x=t?16:37;for(let e=0;e<x;e++){let t=e*2.39996,n=(e*.316+v*2.85)%1,r=.025+.194*n;c.copy(o),c.x+=r*bg(t+v*6),c.z+=r*xg(t+v*6),c.y+=n*(.24+.16*bg(t*7)),a(c,Eg,.009+.014*n,.011+.006*n,e%4==0?Ag:jg,g*(1-n)*2.56)}}function g(e,n){let{start:o,shot:s,fade:p}=e,m=s.p.position,h=l.subVectors(m,o).length();if(h<.001)return;l.divideScalar(h),u.crossVectors(l,Math.abs(l.y)>.96?Dg:Eg).normalize(),d.crossVectors(u,l);let g=s.kind,_=kg[g],v=g===1,y=g===2,b=Math.min(h,(v?3.9:y?4.7:7.8)*(n?.46:1)),x=(1-p)**2*(n?.55:1),S=n?1:v?3:t?4:6,C=t?15:24;for(let e=0;e<S;e++){let t=e*2.39996;r();for(let n=0;n<=C;n++){let r=n/C,a=b*r;if(c.copy(m).addScaledVector(l,-a),e>0){let e=t+a*(y?6:3)+h*1.1,n=(y?.207:v?.046:.089)*bg(Sg*r)**.54*(1+.36*bg(t+a*8));c.addScaledVector(u,n*xg(e)).addScaledVector(d,n*bg(e)),y&&(c.y+=.49*r*r)}let o=(y?.259:v?.078:.123)*(1-r*.69)*(e===0?1:.45);i(c,o,y&&e%2?Ag:_,x*(1-r)**1.17*(e===0?1.36:.52),a*.58,e>0?.74:.18,t)}}if(!n)for(let e=0;e<(v?6:t?12:26);e++){let t=e*2.39996,n=(e*.123+h*.49)%1,r=(.01+n*(v?.168:.29))*(.74+.28*bg(t*4));c.copy(m).addScaledVector(l,-n*b).addScaledVector(u,r*bg(t)).addScaledVector(d,r*xg(t)),f.copy(l).addScaledVector(Eg,-n*.55),a(c,f,v?.071:.038,y?.017:.011,y?Ag:e%3==0?jg:_,x*(1-n)*1.2)}}let _=[];function v(e,t,n){_.push({kind:e,center:t.clone(),radius:n,age:0})}function y(e,n,o){let s=e.age,l=e.center,u=Og[3],d=(o?.24:1)*(1-Cg(s,.29,.85)),p=e.radius*(1-(1-wg(s/.52,0,1))**2.06),m=t?76:128,h=(e,t,r)=>{let i=l.x+xg(e)*t,a=l.z+bg(e)*t;c.set(i,Math.max(l.y-.26,n(i,a))+.062+r,a)};for(let e=0;e<(o?1:3);e++){r();for(let t=0;t<=m;t++){let n=2*Sg*t/m,r=.13*bg(n*12)+.073*xg(n*31);h(n,p*(1-e*.07)+r*(1+e*.59),.046*bg(n*19+s*11)),i(c,e===0?.34:.084,e===1?jg:u,d*(e===0?.98:.59),t*.063,.75,e)}}if(!o)for(let e=0;e<(t?36:78);e++){let t=e*2.39996,n=(s*2.1+e*.283)%1;h(t,p*(.66+.31*bg(t*13)),(.09+.56*n)*bg(n*Sg)),f.set(.17*xg(t),1,.17*bg(t)),a(c,f,.144,.039,e%3?u:jg,d*(1-n)*1.61)}}let b=new $t(3604397);function x(e,n,o){if(e<=0||e>=.47)return;let s=n*2.4+.12,l=bg(s),u=xg(s),d=Cg(e,0,.21),f=1-Cg(e,.17,.47),p=.41+n*.48+.35*e,m=.46+.14*d,h=t?6:10;for(let t=0;t<5;t++){let n=t*Sg*.4+e*1.1;r();for(let e=0;e<=h;e++){let r=e/h,a=bg(r*Sg),s=.144*d*a,g=.034*d*bg(r*2*Sg),_=s*bg(n)+g*xg(n),v=m+.071*a*(1.3-d);c.set(l*v+u*_,p+s*xg(n)-g*bg(n),u*v-l*_).add(o),i(c,.019,jg,f*(.36+.84*a),r,.09,t)}}c.set(l*m,p,u*m).add(o),a(c,Eg,.12,.099,Ag,2.4*f),a(c,Eg,.26,.021,jg,f)}function S(e,o,s){let l=wg(e/.81,0,1),u=Og[4],d=Cg(e,0,.098)*(1-Cg(e,.54,1));for(let n=0;n<(s?1:4);n++){let a=t?33:51;r();for(let t=0;t<=a;t++){let r=t/a,f=wg(l*1.63-(1-r)*.82,0,1),p=f*7.9+Sg*n+xg(e*6)*.66,m=.55-.23*f+.057*bg(f*21+n);c.set(m*bg(p),.068+f*1.92,m*xg(p)).add(o);let h=bg(r*Sg)*bg(f*Sg)**.42*d;i(c,n<2?.11:.036,n<2?b:u,h*(s?.25:.84),r*2,.66,n)}}if(!s){for(let t=0;t<n.length;t++)x(e-n[t].delay,t,o);for(let n=0;n<(t?31:65);n++){let t=(e*.96+n*.419)%1,r=n*2.4+e*2.07,i=.43+.19*bg(n*9);c.set(i*bg(r),t*1.96,i*xg(r)).add(o),a(c,Eg,.045,.014,n%6?Ag:jg,d*(1-t)*2.9)}}}function C(e,t,n,r,i,a,s){for(let t=_.length-1;t>=0;t--){let n=_[t];n.age+=e,n.age>=(n.kind===3?.85:1)?_.splice(t,1):n.kind===3?y(n,s,i):S(n.age,a,i)}n&&h(n,r.palm,r.origin,i);for(let t=p.length-1;t>=0;t--){let n=p[t];n.shot.life<=0&&(n.fade+=e/.19),n.fade>=1?p.splice(t,1):g(n,i)}o(t)}function w(){_.length=p.length=0,s.visible=!1}return w(),{trace:m,wave:v,tick:C,clear:w}}function Ig(e,t){let n=new mt,r=new mt,i=new mt;e.add(n),n.add(r),r.add(i),r.position.set(t*.045,-.266,.034),i.position.set(t*.0225,-.241,-.0355),e.updateWorldMatrix(!0,!0);let a=new Ge([n,r,i]);for(let n of[...e.children]){if(!n.isMesh)continue;let r=n.geometry;if(n.material.name===`Porcelain`&&r.setAttribute(`armSide`,new Gt(new Int8Array(r.attributes.position.count).fill(t),1)),r.boundingBox||r.computeBoundingBox(),r.boundingBox.min.y>-.204)continue;let i=r.attributes.position,o=new Uint16Array(i.count*4),s=new Float32Array(i.count*4);for(let e=0;e<i.count;e++){let t=-i.getY(e),n=P.smoothstep(t,.194,.329),r=P.smoothstep(t,.494,.538);o[4*e+1]=1,o[4*e+2]=2,s[4*e]=1-n,s[4*e+1]=n-r,s[4*e+2]=r}r.setAttribute(`skinIndex`,new Rt(o,4)),r.setAttribute(`skinWeight`,new M(s,4));let c=new Ue(r,n.material);c.name=n.name,c.castShadow=n.castShadow,c.receiveShadow=n.receiveShadow,c.frustumCulled=!1,e.add(c),c.bind(a,n.matrixWorld),n.removeFromParent()}return(n,a,o,s)=>{let c=t>0,l=Math.sin(1.7*n+t)*(1-a),u=t*o,d=c?s:0,f=-.106+.022*l+.472*u-.214*a-.19*s,p=t*(.017+.013*l+.062*a+.19*s);e.rotation.set(P.lerp(f,1.034,d),t*.054*s,p),r.rotation.set(P.lerp(.186+.792*a+.19*u+.032*l,.545,d),t*.04,t*.008),i.rotation.set(-.073+.064*l+.142*d,t*(.21-.11*u-1.08*d),t*(-.106+.053*a+.157*d))}}function Lg(e,t,n,r){let i=r>0?.543:.451,a=t.worldToLocal(n.getWorldPosition(new N)),o=i/10,s=1/120,c=Array.from({length:11},(e,t)=>new N(0,-o*t,0)),l=c.map(e=>e.clone()),u=new N(0,-1,0),d=new N,f=new ye,p=c.map(()=>new ye),m=[];n.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.attributes.position;t.setUsage(Mt),e.geometry.setAttribute(`normal`,new M(t.count*3,3).setUsage(Mt));let n=new Float32Array(t.count);for(let e=0;e<t.count;e++)n[e]=P.clamp(-t.getY(e)/o,0,9.99999);m.push({pos:t,rest:t.array.slice(),distances:n,g:e.geometry})});let h=new N,g=new N,_=new N,v=new N,y=new N,b=0,x=0,S=null,C=0;function w(i,w){if(i<=0)return;e.worldToLocal(t.localToWorld(y.copy(a))),v.copy(n.position),S===null&&(v.copy(y),n.position.copy(y));let T=e.rotation.y-(S??e.rotation.y);S=e.rotation.y;let E=P.clamp(Math.atan2(Math.sin(T),Math.cos(T))/i,-8,8);C=P.damp(C,E,11,i),b+=Math.min(.05,i);let D=Math.floor(b/s);for(let e=0;e<D;e++){_.lerpVectors(v,y,(e+1)/D),g.subVectors(_,n.position),n.position.copy(_),x+=s,b-=s;for(let e=1;e<=10;e++){let t=c[e],n=l[e];t.sub(g),n.sub(g),h.subVectors(t,n).multiplyScalar(.955),n.copy(t),t.add(h),t.y-=9.81*s*s,t.x+=s*s*(-t.x*39+r*.37*Math.sin(6*x-e*.48)),t.z+=s*s*(-t.z*16+5.4*w.run+r*C*1.52+(w.dodge>0?10:0))}for(let e=0;e<6;e++)for(let e=1;e<=10;e++){let t=c[e],n=c[e-1];h.subVectors(t,n),h.multiplyScalar((1-o/Math.max(1e-4,h.length()))*(e===1?1:.5)),t.sub(h),e>1&&n.add(h);let i=Math.min(.248,r*_.x+.015*e);t.x=r*Math.max(t.x*r,i-r*_.x)}}for(let e=0;e<=10;e++){let t=e/10;d.subVectors(c[Math.min(10,e+1)],c[Math.max(0,e-1)]).normalize();let n=t*(.36*Math.sin(4.1*x-4.9*t+r)*(.21+w.run)-C*.115);f.setFromAxisAngle(u,n),p[e].setFromUnitVectors(u,d).multiply(f)}for(let{pos:e,rest:t,distances:n,g:r}of m){for(let r=0;r<e.count;r++){let i=r*3,a=n[r],s=Math.floor(a),l=a-s;f.slerpQuaternions(p[s],p[s+1],l),d.set(t[i],t[i+1]+a*o,t[i+2]).applyQuaternion(f),h.lerpVectors(c[s],c[s+1],l).add(d),e.setXYZ(r,h.x,h.y,h.z)}e.needsUpdate=!0,r.computeVertexNormals()}}return w.reset=()=>{b=x=C=0,S=null,c.forEach((e,t)=>l[t].copy(e.set(0,-t*o,0)))},w}var Rg=.47,zg=2*Math.PI;function Bg(e,t=!1){let n=Math.sqrt(Math.min(1,e/.14));if(!t)return(5.4+6.45*e)*n;let r=zg*(.84+.26*e)/(22/30)*n;return P.lerp(zg*4.7*e/pp,r,P.smoothstep(e,.395,.844))}function Vg(e,t,n,r,i){let a=t>0?Math.min(n,r/(4.7*t)):0;e.run=P.damp(e.run,a,16,t),e.run<5e-4&&(e.run=0);let o=e.stride;e.stride+=t*Bg(e.run,i);let s=Math.floor(e.stride/Math.PI);return a>.08&&e.dodge<=0&&s!==Math.floor(o/Math.PI)?s%2?-1:1:0}function Hg(e,t,n,r){let i=((e/zg+(t<0?.5:0))%1+1)%1,a=Bg(n),o=a>0?4.7*n*zg/a:0,s=Math.min(.57,.56/Math.max(.01,o)),c=o*s*.5,l=P.clamp((i-s)/(1-s),0,1),u=Math.sin(l*Math.PI),d=c*(.15+.16*n)*Math.sin(l*zg),f=i<s?c*(2*i/s-1):c*Math.cos(l*Math.PI)+d,p=.164*u**1.5*n,m=p+(r?P.clamp(r.x*t*.091+r.y*(.019+f),-.19,.19):0)*(1-.63*u),h=-(.93*u*(1-l)*n+Math.atan(r?.y??0)*(1-u)),g=Math.atan(r?.x??0)*(1-u),_=.807-m,v=Math.hypot(_,f),y=P.smoothstep(n,0,.53)*Math.sqrt(Math.max(0,.419**2-v**2/4));return{z:f,y:m,kneeZ:f*.5-y*_/v,kneeY:.073+m+_*.5-y*f/v,pitch:h,roll:g,clearance:p}}var Ug=.444;function Wg(e){let t=.224*e,n=.105*e,r=.807-Ug*e-n,i=Math.hypot(r,t),a=Math.sqrt(Math.max(0,.404**2-i**2/4));return{z:t,y:n,pitch:-1.19*e,kneeZ:t*.5-a*r/i,kneeY:.073+n+r*.5-a*t/i}}function Gg(e,t,n){let r=new Ht;r.position.y=1.01,e.add(r);for(let e of[`Bodice`,`Right`,`Left`])r.attach(t[e]);let i=new Ht;i.position.y=.52,r.add(i);let a=e.getObjectByName(`Portrait`);i.attach(a);let o=dp(a);i.attach(t.Waves),Yo(t.Waves);let s=new qt().makeRotationX(.052);s.setPosition(0,.503,0),s.multiply(t.Waves.matrix);let c=Ig(t.Left,-1),l=Ig(t.Right,1),u=t.Right.children.find(e=>e.isBone).children[0],d=ud(e,t.Right,u,u.children[0]),f=$a(e,u.children[0],t.Left.children.find(e=>e.isBone).children[0].children[0],n,!1),p=Lg(e,t.Left,e.getObjectByName(`Streamer-1`),-1),m=Lg(e,t.Right,e.getObjectByName(`Streamer1`),1),h=[-1,1].map(t=>({s:t,leg:e.getObjectByName(`Leg`+t),thigh:e.getObjectByName(`Thigh`+t)})),g=new qt,_=new qt().makeTranslation(0,-1.01,0),v=0;function y(e,n,a,u,y){d.clear();let{stride:b,run:x}=a,S=-Math.cos(b+.53)*x,C=(.5-.5*Math.cos(2*b-1.21))*.042*x,w=a.dodge>0?Math.sin(Math.PI*a.dodge/.24):0;v=P.damp(v,Math.min(1,a.attack*6),a.attack>0?28:13,e);let T=.0045*Math.sin(n*2.18)*(1-x),E=.063*Math.sin(n*1.22)+.028*Math.sin(n*2.51);r.position.y=1.01+C-.041*w,r.position.x=.019*S,r.rotation.set(-x*.113-w*.167,-.134*S+.181*v,-.031*S-.042*w),r.position.y-=a.kneel*Ug,r.rotation.x+=a.recoil*.25-a.kneel*.61,r.rotation.z-=a.side*a.recoil*.18,t.Bodice.rotation.y=E*.24,t.Bodice.scale.y=1+T,i.position.y=Rg*(1+T),i.rotation.set(.052+.017*Math.cos(n*1.41)+.066*x+.022*v,E,.016*Math.sin(n*1.66)-S*.018),y&&(i.rotation.x-=y.nod,r.rotation.x-=y.lean*.042),i.rotation.x+=a.recoil*.18-a.kneel*.33,t.Waves.rotation.set(-x*.013+.006*Math.cos(n*2.7),0,.017*S),c(n,x,S,v),l(n,x,S,v);for(let e of[-1,1]){let n=e<0?t.Left:t.Right;n.rotation.x+=a.kneel*.72,n.rotation.z+=e*a.kneel*.135}if(a.spell?.display&&(d.apply(a.spell),i.rotateX(-.153*a.spell.amount),i.rotateY(-.151*a.spell.amount)),a.reach){let{amount:e,lean:n,glance:o}=a.reach;r.rotateX(-n),r.rotateY(-.115*e),i.rotateX(-o),i.rotateY(-.122*e),t.Left.rotateX(.67*n),d.apply(a.reach)}o.move(e),i.updateMatrix(),t.Waves.updateMatrix(),qo.value.multiplyMatrices(i.matrix,t.Waves.matrix).invert().multiply(s),r.updateMatrix(),t.Bodice.updateMatrix(),Ko.value.copy(i.matrix).invert().multiply(t.Bodice.matrix),g.multiplyMatrices(r.matrix,t.Bodice.matrix).multiply(_),f(n,a,v),p(e,a),m(e,a);for(let{s:e,leg:n,thigh:r}of h){let i=t[`Boot`+e],o=a.kneel?Wg(a.kneel):Hg(b,e,x,a.grade),s=.88-a.kneel*Ug;i.position.set(.091*e,.073+o.y,.019+o.z),i.rotation.set(o.pitch,0,o.roll??0),n.position.copy(i.position),n.rotation.x=Math.atan2(o.kneeZ-o.z,o.kneeY-i.position.y),n.scale.y=Math.hypot(o.kneeZ-o.z,o.kneeY-i.position.y)/.404,r.position.set(.091*e,o.kneeY,.019+o.kneeZ),r.rotation.x=Math.atan2(-o.kneeZ,s-o.kneeY),r.scale.y=Math.hypot(o.kneeZ,s-o.kneeY)/.413}}return y.waist=g,y.reset=()=>{o.reset(),p.reset(),m.reset(),v=0},y}var Kg=[[1.63,9.43,3.32],[-1.42,-.33,3.57],[1.51,-10.59,3.12]],qg=14.53,{sin:Jg,cos:Yg,hypot:Xg,abs:Zg,min:Qg,max:$g}=Math,e_=P.smoothstep;function t_(e,t){let n=Jg(e*.82+t*.37)+.33*Jg(t*1.62-.82*e),r=Zg(Jg(t*1.06-e*.57+n)+.27*Yg(2.4*e+t*.74)),i=.5+.5*Jg(e*1.71+t*2.15+.62*n),a=.18*Jg(e*6.37+t*3.1)+.14*Jg(t*5.7-e*4.71),o=e_(r,.025,.32),s=1/0;for(let[n,r,i]of Kg)s=Qg(s,Xg(e-n,t-r)-i);let c=e_(s,.76,2.1)*$g(.06,(.96+.46*n+.48*i+a)*(.44+.56*o)),l=e_(Zg(t),17.6,20.86),u=e_(Zg(e),11.5,12.76),d=1.67-.29*Yg(t*Math.PI/6),f=qg-c,p=f+(qg-d+.12*a-f)*u;return[p+(14.12-.14*o-p)*l,(.52+.37*o+.22*i+.25*a)*(1-.33*u)]}function n_(e){let t=[],n=[],r=[],i=[],a=e?.5:.25,o=40/a,s=48/a,c=Kg.map(([e,t,n])=>({x:e,z:t,r:n,left:(20+Math.round(e*2)/2-4.5)/a,top:(24+Math.round(t*2)/2-4.5)/a})),l=9/a,u=new Int32Array((o+1)*(s+1)),d=(e,t)=>t*(o+1)+e,f=(e,n,a=!1)=>{let[o,s]=a?[15.46,1]:t_(e,n);return t.push(e,o,n),r.push(e/3.3+.041*o,n/3.3+.16*o),i.push(s*.93,s,s*.96),t.length/3-1};for(let e=0;e<=s;e++)for(let t=0;t<=o;t++)c.some(n=>t>n.left&&t<n.left+l&&e>n.top&&e<n.top+l)||(u[d(t,e)]=f(-20+t*a,-24+e*a));for(let e=0;e<s;e++)for(let t=0;t<o;t++){if(c.some(n=>t>=n.left&&t<n.left+l&&e>=n.top&&e<n.top+l))continue;let r=d(t,e),i=d(t,e+1);n.push(u[r],u[r+1],u[i],u[i],u[r+1],u[i+1])}for(let{left:r,top:i,x:a,z:o,r:s}of c){let c=[];for(let e=0;e<l;e++)c.push(u[d(r+e,i)]);for(let e=0;e<l;e++)c.push(u[d(r+l,i+e)]);for(let e=0;e<l;e++)c.push(u[d(r+l-e,i+l)]);for(let e=0;e<l;e++)c.push(u[d(r,i+l-e)]);let p=e?4:8,m=c;for(let e=1;e<=p+1;e++){let r=c.map(n=>{let r=t[n*3]-a,i=t[n*3+2]-o,c=1+(s/Xg(r,i)-1)*Qg(1,e/p);return f(a+r*c,o+i*c,e>p)});for(let e=0;e<c.length;e++){let t=(e+1)%c.length;n.push(r[e],m[e],m[t],r[e],m[t],r[t])}m=r}}let p=new oe;return p.setAttribute(`position`,new M(t,3)),p.setAttribute(`color`,new M(i,3)),p.setAttribute(`uv`,new M(r,2)),p.setIndex(n),p.computeVertexNormals(),p}var r_=e=>`
  uniform float vent;
  uniform bool court,canopy,archive,baths,opera,belfry;
  uniform highp sampler2DShadow sunDepth;
  uniform mat4 worldRay,sunMatrix;
  uniform vec3 eye,sunDir;
  vec3 mist(float z,float seed){
    vec4 world=worldRay*vec4(st*2.-1.,-1.,1.);
    vec3 ray=world.xyz/world.w-eye;
    float span=min(24.,z);
    vec3 start=(sunMatrix*vec4(eye,1.)).xyz;
    vec3 stepRay=(sunMatrix*vec4(ray*span/limits.x,0.)).xyz/${e}.;
    float lit=0.;
    float haze=0.;
    vec2 opening=eye.xz+(17.82-eye.y)*sunDir.xz/sunDir.y+vec2(5.32,6.);
    if(opera)opening=eye.xz+(18.51-eye.y)*sunDir.xz/sunDir.y-vec2(6.55,-5.54);
    vec2 path=(ray.xz-ray.y*sunDir.xz/sunDir.y)*span/(limits.x*${e}.);
    if(archive){
      // Project each depth sample onto the plane of the rose. Its
      // actual stone tracery occludes the dust through sunDepth.
      opening=eye.xy+(-19.41-eye.z)*sunDir.xy/sunDir.z-vec2(0.,12.52);
      path=(ray.xy-ray.z*sunDir.xy/sunDir.z)*span/(limits.x*${e}.);
    }
    bool outside=!court&&!archive&&!opera&&!belfry&&!baths&&!canopy;
    // Backlit pollen between the inn and the bell. Integrate only
    // sunlit air along the view ray, up to the nearest opaque surface.
    vec3 centre=vec3(.2,3.14,32.87);
    float village=outside?1.-smoothstep(15.,29.,distance(eye,centre)):0.;
    vec3 scale=vec3(.16,.27,.198);
    vec3 startDust=(eye-centre)*scale;
    vec3 stepDust=ray*scale*span/(${e}.*limits.x);
    for(int i=0;i<${e};i++){
      vec3 uvz=start+stepRay*(float(i)+seed);
      if(all(lessThan(abs(uvz.xy-.5),vec2(.5)))){
        float visible=texture(sunDepth,uvz);
        lit+=visible;
        if(village>0.){
          vec3 r=startDust+stepDust*(float(i)+seed);
          haze+=visible*(1.-smoothstep(.0,1.,dot(r,r)));
        }
        if(archive){
          vec2 q=opening+path*(float(i)+seed);
          float disc=1.-smoothstep(5.48,6.42,length(q));
          float slit=1.-smoothstep(.2,2.4,abs(q.x+2.35-.31*q.y));
          float room=smoothstep(-19.41,-18.,eye.z+ray.z*(float(i)+seed)*span/(${e}.*limits.x));
          haze+=visible*disc*room*(.21+.79*slit);
        }
        if(opera){
          // Trace the ray back to the oculus. The dusty side panes
          // admit a softer light than the clear strip over the pit.
          vec2 q=opening+path*(float(i)+seed);
          float band=1.-smoothstep(5.45,8.63,length(q));
          float slit=1.-smoothstep(.41,2.38,abs(q.x-1.83));
          float grille=smoothstep(.03,.24,abs(fract(q.x/1.22+.5)-.5));
          haze+=visible*band*(.24+.76*slit)*(.42+.58*grille);
        }
        if(canopy){
          vec2 q=opening+path*(float(i)+seed);
          vec2 f=abs(q)*vec2(1.,.77);
          float band=1.-smoothstep(1.16,2.47,max(f.x,f.y));
          // The three rows of glazing lift together. Their bars leave
          // the shaft with the door, clearing the dust below it.
          float bars=smoothstep(.04,.26,abs(fract(q.x/1.49)-.5));
          haze+=visible*band*mix(.36+.64*bars,1.56,vent);
        }
      }
    }
    float forward=pow(max(0.,dot(normalize(ray),sunDir)),3.);
    float scatter=.00062+.0029*forward;
    if(outside)return span/${e}.*(lit*scatter*.36+
      haze*village*(.00041+.00168*forward)*vec3(1.,.85,.57));
    if(court)scatter*=.164;
    if(archive)return span/${e}.*(lit*.000081+haze*(.00143+.00052*forward)*vec3(1.,.84,.61));
    if(opera)return span/${e}.*(lit*.000089+haze*(.00143+.0021*forward)*vec3(1.,.844,.621));
    if(belfry)scatter*=.163;
    if(baths){
      vec2 v=ray.xz-ray.y*sunDir.xz/sunDir.y;
      vec2 a=eye.xz+(${qg}-eye.y)*sunDir.xz/sunDir.y;
      float k=span/limits.x;
      float dust=0.;
      for(int j=0;j<${Kg.length};j++){
        vec3 hole=${Kg.map((e,t)=>`j==`+t+`?vec3(`+e.join(`,`)+`):`).join(``)}vec3(0.);
        float radius=hole.z*.93;
        vec2 q=hole.xy-a;
        float vv=max(.000001,dot(v,v));
        float t=dot(v,q)/vv;
        float d=length(q-v*t);
        // Clip the view ray against each projected skylight. Partial
        // chords fade smoothly when the camera enters the column.
        float w=sqrt(max(0.,(radius*radius-d*d)/vv));
        float lengthLit=max(0.,min(k,t+w)-max(0.,t-w));
        float thin=cos(17.*d+float(j))*.059+cos(6.*d)*.088;
        thin+=.071*cos(d*9.2+float(j)*14.)+.036*cos(d*22.-float(j)*3.);
        dust+=lengthLit*limits.x*(.36+.64*(1.-smoothstep(.8,radius,d))+thin);
      }
      return (.000029*span+.00098*dust)*vec3(.86,.945,1.09);
    }
    if(canopy){
      return span/${e}.*(lit*.000115+haze*(.0034+.0046*forward)*vec3(1.,.95,.76));
    }
    return vec3((lit/${e}.)*span*scatter);
  }
`,i_=(e,t)=>`
  varying vec2 st;
  uniform sampler2D depth,color;
  uniform vec2 pixel,limits,frustum;
  ${e?r_(8):``}
  vec3 surface(vec2 uv){
    float d=texture2D(depth,uv).r;
    float z=limits.x*limits.y/mix(limits.y,limits.x,d);
    return vec3((uv*2.-1.)*frustum,-1.)*z;
  }
  vec3 tangentAt(vec3 p,vec2 uv,vec2 axis){
    vec3 a=p-surface(uv-axis),b=surface(uv+axis)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }
  vec3 visibility(vec2 uv,vec3 p,float seed){
    float z=-p.z;
    if(z>43.)return vec3(1.);
    vec3 dx=tangentAt(p,uv,vec2(pixel.x,0.));
    vec3 dy=tangentAt(p,uv,vec2(0.,pixel.y));
    vec3 n=normalize(cross(dx,dy));
    float metres=2.*frustum.y*z*pixel.y;
    float reach=min(1.45,.17*z);
    vec2 dir=vec2(cos(seed*6.283),sin(seed*6.283));
    vec3 loss=vec3(0.);
    // The tight inner spiral finds seams and folds. The outer turns pick up
    // colour from nearby paving, foliage and walls, in linear light.
    for(int i=0;i<${t};i++){
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      float f=(float(i)+seed)/${t}.;
      vec2 q=uv+pixel*floor(.5+dir*(2.+f*f*reach/metres));
      if(any(greaterThan(abs(q-.5),vec2(.5))))continue;
      vec3 v=surface(q)-p;
      float d2=dot(v,v);
      float angle=max(0.,(dot(n,v)-.0007-.11*metres)*inversesqrt(max(d2,1.e-8))-.049);
      float w=angle*(1.-smoothstep(.0,reach*reach,d2));
      vec3 light=texture2D(color,q).rgb;
      loss+=w*(1.-.7*light/(light+.56));
    }
    float strength=mix(1.65,3.38,smoothstep(.7,3.6,z))*(1.-smoothstep(23.,43.,z));
    return exp(-loss*(strength/${t}.));
  }
  void main(){
    vec2 uv=(floor(st/pixel)+.5)*pixel;
    vec3 p=surface(uv);
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec3 transmitted=visibility(uv,p,seed);
    // On touch, share one small buffer between contact and atmospheric
    // light. The two spectral endpoints preserve warm and cool shafts.
    ${e?`gl_FragColor=vec4(dot(transmitted,vec3(.2126,.7152,.0722)),mist(-p.z,seed).rb,-p.z);`:`gl_FragColor=vec4(transmitted,-p.z);`}
  }`,a_=`
  varying vec2 st;
  uniform sampler2D color;
  uniform vec2 pixel;
  vec3 bright(vec2 offset){
    vec3 c=texture2D(color,st+offset*pixel).rgb;
    float peak=max(c.r,max(c.g,c.b));
    return c*(clamp(peak-.94,0.,6.)/max(.94,peak));
  }
  void main(){
    vec3 glow=bright(vec2(-1.,-1.))+bright(vec2(1.,-1.))
             +bright(vec2(-1.,1.))+bright(vec2(1.,1.));
    gl_FragColor=vec4(.25*glow,1.);
  }`,o_=`
  uniform sampler2D irradiance,highlights;
  uniform vec2 cell;
  #ifdef HANDHELD
  vec3 lightAt(float z){
    // Bilinear reconstruction with a depth test per tap. Let a strand
    // thinner than the grid keep its own light, not the distant sky's.
    vec2 grid=st/cell-.5;
    vec2 corner=floor(grid)+.5;
    vec2 f=fract(grid);
    vec3 sum=vec3(.025,0.,0.);
    float weight=.025;
    for(int y=0;y<2;y++)for(int x=0;x<2;x++){
      vec2 offset=vec2(float(x),float(y));
      vec4 tap=texture2D(irradiance,cell*(corner+offset));
      vec2 b=mix(1.-f,f,offset);
      float dz=(tap.a-z)/(.015+z*.019);
      float w=b.x*b.y/(1.+dz*dz);
      sum+=tap.rgb*w;
      weight+=w;
    }
    return sum/weight;
  }
  #else
  vec3 shade(float z){
    if(z>43.)return vec3(1.);
    vec2 centre=floor(st/cell)+.5;
    vec3 sum=vec3(0.);
    float weight=0.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 tap=centre+vec2(float(x),float(y));
      vec4 s=texture2D(irradiance,cell*tap);
      vec2 delta=tap-st/cell;
      float dz=(s.a-z)/(.006+z*.007);
      float w=exp2(-dot(delta,delta)-dz*dz);
      sum+=w*s.rgb;
      weight+=w;
    }
    // A subpixel strand may have no corresponding half-resolution sample.
    return (sum+.015)/(weight+.015);
  }
  #endif
  vec3 glow(){
    return .048*textureLod(highlights,st,.65).rgb
          +.045*textureLod(highlights,st,1.7).rgb
          +.042*textureLod(highlights,st,2.8).rgb
          +.035*textureLod(highlights,st,3.9).rgb;
  }`;function s_(e,t,n,r,i,a=!1){let o={type:Tt,depthBuffer:!1},s=new At(1,1,{...o,minFilter:Fe,magFilter:Fe}),c=new At(1,1,{...o,minFilter:ut,generateMipmaps:!0}),{color:l,pixel:u}=i,d={value:new Wt},f=r.material;function p(e,t){return new _e({vertexShader:f.vertexShader,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}let m=p(i_(a,a?10:16),{...i,frustum:d}),h=p(a_,{color:l,pixel:u});return i.irradiance={value:s.texture},i.highlights={value:c.texture},i.cell={value:new Wt},(o,l)=>{let u=l.projectionMatrixInverse.elements;d.value.set(u[0],u[5]);let p=a?3:2;s.setSize(Math.ceil(o.x/p),Math.ceil(o.y/p)),i.cell.value.set(1/s.width,1/s.height),r.material=m,e.setRenderTarget(s),e.render(t,n),c.setSize(Math.ceil(o.x/4),Math.ceil(o.y/4)),r.material=h,e.setRenderTarget(c),e.render(t,n),r.material=f}}function c_(e,t){let n=new Wt,r=e.extensions.has(`EXT_color_buffer_float`)?Tt:yt,i=e.getContext(),a=r===Tt,o=t&&a&&i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES)?.some(e=>e>=2),s=!t&&a,c=s||o,l,u=!1,d=new le,f=new Te(-1,1,1,-1,0,1),p={vent:{value:0},court:{value:!1},belfry:{value:!1},opera:{value:!1},baths:{value:!1},archive:{value:!1},canopy:{value:!1},sunDepth:{value:null},worldRay:{value:new qt},sunMatrix:{value:new qt},eye:{value:new N},radiance:{value:new $t},sunDir:{value:new N},color:{value:null},depth:{value:null},pixel:{value:new Wt},limits:{value:new Wt},focus:{value:1},nearFocus:{value:0},aperture:{value:0}},m=new _e({defines:s?{SHAFTS:1}:o?{HANDHELD:1}:{},uniforms:p,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D color,depth;
      uniform float focus,aperture,nearFocus;
      uniform vec2 pixel,limits;
      #if defined(SHAFTS) || defined(HANDHELD)
        uniform vec3 radiance;
        ${o_}
      #endif
      #ifdef SHAFTS
        ${r_(16)}
      #endif
      float distanceAt(vec2 uv){
        float z=texture2D(depth,uv).r;
        return limits.x*limits.y/mix(limits.y,limits.x,z);
      }
      void main(){
        float z=distanceAt(st);
        // Keep the listener soft without pulling their hair into the speaker.
        float foreground=nearFocus*(1.-smoothstep(.41,.78,z/focus));
        float radius=aperture*max(foreground,smoothstep(.22,2.4,z-focus));
        vec4 center=texture2D(color,st);
        vec3 sum=center.rgb;
        float weight=1.;
        if(radius>.25){
          vec2 dir=vec2(1.,0.);
          for(int i=0;i<24;i++){
            dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
            vec2 sampleUV=st+pixel*dir*radius*sqrt((float(i)+.5)/24.);
            float sampleDepth=distanceAt(sampleUV);
            float w=z<focus?1.-smoothstep(.72,.93,sampleDepth/focus)
                            :smoothstep(focus+.14,focus+.9,sampleDepth);
            // Transparent hair leaves the far depth intact. Keep dark locks
            // out of the sky blur and let fine wisps retain their coverage.
            vec4 tap=texture2D(color,sampleUV);
            if(z>focus)w*=smoothstep(.74,1.,tap.a);
            sum+=tap.rgb*w;
            weight+=w;
          }
        }
        vec3 result=sum/weight;
        // Only reconstruct strands over a defocused background. A listener
        // in front of the focal plane should still go soft in conversation.
        if(z>focus && radius>.25 && center.a<1.){
          // A one-pixel footprint softens the subpixel wisps without
          // pulling them into the much larger background blur.
          vec2 off=pixel*.78;
          vec3 edge=texture2D(color,st+vec2(off.x,0.)).rgb
                   +texture2D(color,st-vec2(off.x,0.)).rgb
                   +texture2D(color,st+vec2(0.,off.y)).rgb
                   +texture2D(color,st-vec2(0.,off.y)).rgb;
          result=mix(.48*center.rgb+.13*edge,result,smoothstep(.59,1.,center.a));
        }
        #ifdef HANDHELD
          vec3 local=lightAt(z);
          result*=mix(local.x,1.,.86*smoothstep(.25,4.,radius));
          result+=radiance*vec3(local.y,mix(local.y,local.z,.4),local.z)+glow();
          result*=1.048-.29*dot(st-.5,st-.5);
        #endif
        #ifdef SHAFTS
          float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
          result*=mix(shade(z),vec3(1.),.86*smoothstep(.25,4.,radius));
          result+=radiance*mist(z,seed)+glow();
          result*=1.048-.29*dot(st-.5,st-.5);
        #endif
        gl_FragColor=vec4(result,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new F(new xe(2,2),m);d.add(h);let g=c&&s_(e,d,f,h,p,o);function _(e,t){e.updateMatrixWorld(),t.updateMatrixWorld();let n=new at().setFromProjectionMatrix(new qt().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),r=new Ht;return e.traverseVisible(e=>{e.isMesh&&!e.children.length&&t.layers.test(e.layers)&&(!e.frustumCulled||e.intersectsFrustum(n))&&r.children.push(e)}),r}async function v(t,n,r){let a=_(t,n),o=new Ht,s=e.getRenderTarget();try{e.setRenderTarget(r);for(let r=0;r<a.children.length;r+=64){if(i.isContextLost())throw Error(`Graphics context lost while linking the opening view`);o.children=a.children.slice(r,r+64),e.compile(o,n,t),i.flush(),await new Promise(e=>requestAnimationFrame(e))}u=!0}finally{e.setRenderTarget(s)}}return(i,a,s,m,h,y=!1,b=!1)=>{if(s>=.62&&!c){if(b)return v(i,a,null);l&&(l.dispose(),l=null,p.color.value=p.depth.value=null),e.render(i,a)}else{if(e.getDrawingBufferSize(n),l||=new At(n.x,n.y,{depthTexture:new ce(n.x,n.y),type:r,samples:o?2:t?0:Math.min(2,e.capabilities.maxSamples)}),l.setSize(n.x,n.y),b)return v(i,a,l);p.limits.value.set(a.near,a.far),p.pixel.value.set(1/n.x,1/n.y),p.focus.value=Math.max(.001,m),p.nearFocus.value=+!!y,p.aperture.value=(y?1.35:1)*Math.min(11,n.y*.011)*P.smoothstep(.62-s,0,.41),p.color.value=l.texture,p.depth.value=l.depthTexture,e.setRenderTarget(l),!u&&e.extensions.has(`KHR_parallel_shader_compile`)&&(e.compile(_(i,a),a,i),u=!0),e.render(i,a),c&&(p.court.value=!!i.userData.court,p.belfry.value=!!i.userData.belfry,p.opera.value=!!i.userData.opera,p.baths.value=!!i.userData.baths,p.archive.value=!!i.userData.archive,p.canopy.value=!!i.userData.canopy,p.vent.value=i.userData.vent||0,p.worldRay.value.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),p.sunDepth.value=h.shadow.map.depthTexture,p.sunMatrix.value.copy(h.shadow.matrix),p.eye.value.copy(a.position),p.sunDir.value.copy(h.position).sub(h.target.position).normalize(),p.radiance.value.copy(h.color).multiplyScalar(h.intensity/Math.max(1,a.zoom)),g(n,a)),e.setRenderTarget(null),e.render(d,f)}}}var l_=[2.64,2.85,2.92,2.8,3.2,3.96,1.83],u_=2*Math.PI,d_=`#25565c`,f_=`#b39464`,p_=`#ead19b`,m_=`#432a1c`,h_,g_=-1;function __(){h_||(h_=new Image,h_.src=new URL(new URL(`vesper-CyccGUDM.webp`,import.meta.url).href,``+import.meta.url).href)}function v_(e,t,n,r,i,a,o=1){e.beginPath(),e.arc(t,n,r,0,u_),e.fillStyle=i,e.fill(),a&&(e.lineWidth=o,e.strokeStyle=a,e.stroke())}function y_(e,t,n,r){let i=(t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)},a=(t,n,r)=>{e.beginPath();for(let[n,r]of t)e.lineTo(n,r);e.lineWidth=n,e.strokeStyle=r,e.stroke()},o=([t,n])=>{v_(e,t,n,2.1,m_,p_,.38);let r=[];for(let e=0;e<17;e++)r.push([t+.12*e*Math.cos(.54*e),n+.12*e*Math.sin(.54*e)]);a(r,.51,p_)},s=(e,t)=>{i(-e/2-.4,-t/2-.4,e+.8,t+.8,p_),i(-e/2,-t/2,e,t,d_),i(-e/2+.63,-t/2+.63,e-1.26,t-1.26,`#39747a`)},c=[-1,1];switch(t){case 0:i(-19,-24,38,48,`#858255`),i(-4.5,-24,9,48,p_);for(let e of[-14,0,14])i(-19,e-3,38,6,p_);for(let[e,t]of kd.runs)for(let n of c)i(n*kd.x-kd.width/2,e,kd.width,t-e,d_);v_(e,0,0,kd.outer,d_,m_,.3),v_(e,0,0,kd.inner,p_);break;case 1:if(i(-18.5,-21.6,37,43.2,f_),s(15.64,32.56),n){i(-8,-18,16,36,`#10272791`);for(let e of c)i(13*e-4,-21,8,42,p_),i(-9,19.7*e-1.3,18,2.6,p_)}else{for(let t of c)for(let n=0;n<15;n++){let r=16-n*2.28;v_(e,t*(5.93+1.33*Math.sin(.411*r)),r,1.67,`#80804c`)}for(let[e,t]of[[3.21,5.04],[-2.73,.08]])i(e-1.68,t-1.21,3.36,2.42,p_)}break;case 2:i(-16,-18,32,38,f_),i(-7,-27,14,10,p_),i(-4,-18,8,38,p_),n&&(i(-16,-27,32,47,`#130d1b75`),i(-6.84,16.34,13.68,3.98,p_));break;case 3:{i(-18.5,-22.5,37,45,f_),s(15.7,26.6),n&&i(-18.5,-22.5,37,45,`#29170c88`);let e=[];for(let t of[0,1])for(let n=0;n<=16;n++){let[r,,i]=Yd(t,t?1-n/16:n/16);e.push([r,i])}a(e,4,m_),a(e,2.92,p_);break}case 4:e.beginPath(),e.arc(0,-4,15.59,Math.PI,u_),e.lineTo(15.59,20),e.lineTo(-15.59,20),e.fillStyle=f_,e.fill(),i(-5.4,-6.4,10.8,18.8,d_),n&&i(-16,-21,32,42,`#110e0d70`),e.beginPath(),e.arc(0,-4,15.59,Math.PI,u_),e.strokeStyle=p_,e.lineWidth=2.7,e.stroke();for(let e of c){i(e*11.83-1.11,-4,2.22,10,p_);for(let t=0;t<7;t++)i(e*11.83-1.11,-3.6+t*1.41,2.22,.42,m_)}if(!n)for(let[e,t]of uc)i(e-1.4,t-.63,2.8,1.26,p_);break;case 5:for(let[e,t,n,r]of Hs)i(e,n,t-e,r-n,p_);i(-4.52,-6,9.04,16,`#547979`);for(let e=0;e<8;e++)i(-10,-2.16-e*1.14,4.35,.37,m_)}if(!n)for(let[t,n,i]of r)v_(e,t,n,i,`#63442f`);t===1&&Oc.forEach(o),t===2&&o(Of)}function b_(e,t,n){let r=(t.x-e.x)*n,i=(t.z-e.z)*n,a=Math.hypot(r,i);return a>83?[83*r/a,83*i/a,!0]:[r,i,!1]}function x_(e,t,n,r,i,a,o,s,c,l){if(e-g_<.075)return;g_=e;let u=document.querySelector(`#journal canvas`)?.getContext(`2d`);if(!u)return;let d=s===6,f=l_[s],p=t.position;u.setTransform(1,0,0,1,108,108),v_(u,0,0,108,`#180f0b`),v_(u,0,0,96,d_,`#d7ad66`,2),u.save(),u.beginPath(),u.arc(0,0,95,0,u_),u.clip(),u.rotate(n);let m=d?p.x:0,h=d?p.z:0;u.save(),u.scale(f,f),u.translate(-m,-h),d?(h_||__(),h_.naturalWidth&&u.drawImage(h_,-88,-88,176,176)):y_(u,s,c,a.blocks),u.restore();for(let e of i){let{x:t,z:n}=e.model.position;v_(u,(t-m)*f,(n-h)*f,e.boss?6.6:3.8,e.ice?`#a2dafe`:`#f23836`,`#401619`,2)}for(let e of r){if(!e.root.visible||!d&&!c&&![`gondola`,`stairs`,`lit`,`gate`].includes(e.type)&&(o!==`scout`||e.type!==`feather`))continue;let{x:t,z:n}=e.root.position;u.save(),u.translate((t-m)*f,(n-h)*f),u.rotate(Math.PI/4);let r=d?3:5.7;u.fillStyle=m_,u.fillRect(-r-2,-r-2,2*r+4,2*r+4),u.fillStyle=e.type===`lit`||e.type===`person`?`#ffde5b`:`#61fdff`,u.fillRect(-r,-r,2*r,2*r),u.restore()}if(d&&l){let[e,t,n]=b_(p,l.position,f);Math.hypot(e,t)>13&&(v_(u,e,t,9.8,`#ffb12656`,m_,4.5),v_(u,e,t,9.8,`transparent`,`#ffe78e`,2.4),n&&v_(u,e,t,4.2,`#ffcd44`,m_,1.6))}d||u.translate(p.x*f,p.z*f),u.rotate(-n),u.beginPath(),u.moveTo(0,-11),u.lineTo(8,8.4),u.lineTo(0,5.1),u.lineTo(-8,8.4),u.closePath(),u.strokeStyle=`#112024`,u.lineWidth=4.8,u.lineJoin=`round`,u.stroke(),u.fillStyle=`#edffff`,u.fill(),u.restore();for(let e=0;e<48;e++)u.rotate(Math.PI/24),u.fillStyle=`#ebcc87`,u.fillRect(-1,-106,2,e%6?4:9)}var S_={bolt:`M30 2 11 25h11l-5 18 20-26H26Z`,frost:`M24 3V45 M6 13 42 35 M6 35 42 13 M18 8l6 6 6-6 M18 40l6-6 6 6 M8 21l8-2-2-8 M40 21l-8-2 2-8 M8 27l8 2-2 8 M40 27l-8 2 2 8`,heal:`M24 41C17 35 5 26 5 16 5 5 19 3 24 14 30 3 43 5 43 16 43 26 30 35 24 41 M24 17v14 M17 24h14`,dash:`M4 28 26 4 22 17 42 11 18 43 22 27Z M4 37l10-4 M4 18l9-4`};function C_(){let e=t();if(e.endsWith(`D2`)){let e=new Image;e.fetchPriority=`low`,e.src=new URL(new URL(`journal-2-binding-DOa50sOT.svg`,import.meta.url).href,``+import.meta.url).href,e.hidden=!0,e.alt=``,document.body.append(e),e.decode().catch(()=>{})}if(e.startsWith(`C3`)){let e=document.getElementById(`journal`);e.title=`Journal and district map (J)`,e.setAttribute(`aria-label`,`Journal`),e.innerHTML=`<canvas aria-hidden="true" width="216" height="216"></canvas><span>Journal <kbd>J</kbd></span>`}for(let[e,t]of Object.entries(S_)){let n=document.getElementById(e);n.setAttribute(`aria-label`,e),n.title=n.textContent,n.firstChild.remove(),n.insertAdjacentHTML(`afterbegin`,`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="`+t+`" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`)}}var w_={heal:`R`,frost:`F`,dash:`⇧`};function T_(e,t,n,r){let i=n>0;if(document.body.dataset.hud===`C3`){let t=i?Math.ceil(64*n/r):0;e.dataset.recovering!==String(t)&&(i?(e.dataset.recovering=t,e.style.setProperty(`--spent`,t*360/64+`deg`)):e.hasAttribute(`data-recovering`)&&(delete e.dataset.recovering,e.style.removeProperty(`--spent`)))}else e.style.opacity=i?.59:1;if(t===`bolt`)return;let a=e.querySelector(`kbd`),o=i?String(Math.ceil(n)):w_[t];a.textContent!==o&&(a.textContent=o)}function E_(e,t){let n=e.querySelector(`p`);if(t===`home`){let[e,t]=n.textContent.split(`

`),r=document.createElement(`b`);r.textContent=t,n.replaceChildren(e,r)}else if([`spells`,`missions`,`relics`].includes(t)){let e=n.textContent.split(`
`);n.replaceChildren();for(let[r,i]of e.entries()){if(!i)continue;let e=document.createElement(`span`),a=i.indexOf(` · `);if(a>0){let t=document.createElement(`strong`);t.textContent=i.slice(0,a),e.append(t,i.slice(a))}else e.textContent=i;if(t===`spells`&&r<3){let t=[`bolt`,`frost`,`heal`][r];e.dataset.spell=t,e.prepend(document.querySelector(`#`+t+` svg`).cloneNode(!0))}n.append(e)}}else if(t===`controls`){let e=n.textContent.split(/\b(WASD|Space|Escape|Shift|[CEJFRVQ]|Bolt|Relics)\b/g);n.replaceChildren();for(let[t,r]of e.entries())if(t%2==0)n.append(r);else{let e=document.createElement(`kbd`);e.textContent=r,n.append(e)}}}var D_=new URL(`face-Della-tpjkljyQ.webp`,import.meta.url).href,O_=new URL(`face-Ivo-BWuHWtiE.webp`,import.meta.url).href,k_=new URL(`face-Linn-BI2aHlVU.webp`,import.meta.url).href,A_=new URL(`face-Remy-g6H8qrgC.webp`,import.meta.url).href,j_=new URL(`face-Ves-Dz5DVMAp.webp`,import.meta.url).href,{sin:M_,cos:N_,hypot:P_,exp:F_}=Math,{smoothstep:I_,clamp:L_}=P,R_=e=>e-.19*(1-F_(-e/.19)),z_=new N(0,1,0),B_=e=>new N(-e.sx,1,-e.sz).normalize();function V_(e,t){let n=[],r=new N,i=8077,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[i,o]of e){let e=new N().setFromMatrixPosition(i).addScaledVector(r.setFromMatrixColumn(i,1),.43),s=t(e.x,e.z);if(!s||e.y-s.y<.22||e.y-s.y>3.9)continue;let c=a()*6.28,l=.32+a()**1.5*2.85,u=e.x+N_(c)*l,d=e.z+M_(c)*l,f=t(u,d);if(!f||f.paving<.28||f.rock>.45||f.y<.1)continue;let p=e.y-f.y;if(p<.16)continue;let m=L_(i.getMaxScaleOnAxis()*(.65+.37*a()),.035,.089),h=28+a()*53;n.push({from:e,color:o,size:m,period:h,phase:h*a(),spin:a()*6.28,fall:p/.74+.19,land:new N(u,f.y+.005,d),normal:B_(f),kick:null})}return n}function H_(e,t,n,r,i,a,o){let s=e.land.x-t.x,c=e.land.z-t.z,l=(n*s+r*c)/i;if(l<=0||l>1)return;let u=Math.sqrt(i),d=(s*r-c*n)/u;if(Math.abs(d)>.65)return;let f=Math.sign(d)*(.32+.14*N_(e.spin)),p=.25+.11*M_(e.spin),m=e.land.x+(n*p+r*f)/u,h=e.land.z+(r*p-n*f)/u,g=a(m,h);!g||Math.abs(g.y-e.land.y)>.13||g.paving<.13||(e.kick={start:o,from:e.land,normal:e.normal},e.land=new N(m,g.y+.005,h),e.normal=B_(g))}function U_(e,t,n,r,i,a){let o=Du(t),s=V_(i,o),c=new Ht;e.add(c);let l=new bt(n.geometry,n.material,s.length);l.name=`Fallen damask`,l.receiveShadow=!0;let u=new bt(new xe().rotateX(-Math.PI/2),r,s.length);for(let e of[l,u])c.add(e),e.layers.set(1),e.frustumCulled=!1,e.instanceMatrix.setUsage(Mt);let d=new N,f=new N,p=new N,m=new ye,h=new ye,g=new qt,_=new me,v=new N,y=a?10:15,b=-1/0;return(e,t,n,r=!1)=>{let i=n?n.x-v.x:0,a=n?n.z-v.z:0,c=i*i+a*a,x=!r&&c>1e-8&&c<1&&t>b&&t-b<.3;b=n?t:-1/0;let S=0,C=0;for(let n of s){n.kick&&(r||t-n.kick.start>=.67||t<n.kick.start)&&(n.kick=null);let s=e.position.distanceToSquared(n.land);if(s>y*y)continue;let b=r?n.fall+1:(t+n.phase)%n.period,w=n.size*(1-I_(s,(y-3)**2,y*y))*I_(b,0,.18)*I_(n.period-b,0,.74);if(w<.001)continue;let T=0,E=0,D=n.spin;if(p.copy(n.normal),d.copy(n.land),b<n.fall){let e=R_(b)/R_(n.fall),t=M_(Math.PI*e),r=n.spin+b*7;d.lerpVectors(n.from,n.land,e),d.x+=t*.19*N_(r),d.z+=t*.13*M_(r),E=t*1.7*M_(r),T=t*1.34*N_(r*.7),D+=t*b*2.7}else if(x&&!n.kick&&b<n.period-1.42&&H_(n,v,i,a,c,o,t),n.kick){let e=(t-n.kick.start)/.67,r=e*(2-e),i=4*e*(1-e);d.lerpVectors(n.kick.from,n.land,r),p.lerpVectors(n.kick.normal,n.normal,r).normalize(),d.y+=i*(.12+.05*M_(D)),T=i*M_(e*7+D)*1.6,D+=r*2*Math.PI}m.setFromUnitVectors(z_,p),!n.kick&&b>=n.fall&&(f.set(w*1.33,1,w*1.33),u.setMatrixAt(C++,g.compose(d,m,f))),m.multiply(h.setFromEuler(_.set(E,D,T,`YXZ`))),f.set(w,w*.47,w),l.setMatrixAt(S,g.compose(d,m,f)),l.setColorAt(S++,n.color)}n&&v.copy(n),l.count=S,u.count=C,l.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0,S&&(l.instanceColor.needsUpdate=!0)}}function W_(e){let t=e?18:24,n=e?6:9,r=e?10:16,i=[],a=[],o=[],s=[],{sin:c,cos:l,PI:u}=Math;for(let e=0;e<t;e++){let d=e/(t-1),f=e*2.39996,p=.045*c(e*7.31);for(let t=0;t<=n;t++){let m=1-(1-t/n)**1.37,h=m**5;for(let n=0;n<=r;n++){let g=2*n/r-1,_=g*g,v=f+g*(.48+.65*m-.295*d)+(.52-.36*d)*m+p,y=.022*c(g*6.4+e*3.1)+.012*l(12*g+2.6*e)+.005*c(21*g+e),b=d*d*h,x=.012+.172*d+(.082+.41*d)*c(m*u*.72)+(.028+.301*d)*h+.045*b+y*m*m-.176*d*_*m**3,S=-.36+(.974-.249*d+p)*m+.294*d*c(m*u)+(.028*l(3*g+e)+y-.17*_)*m*m-.116*b-.032*h*l(5.2*g);i.push(x*l(v),S,-x*c(v)),a.push(.5+.18*g,.07+.72*m);let C=(.044+.91*m**2.1)*(.49+.51*d)*(.96-.18*_)*(1+y);o.push(C,C*(.52+.45*m),C*(.47+.51*m));let w=i.length/3-1;t&&n&&s.push(w-r-2,w-r-1,w,w-r-2,w,w-1)}}}let d=new oe;return d.name=`Damask petals`,d.setAttribute(`position`,new M(i,3)),d.setAttribute(`uv`,new M(a,2)),d.setAttribute(`color`,new M(o,3)),d.setIndex(s),d.computeVertexNormals(),d}function G_(e){let t=e.find(e=>e.g.name===`Damask`);if(!t)return;let n=new Map,r=e=>Math.floor(2*e.x)*4096+Math.floor(2*e.z),i=new N,a=new N,o=new qt;t.arr=t.arr.filter(([e])=>{i.setFromMatrixPosition(e);let t=r(i),o=.765*e.getMaxScaleOnAxis(),s=o;for(let e of n.get(t)??[])s=Math.min(s,i.distanceTo(e.centre)-e.radius);if(s<.54*o)return!1;s<o&&e.scale(a.setScalar(s/o));let c=i.clone().addScaledVector(a.setFromMatrixColumn(e,1),.43),l={centre:i.clone(),face:c,radius:s};for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=t+4096*e+r;n.has(i)||n.set(i,[]),n.get(i).push(l)}return!0});let s=new N,c=new qt,l=new N;for(let t of e){let e=t.g.name===`Briar`;if(!e&&!t.g.userData.spray)continue;let u=[],d=[];if(e){let e=t.g.attributes.position;for(let t=0;t<12;t+=3)d.push(new N().fromBufferAttribute(e,t));let n=(e.count-12)/5;for(let t=0;t<5;t++){let r=12+t*n,i=new N().fromBufferAttribute(e,r+1),a=new N().fromBufferAttribute(e,r+n-2);for(let e of[.29,.64,.91])u.push(i.clone().lerp(a,e))}}t.arr=t.arr.filter(([t])=>{i.setFromMatrixPosition(t);let f=n.get(r(i));if(!f)return!0;let p=t.getMaxScaleOnAxis();if(!e)return!f.some(e=>i.distanceToSquared(e.centre)<(e.radius+.59*p)**2);s.setFromMatrixColumn(t,1),a.copy(i).addScaledVector(s,.618);let m=!1,h=[];for(let e of f)a.distanceToSquared(e.centre)<1e-10?m=!0:i.distanceToSquared(e.centre)<(.81*p+e.radius)**2&&h.push(e);if(!h.length)return!0;if(!m){for(let e of d)if(l.copy(e).applyMatrix4(t),h.some(e=>l.distanceToSquared(e.centre)<(e.radius+.1*p)**2))return!1}let g=1/0,_=0;for(let e=0;e<7;e++){c.multiplyMatrices(t,o.makeRotationY(e*2.39996));let n=0;for(let e of u){l.copy(e).applyMatrix4(c);for(let e of h){let t=e.radius+.17*p;(l.distanceToSquared(e.centre)<t*t||l.distanceToSquared(e.face)<t*t)&&n++}if(n>=g)break}if(!n)return t.copy(c),!0;n<g&&(g=n,_=e*2.39996)}return m?(t.multiply(o.makeRotationY(_)).scale(l.set(.55,1,.55)),!0):!1})}}var K_={Verdigris:`antique`,BellGold:`antique`,Wellstone:`old_sandstone_02`,LilyIvory:`flax`,LilyRose:`flax`,LilyPollen:`flax`,VesperSlate:`marble_cliff_02`,ChasedCopper:`antique`,LeafGold:`antique`,Kingfisher:`antique`,LostSilk:`flax`,RoseRibbon:`velour_velvet`,Oilskin:`brown_leather`,Folds:`flax`,LinnWax:`flax`,OrchardBark:`bark_brown_01`,HeartRing:`weathered_brown_planks`,Hemp:`flax`,Cotta:`worn_mossy_plasterwall`,ChestnutPlank:`weathered_brown_planks`,MarinePaint:`weathered_brown_planks`,WinePaint:`weathered_brown_planks`,Canvas:`flax`,CanvasStripe:`flax`,Heartwood:`weathered_brown_planks`,Freestone:`old_sandstone_02`,Patina:`metal_plate`,Amberglass:`antique`,Honeyglass:`flax`};function q_(e,t){let n=e.name===`Briar`||e.name===`Sprig`,r=new Ne({name:e.name,map:n?t.orchard:t.flax,side:2,vertexColors:!0,alphaTest:n?.37:0});n&&pl(r,`briar`);let i=r.onBeforeCompile;r.customProgramCacheKey=()=>n?`briar`:`damask`,r.onBeforeCompile=e=>{i(e);let t=ne.lights_lambert_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`
        float b=saturate(-dot(geometryNormal,directLight.direction));
        float scatter=pow(saturate(-dot(geometryViewDir,directLight.direction)),3.);
        vec3 transmitted=vec3(1.,.79,.54)*b*(.35+.68*scatter);
        vec3 irradiance=(vec3(.11+.85*dotNL)+transmitted)*directLight.color;
      `);e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,t),n||(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 grain=texture2D(map,vMapUv).rgb;
      float edge=smoothstep(.57,.801,vMapUv.y);
      float u=(vMapUv.x-.5)/(vMapUv.y+.47);
      float vein=sin(208.*u+1.4*sin(vMapUv.y*9.+u*23.));
      diffuseColor.rgb*=(1.03+.73*grain+.057*vein*edge);
      diffuseColor.rgb+=edge*edge*diffuseColor.r*vec3(.11,.032,.019);
    `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=diffuseColor.rgb*${n?`.21`:`.156`};
      outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*pow(grazing,3.)*${n?`.095`:`.21`};
      #include <opaque_fragment>
    `)},e.geometry.name=e.name,e.geometry.userData.shared=r.userData.shared=!0,e.material=r}var J_=[[0xd31944,0xff5572,0xf53459,0xb7113c],[0xff9671,0xffdb94,0xffede0,0xff825a],[0xe680b8,0xffebde,0xd387ad,0xffb899]],Y_=[0xc9d38c,0xaccd87,9813378,0xf6d481,0xe4dd9d];function X_({rose:e,put:t,mobile:n}){let r=e.getObjectByName(`Briar`),i=e.getObjectByName(`Damask`),a=e.getObjectByName(`Confetti`),o=18773,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296,c=e=>e[Math.floor(s()*e.length)],l=new N(0,1,0),u=new ye,d=new ye,f=new me,p=new N,m=new N;function h(e,t){f.setFromQuaternion(u.setFromUnitVectors(l,e).multiply(d.setFromAxisAngle(l,t)))}function g(e,n,a,o,l,u,d){if(h(o,6.28*s()),t(r.geometry,r.material,e,n,a,l,l,l,f.y,f.z,f.x,c(Y_)),!d)return;let p=l*(.23+.208*s());m.set(e,n,a).addScaledVector(o,.618*l),t(i.geometry,i.material,m.x,m.y,m.z,p,p*(.77+.34*s()),p,f.y,f.z,f.x,c(J_[u]))}function _(e,t,r,i,a,o,c,l){let u=s()*6.28,d=P.clamp(.56*Math.min(i,o)+.04,.112,.266),f=Math.max(3,Math.round(c*(n?.131:.19)));for(let n=0;n<f;n++){let c=n*2.39996+u,m=(n+s())/f*1.63-.63,h=Math.sqrt(1-m*m),_=Math.cos(c)*h,v=Math.sin(c)*h,y=.62+.29*s(),b=d*(.67+.55*s());p.set(_+.28*s()-.14,m+.35,v+.48*s()-.24).normalize(),g(e+_*i*y,t+m*a*y,r+v*o*y,p,b,l,l>=0&&s()<.26&&m>-.34)}}let v=new Ie(.76,1,1,5,1,!0),y=new Ne({map:r.material.map,color:7557939}),b=v.attributes.uv;for(let e=0;e<b.count;e++)b.setXY(e,.57+b.getX(e)*.035,.74+b.getY(e)*.14);function x(e,r,i=1){let a=new ve(e.map(e=>new N(...e))),o=a.getLength(),c=Math.ceil(o/.135),l=a.getSpacedPoints(c),u=new N;for(let e=0;e<c;e++){let a=l[e],o=l[e+1],d=.018*(1-.68*e/c);h(u.subVectors(o,a).normalize(),0),t(v,y,(a.x+o.x)*.5,(a.y+o.y)*.5,(a.z+o.z)*.5,d,a.distanceTo(o)+.01,d,f.y,f.z,f.x);let _=Math.ceil((n?5:8)*i*(.71+.28*Math.sin(e*.72)));for(let t=0;t<_;t++){let n=e*3.897+t*2.39;m.lerpVectors(a,o,(t+.36)/_),p.set(Math.sin(n),.48*Math.cos(n)+.17,.23+.66*s()).normalize();let i=(.19+.148*s())*(1-.47*e/c);g(m.x,m.y,m.z,p,i,r,s()<.21)}}}return{tips:_,train:x,fallen:a}}function Z_(e,t){let n=t=>e.getObjectByName(t).geometry;return new Map([[n(`Damask`),{far:n(`Blush`),reach:t?62:86,close:W_(t),detail:t?17:24,padding:.024}],[n(`Briar`),{far:n(`Sprig`),reach:t?24:32,padding:.04,cell:.94}]])}function Q_(e,t,n){let r=e.children.find(e=>e.geometry?.name===`Damask`);if(r)return $_(e,r,t,n?62:86,W_(n),n?17:24)}function $_(e,t,n,r,i,a){let o=t.count,s=t.instanceMatrix.array.slice(),c=t.instanceColor.array.slice(),l=new Uint8Array(o).fill(1),u=new Float32Array(o),d=i?(a/r)**2:0;for(let e=0;e<o;e++){let t=e*16;u[e]=(s[t]**2+s[t+1]**2+s[t+2]**2)*r**2}t.computeBoundingSphere();function f(n){let r=new bt(n,t.material,o);return r.castShadow=t.castShadow,r.receiveShadow=t.receiveShadow,r.instanceColor=t.instanceColor.clone(),r.count=0,r.boundingSphere=t.boundingSphere.clone(),e.add(r),r}let p=[f(n),t];i&&p.push(f(i));for(let e of p)e.instanceMatrix.setUsage(Mt),e.instanceColor.setUsage(Mt);let m=new N(1/0,0,0);return({position:e})=>{if(m.distanceToSquared(e)<.0025)return;m.copy(e);let t=!1;for(let n=0;n<o;n++){let r=n*16,i=(s[r+12]-e.x)**2+(s[r+13]-e.y)**2+(s[r+14]-e.z)**2,a=i<u[n]*d*(l[n]===2?1.16:1)?2:+(i<u[n]*(l[n]?1.12:1));l[n]!==a&&(l[n]=a,t=!0)}if(t){for(let e of p)e.count=0;for(let e=0;e<o;e++){let t=p[l[e]],n=t.count++;for(let r=0;r<16;r++)t.instanceMatrix.array[n*16+r]=s[e*16+r];for(let r=0;r<3;r++)t.instanceColor.array[n*3+r]=c[e*3+r]}for(let e of p)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),e.count&&(t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0)}}}var{sin:e1,cos:t1,PI:n1}=Math,r1=2*n1,i1=new $t(7685804),a1=new $t(0xe4cafa),o1=new $t(0xffedb9),s1=new $t(4743478),c1=new $t(8689992);function l1(e,t,n,r=!1){let i=[],a=[],o=[],s=[];function c(e,t,n,r){i.push(...e.toArray()),a.push(t.r,t.g,t.b),o.push(n,r)}function l(e,t,n){for(let r=0;r<=e;r++)for(let a=0;a<=t;a++){let o=i.length/3;n(r/e,a/t),r&&a&&s.push(o-t-2,o-t-1,o,o-t-2,o,o-1)}}let u=(...e)=>new N(...e),d=.59+.069*e1(t),f=[u(0,0,.19),u(.04,.18,.38),u(0,.132,.52),u(0,0,d)],p=n=>u(.043*e1(t+n*5)*n,-n*e,d+.068*n*t1(t+n*4));for(let e=1;e<=7;e++)f.push(p(e/7));let m=new ve(f),h=new Dt(m,r?10:n?13:22,.007,n||r?3:5,!1),{position:g,uv:_}=h.attributes;for(let e=0;e<g.count;e++)c(u().fromBufferAttribute(g,e),s1,_.getX(e),_.getY(e));s.push(...h.index.array),h.dispose();let v=n||r?5:9;for(let e=0;e<v;e++){let i=t+e*2.4,a=m.getPoint(.114+e*.038);l(n||r?3:5,2,(e,t)=>{let n=t*2-1,r=n*(.002+.062*e1(e*n1)),o=.21*e;c(a.clone().add(u(o*e1(i)+r*t1(i),.13*e1(n1*e)-.115*e-.035*n*n*e1(n1*e),o*t1(i)-r*e1(i))),s1.clone().lerp(c1,.13+.52*e+.29*(1-n*n)),t,e)})}let y=Math.ceil(e*(n?18:26));for(let e=0;e<=y;e++){let i=e/y,a=t+e*2.4,o=p(i),s=(.122+.011*t1(5*a))*(1-.58*i*i),d=1-.86*P.smoothstep(i,.58,1),f=(e,t,n)=>o.clone().addScaledVector(u(e*t1(a)+n*e1(a),t,n*t1(a)-e*e1(a)),s),m=i1.clone().lerp(a1,.51+.33*e1(a*7)-.16*i);if(r)l(2,2,(e,t)=>{let n=2*t-1,r=(.025+.64*e1(e*n1))*d;c(f(r*n,e*(.78*d-.42)-.15*n*n*e,e*(.51+.49*d)),m,t,e)}),l(1,1,(e,t)=>c(f((t-.5)*(.045+.37*e),-.69*e,.83*e),i1,t,e));else{l(n?4:6,n?2:6,(e,t)=>{let n=2*t-1,r=e1(e*n1),i=(.04+.63*r**.58)*d,a=.28*n*n*r+.08*t1(n*n1*2)*e*e,o=e*(.92*d-.43)+.119*r-a*.39,s=i1.clone().lerp(m,.37+.58*e+.21*n*n);e<.55&&Math.abs(n)<.47&&s.lerp(o1,e*1.72),c(f(n*i,o,e*(.49+.44*d)+a*.49),s,t,e)});for(let e of[-1,1])l(n?3:4,n?2:3,(t,n)=>{let r=e1(t*n1)**.63,i=.026+r*(.27+.2*d),a=e*(i*(.42+.59*n)+.08*t),o=t*(.61+.28*d)-.23*n*r+.12*e1(n*n1)*r,s=-t*(.94-.36*d)+.31*r*(n-.5);c(f(a,s,o),i1.clone().lerp(m,.12+t*.47+n*.17),n,t)})}}let b=new oe;b.name=r?`Distant wisteria`:`Wisteria`,b.userData.spike={length:e,phase:t};for(let[e,t,n]of[[`position`,i,3],[`uv`,o,2],[`color`,a,3]])b.setAttribute(e,new M(t,n));return b.setIndex(s),b.computeVertexNormals(),b}function u1({put:e,mapped:t,mobile:n}){let r=t(`flax`);r.side=2,r.vertexColors=!0,r.normalScale.setScalar(.046),r.customProgramCacheKey=()=>`wisteria`,r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      // Back lighting comes through the thin tissue between radial veins.
      float vein=cos((vMapUv.x-.5)*(39.+12.*vMapUv.y));
      outgoingLight+=diffuseColor.rgb*(.25+.14*vMapUv.y+.037*vein);
      #include <opaque_fragment>`)};let i=[.76,1.14,1.48,1.91].map((e,t)=>l1(e,t*1.57,n)),a=n?8:11;return(t,n,o)=>{let s=t*3.1+o*.87;for(let c=0;c<a;c++){let l=s+r1*c/a,u=1+.168*e1(l*3+s),d=Math.floor(2+1.97*t1(3*l+s));e(i[d],r,t,n,o,1,u,1,l,0,0,c%3?0xfffaff:0xc2cbff,!1)}}}function d1(e,t){let n=e.children.filter(e=>e.geometry?.name===`Wisteria`).map(n=>{let{length:r,phase:i}=n.geometry.userData.spike;return $_(e,n,l1(r,i,t,!0),t?5.8:8.6)});return e=>{for(let t of n)t(e)}}var f1=[`antique`,`flax`,`gilt`,`quill`,`velour_velvet`,`brown_leather`,`wood_table_001`,`metal_plate`,`marble_mosaic_tiles`,`old_sandstone_02`,`rider`,`needlework`,`relief`,`orchard`,`ripples`,`sky`,`radiance`,`skyline`,`clouds`],p1=`monastery_stone_floor`,m1=`marble_cliff_02`,h1=`bark_brown_01`,g1=`roof_slates_02`,_1=`white_sandstone_bricks_03`,v1=`worn_mossy_plasterwall`,y1=`weathered_brown_planks`,b1=`quatrefoil_jacquard_fabric`,x1=`leafy_grass`,S1=`ganges_river_pebbles`,C1=[`fir_tree_01`,`island_tree_01`],w1=[...C1,`branchTips`,`pear-leaves`,`sprays`,h1,x1,g1],T1=[[...w1,m1,p1,_1,v1,y1],[`snowdrops`,...C1,h1,m1,S1,`mossy_cobblestone`,y1,v1,b1,`sprays`],[...C1,h1,x1,m1,p1,v1,b1],[`lunettes`,m1,p1,_1],[p1,b1,v1],[`vespers`,`lunar`,`fir_tree_01`,`swallows`,m1,p1,y1,_1,v1],[`panes`,...w1,m1,p1,_1,v1,y1,S1,`mossy_cobblestone`,b1,`swallows`,`workrooms`,`meadow`,`enamel`]],E1=new Set([`antique`,`flax`,`gilt`,`quill`,`velour_velvet`,`brown_leather`,`wood_table_001`,`metal_plate`,`marble_mosaic_tiles`,`mossy_cobblestone`,g1,y1,_1,v1,p1]),D1=new Set([S1,m1,`old_sandstone_02`,x1,h1,b1,`swallows`]);function O1(e,t){let n=new Set([...f1,...e===void 0?T1.flat():T1[e]]);return t&&n.add(`goldwork`),[...n].flatMap(e=>E1.has(e)?[e,e+`-n`,e+`-r`]:D1.has(e)?[e,e+`-n`]:[e])}var k1={sky:2048,[p1]:1024,[p1+`-n`]:768,[p1+`-r`]:512,[_1]:768,[v1]:768,[m1]:768,[x1]:640,[h1]:768,[S1]:640,marble_mosaic_tiles:768,mossy_cobblestone:768,[g1]:640,[y1]:768,wood_table_001:768},A1=[`Ivo`,`Della`,`Remy`,`Ves`,`Linn`],j1=e=>e.filter(e=>A1.includes(e)).map(e=>`face-`+e),M1=new Set([`panes`,`vespers`,`lunettes`,`snowdrops`]);function N1(e,t){let n=new Set;return r=>{let i=new Set(O1(r,t));if(r===6)for(let e of j1(A1))i.add(e);r===5&&i.add(`face-Ivo`);for(let t of n)i.has(t)||e[t]?.dispose?.();n=i}}var P1=N,F1=new P1(0,1,0);async function I1(){let e=await new He().setResponseType(`arraybuffer`).loadAsync(new URL(new URL(`branch-tips-BnYgCvM4.bin`,import.meta.url).href,``+import.meta.url).href);return new Int16Array(e)}function L1(e,t,n=!1){let r=pl(new Ne({map:e,side:2,vertexColors:!0,alphaTest:n?0:.46}),n?`leaflet`:`spray`),i=r.onBeforeCompile;return r.onBeforeCompile=e=>{i(e),n&&(e.vertexShader=`attribute vec3 axil;
`+e.vertexShader.replace(`#include <project_vertex>`,`
        float range=length((modelMatrix*instanceMatrix*vec4(axil,1.)).xyz-cameraPosition);
        transformed=mix(transformed,axil,smoothstep(9.,16.,range));
        #include <project_vertex>
      `));let t=ne.lights_lambert_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`
        float back=saturate(-dot(geometryNormal,directLight.direction));
        float scatter=pow(saturate(-dot(geometryViewDir,directLight.direction)),3.);
        vec3 transmission=vec3(1.,.948,.48)*(.64+.82*scatter)*back;
        vec3 irradiance=(vec3(.12+.86*dotNL)+transmission)*directLight.color;
      `);e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,t).replace(`#include <opaque_fragment>`,`
        outgoingLight+=diffuseColor.rgb*vec3(.144,.153,.102);
        #include <opaque_fragment>
      `)},t&&hu(r,t),r}var R1=[[54,52,10,240,31],[155,160,29,239,42],[242,234,57,219,28],[347,334,47,218,30],[443,415,19,238,30]];function z1(e,t,n){let r=[],i=[],a=[],o=[],s=[],c=[],l=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function u(e,n,s,u){let[d,f,p,m,h]=R1[Math.floor(l()*R1.length)],g=new P1().crossVectors(n,F1).normalize().applyAxisAngle(n,(l()-.5)*1.69),_=new P1().crossVectors(n,g).normalize(),v=t?3:5;for(let t=0;t<=v;t++){let l=t/v,y=Math.sin(Math.PI*l),b=.223*y**.76,x=e.clone().addScaledVector(n,l*s);x.y+=s*(.123*y-.236*l*l);for(let e of[-1,0,1]){let n=x.clone().addScaledVector(g,s*e*b);n.addScaledVector(_,s*.061*y*Math.abs(e));let S=r.length/3;r.push(n.x,n.y,n.z);let C=(d*(1-l)+f*l+e*y*h)/512;i.push(C,(p*(1-l)+m*l)/256);let w=u*(.63+.61*l+.14*e);a.push(w,w,w),o.push(l*l),t&&e>-1&&(t!==1&&c.push(S-4,S-3,S),t!==v&&c.push(S-4,S,S-1))}}}function d(e,n,d,f){let p=n.clone().normalize(),m=new P1().crossVectors(p,F1).normalize(),h=m.clone().multiplyScalar(d*.018),g=e.clone().addScaledVector(p,d),_=r.length/3;for(let t of[e,g])for(let n of[-1,1]){let s=t.clone().addScaledVector(h,n);r.push(s.x,s.y,s.z),i.push(.098+.007*n,t===e?.45:.61),a.push(.48,.28,.19),o.push(0)}c.push(_,_+1,_+2,_+2,_+1,_+3);let v=t?4:6;for(let t=0;t<v;t++){let n=(t+1)/v,r=p.clone().multiplyScalar(.57).addScaledVector(m,(t%2?1:-1)*(.73+.34*l()));r.y+=l()*.76-.47,u(e.clone().lerp(g,n),t===v-1?p:r.normalize(),d*(.38+.27*l()),f*(1.09+l()*.88))}for(let t=_;t<r.length/3;t++)s.push(e.x,e.y,e.z)}function f(){let t=new oe;t.name=e,t.userData.viewRange=16;for(let[e,n,c]of[[`position`,r,3],[`uv`,i,2],[`color`,a,3],[`flutter`,o,1],[`axil`,s,3]])t.setAttribute(e,new M(n,c));return t.setIndex(c),t.computeVertexNormals(),t}return{sprig:d,bake:f}}function B1(e,t){let n=[],r=[],i=[],a=[],o=z1(`Pear leaves`,t,827);for(let s=0;s<e.length;s+=6){let c=new P1().fromArray(e,s).multiplyScalar(.001),l=new P1().fromArray(e,s+3).multiplyScalar(.001),u=l.clone().sub(c),d=u.length(),f=s/6*2.399963;d<.025&&u.set(Math.sin(f),.32,Math.cos(f)),u.normalize();let p=.164+Math.min(.31,d)*1.13,m=new P1().crossVectors(u,F1).normalize().applyAxisAngle(u,f),h=new P1().crossVectors(u,m).normalize(),g=(.97+.19*Math.cos(f))*(.68+.56*P.smoothstep(l.y,1.51,4.35));if(s%30!=0||t&&s%60!=0||o.sprig(c,u,p*.87,g),!(t&&s%18==6))for(let e=0;e<3;e++){let t=e*.5;for(let o of[-1,0,1]){let l=c.clone().addScaledVector(u,t*p);l.addScaledVector(m,p*.51*o),l.addScaledVector(h,p*(.064*Math.abs(o)+.084*Math.sin(t*Math.PI)));let d=n.length/3,f=g*(.72+.57*t);n.push(l.x,l.y,l.z),i.push(f,f,f),r.push((s%12?.75:.25)+.245*o,.009+.482*t),e&&o>-1&&a.push(d-4,d-3,d,d-4,d,d-1)}}}let s=new oe;s.name=`Scanned crown`;for(let[e,t,a]of[[`position`,n,3],[`uv`,r,2],[`color`,i,3]])s.setAttribute(e,new M(t,a));return s.setIndex(a),s.computeVertexNormals(),[s,o.bake()]}function V1(e,t,n){let[r,i]=B1(t.branchTips,n),a=L1(t.sprays),o=L1(t[`pear-leaves`],null,!0);return(t,n,s,c,l,u)=>{e(r,a,t,n,s,l,l,l,c,0,0,u??0xf0fcd1),e(i,o,t,n,s,l,l,l,c,0,0,u??0xe9f9e1,!1)}}function H1(e,t,n){let r=z1(`Fruit spurs`,n,1371),i=L1(t[`pear-leaves`],null,!0),a=L1(t.sprays),o=new xe(1,1,2,3).translate(0,.5,0),{position:s,uv:c}=o.attributes,l=[];for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e);s.setXYZ(e,t*(.66+.32*n),n,.13*Math.sin(n*Math.PI)+.16*Math.abs(t)),c.setXY(e,.25+t*.485,.01+n*.48);let r=.76+.62*n;l.push(r,r,r)}o.setAttribute(`color`,new M(l,3)),o.computeVertexNormals();function u(t,i,s=!1){let c=s?n?2:4:n?11:19;for(let n=0;n<c;n++){let c=n*2.399963+t.z+2*t.x,l=.32+.57*Math.sin(n*37+t.y),u=new P1(Math.cos(c),l,Math.sin(c)).normalize(),d=i*(.52+.416*Math.abs(Math.cos(n*13.9+t.z)));if(!s){let n=new me().setFromQuaternion(new ye().setFromUnitVectors(F1,u));e(o,a,t.x,t.y,t.z,d*.92,d,d,n.y,n.z,n.x,0xeee9bc)}(s||n%3==0)&&r.sprig(t,u,s?.18:.227,1.31)}}return{grow:u,finish:()=>e(r.bake(),i,0,0,0,1,1,1,0,0,0,0xe3f6c3,!1)}}var U1=[0,1,0,2,3,3,1,2,3,1];function W1(e,t,n){return new $t((U1[e]+.5)/4,t<0?0:1,+!!n)}function G1(e,t){e.color.set(4547442),e.normalScale.setScalar(.145),e.userData.candle={value:0},e.onBeforeCompile=n=>{n.uniforms.candle=e.userData.candle,n.uniforms.windowSky={value:t.sky},n.uniforms.rooms={value:t.workrooms},n.vertexShader=`varying vec3 paneKey, eyeRay; varying vec2 panePoint;
`+n.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      paneKey=vec3(.125,1.,0.);
      mat4 frame=modelMatrix;
      #ifdef USE_INSTANCING
        frame*=instanceMatrix;
        #ifdef USE_INSTANCING_COLOR
          paneKey=instanceColor.rgb;
          vColor.rgb=vec3(1.);
        #endif
      #endif
      // Rotated, uniformly scaled instances. Dividing by ray.z in the
      // fragment removes the common scale without a matrix inverse.
      eyeRay=(cameraPosition-(frame*vec4(position,1.)).xyz)*mat3(frame);
      panePoint=position.xy-vec2(0.,.727);
    `),n.fragmentShader=`varying vec3 paneKey, eyeRay; varying vec2 panePoint;

      uniform float candle;
      uniform sampler2D windowSky,rooms;
      vec4 plate(vec2 p,float width,float row){
        vec2 st=p/width;
        vec2 uv=vec2(paneKey.r,(row+.5)/3.)+clamp(st,-.476,.476)*vec2(.25,1./3.);
        vec4 c=texture2D(rooms,uv);
        float edge=max(abs(st.x),abs(st.y));
        c.rgb*=1.-.91*smoothstep(.363,.528,edge);
        c.a*=1.-smoothstep(.451,.502,edge);
        return c;
      }
    `+n.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 view=normalize(vViewPosition);
      vec3 dir=inverseTransformDirection(reflect(-view,normal),viewMatrix);
      vec2 skyUv=vec2(atan(dir.z,dir.x)*.159155+.5,asin(clamp(dir.y,-1.,1.))*.31831+.5);
      vec3 sky=texture2D(windowSky,skyUv+vec2(.204,0.)).rgb;
      float rim=pow(1.-clamp(dot(view,normal),0.,1.),3.);
      vec2 ray=-eyeRay.xy/max(.001,eyeRay.z);
      vec2 flip=vec2(2.*paneKey.g-1.,1.);
      vec2 crown=panePoint*vec2(1.+.42*paneKey.b,1.);
      // The second window looks down the side shelves of the same shop.
      float wing=1.-paneKey.g;
      vec3 back=plate((panePoint+ray*1.38)*flip+vec2(1.09*wing,0.),4.4,0.).rgb;
      vec4 counter=plate((panePoint+ray*.38)*flip+vec2(.773*wing,0.),2.84,1.);
      vec4 silk=plate(crown+ray*.095,2.12,2.);
      vec3 room=mix(mix(back,counter.rgb,counter.a),silk.rgb,silk.a);
      float phase=paneKey.r*47.+paneKey.g*8.;
      float pulse=.072*sin(candle*6.2+phase)+.055*sin(candle*9.39-phase);
      room*=1.+pulse*smoothstep(.062,.66,room.r);
      float recess=smoothstep(.0,.155,.719-max(abs(crown.x),abs(crown.y)));
      float gleam=.035+.076*smoothstep(-.16,.52,dir.y)+rim*.39;
      outgoingLight=outgoingLight*.153+room*(.52+.53*recess)*(1.-rim)+sky*gleam;
      #include <opaque_fragment>
    `)}}var K1={Della:[[[55.6,58.4,60.2,61.5,62.5,63.3],[54,57.9,60,61.4,62.4,63.2],[52.1,57.2,59.8,61.3,62.3,63.1],[50.5,56.6,59.7,61.2,62.2,62.9],[48.6,55.9,59.7,61,62,62.7],[47.3,55.2,59.6,60.9,61.8,62.5],[46.7,54.7,59.5,60.7,61.5,62.1],[46.7,54.2,59.2,60.4,61.1,61.7],[46.8,53.8,58.9,60.1,60.7,61.3],[47,53.4,58.6,59.7,60.2,60.7],[47.1,53.2,58.1,59.2,59.6,60.1],[47.2,53,57.5,58.7,59,59.4],[47.2,52.8,57.1,58.1,58.3,58.6],[47.2,52.5,56.7,57.5,57.6,57.7],[46.9,52.3,56,56.7,56.7,56.7],[46.7,51.8,55.1,55.8,55.7,55.6],[46.6,51.3,54.1,54.8,54.5,54.3],[46.9,50.4,53.1,53.8,53.1,52.9],[46.9,49.5,51.8,52.8,51.9,51.4],[46,48.4,50.6,53.8,50.3,49.5],[44.8,47.1,49.1,54.2,48.3,47.6],[43.2,45.7,48,53.4,46.5,45.4],[41.3,44.3,49.6,52,44.4,43.1],[38.8,46.2,50.1,50.5,46.7,41.1],[34.3,46.8,49.3,49.8,47.7,42.6]],[[55.7,58.3,60,61.4,62.3,62.9],[54,57.5,59.6,61,61.9,62.5],[52.2,56.5,59,60.6,61.5,62],[50.5,55.4,58.5,60.1,61,61.4],[48.6,54.3,57.7,59.6,60.4,60.7],[47,53.4,57.1,59.1,59.8,60],[46.4,52.6,56.4,58.6,59.1,59.2],[46.1,51.8,55.7,58,58.5,58.5],[46,51.2,55.1,57.4,57.8,57.8],[45.8,50.6,54.3,56.6,57.1,67.8],[45.6,50.1,53.5,55.8,56.3,69.7],[45.3,49.6,52.8,55,55.4,70.5],[45,49.1,52,54.1,54.4,71.4],[44.6,48.5,51.2,53.1,72.3,71.6],[43.9,47.8,77.5,77.1,75,70.6],[43.2,76.6,77.9,77.8,75.7,49.9],[42.2,46,76.5,76.1,49.2,47.9],[41.2,44.8,46.9,47.8,47.3,45.7],[39.9,43.4,45.4,45.9,44.9,43.6],[38.2,41.7,43.5,43.8,42.4,41.5],[36.2,39.5,41.2,41.2,39.5,37.7],[33.6,36.4,38,37.5,35.1,43.8],[29.9,32,32.8,31.6,28.8,44.4],[25,25.7,25.4,23.9,22.2,42.6],[19.9,19,18,17,16.2,16]]],Remy:[[[103.8,109.5,111.4,111.6,111.6,111.4],[101.9,109.1,111.3,111.3,111.4,111.2],[100.8,108.3,111.3,110.9,111,110.9],[99.7,107.3,111.1,110.6,110.6,110.5],[98.3,106,110.4,110.1,110,110],[96.3,104.7,109.3,109.7,109.3,109.4],[94.9,103.5,108.3,109.1,108.6,108.6],[94.1,102.3,107,108.4,107.8,107.8],[93.6,101.2,105.5,107.8,107,107],[93.4,100.2,104.2,106.9,106.1,106],[93.6,99.8,103.1,106,105,104.9],[94.2,99.3,102.2,104.8,104.1,103.7],[94.6,99,101.2,103.7,103.1,102.4],[94.9,98.5,100.3,102.7,102,101],[94.9,98.1,99.4,101.5,100.8,99.6],[94.5,97.5,98.5,100.3,99.5,98.2],[94.1,96.8,97.5,99.2,98.2,96.6],[94.1,95.8,96.6,98.1,96.7,95.1],[93.7,94.7,95.5,96.8,95.1,93.5],[92.6,93.5,94.4,95.5,93.4,91.8],[90.8,91.9,93.3,94,91.6,89.9],[88.6,90.2,92,92.3,89.8,87.8],[86.3,88.6,90.7,90.5,87.6,85.3],[83.8,86.9,89.3,88.4,85,82.5],[81,85,87.3,84.9,81.4,78.7]],[[105.8,110.1,111.1,110.8,110.2,109.5],[103.7,109.7,110.7,110.1,109.5,108.9],[101.6,109.2,110.4,109.4,108.7,108.2],[99.6,107.8,109.8,108.6,107.9,107.3],[97.6,106.1,109.1,107.8,107,106.4],[96.4,104.6,108,107,106,105.4],[95.9,103.4,107,106.2,105,104.3],[95.9,102.3,106,105.4,103.9,103.1],[95.9,101.6,104.8,104.6,102.8,101.9],[95.8,100.7,103.9,103.9,101.5,100.5],[95.7,100,102.8,103,100.1,99.1],[95.3,99.2,101.7,102,98.9,97.5],[94.9,98.4,100.5,101,97.5,95.9],[94.3,97.4,99.3,100.1,95.9,94.2],[93.5,96.3,98.3,99.1,94.3,92.4],[92.8,95.1,97.2,97.6,92.7,90.6],[91.8,93.9,96.1,96.1,90.9,88.6],[91.1,92.6,94.7,94.4,89.2,86.6],[90,91.1,93.2,92.6,87,84.5],[88.4,89.6,91.7,90.3,84.8,81.9],[86.6,87.9,90,86.9,82.2,78.8],[84.6,86.3,87.7,83.7,78.9,73.8],[82.4,84.4,85,79.7,72.3,64.7],[80,82.4,81.7,72.7,62,57.5],[77.6,79.8,76,60.8,53.5,50.3]]],Linn:[[[104.6,108.6,112.5,115.4,116.1,115.6],[103.8,108.1,112.2,115.8,116.7,116.1],[103,107.5,111.8,115.9,117.3,116.6],[102.6,107.1,111.3,115.7,117.7,117],[102.5,106.7,110.8,115.2,117.9,117.4],[103,106.7,110.6,114.7,118.1,117.6],[103.7,106.8,110.5,114.2,118,117.8],[104.5,107.3,110.5,113.9,117.8,117.7],[105.4,107.8,110.7,113.6,117.5,117.6],[106.3,108.2,110.7,113.4,117.2,117.3],[106.9,108.5,110.6,113.1,116.8,116.8],[107.1,108.6,110.5,112.9,116.4,116.2],[107,108.5,110.4,112.6,115.9,115.5],[107,108.5,110.1,112.4,115.1,114.8],[106.6,108.3,109.9,112,114.6,133.9],[106,108,109.5,111.6,132,137.6],[105.7,107.5,109.1,124.2,136.3,139.1],[105.2,106.8,108.7,133.4,138,139],[104.2,106,123.9,136.4,138.1,137.8],[102.8,105.1,132.3,136.9,137.1,136.2],[101.5,117.2,134.9,136.6,135.7,134.8],[111.4,122.7,135.7,135.7,134.4,134],[114.7,131.5,135.2,134.5,133.2,133.3],[115.6,133,134.5,133.5,132.4,133.7],[116.4,133.1,133.8,132.6,132.7,134.2]],[[106.8,108.5,109.9,110.8,111.3,111.6],[105.8,107.7,109.2,110.1,110.5,110.8],[104.6,106.7,108.4,109.3,109.8,109.9],[102.5,105.6,107.6,108.6,108.9,109],[98.6,103.9,106.7,107.8,108.2,108.1],[93.1,101.4,105.5,107,107.4,107.1],[90.6,98.4,104,106.1,106.5,106.1],[90.3,95.7,101.8,105,105.7,105.2],[89.8,93.7,99.4,103.7,104.7,104.1],[89.6,92.2,97.2,102.1,103.6,102.9],[88.9,91,95.1,100.1,102.3,101.6],[88.3,90.1,93.2,97.8,100.7,100.3],[87.6,89.1,91.5,95.7,98.8,98.6],[86.8,88.4,90,93.6,96.7,96.8],[86,87.3,88.6,91.4,94.3,94.8],[85,86.2,87.1,89.4,92.3,92.9],[84.5,92.2,94.3,95.4,96.2,97],[90.7,94.3,95.7,96.7,97.3,97.5],[90.8,93.6,95,95.5,95.8,95.5],[87.8,77.2,78.1,79.6,80.7,81.5],[63.7,69.1,74.5,77.1,78.5,82.6],[61.1,65.4,71.2,75,79.5,84],[61.1,66.3,71.1,75.4,80.3,84.8],[61.7,67,71.1,75.7,80.6,84.6],[62,66.7,70.1,75.7,80.1,83.1]]],Ves:[[[143.4,144.9,146,146.6,146.8,146.5],[142.8,144.6,145.7,146.3,146.5,146.2],[142.4,144.5,145.5,146,146.1,145.9],[141.6,144.4,145.3,145.7,145.7,145.4],[140.4,144.3,145.2,145.2,145.2,144.9],[138.6,144.2,145,144.8,144.7,144.4],[136.9,143.7,144.8,144.3,144.1,143.7],[136,143.1,144.4,143.7,143.5,143],[135.7,142.5,143.8,143.1,142.6,142.2],[135.7,141.6,143,142.4,141.8,141.2],[135.4,140.5,142.1,141.7,140.8,140.2],[135,139.5,141.3,141,139.7,139.1],[134.6,138.4,140.2,140.4,138.6,137.9],[133.8,137.2,139,139.6,137.9,136.5],[132.8,136,137.7,138.4,137.1,135.1],[131.9,134.7,136.3,137,136.2,133.4],[130.6,133.1,134.6,135.5,134.9,131.4],[129,131.4,132.8,133.6,133.2,129.4],[127,129.2,130.5,131.2,131,127.3],[124.6,126.7,127.8,128.5,128.3,124.9],[121.8,123.6,124.7,125.1,124.9,122.4],[118.6,119.9,120.9,121,120.4,118.3],[114.3,115.2,116,115.8,114.8,113.2],[108.6,108.9,108.9,108.2,106.8,105.1],[101.8,101,100.3,99.6,99.4,100.1]],[[144,145.1,146,146.5,146.6,146.6],[143.1,144.7,145.7,146.2,146.4,146.3],[142.1,144.1,145.3,145.9,146.1,146],[140.9,143.6,145,145.6,145.8,145.6],[139.1,143.1,144.6,145.3,145.4,145.1],[137.4,142.5,144.3,144.9,144.9,153.2],[136.7,142.2,144.1,144.5,144.4,154.6],[136.5,141.7,143.8,144,143.8,155.9],[136.7,141.1,143.5,143.7,143.2,156.9],[136.4,140.3,143.2,143.6,155.8,157.9],[136.5,139.1,144.6,144.8,158.5,158.8],[136,157.3,158.3,158.3,159.7,159.5],[141.8,159.2,159.9,160.1,160.3,159.9],[144.2,159.7,160.5,160.6,160.5,160],[145.5,159.4,160.3,160.6,160.4,159.5],[146.6,158.4,159.8,159.9,159.8,145.4],[147.1,147.7,158.2,145.8,145.3,145.2],[146.4,145.4,143.7,142.4,144.5,145.7],[145.1,140.5,137.8,139.9,144,146.3],[140.1,132.9,136,139.5,143.8,146.9],[130.2,132.8,136.2,139.6,143.7,147.3],[128.3,132.7,136.5,140,143.9,147.5],[128.2,133,137.2,140.5,144.2,147.9],[128.6,133.8,138.1,141.3,144.9,148.3],[129.2,134.7,139.1,142.1,145.6,148.7]]]},q1={Della:[12.8,5.4,6,6.6,17,17],Remy:[12.6,4.35,5,8.5,23,21],Linn:[13,4.6,4,6.3,12,10],Ves:[14.2,4.5,5.5,8,19,-3]},{lerp:J1,smoothstep:Y1}=P;function X1(e,t,n){let r=(t+21)/2,i=(n-8)/4,a=Math.floor(r),o=Math.floor(i),s=t=>J1(e[t][o],e[t][o+1],i-o);return J1(s(a),s(a+1),r-a)}function Z1(e,t,{pos:n,depths:r,fan:i,uv:a,indices:o}){if(!q1[e])return;let[s,c,l,u]=q1[e],[d,f]=To[e],p=341+e.charCodeAt(1),m=()=>(p=Math.imul(p,1664525)+0x3c6ef35f>>>0)/4294967296,h=t?3:5;for(let[p,g]of K1[e].entries()){let[_,v,y,b]=To[e][p],x=p?1:-1,S=-y-5,C=y+8.6,w=e=>s+c*(1-(1-e)**3)-l*Y1(e,.61,1.04),T=new N;for(let s=0;s<190;s++){let c=m()*.925,l=1-Y1(c,0,.4),y=(.087+m()*.154)*(1-.69*l),E=u*(.5*(m()+m())-.54-.27*l)*(1-.83*Y1(c,.42,1)),D=(.18+m()*.45)*u*l-.67*E,O=m()*1.14,k=(.07+m()*.063)*(t?1.46:1),A=e===`Remy`&&m()<.44?2+m():m();if(t&&s%2)continue;let j=[];for(let t=0;t<=h;t++){let n=t/h,r=c+n*y,i=J1(S,C,r),a=w(r)+E+D*n+O*Math.sin(n*Math.PI);if(a<=8||a>=28||i>q1[e][4+p])break;let o=X1(g,i,a);if(e===`Della`&&p&&i>2&&o>56-.44*i+.6*(a-16))break;let s=Y1(o,To[e][3],To[e][3]+15),l=_+x*i,u=s*(1-Y1(Math.abs(i),9,24))*(1-Y1(Math.abs(a-18),4,17)),m=u*(1-Y1(Math.abs(l-(d[0]+f[0])*.5),13,35)),T=new N(l,v+x*i*b+a,o-.17+.98*Math.sin(n*2.39));j.push({point:T,arch:u,medial:m})}if(!(j.length<=h))for(let e=0;e<=h;e++){let{point:t,arch:s,medial:c}=j[e];T.subVectors(j[Math.min(e+1,h)].point,j[Math.max(e-1,0)].point).normalize();let l=n.length/3;for(let o of[0,1])n.push(t.x*.001,t.y*.001,t.z*.001),r.push(T.x,T.y,T.z,A),i.push(s,c,0,k),a.push(o,e/h);e&&o.push(l-2,l-1,l,l,l-1,l+1)}}}}var Q1=`
  ${Do}
  uniform vec4 attention,feeling,articulation;
  uniform float resolution;
  attribute vec4 depths,fan;
  varying float density,guard;
  float heightAt(float h){
    float u=clamp((h+6.)/3.5,0.,4.);
    return depths.x+dot(vec4(depths.yzw,position.z*1000.)-depths,clamp(u-vec4(0.,1.,2.,3.),0.,1.));
  }
`,$1=`
  float blink=attention.x;
  vec2 lids=eyelids(fan.x,blink,attention.z,feeling.z);
  bool above=fan.z>0.;
  float h=above?lids.y+.37:lids.x-.51;
  float t=uv.y;
  float lengthMM=abs(fan.z);
  float curl=above?.69:-.39;
  float pitch=above?(.012-1.11*blink):-.31;
  float a=pitch+curl*t;
  vec3 direction=vec3(fan.y,sin(a),cos(a));
  vec3 transformed=vec3(position.xy*1000.+vec2(0.,h),heightAt(h)-.52);
  transformed+=direction*lengthMM*t;
  transformed*=.001;
  vec3 tangent=direction+vec3(0.,cos(a),-sin(a))*curl*t;
  guard=-1.;
  if(fan.z==0.){
    guard=depths.w;
    transformed=position;
    transformed.y+=.001*(fan.x*articulation.z*2.15+fan.y*feeling.y*3.65);
    tangent=depths.xyz;
  }
  #ifdef USE_SKINNING
    tangent=mat3(skinMatrix)*tangent;
  #endif
`,e0=`
  vec3 axis=mat3(modelViewMatrix)*tangent;
  vec2 across=vec2(-axis.y,axis.x);
  float pixel=2000.*gl_Position.w/(projectionMatrix[1][1]*resolution);
  float radius=fan.w*(1.-t*t);
  float spread=max(radius,pixel*.79);
  density=clamp(radius/spread,0.,1.)*(1.-smoothstep(1.7,3.8,gl_Position.w));
  mvPosition.xy+=across/max(length(across),.09)*(uv.x*2.-1.)*spread*.001;
  gl_Position=projectionMatrix*mvPosition;
`;function t0(){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=(n-15.5)/16,i=170+2*t+21*Math.cos(r*4.6);e.set([i,i,i,Math.round(246*(1-r*r))],4*(t*32+n))}let t=new Be(e,32,32);return t.magFilter=t.minFilter=St,t.needsUpdate=!0,t}function n0(e,t,n,r=!1){let i=[],a=[],o=[],s=[],c=[],l=t?4:6,u=903+e.charCodeAt(0),d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296,f={Mara:8.9,Della:7.3,Ves:8.05,Linn:7.65,Remy:5.7,Ivo:6.7}[e];for(let[n,r]of pd[e].entries()){let[u,p,m,h]=To[e][n],g=n?1:-1;for(let _ of[!0,!1]){let v=_?79:39;for(let y=0;y<v;y++){let b=(y+.5+.45*(d()-.5))/v,x=(_?-.83:-.69)+b*(_?1.82:1.6),S=g*m*x,C=10*(x+1),w=Math.floor(C),T=r[w].map((e,t)=>P.lerp(e,r[w+1][t],C-w)),E=(.66+.42*d())*f*(_?1:-.51)*(.37+.63*Math.sin(Math.PI*b**1.53)),D=g*(.095+x*.44+.21*(d()-.5)+.043*Math.sin(y*1.1)),O=(e===`Mara`?_?.127:.052:_?.137:.091)*(.74+.43*d())*(t?1.3:1);if(!(t&&y%3==2)&&!(e===`Ves`&&n&&x>.65))for(let e=0;e<=l;e++){let t=i.length/3;for(let t of[0,1])i.push((u+S)*.001,(p+S*h)*.001,T[4]*.001),a.push(...T.slice(0,4)),o.push(x,D,E,O),s.push(t,e/l);e&&c.push(t-2,t-1,t,t,t-1,t+1)}}}}r&&Z1(e,t,{pos:i,depths:a,fan:o,uv:s,indices:c});let p=new oe;for(let[e,t]of Object.entries({position:i,depths:a,fan:o,uv:s}))p.setAttribute(e,new M(t,e===`position`?3:e===`uv`?2:4));if(p.setIndex(c),n!=null){if(n<0)throw Error(`Missing head joint for `+e);let t=new Uint16Array(4*i.length/3),r=new Float32Array(t.length);for(let e=0;e<r.length;e+=4)t[e]=n,r[e]=1;p.setAttribute(`skinIndex`,new Ee(t,4)),p.setAttribute(`skinWeight`,new Ee(r,4))}return p.userData.shared=!0,p}var r0;function i0(e,t,n){let r=r0??=t0();for(let n of Object.keys(To)){let i=e[n];if(!i)continue;let a=n===`Mara`?i.getObjectByName(`Cameo`):i.getObjectByProperty(`isSkinnedMesh`,!0),{attention:o,feeling:s,articulation:c}=ko(a.material),l=n0(n,t,a.skeleton?.bones.findIndex(e=>e.name===`Head`),!0),u=new $e({map:r,name:n+` lashes`,color:n===`Remy`?3745563:1904395,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:2});u.userData.shared=!0;let d=new st,f={value:900};u.onBeforeCompile=e=>{Object.assign(e.uniforms,{attention:{value:o},feeling:{value:s},articulation:{value:c},aperture:{value:Eo[n]},resolution:f}),e.vertexShader=Q1+e.vertexShader.replace(`#include <begin_vertex>`,$1).replace(`#include <project_vertex>`,`#include <project_vertex>
`+e0),e.fragmentShader=`varying float density,guard;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
          #include <map_fragment>
          diffuseColor.a*=density;
          if(guard>=0.){
            diffuseColor.rgb*=.57+guard;
            if(guard>1.5)diffuseColor.rgb=vec3(.135,.105,.083)*(guard-1.);
          }`)};let p=a.skeleton?new Ue(l,u):new F(l,u);a.skeleton&&p.bind(a.skeleton,a.bindMatrix),p.frustumCulled=!1,p.name=u.name,p.onBeforeRender=e=>{f.value=e.getCurrentViewport(d).w},a.add(p)}}var a0={Race:[Li[0],Li[2],25],Ferry:[47.33,20,32],EastBank:[47.33,20,39],Glasshouse:[-46,26,32],Playhouse:[-26,-39,32],Peal:[0,-58,42],Observatory:[...Vn,35],Well:[-6,1,24],Beacon:[10,-43,31]};function o0(e,{x:t,z:n}){let[r,i,a]=a0[e];return(t-r)**2+(n-i)**2<=a*a}function s0(e,t){let n=new Map;return e.getObjectByName(t).traverse(e=>{e.isMesh&&n.set(e.material.name,e.geometry)}),n}function c0(e,t,n,r){let i=new Map,a=[];for(let[e,r]of Object.entries(n))for(let[n,o]of Object.entries(r)){let r={name:n,parts:[],busy:!1,retry:0};a.push(r);for(let n of o)for(let[a,o]of s0(t[e],n)){let e={id:n,material:a,g:o,instances:[]};r.parts.push(e),i.set(o,e)}}return e.traverse(e=>i.get(e.geometry)?.instances.push(e)),(e,n,i)=>{for(let o=a.length-1;o>=0;o--){let s=a[o],c=s.name;if(!o0(c,e)&&!(i&&o0(c,i)))continue;if(!t[c]){!s.busy&&n>=s.retry&&(s.busy=!0,r(c).catch(()=>{s.busy=!1,s.retry=n+4}));continue}let l=new Map;for(let{id:e,material:n,g:r,instances:i}of s.parts){l.has(e)||l.set(e,s0(t[c],e));let a=l.get(e).get(n);a.userData.shared=!0;for(let e of i)e.geometry=a,e.isInstancedMesh&&(e.boundingSphere=e.boundingBox=null);r.dispose()}a.splice(o,1)}}}var l0={ArchiveHoney:[`flax`,0xffbe6e],ArchivePlume:[`flax`,0xffeed4],ArchiveLens:[`antique`,3239812],ArchiveLacquer:[`antique`,2384228],ArchiveEnamel:[`gilt`,3644318],ArchiveStone:[`old_sandstone_02`,0xffefcd],ArchiveOchre:[`old_sandstone_02`,0xb99c75],ArchiveBronze:[`antique`,0xe8a34c],ArchiveOak:[`wood_table_001`,0xe8bc91],ArchiveVellum:[`flax`,0xffedc4],ArchiveInk:[`flax`,3416343],ArchiveHide:[`brown_leather`,0xc36548]};function u0(e,t){let[n,r]=l0[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`]||null,e.normalScale.setScalar(e.name===`ArchiveVellum`?.095:.47),e.color.set(r),e.name===`ArchiveHoney`&&(e.emissive.set(0xff9d42),e.emissiveMap=t.flax,e.emissiveIntensity=6.2,e.normalScale.setScalar(.05)),(e.name===`ArchiveVellum`||e.name===`ArchivePlume`)&&(e.side=2,e.normalScale.setScalar(.095)),(e.name===`ArchiveLens`||e.name===`ArchiveLacquer`)&&(e.roughnessMap=null,e.normalScale.setScalar(e.name===`ArchiveLens`?.01:.09))}var d0={VigilOrmolu:[`antique`,0xe8b266],VigilLantern:[`flax`,0xffda83],VigilVellum:[`flax`,0xffe6af],VigilInk:[`flax`,1388868],VigilSeal:[`flax`,0xb91603],VigilLeaf:[`antique`,0xffda88],VigilLapis:[`metal_plate`,1455170],VigilPatina:[`antique`,9930099],VigilRim:[`antique`,0xe8a567],VigilIron:[`metal_plate`,5326137],VigilOak:[`weathered_brown_planks`,0x9a6d4b],VigilStone:[`old_sandstone_02`,0xb7a799],VigilLime:[`worn_mossy_plasterwall`,0xd1b795]};function f0(e,t){let[n,r]=d0[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.color.set(r),e.roughnessMap=t[n+`-r`]||null,e.normalScale.setScalar(e.name===`VigilIron`?.26:.48),e.name===`VigilLantern`&&(e.emissiveMap=e.map,e.emissive.set(0xff9d42),e.emissiveIntensity=7.6),e.name===`VigilVellum`&&(e.normalScale.setScalar(.061),e.emissiveMap=e.map,e.emissive.set(9528647)),e.name===`VigilLeaf`&&(e.emissiveMap=e.map,e.emissive.set(0xb57934)),e.side=2}var p0={PalmMetal:[`metal_plate`,6793114],PalmGilt:[`antique`,0xd09d55],PalmOak:[`wood_table_001`,0xfed196],PalmTile:[`marble_mosaic_tiles`,5407866]};function m0(e,t){let[n,r]=p0[e.name];e.color.set(r),e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`],e.normalScale.setScalar(.41)}function h0(){let e=new oe;return e.userData.spray=!0,e.setAttribute(`position`,new M([-.52,0,-.33,.52,0,-.33,.52,0,.33,-.52,0,.33,0,.106,0],3)),e.setAttribute(`uv`,new M([.432,.61,.432,1,.69,1,.69,.61,.561,.805],2)),e.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),e.computeVertexNormals(),e}function g0(e){let t=new oe,n=[],r=[],i=[],a=e?7:12;for(let e=0;e<a;e++)for(let t=0;t<3;t++)for(let o=0;o<5;o++){let s=e/a,c=t*.5,l=(o-2)*.5,u=e*2.39996+l*(.42+.56*c),d=.066+s*.25+c*(.24+s*.52)-.118*l*l*c,f=n.length/3;n.push(Math.cos(u)*d,c*(1.17-.52*s-.26*l*l)-.34,Math.sin(u)*d),i.push(.5+.18*l,.19+.42*c),t&&o&&r.push(f-6,f-1,f,f-6,f,f-5)}return t.setAttribute(`position`,new M(n,3)),t.setAttribute(`uv`,new M(i,2)),t.setIndex(r),t.computeVertexNormals(),t}function _0({rose:e,mapped:t,put:n,prefab:r,solid:i,mobile:a,tex:o}){let s=762,c=()=>(s=Math.imul(s,1664525)+0x3c6ef35f>>>0)/4294967296,l=h0(),{tips:u,train:d}=X_({rose:e,put:n,mobile:a}),f=pl(t(`orchard`,0xfffce5),`foliage`);f.alphaTest=.42,f.side=2;let p=[9614669,6388552,0xb4c66b,9349729,0xc0ce7d];function m(e,t,r,i,o,s,d,m=-1){let h=m<0?.31:Math.min(.205,i*.51);for(let u=0;u<d*(a?.25:.46);u++){let a=u*2.39996,d=c()*2-1,m=Math.sqrt(1-d*d),g=.51+.49*c(),_=i*m*Math.cos(a),v=s*m*Math.sin(a),y=h*(.58+.79*c());n(l,f,e+_*g,t+o*d*g,r+v*g,y,y,y,a,c()*2.6-1.3,c()*2-1,p[u%5])}u(e,t,r,i,o,s,d,m)}function h(e,t,n,r,i){m(e,t+.105,n,.62,.22,.215,176,i);for(let a of[-1,1]){let o=e+a*.42,s=a===r?6:3;for(let e=0;e<s;e++)m(o+.044*Math.sin(e),t+.08-e*.104,n+r*.195,.174-e*.011,.135,.087,16,i)}}let g=V1(n,o,a);function _(){let e=Yn(-2.87,31.61)+.48;d([[-4.14,.02,31.94],[-3.97,.83,31.86],[-3.76,1.71,31.79],[-4.08,2.38,31.84],[-3.88,2.86,31.98],[-3.36,3.048,32.07],[-2.65,3.03,32.074]].map(([t,n,r])=>[t,e+n,r]),0,1.43),d([[-1.95,.11,31.94],[-1.97,1.27,31.81],[-1.68,1.94,31.71],[-1.73,2.56,31.87],[-1.57,2.23,31.94]].map(([t,n,r])=>[t,e+n,r]),0,1.15);for(let[e,t,n,r,i]of[[-3.98,31.72,3.27,.39,0],[-4.18,31.69,.75,.93,0],[-4.8,35,1.26,1.49,1],[3.25,34,1.07,1.41,0],[3.32,30.77,1.11,1.52,1],[2,26.86,.97,2,0],[8.84,27.54,1.132,1.623,2],[-7.876,28.382,2.44,.63,1],[-1.85,31.59,2.05,.34,0],[-26.11,11.86,.89,1.67,1],[20.71,-28,.88,2,2],[39,17.3,.82,2.8,0],[2.83,32.78,.53,1.26,1],[-3.4,35.8,.66,1.63,0],[-30.5,11.86,.88,1.41,2],[-29.9,11.66,.57,1.18,1]]){let a=Yn(e,t)+.46*n;m(e,a,t,r*.54,n*.54,r*.48,455,i),n>2&&m(e,a+.62,t+.18,.26,n*.33,.25,237,i)}for(let[e,t,n]of[[-2.33,32,1],[2.53,34.93,0],[-4.64,32.87,0],[5.41,27.94,1],[1.84,27.6,2],[-32.53,14.18,1],[38.95,21.96,2]]){let a=Yn(e,t)-.049;r(`Planter`,e,a,t,.54,1.13),i(e,t,.301,.71),m(e,a+.786,t,.437,.29,.4,245,n)}for(let[e,t,n,a]of[[2.465,36.64,6.037,-1.62],[-4.54,36,6.86,1.48],[-5.21,25.24,6.45,-.81],[-34,15.77,6.28,1.51],[36.01,17.06,7.33,.65],[12.66,31.18,6.51,-1.7]]){let o=Yn(e,t),s=n/4.64;r(`Boughs`,e,o-.14,t,a,s),i(e,t,.36*s,n*.52),g(e,o-.14,t,a,s);for(let n=0;n<5;n++){let i=e+.63*Math.cos(n*1.257),a=t+.62*Math.sin(n*1.257);r(`Fern`,i,Yn(i,a)-.033,a,n,.52)}}}return{sill:h,street:_,cluster:m,train:d,crown:g}}var v0={PorchPaving:[`monastery_stone_floor`,0xffe6c6],PorchPatina:[`antique`,0xe8a95b],PorchStone:[`old_sandstone_02`,0xe8c59d],PorchBrick:[`white_sandstone_bricks_03`,0xc08c78],PorchIvory:[`worn_mossy_plasterwall`,0xffefcf],PorchIron:[`antique`,4351323],PorchGilt:[`antique`,0xffc97e],PorchCopper:[`antique`,4896427],PorchPearl:[`marble_mosaic_tiles`,6147797],PorchEnamel:[`marble_mosaic_tiles`,1397628],PorchClaret:[`velour_velvet`,0xc21629],PorchShade:[`roof_slates_02`,7356477],PorchView:[`antique`,9004633],PorchGlass:[`flax`,0xc2eadc],PorchFlame:[`flax`,0xf49c49]};function y0(e,t){let[n,r]=v0[e.name];e.map=t[n],e.color.setHex(r),e.normalMap=t[n+`-n`]||null,e.normalScale.setScalar(.43),e.roughnessMap=t[n+`-r`]||null,e.side=2,e.name===`PorchPatina`&&(e.normalScale.setScalar(.24),e.envMapIntensity=1.37),e.name===`PorchView`&&w0(e,t),e.name===`PorchGlass`&&(e.side=0,e.transparent=!0,e.opacity=.38,e.depthWrite=!1,e.normalMap=e.roughnessMap=null,e.onBeforeCompile=e=>{e.uniforms.windowSky={value:t.sky},e.fragmentShader=`uniform sampler2D windowSky;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 dir=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec2 st=vec2(atan(dir.z,dir.x)*.159155+.704,asin(clamp(dir.y,-1.,1.))*.31831+.5);
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        vec3 sky=texture2D(windowSky,st).rgb;
        outgoingLight=outgoingLight*.21+sky*(.74+.28*edge);
        diffuseColor.a+=.53*edge;
        #include <opaque_fragment>
      `)}),(e.name===`PorchGilt`||e.name===`PorchFlame`||e.name===`PorchPearl`)&&(e.emissiveMap=e.map,e.emissive.setHex(e.name===`PorchPearl`?881544:0xff9a41),e.emissiveIntensity=e.name===`PorchFlame`?2.51:.28)}var b0=[{name:`Arbour`,emblem:`Pear`,x:-3.14,z:10,radius:3.43,height:8.6},{name:`Winter`,emblem:`Snowdrop`,x:-50.5,z:23,radius:3.39,height:13.1},null,{name:`Springs`,emblem:`Fan`,x:1,z:49.75,radius:3.38,height:8.96},{name:`Theatre`,emblem:`Harp`,x:-23,z:-42,radius:3.38,height:15.6}],x0=Math.PI*2;function S0({x:e,z:t,radius:n}){let r=Array.from({length:48},(r,i)=>Wn(e+n*Math.sin(i*x0/48),t+n*Math.cos(i*x0/48)));return{bottom:Math.min(...r)-.53,base:Math.max(...r)+.11}}function C0({prefab:e,put:t,fieldstone:n,solid:r,planting:i},a,o){e(`PorchBracket`,o.tx,o.base,o.tz,o.yaw),e(`Porch`+a.emblem,o.tx,o.base,o.tz,o.yaw);let{name:s,x:c,z:l,radius:u,height:d}=a,{bottom:f,base:p}=S0(a),m=new Ie(u-.07,u,p-f+.12,48);Qt(m,2.4),t(m,n,c,(f+p)/2,l),r(c,l,u,p+d-Wn(c,l));for(let t=0;t<12;t++){let n=x0*t/12;e(`Porch`+s,c,p,l,n),s===`Arbour`&&t%2==0&&i.train([[.262,3.33,1.31],[.221,3.21,2.36],[.273,3.21,3.09],[.193,3.19,3.63],[.032,3.38,4.14],[-.214,3.41,4.18],[-.433,3.27,3.84]].map(([e,t,r])=>[c+t*Math.sin(n+e),p+r,l+t*Math.cos(n+e)]),t%3,.9)}if(s===`Theatre`&&e(`PorchLyre`,c,p,l,-.38),s===`Arbour`||s===`Winter`){let t=s===`Winter`,n=p+1.54,r=t?1.34:1.46;e(`Boughs`,c,n,l,.31,r),i.crown(c,n,l,.31,r,t?0xffab36:void 0);for(let e=0;e<13;e++){let r=e*2.4,a=t?2.36:1.61;i.cluster(c+Math.sin(r)*a,n+.25,l+Math.cos(r)*a,.62,.34,.67,131,t?2:1)}}}function w0(e,t){e.onBeforeCompile=e=>{e.uniforms.interiors={value:t.panes},e.uniforms.windowSky={value:t.sky};let n=`varying vec3 paneEye,paneLocal; varying float bay;
`;e.vertexShader=n+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      mat4 frame=modelMatrix*instanceMatrix;
      paneEye=(cameraPosition-(frame*vec4(position,1.)).xyz)*mat3(frame);
      paneLocal=position;
      bay=round(atan(frame[2].x,frame[2].z)*1.909859);
    `),e.fragmentShader=n+`uniform sampler2D interiors,windowSky;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float bath=step(3.,paneLocal.z);
      float top=step(5.,paneLocal.y);
      float variant=mix(top*(1.-step(.5,mod(bay,3.))),step(.5,mod(bay,2.)),bath);
      vec2 centre=vec2(.25+.5*variant,.25+.5*bath);
      vec2 p=paneLocal.xy-vec2(0.,mix(3.182+3.404*top,2.25,bath));
      vec2 ray=paneEye.xy/max(.25,paneEye.z);
      vec2 behind=(p-.88*ray)*.232;
      behind.x+=.167*sin(bay*1.41);
      vec2 st=centre+clamp(behind,-.484,.484)*.5;
      float falloff=1.-smoothstep(.261,.53,max(abs(behind.x),abs(behind.y)));
      vec3 room=texture2D(interiors,st).rgb*vec3(1.17,.97,.84);
      vec3 eye=normalize(vViewPosition);
      vec3 dir=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
      vec2 uvSky=vec2(atan(dir.z,dir.x)*.159155+.704,asin(clamp(dir.y,-1.,1.))*.31831+.5);
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
      vec3 shine=texture2D(windowSky,uvSky).rgb*(.062+.48*rim);
      outgoingLight=room*(.71-.28*bath)*falloff*(1.-rim)+shine+.082*outgoingLight;
      #include <opaque_fragment>
    `)}}function T0(e,t,n){let[r,i]=fa,a=Hn+1.48,o=new Ht;o.name=`Ves · objective`,o.position.set(r,a,i),o.lookAt(...pa),e.add(o);let s=n?48:80;function c(e,t){let n=new ct(e.map(([e,t])=>new Wt(e,t)),s),r=new F(n,t);return r.rotation.x=Math.PI/2,r.receiveShadow=!0,o.add(r),r}let l=new Yt({color:0xffc270,metalness:.76,roughness:.32,map:t.antique,roughnessMap:t[`antique-r`],normalMap:t[`antique-n`],normalScale:new Wt(.11,.11)});l.side=2;let u=c([[.185,.929],[.191,.936],[.191,.962],[.185,.978],[.183,.991],[.186,.997],[.183,1.002],[.163,1.004],[.16,1.01],[.156,1.012],[.151,1.01],[.15,1],[.142,1],[.14,1.005],[.135,1.007],[.133,.998],[.132,.984]],l).geometry.attributes.uv;for(let e=0;e<u.count;e++)u.setY(e,u.getY(e)*.055);l.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      float tooth=cos(276.46015*vMapUv.x);
      float band=step(.0035,vMapUv.y)*(1.-step(.007,vMapUv.y));
      float groove=1.-smoothstep(.0,.004,abs(vMapUv.y-.041));
      diffuseColor.rgb*=1.-.78*groove-band*(.32-.32*tooth);
    `)};let d=new _e({uniforms:{sky:{value:t.sky},noise:{value:t.antique}},vertexShader:`
      varying vec3 world,n,axis;
      varying vec2 plane;
      void main(){
        plane=position.xz/.137;
        world=(modelMatrix*vec4(position,1.)).xyz;
        n=mat3(modelMatrix)*normal;
        axis=mat3(modelMatrix)*vec3(0.,1.,0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 world,n,axis;
      varying vec2 plane;
      uniform sampler2D sky,noise;
      vec3 mountain(vec3 d){
        return texture2D(sky,vec2(atan(d.x,-d.z)*.159155+.5,.666+asin(clamp(d.y,-1.,1.))*.31831)).rgb;
      }
      void main(){
        vec3 eye=normalize(cameraPosition-world),face=normalize(n);
        vec3 ray=reflect(-eye,face);
        float r=length(plane);
        float fresnel=pow(1.-clamp(dot(eye,face),0.,1.),4.);
        // The back surface returns a smaller, offset image of the sky.
        vec3 ghost=reflect(-eye,normalize(axis*1.65-face));
        vec3 tint=mix(vec3(.015,.037,.086),vec3(.025,.31,.26),r*r);
        float polish=texture2D(noise,plane*.41+.5).r;
        vec3 c=tint*(.16+.14*polish)+mountain(ghost)*vec3(.052,.109,.133);
        c+=mountain(ray)*mix(vec3(.13,.29,.39),vec3(.88),fresnel);
        c*=1.-.62*smoothstep(.87,.981,r);
        float glint=max(dot(ray,normalize(vec3(-.31,.26,-.914))),0.);
        c+=vec3(.81,.985,1.)*(.46*pow(glint,54.)+2.6*pow(glint,510.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return c(Array.from({length:13},(e,t)=>{let n=t/12;return[.137*n,1.034-.033*n*n]}).reverse(),d),e=>{o.visible=o.position.distanceToSquared(e.position)<441}}var E0=.39,{cos:D0,sin:O0,PI:k0}=Math,A0=2*k0;function j0(e,t=!1){let n=Math.floor(e),r=t?0:8+n+P.smoothstep(e-n,.04,.22);return[-r*A0/60,-(10+r/60)*A0/12]}function M0({vigil:e,group:t,span:n,tx:r,tz:i,base:a,put:o,prefab:s,marble:c,cyl:l,slate:u,box:d,timber:f,fieldstone:p,black:m}){let h=(e,t,n=E0)=>[r+e*D0(n)+t*O0(n),i-e*O0(n)+t*D0(n)],g=a+12.1,_=a+15.93,v=_+4.49,y=(e,t,n,a=c)=>o(l,a,r,e,i,t,n,t);for(let e of[a+3.46,a+8.37,_-.43])y(e-.31,3.44,.2,p),y(e-.14,3.57,.14,u),y(e,3.71,.19),y(e+.21,3.61,.23);for(let e=0;e<10;e++){let t=E0+e*A0/10,[n,r]=h(0,3.27,t);s(`Fanlight`,n,a+4.62,r,t,1.56,2,e%2?1:-1);let[i,l]=h(0,3.26,t+k0/10);o(d,p,i,a+4.03,l,.47,7.44,.57,t+k0/10),e!==0&&e!==9&&(o(d,c,i,a+12.1,l,.36,7.31,.45,t+k0/10),e!==1&&s(`Fanlight`,n,a+10.74,r,t,1.71,2,e%2?1:-1))}y(_-.028,3.91,.336),y(_+.176,3.86,.122,u);for(let e=0;e<4;e++){let t=E0+e*k0/2,[n,r]=h(2.45,2.45,t);s(`VigilPier`,n,_+.16,r,t,.641);let[i,a]=h(0,2.45,t);s(`VigilSoundArch`,i,v,a,t);for(let e of[-1,1]){let[n,r]=h(e*1.01,2.45,t);o(d,c,n,_+.76,r,1.99,.099,.23,t);for(let n=0;n<5;n++){let[r,i]=h(e*(.197+n*.411),2.45,t);s(`VigilSpindle`,r,_+.216,i,t,.707)}}s(`VigilPinnacle`,n,v+3.69,r,t,.97)}let b=v+3.91;y(b,4.01,.36),y(b+.24,3.91,.136,u),s(`Steeple`,r,b+.39,i,E0,.968);let x=n.base+7.13;o(d,f,n.tx,x,n.tz,4.11,.298,.387);for(let e of[-1,1])o(d,m,n.tx+e*.63,x+.159,n.tz,.143,1.37,.464),o(d,u,n.tx+e*.63,x-.211,n.tz,.18,.142,.514);s(`Carillon`,n.tx,x-2.23,n.tz,0,.766);for(let e of[-3,3])s(`VigilPinnacle`,n.tx+e,n.base+5.057,n.tz,0,.68);function S(t,n,r=1){let i=e.getObjectByName(`Vigil`+t).clone();return i.scale.setScalar(r),i.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0)}),n.add(i),i}let[C,w]=h(0,3.494);s(`VigilHours`,C,g,w,E0);let T=new Ht;T.position.set(C,g,w),T.rotation.y=E0,t.add(T);let E=S(`Hour`,T),D=S(`Minute`,T);E.position.z=.288,D.position.z=.452;let O=new Ht;O.position.set(r,v+.182,i),O.rotation.y=E0,t.add(O);let k=S(`Bell`,O,.772),A=S(`Clapper`,O,.772);for(let e of[-1,1]){let[t,n]=h(e*2.503,0);o(d,f,t,O.position.y-.28,n,.413,.363,5.08,E0),o(d,u,t,O.position.y,n,.477,.499,.36,E0)}let j=-1/0,ee=!0;return{call(e,t=!1){j=e,ee=t},tick(e,t,n=!1,r=!1){let[i,a]=j0(r?0:e,n);D.rotation.z=i,E.rotation.z=a;let o=e-j;if(n||r||o>5.5){k.rotation.x=A.rotation.x=0,ee=!0;return}o>=.326&&!ee&&(ee=!0,o<.69&&t?.(`hourBell`,-.074,.72));let s=Math.exp(-.725*o)*(1-P.smoothstep(o,4.2,5.5));k.rotation.x=.248*O0(o*3.1)*s,A.rotation.x=-.463*O0(o*3.69)*s}}}function N0(e){let t=e(`weathered_brown_planks`,0xf3dec9),n=new Ai(.34,.173,3.14,1,.012),{position:r,uv:i}=n.attributes;for(let e=0;e<r.count;e++){let t=r.getZ(e)/3.18,n=r.getX(e)/3.78;i.setXY(e,t+.5,n+.061+r.getY(e)*.041)}return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      float stepIndex=instanceMatrix[3].x*31.49;
      vec2 offset=vec2(fract(stepIndex),floor(fract(stepIndex*.371)*10.)*.1);
      vMapUv+=offset;
      vNormalMapUv+=offset;
      vRoughnessMapUv+=offset;
    `)},{board:n,planks:t}}function P0(e,t,n,r,i){let a=i(`white_sandstone_bricks_03`,0xddbf9c),o=i(`old_sandstone_02`,0xffe6bf),s=(r,i)=>{let a=(4.32+i)*Math.sin(r);return[a,Yn(e+a,t)-.71-(n-.71)*(1-Math.cos(r))+i*Math.cos(r)]};function c(n){let i=[],c=[];for(let r=0;r<29;r++){let a=.84+.12*Math.cos(r*13.4),o=r===14,l=[r+.021,r+.979].map(r=>{let i=Math.PI*(r/29-.5),a=s(i,n?o?-.107:-.03:0),c=n?s(i,o?.534:.397):[a[0],Yn(e+a[0],t)-.127],l=n?o?1.98:1.923:1.739;return[[...a,-l],[...a,l],[...c,l],[...c,-l]]}).flat();for(let[e,t,r,o]of[[0,4,5,1],[3,2,6,7],[0,1,2,3],[4,7,6,5],[0,3,7,4],[1,5,6,2]])for(let s of[e,t,r,e,r,o]){i.push(...l[s]);let e=n?a:s%4<2?.36:.78;c.push(e,e,e)}}let l=new oe;l.setAttribute(`position`,new M(i,3)),l.setAttribute(`color`,new M(c,3)),l.computeVertexNormals(),Qt(l,n?1.38:2.26);let u=n?o:a;u.vertexColors=!0,r(l,u,e,0,t)}c(!1),c(!0)}function F0({put:e,prefab:t,blocks:n,mapped:r,box:i,cyl:a,timber:o,black:s,lime:c,brass:l,iron:u,planting:d,board:f,planks:p}){let m=r(`monastery_stone_floor`,0xf4debf),h=new Ai(.36,.237,3.72,1,.012);Qt(h,2.38),m.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      vec2 offset=vec2(instanceMatrix[3].x/2.38,0.);
      vMapUv+=offset;
      vRoughnessMapUv+=offset;
      vNormalMapUv+=offset;
    `)};let g=new Se(1.69,5,3.74);Qt(g,2.4);let _=r(`white_sandstone_bricks_03`,0xd1b795);function v(t,n,r,a,o,s,c,l){let u=Math.atan2(a-n,r-t);e(i,l,(t+r)/2,(n+a)/2,o,Math.hypot(t-r,n-a)+.014,s,c,0,u)}for(let y of jn){let b=kn(y),x=y===10,S=y<0,C=e=>Yn(e,y),w=e=>Math.atan2(C(e+.09)-C(e-.09),.18);if(!x){P0(b,y,S?3.856:1.684,e,r);for(let t of[-1,1]){let n=b+t*5.09,r=C(n)-.096;e(g,_,n,r-2.5,y),e(i,c,n,r-.182,y,1.76,.188,3.951)}}for(let t=-16;t<=16;t++){let n=b+t*.36,r=C(n),i=w(n);if(x){let o=[0xe8c5a5,0xf5e4d7,0xc3b5a2,0xecdbc9][Math.abs(t)%4];e(f,p,n,r-.088,y,1.049/Math.cos(i),1,1.176,0,i,0,o);for(let t of[-1,1])e(a,u,n,r+.002,y+t*1.319,.022,.009,.022,0,i)}else e(h,m,n,r-.119,y,1/Math.cos(i),1,1,0,i)}for(let r of[-1,1]){let a=y+r*1.654;for(let f=-4;f<=4;f++){let p=b+1.44*f,m=C(p),h=Math.abs(f)===4;if(x){let n=f%2==0?-2:m-.46;e(i,s,p,(n+m+.89)*.5,a,.206,m+.89-n,.206);for(let t of[.134,.761])e(i,u,p,m+t,a,.225,.077,.225);if(t(`FlutedCap`,p,m,a),!h&&f%2==0)for(let e of[-1,1])v(p,m-.994,p+e*.79,C(p+e*.79)-.29,a,.16,.148,o)}else f%2==0&&(t(`SunNewel`,p,m,a),h||S&&f===0?t(`Streetlamp`,p,m+.944,a,0,.59):t(`FlutedCap`,p,m+.087,a));if(n.push([p,a,x?.136:.196,m+(h&&!x?2.54:1.14)]),f===4)continue;let g=p+1.44,_=C(g),y=p+.72,T=x?o:c;v(p,m-.257,g,_-.257,a,.209,.31,T),v(p,m+.094,g,_+.094,a,.124,.236,T),v(p,m+.809,g,_+.809,a,.128,.267,T),v(p,m+.734,g,_+.734,a,.031,.236,l);for(let e of[.36,.72,1.08])n.push([p+e,a,.118,C(p+e)+.87]);if(x)t(`MillGrille`,y,C(y)-.006,a);else if(S)for(let e=0;e<5;e++){let n=p+.144+e*.288;e===0&&f%2==0||e===4&&f%2!=0||t(`WillowBaluster`,n,C(n)-.012,a)}else{for(let e=0;e<4;e++){let n=p+.18+e*.36;t(`WillowBaluster`,n,C(n)-.014,a)}if([1,2,3,-1,-2,-4].includes(f)){e(i,o,y,C(y)+.57,a+.229*r,1.197,.209,.271,0,w(y));for(let t of[-.42,.42])e(i,u,y+t,C(y+t)+.551,a+.216*r,.055,.258,.321);d.sill(y,C(y)+.657,a+.24*r,r,+(f===1||f===-2))}}}}}}var{smoothstep:I0}=P;function L0(){let e=-1/0,t=-1/0,n;return(r,i,a)=>{let o=!!i.lens&&!i.ferry;n&&(o&&!n.live&&(e=r),i.letter&&!n.letter&&(t=r));let s=r-e,c=o&&s<2.1?Math.sin(s%.7*Math.PI/.7)**4:0,l=o?.31*I0(s,0,.24)+c:0,u=r-t;if(n){if(o)for(let t of[.35,1.05,1.75])n.time<e+t&&r>=e+t&&a?.(`chime`);i.letter&&n.time<t+1.253&&r>=t+1.253&&a?.(`pail`)}return n={time:r,live:o,letter:i.letter},{power:l,flash:c,live:o,drop:i.letter?I0(u,0,1.52):0,impact:i.letter&&u>=0?Math.max(0,u-1.253):1/0}}}function R0(e){let t=new F(new Ae(.697,52),new _e({uniforms:{noise:{value:e.ripples},sky:{value:e.sky},clock:{value:0},elapsed:{value:10}},vertexShader:`
      varying vec3 world;
      varying vec2 p;
      void main(){
        p=position.xy;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 world;
      varying vec2 p;
      uniform sampler2D noise,sky;
      uniform float clock,elapsed;
      void main(){
        vec2 st=p-vec2(0.,-.136);
        float d=length(st)-.151-elapsed*.53;
        float hit=exp(-abs(d)*6.)*smoothstep(.0,.11,elapsed);
        vec2 tilt=texture2D(noise,p*.53+clock*vec2(.02,.031)).xy-.5;
        tilt+=st*hit*cos(d*63.)*2.;
        vec3 n=normalize(vec3(tilt.x,3.,tilt.y));
        vec3 eye=normalize(cameraPosition-world);
        vec3 dir=reflect(-eye,n);
        vec2 uv=vec2(atan(dir.z,dir.x)*.159155+.75,.55+asin(clamp(dir.y,-1.,1.))*.31831);
        vec3 reflection=texture2D(sky,uv).rgb;
        float light=1.-smoothstep(.04,.71,length(p));
        vec3 color=vec3(.008,.066,.059)+reflection*(.064+.12*light)+hit*.15;
        gl_FragColor=vec4(color*(.23+.72*light),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.name=`Well water`,t.rotation.x=-Math.PI/2,t}function z0(e){let t=new F(new ke(.389,44,28),new _e({uniforms:{sky:{value:e.sky},noise:{value:e.ripples},power:{value:0},clock:{value:0}},vertexShader:`
      varying vec3 world,n;
      void main(){
        n=normalize(normalMatrix*normal*mat3(viewMatrix));
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D sky,noise;
      uniform float power,clock;
      varying vec3 world,n;
      void main(){
        vec3 eye=normalize(cameraPosition-world),normal=normalize(n);
        vec3 ray=reflect(-eye,normal);
        vec2 st=vec2(atan(ray.z,ray.x)*.159155+.75,.55+asin(clamp(ray.y,-1.,1.))*.31831);
        vec3 env=texture2D(sky,st).rgb;
        float a=clamp(dot(eye,normal),0.,1.);
        vec3 inside=refract(-eye,normal,.641);
        vec2 vein=texture2D(noise,inside.xy+.31*inside.yz+clock*.014).xy;
        float turbulence=texture2D(noise,inside.yz+vein*.24-clock*.036).x;
        float filaments=pow(1.-abs(vein.x-turbulence),9.);
        float edge=pow(1.-a,3.);
        vec3 glass=vec3(.014,.196,.183)*(.28+1.6*filaments)*(.56+.44*a);
        vec3 glow=vec3(3.57,1.23,.16)*(.31+filaments+turbulence)+vec3(4.,3.8,2.1)*pow(a,9.);
        vec3 color=mix(glass+power*glow,env,.18+.57*edge)+.69*pow(max(0.,dot(ray,normalize(vec3(21.,22.,-16.)))),42.);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.name=`Signal lens`,t}function B0(e){return new it(new Vt({map:e,color:0xffa53f,blending:2,transparent:!0,depthWrite:!1}))}function V0(e,t){let n=e.userData.phase={value:0};e.traverse(e=>{if(!e.isMesh)return;let r=e.material=e.material.clone();r.userData.shared=!1,r.onBeforeCompile=e=>{e.uniforms.takePhase=n,e.uniforms.takeWidth={value:t},e.vertexShader=`varying vec3 clue;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        clue=position;
      `),e.fragmentShader=`varying vec3 clue;uniform float takePhase,takeWidth;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        if(takePhase>0.){
          float edge=clue.x/takeWidth+.5+.032*sin(63.*clue.z+3.*clue.x)+.022*cos(41.*clue.y+clue.x*15.);
          float rim=edge-mix(-.17,1.17,takePhase);
          if(rim<0.)discard;
          totalEmissiveRadiance+=vec3(3.4,1.47,.19)*(1.-smoothstep(.0,.091,rim));
        }
      `)}})}function H0({prefab:e,moving:t,group:n,blocks:r,tex:i,mapped:a,planting:o,occlude:s,orb:c,mobile:l}){let u=e=>{let[t,n]=Zn(e);return[t,Yn(t,n),n]},[d,f,p]=u(`letter`),[m,h,g]=u(`lens`),[_,v,y]=u(`key`);r.push([_-.64,y-.41,.81,v+2.18]),s(_-.64,y-.41,2.23,.87),s(d,p,1.88,.89),s(m,g,2.08,.88),e(`ThornRoot`,_-.64,v+.036,y-.41);let b=t(`ThornKey`);b.position.set(_+.09,v+.529,y+.078),b.rotation.set(-.421,-.234,-.312);for(let[e,t,n,r]of[[-.96,-.72,.35,.68],[-2.06,-.48,1.912,.302],[-2.438,-.32,1.97,.289],[.038,-.5,1.997,.311],[-1.28,-.43,1.468,.386]])o.cluster(_+e,v+n,y+t,r,.245,r*.74,154,1);for(let e=0;e<13;e++){let t=2.4*e,n=_-.592+1.008*Math.cos(t),r=y-.411+.899*Math.sin(t);n>_-.26&&r>y-.58||o.cluster(n,Yn(n,r)+.089,r,.329,.189,.336,71,e%3?-1:2)}for(let[t,n,r]of[[-1.34,.08,.729],[.688,-.67,.578],[-.942,-1.23,.472],[-.646,.58,.431]])e(`Fern`,_+t,Yn(_+t,y+n)-.038,y+n,t*3.1,r);e(`Wellhead`,d,f,p);let x=t(`Windlass`),S=t(`WellPail`),C=t(`OilskinLetter`);x.position.set(d,f+2.256,p),C.position.set(d,f+1.078,p+.848),C.rotation.y=-.146,V0(b,.69),V0(C,.43);let w=new F(new Ie(.013,.013,1,9),a(`flax`,8937793));w.castShadow=w.receiveShadow=!0;let T=R0(i);T.position.set(d,f+.352,p),n.add(T,w);for(let t of[-1,1]){for(let e=0;e<8;e++){let n=e*.371,r=d+t*1.04*Math.cos(n*.359),i=p-.987*Math.sin(n*.36);o.cluster(r,f+.148+.115*Math.sin(e),i,.324,.236,.275,98,t===1?2:0)}for(let e=0;e<(t===1?9:18);e++){let n=e*.157,r=Math.max(.083,.186-.041*n),i=n<1.416?.859:.838-.838*((n-1.416)/1.037)**2;o.cluster(d+t*i+.052*Math.cos(e),f+1.032+Math.min(n,2.35),p+.066*Math.sin(e),r,.153,r,38,t===1?2:0)}e(`Fern`,d+1.028*t,Yn(d+t,p+.42)-.041,p+.42,t,.437)}let E=11.954,D=-44.84,O=-.8,k=[-1,1].map(e=>[E+e*1.714*Math.cos(O),D-e*1.714*Math.sin(O)]),A=Math.max(...k.map(e=>Yn(...e)));e(`WatchRuin`,E,A,D,O);for(let[t,[n,i]]of k.entries()){r.push([n,i,.631,A+5.33]),r.push([n+(t?1:-1)*.52,i+(t?1:-1)*.53,.39,A+(t?4.3:2.1)]),s(n,i,1.97,.872);for(let e=0;e<12;e++){let t=e*2.39996,r=n+.768*Math.sin(t),a=i+.768*Math.cos(t);o.cluster(r,Yn(r,a)+.134,a,.318,.266,.28,66,e%3==0?1:-1)}let a=n-.35,c=i+.285;for(let e=0;e<(t?10:21);e++){let t=.239+.076*Math.sin(e);o.cluster(a+.108*Math.cos(.77*e),A+.32+e*.182,c+.075*Math.sin(e),t,.291,.198,49,e%6?-1:2)}e(`Fern`,n-.812,Yn(n-.812,i)-.08,i,t*1.42,.818)}let j=-.641;e(`SignalPedestal`,m,h,g,j);let ee=new Ht;ee.position.set(m,h+2.16,g),ee.rotation.y=j,n.add(ee);let te=t(`HourRing`),ne=t(`IrisRing`);ee.add(te),te.add(ne);let re=z0(i);re.scale.z=.452,ne.add(re);let ie=new Ce(0xff9f3c,0,5.5,2);ee.add(ie);let oe=document.createElement(`canvas`);oe.width=oe.height=96;let se=oe.getContext(`2d`),ce=se.createRadialGradient(48,48,0,48,48,48);for(let[e,t]of[[0,1],[.12,.54],[.29,.214],[.63,.045],[1,0]])ce.addColorStop(e,`rgba(255,255,255,`+t+`)`);se.fillStyle=ce,se.fillRect(0,0,96,96);let le=new fe(oe),ue=B0(le),de=[B0(le),B0(le)];ue.material.addEventListener(`dispose`,()=>le.dispose()),ee.add(ue);let pe=new Ht;pe.name=`Spindle thread`,pe.visible=!1;let me=B0(le);for(let e=0;e<(l?16:29);e++)pe.add(me.clone());let he=B0(le);he.name=`Palm light`,pe.add(he),n.add(pe),de[0].position.set(_-.089,v+.59,y+.098),de[1].position.set(d,f+1.159,p+.916),n.add(...de);let ge=new bt(c,new $e({map:i.flax,color:0xffcd6b}),l?26:53),_e=new ae;ge.boundingSphere=new Ke(new N(0,1.83,0),3.38),ge.instanceMatrix.setUsage(Mt),ge.name=`Beacon sparks`,ee.add(ge);let ve=matchMedia(`(prefers-reduced-motion: reduce)`),ye=L0();return(e,t,n)=>{let r=ye(e,t,n),{live:i,impact:a}=r,o=ve.matches?0:r.flash,s=ve.matches&&i?.31:r.power,c=ve.matches&&t.letter?1:r.drop;b.visible=de[0].visible=!t.key,C.visible=de[1].visible=!t.letter;for(let t of de)t.scale.setScalar(.436+.098*Math.sin(e*3.1)),t.material.opacity=.47+.174*Math.cos(e*3.1);let l=c*.753;if(x.rotation.x=l/.136,S.position.set(d,f+1.626-l,p+.136),S.rotation.y=.055*Math.sin(e*1.114)+.306*Math.sin(c*3.1),w.scale.y=.652+l,w.position.set(d,f+2.256-w.scale.y/2,p+.136),T.material.uniforms.clock.value=e,T.material.uniforms.elapsed.value=Math.min(8,a),te.rotation.x=-.337+s*.239,ne.rotation.y=i&&!ve.matches?.461*Math.sin(.915*e):-.206,re.material.uniforms.power.value=s,re.material.uniforms.clock.value=e,ie.intensity=s*11.4,ue.scale.setScalar(2.22+o*2.35),ue.material.opacity=.9*s,ue.visible=i,ge.visible=i&&!ve.matches,ge.visible){for(let t=0;t<ge.count;t++){let n=(e*(.269+.053*Math.sin(t))+.618034*t)%1,r=t*2.41+n*4.74,i=.192+n*.68;_e.position.set(i*Math.cos(r)+n*n*.42,3.98*n,i*Math.sin(r));let a=(.009+.009*o)*Math.sin(Math.PI*n);_e.scale.set(a,a*(1.9+Math.cos(t)),a),_e.updateMatrix(),ge.setMatrixAt(t,_e.matrix)}ge.instanceMatrix.needsUpdate=!0}}}function U0(e){let t=[[.172,.068],[.172,.146],[.151,.155],[.144,.18],[.15,.204],[.142,.219],[.125,.242],[.125,.489],[.139,.505],[.142,.518],[.136,.536],[.16,.562],[.165,.619],[.156,.636],[.11,.636],[.103,.62],[.095,.568],[.085,.134],[0,.134]],n=new ct(t.map(e=>new Wt(...e)),e?12:22),{position:r,uv:i}=n.attributes,a=[];for(let e=0;e<r.count;e++){let n=e%t.length,o=n>=15?.036:n>=13?.34:n===6||n===9?.56:1;a.push(o,o,o),i.setY(e,r.getY(e)*.78)}return n.name=`Fired chimney pot`,n.setAttribute(`color`,new M(a,3)),n}function W0(e,t,n,r){let i=e-t*4,a=i*2.08+n,o=.54+.22*Math.sin(i*1.04)+.16*Math.sin(i*1.76-.4),s=t*t*(2.5+o);return r.set(s*.32+t*(.218*Math.sin(a)+.083*Math.cos(a*2.63)),5.3*t-1.42*t*t,-s+.243*t*Math.sin(a*1.34))}function G0(e,t){let n=[],r=[],i=[],a=[];for(let[e,o,s,c]of t)for(let t=0;t<=28;t++){let l=n.length/3;for(let a of[0,1])n.push(e,o,s),r.push(a,t/28),i.push(c);t&&a.push(l-2,l-1,l,l,l-1,l+1)}let o=new oe,s=new M(n,3).setUsage(Mt);o.setAttribute(`position`,s),o.setAttribute(`uv`,new M(r,2)),o.setAttribute(`seed`,new M(i,1)),o.setIndex(a),o.computeBoundingSphere(),o.boundingSphere.radius+=8;let c={value:0},l=new $e({map:Ng(),transparent:!0,side:2,forceSinglePass:!0,depthWrite:!1,color:0xdfd7c6});l.onBeforeCompile=e=>{e.uniforms.seconds=c,e.vertexShader=`attribute float seed; varying float phase;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      phase=seed;
      mvPosition.x+=(uv.x*2.-1.)*(.176+1.66*uv.y);
      gl_Position=projectionMatrix*mvPosition;
    `),e.fragmentShader=`uniform float seconds; varying float phase;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      float h=vMapUv.y,x=2.*vMapUv.x-1.;
      vec2 p=vec2(phase+.29*x,1.92*h-.48*seconds);
      float curl=texture2D(map,p).r-.5;
      float wisp=texture2D(map,p*2.24+.32*curl+vec2(.13*seconds,phase)).r;
      float density=clamp(.24+.87*curl+.66*wisp,0.,1.);
      float offset=x+(.38+.55*h)*curl;
      float edge=(1.-smoothstep(.66,1.,abs(x)))*exp(-6.3*offset*offset);
      diffuseColor.a*=edge*density*(1.-smoothstep(.04,1.,h))*smoothstep(0.,.04,h)*.69;
      diffuseColor.rgb*=.64+.34*wisp;
    `)};let u=new F(o,l);u.name=`Hearth smoke`,e.add(u);let d=new N,f;return(e,n)=>{let r=n?0:e;if(r===f)return;c.value=r,f=r;let i=0;for(let[e,n,a,o]of t)for(let t=0;t<=28;t++){W0(r,t/28,o,d);for(let t=0;t<2;t++)s.setXYZ(i++,e+d.x,n+d.y,a+d.z)}s.needsUpdate=!0}}var K0=[[2.67,3.15,0xc17a56],[1.93,.89,0xa84b33],[3.18,3.15,5537413],[1.55,.29,6521476],[2.03,3.15,0xbc7652],[2.39,1.71,5662582],[2.06,3.15,6832952],[2.26,.75,9130294],[1.74,3.15,5599604],[2.44,1.3,9588281]],q0=3.48,J0=3.15;function Y0(e,t,n,r,i=q0,a=J0){let o=[],s=[],c=[],l=[],u=(u,d)=>{let f=d?a-t:i;if(!f)return;let p=d?i:a,m=d?0:t,h=Math.hypot(f,e),g=Math.round(h/(n?.312:.235)),_=n?Math.round(2*p/.24):1,v=2*p/_,y=n?r?4:6:1,b=n?.052:0,x=n?.034:.022,S=e=>b*.5*(1+Math.cos(2*Math.PI*(e+p)/v)),C=(t,r,l,p,m=0)=>{let _=d?a-r*f:i-r*f;return d?o.push(-u*t,e*r+l,u*_):o.push(u*_,e*r+l,u*t),s.push(t/(n?1.7:3.34),(n?r*h/1.94:(r*g+.29)/26)+m),c.push(p,p,p),o.length/3-1};for(let e=0;e<g;e++){let t=e/g,r=(e+1)/g,i=p+(m-p)*t,a=p+(m-p)*r,o=_*y,s;for(let c=0;c<=o;c++){let u=(c-o*.5)*v/y;if(u<=-i-v/y||u>=i+v/y)continue;let d=Math.max(-i,Math.min(i,u)),f=Math.max(-a,Math.min(a,u)),p=S(d),m=n?.74+.46*Math.sin(c/y*5.413+e*17.64)**2:1,h=C(d,t,x+p,m),g=s&&s[5]===f?s[1]:C(f,r,S(f),.81*m),_=C(d,t,x+p,.48*m),b=C(d,t,e?p-.002:-.032,.41*m,-.016);if(s){let[e,t,n,r,i,a]=s;d>i&&l.push(e,t,h,r,n,b,b,n,_),f>a&&l.push(h,t,g)}s=[h,g,_,b,d,f]}}};for(let e of[-1,1])u(e,!1),u(e,!0);let d=new oe;return d.name=n?`Pan tiles`:`Stepped slates`,d.setAttribute(`position`,new M(o,3)),d.setAttribute(`color`,new M(c,3)),d.setAttribute(`uv`,new M(s,2)),d.setIndex(l),d.computeVertexNormals(),d}function X0(){let e=new Nt;e.moveTo(-.5,0);for(let t=0;t<12;t++){let n=(t-5.5)/12;t||e.lineTo(-.5,-.067),e.quadraticCurveTo(n-.019,-.053,n-.011,-.165),e.lineTo(n,-.204),e.lineTo(n+.011,-.165),e.quadraticCurveTo(n+.019,-.053,n+1/24,-.067);let r=new _t;r.moveTo(n,-.025),r.lineTo(n+.011,-.08),r.lineTo(n,-.136),r.lineTo(n-.011,-.08),e.holes.push(r)}e.lineTo(.5,0);let t=new We(e,{depth:.052,curveSegments:4,bevelEnabled:!1});return t.name=`Pierced bargeboard`,t.translate(0,0,-.026)}function Z0({put:e,prefab:t,box:n,orb:r,cyl:i,mapped:a,timber:o,black:s,lime:c,brass:l,wall:u,mobile:d=!1}){let f=a(`roof_slates_02`,0xffffff),p=a(`worn_mossy_plasterwall`,0xffe6c6);p.normalScale.setScalar(.32);for(let e of[f,p])e.side=2,e.vertexColors=!0;let m=a(`worn_mossy_plasterwall`,0xffefdd),h=X0(),g=new ct([[0,-.5],[.114,-.5],[.125,-.38],[.13,.297],[.15,.34],[.15,.46],[.134,.5],[0,.5]].map(e=>new Wt(...e)),d?8:14);g.rotateZ(-Math.PI/2),g.name=`Ridge tiles`;function _(t,n,r,i,a,o,s,c=1){let l=Math.ceil(i/(.455*c)),u=i/l,d=Math.cos(o);for(let i=0;i<l;i++){let f=u*(i+.5-l/2);e(g,m,t+f*Math.cos(a)*d,n+f*Math.sin(o),r-f*Math.sin(a)*d,u+.012,c,c,a,o,0,s)}}let v=new Map,y=new he(new Nt([new Wt(-3,0),new Wt(3,0),new Wt(0,1)]));return(a,g,b,x,S)=>{let[C,w,T]=K0[x],E=w===J0,D=[0,1,4,7,9].includes(x);v.has(x)||v.set(x,Y0(C,w,D,d)),e(v.get(x),D?p:f,a,g,b,1,1,1,0,0,0,T),_(a,g+C+.056,b,w*2+.32,Math.PI/2,0,T);let O=Math.hypot(q0,J0-w),k=Math.hypot(O,C),A=Math.atan2(C,O);for(let O of[-1,1]){let j=O>0?0:Math.PI;e(n,s,a+O*3.44,g-.113,b,.141,.227,J0*2),e(n,o,a,g-.086,b+O*3.073,q0*2,.23,.162),e(r,l,a,g+C+.214,b+O*w,.093,.17,.093),e(i,l,a,g+C+.203,b+O*w,.129,.054,.129);for(let t of[-1,1]){let r=-O*t*Math.atan2(J0-w,q0),i=a+t*q0/2,u=b+O*(J0+w)/2;if(e(n,o,i,g+C*.5-.098,u,k+.18,.24,.207,r,-t*A),!E)_(i,g+C*.5+.053,u,k+.13,r,-t*A,T);else{e(n,m,i,g+C*.5+.042,u,k+.13,.139,.23,r,-t*A,0,T),(x===0||x===2)&&(e(h,o,i,g+C*.5-.161,u+O*.076,k-.105,1,1,0,-t*A),e(n,l,i,g+C*.5-.143,u+O*.111,k+.08,.031,.029,0,-t*A)),e(n,c,i,g+C*.5-.052,u+O*.103,k,.041,.044,0,-t*A),e(n,s,a+t*1.86,g+C*.196,b+O*2.604,.133,C*.439,.184,0,.49*t);for(let r=0;r<5;r++){let i=.43+r*.618;e(n,o,a+t*i,g+C*(1-i/q0)-.247,b+O*2.846,.127,.146,.586)}}}if(E){if(e(y,u,a,g-.029,b+O*2.55,1,C+.048,1,j,0,0,S),x===2&&O>0){for(let e of[-1,0,1])t(`Fanlight`,a+e*1.241,g+.21,b+2.579,j,e?.702:1.04,x,e);e(n,o,a,g+.078,b+2.71,3.78,.182,.44)}else x===2?t(`GuildDial`,a,g+1.178,b+O*2.61,j,.978):t(`Fanlight`,a,g+.206,b+O*2.56,j,Math.min(.911,C*.374),x,O)}else if(x===1||x===5){let r=g+1.134,i=b+O*2.94;e(n,o,a,g+.504,b+2.146*O,1.4,1.12,1.56),e(y,u,a,r-.1,i,.239,.653,1,j,0,0,S),t(`Fanlight`,a,g+.061,i,j,.692,x,O);let s=`dormer`+x;v.has(s)||v.set(s,Y0(.732,.992,D,d,.836,.992)),e(v.get(s),D?p:f,a,r-.12,b+O*2.13,1,1,1,0,0,0,T),_(a,r+.66,b+O*2.13,2.067,Math.PI/2,0,T,.737);for(let t of[-1,1])e(n,o,a+t*.408,r+.214,b+O*2.13,1.1,.115,1.966,0,-t*.719,0),e(n,m,a+t*.418,r+.258,b+O*3.114,1.217,.125,.133,0,-t*.719,0,T)}}return x===0&&t(`GuildLantern`,a,g+C+.175,b+.55,0,1.08),C}}var Q0={x:126.87,z:34.05,yaw:-Math.PI/2-.365},$0=Math.cos(Q0.yaw),ev=Math.sin(Q0.yaw);function tv(e,t){return[Q0.x+$0*e+ev*t,Q0.z+$0*t-ev*e]}function nv(e,t){let n=e-Q0.x,r=t-Q0.z,i=$0*n-ev*r,a=ev*n+$0*r;return Math.max(Math.abs(i-4.9)-9.69,Math.abs(a-1.6)-7.41)}function rv({put:e,prefab:t,card:n,firs:r,birch:i,rock:a,stones:o,ivy:s,strand:c,mobile:l}){let u=76045,d=(e,t)=>e+(t-e)*((u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296);t(`Abbey`,Q0.x,0,Q0.z,Q0.yaw);let f=[[-3.61,-.3,1.96,2.89,1.51],[-2.25,-2.61,2.81,3.68,3.312],[1.71,-4.75,4.87,3.49,4.66],[7.87,-4.56,5.16,4.82,5.21],[12.13,-2.11,4.52,4.86,4.05],[10.83,1.93,3.42,3.44,2.93],[9.58,4.14,2.63,2.581,1.76],[9.32,6.42,2.17,2.33,.79],[12.94,3.82,2.69,2.81,1.36],[15.48,.61,2.71,3.68,2.37],[15.75,-3.49,3.45,3.78,4.64],[14,-7.59,6.13,4.79,7.23],[7.17,-9.41,6.86,3.79,4.85],[.71,-8.31,4.61,3.49,3.11]];function p(t,a,o,s,c,l=!1){let[u,f]=tv(t,a),p=c?s*d(.125,.211):s*d(.39,.58),m=c?9416833:[0xebe2ae,0xaac18e,0xcac582,0xbdd9a1][Math.floor(d(0,4))],h=d(0,6.28),g=d(-.07,.08);l||e(n,c?r:i,u,o-s*.15,f,p,s,p,h,g,0,m,!1)}for(let[t,n,r,i,s]of f)for(let c=0;c<8;c++){let u=c*2.4,f=c?.66:0,[m,h]=tv(t+f*r*Math.sin(u),n+f*i*Math.cos(u)),g=s*(c?d(.38,.93):1),_=c?d(.31,.61):1,v=o[c%3],y=Q0.yaw+d(-.37,.37),b=new N(m,(g-1.78)*.5,h),x=new N(r*_,(g+1.78)*.71,i*_),S=new qt().makeRotationY(y).scale(x).setPosition(b);e(v,a,...b,...x,y,0,0,c%2?0xa9aba0:0xc9bb9d,!1);let C=v.attributes.position;for(let e=0;e<(c?6:11);e++){let t=new N().fromBufferAttribute(C,Math.floor(d(0,C.count))).applyMatrix4(S);if(t.y<.03||t.y<g*.34)continue;let n=t.x-Q0.x,r=t.z-Q0.z,i=$0*n-ev*r,a=ev*n+$0*r;if(i>-4.56&&i<9.21&&a>-3.2)continue;let o=e%3==0&&t.y>1.3;p(i,a,t.y,o?d(1.86,4.72):d(.55,1.624),o,l&&e%3==2)}}for(let[e,t,n,r]of[[-1.72,5.91,3.36,5.61],[5.953,5.79,3.36,5.17],[6.62,6.94,2.07,3.77],[-1.47,6.89,2.07,3.81],[9.32,2.25,4.45,2.83],[10.32,2.39,4.45,3.24]])p(e,t,n,r,!0);function m(t,n,r,i,a){let o=Math.ceil(i*4.3);for(let l=0;l<o;l++){let u=(l+.5)/o-.5,f=a*d(.37,1.05)*(.72+.24*Math.cos(14*u+.893*t))*(1-2.57*u*u);for(let a=0;a<f;a+=.37){let[o,p]=tv(t+u*i+.127*Math.sin(a*2+l),r),m=d(.49,.828)*(1-.24*a/f);e(c,s,o,n+.17-a,p,m,m,m,Q0.yaw+Math.PI/2+d(-.16,.16),d(-.13,.14),.12*Math.sin(a+l),l%3?8497511:0xbbc671,!1)}}}for(let e of[[1.03,1.62,8.85,2.74,1.45],[7.17,1.62,8.85,2.58,1.71],[5.43,3.31,6.58,2.13,1.23],[-.215,3.31,6.6,2.68,1.78],[2.28,5.58,4.64,1.51,1.92],[5.24,7.465,2.49,1.723,2.27],[-3.73,5.43,2.54,1.32,2.45]])m(...e)}var iv=Math.PI*2,av=P.lerp,ov=e=>e*e*(3-2*e);function sv(e,t){let n=Math.floor(e),r=Math.floor(t),i=ov(e-n),a=ov(t-r),o=(e,t)=>{let n=Math.imul(e,0x5f356495)^Math.imul(t,0xe336beb9);return n=Math.imul(n^n>>>15,0x85ebca77),((n^n>>>13)>>>0)/0x80000000-1};return av(av(o(n,r),o(n+1,r),i),av(o(n,r+1),o(n+1,r+1),i),a)}function cv(e,t,n){let r=Math.hypot(e,t),i=P.smoothstep(r,54,94),a=n?0:1-P.smoothstep(Math.hypot((e+15)*.71,t+51),7,17),o=12*Math.exp(-((e-63)**2+(t-3)**2)/440),s=9*Math.exp(-((e+57)**2+(t+11)**2)/158),c=r-64+sv(e*.039,t*.039)*11-o+s,l=10*Math.exp(-((e-47)**2+(t+54)**2)/220)+7*Math.exp(-((e+65)**2+(t-16)**2)/380),u=sv(e*.067,t*.051)*3.16+sv(e*.153,t*.154)*1.61,d=sv(e*.36,t*.31)*.8+sv(e*.83,t*.96)*.38+sv(e*1.63,t*1.32)*.19,f=Math.max(a*9.2-3,Math.min(2.4,c*.53)+i*9+l)+s*.78+d+(.57+i)*u+i*sv(.021*e,.031*t)*11;return!n||t>-35||e<-43||e>4?f:Math.max(n(e,t),f-8*(1-P.smoothstep(-t,44,58)))}function lv({put:e,mapped:t,tex:n,mobile:r,r:i,peninsula:a}){let o=(e,t)=>cv(e,t,a),s=r?416:719,c=r?58:86,l=new oe,u=[],d=[],f=[],p=[];for(let e=0;e<=s;e++){let t=e/s*iv;for(let n=0;n<=c;n++){let r=33+64*n/c,i=r*Math.sin(t),a=r*Math.cos(t),l=o(i,a),m=Math.hypot(o(i+.41,a)-l,o(i,a+.41)-l),h=P.smoothstep(m,.08,.56),g=.76+.24*sv(i*.244,a*.23);d.push(g*(.24+.66*h),g*(.39+.5*h),g*(.16+.68*h)),u.push(i,l,a),f.push(e/s*76,(r+l*.44)*.19);let _=u.length/3-1;e&&n&&p.push(_-c-2,_-c-1,_,_-c-2,_,_-1)}}for(let[e,t,n]of[[`position`,u,3],[`uv`,f,2],[`color`,d,3]])l.setAttribute(e,new M(t,n));l.setIndex(p),l.computeVertexNormals();let m=t(`marble_cliff_02`,0xb6b8b2);m.vertexColors=!0,m.onBeforeCompile=e=>{e.uniforms.moss={value:n.leafy_grass},e.fragmentShader=`uniform sampler2D moss;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec3 soil=texture2D(moss,vMapUv*.54).rgb;
      float mossy=(.55+.45*smoothstep(.07,.6,soil.g))*(1.-smoothstep(.24,.57,vColor.r));
      diffuseColor.rgb=mix(diffuseColor.rgb,soil*vec3(.69,.77,.56),mossy);
    `)},e(l,m,0,0,0,1,1,1,0,0,0,0xffffff,!1);let h=t(`marble_cliff_02`,0xb7b9ac),g=[0,1,2].map(e=>fv(e,r?2:4)),_=[0,1,2].map(e=>fv(e,1));for(let[t,n,s,c]of[[-54,-9,13,6.1],[-58,24,7,3],[53,-15,6,5],[49,22,6,2.1],[12,63,8,2],[-39,44,12,2.1],[-29,48,9,1.1],[42,37,8,2.61],[-25,-49,7,4.6],[30,-55,5,3]])if(!(a&&t===-25))for(let a=0;a<(r?27:61);a++){let r=i(0,iv),l=Math.sqrt(i(0,1)),u=t+Math.sin(r)*s*l,d=n+Math.cos(r)*s*l,f=c*(.19+(1-l)*.87)*i(.51,1.08),p=Math.max(-.61,o(u,d)-.14*f);e(g[a%3],h,u,p,d,f*i(.78,1.24),f,f*i(.78,1.23),i(-.6,.6),i(-.24,.23),i(-.23,.27),a%3?0xcbd0be:8752785,!1)}for(let t=0;t<(r?434:914);t++){let n=t/914*iv*(r?2.104:1),a=Math.sin(n),s=Math.cos(n),c=39;for(;c<81&&o(c*a,c*s)<-.38;)c+=.82;if(!(c>=81||sv(a*7,s*8)<-.53))for(let t=0;t<3;t++){let r=c+i(-1.35,2.31),l=r*a,u=s*r,d=o(l,u),f=i(.19,1.06);d<-1.28||d>.76||e(_[t],h,l,Math.max(-.69,d-.09),u,f*1.41,f,f*.87,n,0,0,9015937,!1)}}let v=e=>new $e({map:e,color:new $t(3.21,3.12,2.85),alphaTest:.21,side:2}),y=v(n.fir_tree_01),b=v(n.island_tree_01),x=Cl();for(let t=0;t<(r?4e3:8200);t++){let n=i(0,iv),r=i(56,92),a=r*Math.sin(n),s=r*Math.cos(n),c=o(a,s),l=sv(a*.113,s*.099);if(c<-.22||c>19||l<-.49||Math.abs(o(a+.65,s)-c)>1.19)continue;let u=c>3.64&&sv(.081*a+1,s*.092)+i(-.41,.4)>.02,d=i(1.59,5.83)*(1+.62*l),f=d*(u?i(.33,.56):i(.34,.52)),p=u?[9349777,0xc0be8e,9941439][t%3]:[0xecc476,0xffdc95,0xb7d494,0xebee9e,9551246][t%5],m=i(-.14,.14);e(x,u?y:b,a,c-.39,s,f,d,f,i(0,6.28),m,0,p,!1)}if(!a)for(let t=0;t<(r?205:476);t++){let n=i(-33,-1),r=i(-53,-34),a=o(n,r);if(a<.04||a>5.5)continue;let s=i(1.39,4.28),c=s*i(.25,.33);e(x,t%3?b:y,n,a-.37,r,c,s,c,i(0,iv),i(-.07,.07),0,0xfbe9c1,!1)}}function uv(e,t,n,r){let i=[],a=new oe;for(let[t,n]of Object.entries(e.attributes))a.setAttribute(t,n);let o=2*(t+1);for(let r=0;r<e.attributes.position.count;r+=o)for(let e=r;e<r+2*t;e+=n*2){let t=e+n*2;i.push(e,e+1,t+1,e,t+1,t)}return a.setIndex(i),e.userData.tiers={far:a,reach:r,cell:3},e}function dv(e){let t=[],n=[],r=[],i=[];for(let e=0;e<14;e++){let a=e*2.39996,o=Math.cos(a),s=Math.sin(a),c=.14+.095*Math.sin(e*3.94),l=.086*Math.sqrt(e+1);for(let e=0;e<=3;e++){let a=e/3;for(let e of[-1,1]){let i=l+.082*a*a,u=e*(.008-.007*a);t.push(o*i-s*u,c*a,s*i+o*u),n.push(.15+a*.4,.26+.19*e),r.push(.23+.6*a,.32+.65*a,.11+.36*a)}let u=t.length/3-1;e&&i.push(u-3,u-2,u,u-3,u,u-1)}}let a=new oe;return a.setAttribute(`position`,new M(t,3)),a.setAttribute(`color`,new M(r,3)),a.setAttribute(`uv`,new M(n,2)),a.setIndex(i),a.computeVertexNormals(),e===void 0?a:uv(a,3,3,e?12:19)}function fv(e,t){let n=new pt(1,t),r=n.attributes.position,i=e=>Math.sign(e)*Math.abs(e)**.72;for(let t=0;t<r.count;t++){let n=r.getX(t),a=r.getY(t),o=r.getZ(t),s=sv(2.61*n+e,3.8*o-a),c=a+.18*n-.13*o,l=.84+.072*Math.sin(11*c+e)+.18*s+.048*sv(7*n,9*o);r.setXYZ(t,i(n)*l+a*.26,.71*i(a)+.095*s-.13*n+.068*o,i(o)*l)}return n.computeVertexNormals(),n}function pv(e,t){let n=fv(e,t?3:5);return n.name=`Field stone`,qe(n,.91)}function mv(e,t){let n=e(`marble_cliff_02`,0xe8edec);return n.onBeforeCompile=e=>{e.uniforms.sward={value:t.leafy_grass},e.vertexShader=`varying vec4 ledge;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      ledge=vec4((instanceMatrix*vec4(position,1.)).xyz,position.y);
    `),e.fragmentShader=`varying vec4 ledge; uniform sampler2D sward;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 n=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec3 w=n*n;
      w*=w;
      w/=w.x+w.y+w.z;
      vec3 cut=ledge.xyz*.586;
      vec3 grain=texture2D(map,cut.zy).rgb*w.x+
        texture2D(map,cut.xz).rgb*w.y+texture2D(map,cut.xy).rgb*w.z;
      vec3 turf=texture2D(sward,cut.xz+cut.y*vec2(.36,-.79)).rgb;
      float top=smoothstep(.22,.87,n.y);
      float fleck=grain.g*.44+turf.g+.075*top;
      float moss=smoothstep(.354,.484,fleck);
      vec3 limestone=mix(grain,vec3(dot(grain,vec3(.29,.57,.14))),.56)*vec3(.97,1.04,1.14);
      vec3 patina=turf*vec3(.24,.45,.078)+vec3(.018,.021,.005);
      vec3 face=mix(limestone,patina,moss);
      float lichen=smoothstep(.497,.578,fleck+.034*top);
      diffuseColor.rgb*=mix(face,vec3(.39,.429,.266),lichen*.76);
      diffuseColor.rgb*=.49+.71*smoothstep(-.14,.42,ledge.w);
    `).replace(`#include <normal_fragment_maps>`,`
      vec2 nx=texture2D(normalMap,cut.zy).xy-.5;
      vec2 ny=texture2D(normalMap,cut.xz).xy-.5;
      vec2 nz=texture2D(normalMap,cut.xy).xy-.5;
      vec3 bump=vec3(0.,nx.yx)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz,0.)*w.z;
      normal=normalize(normal+mat3(viewMatrix)*bump*(1.68-.71*moss));
    `)},n}function hv(e){let t=[],n=[],r=[],i=[];for(let a=0;a<(e?8:14);a++){let e=a*2.39996,o=Math.cos(e),s=Math.sin(e),c=.49+.41*Math.sin(a*3.58)**2,l=.08+.27*Math.abs(Math.sin(a*1.49));for(let e=0;e<=4;e++){let u=e*.25,d=(1-.95*u*u)*(.016+.006*Math.cos(a*17)),f=l*(.15+u*u);for(let e of[-1,1])t.push(o*f-s*e*d,-.08+c*u-.74*l*u**4,s*f+o*e*d),r.push(.39+e*.046,.3+.45*u),n.push(.06+.69*u*u,.11+.79*u,.046+.24*u*u);let p=t.length/3-1;e&&i.push(p-3,p-2,p,p-3,p,p-1)}}let a=new oe;for(let[e,i,o]of[[`position`,t,3],[`uv`,r,2],[`color`,n,3]])a.setAttribute(e,new M(i,o));return a.setIndex(i),a.computeVertexNormals(),uv(a,4,2,e?18:27)}function gv({terrain:e,put:t,mapped:n,mobile:r,r:i,land:a,river:o,road:s,rock:c,occlude:l}){let u=Du(e),d=hv(r),f=[0,1,2].map(e=>fv(e,+!r)),p=n(`leafy_grass`,0xe8ecae);p.side=2,p.vertexColors=!0;let m=new Ie(.019,.024,.23,7),h=new Ie(.006,.011,1,5),g=n(`bark_brown_01`,6833197),_=n(`leafy_grass`,0xa3bd63);for(let e=0;e<11e3;e++){let n=i(-75,67),v=e%4?i(-71,69):o(n)+i(-4.3,4.3),y=a(v,n);if(y<-.82||y>.33||s(v,n)<2.05||v>39&&Math.abs(n-20)<2.4)continue;let b=sv(.37*v,.32*n);if(!(b<-.35))for(let o=0;o<(r?3:6);o++){let r=o*2.4,y=v+Math.sin(r)*.47,x=n+Math.cos(r)*.47,S=a(y,x);if(S<-.94||S>.52||s(y,x)<1.76)continue;let C=u(y,x).y;if(o===0||b<-.1){let n=i(.076,.48);t(f[e%3],c,y,C-.11*n,x,n*1.16,n*.73,n,r,0,0,9013372,!1),l(y,x,1.53*n,.68)}else{let e=i(.66,1.46)*(.78+.46*b);t(d,p,y,C-.029,x,e,e,e,r,0,0,o%2?0x99ac61:0xffeaaa,!1),o===2&&b>.19&&(t(h,_,y,C+e*.46,x,1,e,1),t(m,g,y,C+e*.986,x,1,e,1))}}}}function _v({put:e,prefab:t,tex:n,mapped:r,mobile:i,box:a,brass:o,pressure:s={value:.41}}){let c=r(`marble_cliff_02`,0xd3cfc4),l=r(`marble_cliff_02`,0xb7b9ac);c.vertexColors=!0,c.onBeforeCompile=e=>{e.uniforms.discharge=s,e.uniforms.sward={value:n.leafy_grass},e.vertexShader=`varying vec3 cragPoint,cragNormal;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      cragPoint=(instanceMatrix*vec4(position,1.)).xyz;
      cragNormal=normal;
    `),e.fragmentShader=`varying vec3 cragPoint,cragNormal; uniform sampler2D sward; uniform float discharge;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 w=cragNormal*cragNormal;
      w*=w;
      w/=max(.001,w.x+w.y+w.z);
      vec3 p=cragPoint;
      float bed=dot(p,vec3(-.143,1.,.106));
      vec3 grain=texture2D(map,vec2(p.z*.071-p.x*.067,bed*.107)).rgb;
      float dark=dot(grain,vec3(.39,.48,.13));
      vec3 cut=p*vec3(.241,.242,.237)+.057*grain;
      cut.y+=.118*bed;
      vec3 limestone=texture2D(map,cut.zy).rgb*w.x+
        texture2D(map,cut.xz).rgb*w.y+texture2D(map,cut.xy).rgb*w.z;
      float seam=abs(fract(.87*bed+.5*grain.g+.11*limestone.g)-.5);
      float cleft=1.-smoothstep(.0,.072+fwidth(seam),seam);
      float edge=1.-smoothstep(.028,.07+fwidth(seam),abs(seam-.09));
      float relief=(1.-w.y)*(.17*edge-.29*cleft)*(1.-smoothstep(.12,.47,fwidth(bed)));
      diffuseColor.rgb*=mix(limestone,grain,.18)*mix(vec3(.48,.62,.76),vec3(1.34,1.22,1.05),smoothstep(.03,.46,dark));
      diffuseColor.rgb*=1.+relief;
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(.26,roughnessFactor,dry);
    `).replace(`#include <normal_fragment_maps>`,`
      vec2 nx=texture2D(normalMap,cut.zy).xy-.5;
      vec2 ny=texture2D(normalMap,cut.xz).xy-.5;
      vec2 nz=texture2D(normalMap,cut.xy).xy-.5;
      vec3 bump=vec3(0.,nx.yx)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz,0.)*w.z;
      bump.y+=.52*relief;
      normal=normalize(normal+mat3(viewMatrix)*bump*1.35);
    `).replace(`#include <color_fragment>`,`
      vec3 turf=texture2D(sward,p.xz*.323+grain.rg*.26).rgb;
      float cover=smoothstep(.25,.68,vColor.g*.85+1.27*turf.g+grain.g*.51-.23);
      float stain=smoothstep(-.25,.84,p.y+.54*limestone.g);
      vec2 gorge=p.xz-vec2(79.7,5.8);
      float depth=dot(gorge,vec2(-.8,.6));
      float side=abs(dot(gorge,vec2(.6,.8)));
      float runnel=side-.57*grain.r-.21*limestone.g;
      float wet=(1.-smoothstep(.6,1.56+2.42*discharge,runnel))*(1.-smoothstep(3.,6.,abs(depth)));
      wet*=1.-smoothstep(5.93,6.45,p.y);
      float dry=min(vColor.r,stain)*(1.-.84*wet);
      diffuseColor.rgb=mix(diffuseColor.rgb,turf*vec3(.37,.57,.24)*(.61+1.86*dark),cover*dry)*vColor.b;
      diffuseColor.rgb*=mix(vec3(.17,.28,.31),vec3(1.),dry);
    `)};let u=new $e({map:n.fir_tree_01,color:new $t(2.1,2.72,2.66),alphaTest:.27,side:2}),d=new $e({map:n.island_tree_01,color:new $t(3.1,3.21,2.32),alphaTest:.23,side:2}),f=Cl(),p=[0,1,2].map(e=>fv(e,1));for(let[t,[n,r,a,o,s]]of[[92,-5,20,28,12.4],[78,11,6,6,2.7],[96,53,24,17,11.3],[73,66,8,7,3.4],[-32,100,31,11,8.7],[-93,-55,19,38,12.1],[-94,29,8,13,3.4],[37,-102,28,12,8.4],[123,5,16,27,17.4],[137,59,19,30,24]].entries()){let m=6841+t*173,h=(e,t)=>e+(t-e)*((m=Math.imul(m,1664525)+0x3c6ef35f>>>0)/4294967296),g=Math.max(a,o)*2.65,_=Math.ceil(g/(i?1.32:.91)/(t>=8?1.72:1)),v=new xe(g,g,_,_).rotateX(-Math.PI/2);v.name=`Skerry `+t;let{position:y,uv:b}=v.attributes,x=[];for(let e=0;e<y.count;e++){let i=y.getX(e),c=y.getZ(e),l=i/a,u=c/o,d=sv(i*.243,c*.281)+.41*sv(i*.68,c*.57),f=sv(i*.11,c*.13),p=1-Math.hypot(l,u)+.108*d+.11*Math.sin(6*u+t)*Math.cos(3*l),m=P.smoothstep(p,.12,.43),h=1+.22*Math.sin(3*l+t)+.32*f,g=s*(.42*p+.53*m*h+.063*d)-.78;if(g+=.31*Math.sin(g*2.7+i*.42)+.22*d,t>=8){let e=nv(n+i,r+c);g=Math.min(g,-1.2+Math.max(0,e-1.11)*1.69)}if(t===8&&(g=Math.min(g,(32-r-c)*.33)),t===9&&(g=Math.min(g,(r+c-29)*.57)),t<3&&(g=Math.min(g,Math.abs(r+c-26)-9.8)),t===0&&(g=Math.min(g,6.6+.24*Math.hypot(i,c)+.67*d)),t===2&&(g+=Math.max(0,m*(.38*i+5.7*f))),t<4){let e=n+i,t=r+c,a=t<26?e-79-.34*(t-6):e-81+.53*(t-52),o=t<26?Math.max(a,4-t):Math.max(a,50-t-(88-e)*1.62),s=t<26?o:Math.min(o,e-77),l=t<26?.29+.58*d:.38+.42*d;g=Math.min(g,l+Math.max(0,s+1.3)*1.44),t>26&&t<53&&e<88&&(g=Math.min(g,.33+.5*d+Math.max(0,e-85+.55*(t-46))*1.47)),t<26&&t>5&&t<12&&(g=Math.min(g,-1.1+Math.max(0,e-77)*1.89+Math.max(0,t-9.2)*.93))}t<=1&&(g=vr(n+i,r+c,g));let _=P.smoothstep(g,-.48,.46);x.push(_,0,.68+.23*d+.11*f),y.setY(e,g),b.setXY(e,i*.174,c*.174)}v.computeVertexNormals();let{normal:S}=v.attributes;for(let e=0;e<y.count;e++){let t=P.smoothstep(S.getY(e),.48,.87);x[e*3+1]=t*P.smoothstep(y.getY(e),-.17,.8),x[e*3+2]*=.74+.26*t}v.setAttribute(`color`,new M(x,3)),e(v,c,n,0,r,1,1,1,0,0,0,0xffffff,!1);let C=Du(v);for(let s=0;s<a*o*(t>=8?.79:2.5);s++){let c=h(-1.14,1.14)*a,m=h(-1.14,1.14)*o,{y:g,sx:_,sz:v}=C(c,m),y=n+c,b=r+m,x=Math.hypot(_,v),S=h(0,iv),w=h(0,1),T=h(0,1),E=sv(y*.16,b*.18);if(t>=8&&nv(y,b)<.84||t<=1&&yr(y,b)||g<-1.32||t<3&&Math.abs(b-26)<8)continue;if(t<4&&y<89&&g<1.53&&x<1.76&&g>-.84){let t=.125+.536*T*T;if(i&&s%2!=0||e(p[s%3],l,y,g-.16*t,b,1.35*t,t*.82,t*.86,-.23+.81*w,.16*T,.074,[8885132,0xada084,0x99978c][s%3],!1),g<.24||T>.71)continue}if(g<.08||x>1.46||s%16==1){if(g>.21&&(t===0||t===2)&&y<91&&Math.abs(b-26)<28||s%3!=0||i&&s%6||x>2.21)continue;let n=g<.08?.14+.68*w:.53+1.32*w,r=g>.27&&x>1.46;e(p[s/3%3],l,y,g-n*.29,b,n*1.13,n*(r?1.52:.76),n*.94,.39+.47*T,.1,0,[0xc5c5b9,9674385,7896183,0xeddccb][s%4],!1);continue}if(t===0&&Math.hypot(c,m)<5.11||t<3&&Math.abs(y-92)<2.57&&Math.abs(b-26)<22)continue;let D=s%5==0&&x<1.08&&E>-.26;if(!D&&(E<-.42||i&&s%2))continue;let O=D&&g>2&&T+E>.55,k=D?(2.1+3.89*w+.87*E)*Math.min(1,.49+g*.32):.51+w*1.32,A=k*(D?(O?.25:.37)+.144*T:.59+.21*T),j=O?9416108:D?[0xf5c580,0xb6cb98,0xe3cd8c,9814440][s%4]:[0xa6c17c,0xb1b572,9152916][s%3];e(f,O?u:d,y,g-.15*k,b,A,k,A,S,.12*T-.06,0,j,!1)}}let m=-Math.PI/2;t(`Watergate`,92,0,26,m),t(`CarvedGate`,92,0,26,m);for(let e of[-1,1]){for(let n of[11.4,17.4])t(`OrchardBay`,92,0,26+e*n,m);e<0?t(`Belvedere`,92,11.32,17.59,m,1.08):t(`CopperLantern`,92,11.23,34.41,m,1.02)}for(let[t,n,r,i,a,o]of[[91.7,2.81,12.48,2.3,1.93,2.7],[89.43,1.43,13.43,2.19,1.78,1.73],[90.15,.22,14.1,1.14,1.09,1.65],[90.18,.44,38.94,1.69,1.79,1.76],[88.8,.07,38.32,1.37,.93,1.01],[90.67,1.13,40.31,1.67,1.82,2.2],[94.17,3.03,39.99,2.2,2.37,2.56],[93.4,2.67,12.01,2.01,2.72,2.43]]){let s=.37*Math.cos(t*13+r),c=p[Math.abs(Math.round(r))%3],u=new qt().makeRotationY(s).scale(new N(i,a,o)).setPosition(t,n,r);e(c,l,t,n,r,i,a,o,s,0,0,0xb7b9ac,!1);let m=c.attributes.position;for(let r=0;r<31;r++){let i=new N().fromBufferAttribute(m,(r*31+17)%m.count).applyMatrix4(u);if(i.y<n+.26||Math.abs(i.x-92)<1.17)continue;let a=.48+.511*Math.cos(23*r+t)**2;e(f,d,i.x,i.y-.19,i.z,.63*a,a,.51*a,2.399*r,0,0,r%3?0xaac774:0xf1d694,!1)}}let h=r(`white_sandstone_bricks_03`,0xe8cda3),g=r(`metal_plate`,4347482),_=r(`weathered_brown_planks`,4075556),v=new Ie(.88,1,1,8),y=new Re(1,1,8),b=new Ie(1,1,1,8);for(let[n,r,i,a]of[[92,46,12.3,1.11],[92,6,11.3,.85],[99,-1,12.6,.74]])e(v,h,n,(i-2)/2,r,2.1*a,i+2,2.1*a,0,0,0,0xe3d6c6,!1),t(r===6?`CopperLantern`:`Belvedere`,n,i,r,m,a);let x=new Ne({map:n.sprays,alphaTest:.37,side:2}),S=new xe(1,1,2,2),{uv:C,position:w}=S.attributes;for(let e=0;e<w.count;e++){let t=C.getX(e),n=C.getY(e);w.setXYZ(e,-.31*n-.22*Math.sin(Math.PI*t),-n,t-.5),C.setXY(e,.01+.48*t,.01+.48*n)}S.computeVertexNormals(),xr({put:e,cliff:c,card:f,firs:u,birch:d,mobile:i,stones:p,rock:l,strand:S,ivy:x}),rv({put:e,prefab:t,card:f,firs:u,birch:d,rock:l,stones:p,ivy:x,strand:S,mobile:i});for(let[t,n,r,i]of[[10,10.61,4.16,4.43],[17.31,9.44,2.3,3.55],[36.6,10.61,1.83,1.73],[40.35,10.61,1.62,4.4],[45,10.61,3.77,3.37],[22,9.45,2.27,1.14]])for(let a=0;a<r*6;a++){let o=r*(a/(r*6)-.5),s=i*(.17+.83*Math.cos(2.82*o/r)**2)*(.69+.38*Math.sin(a*5.38+t)+.21*Math.cos(8*a+n));for(let r=0;r<s;r+=.55){let i=(.94+.27*Math.cos(27*a+r))*(1-.38*r/s);e(S,x,92-(Math.abs(Math.abs(t+o-26)-8.41)<1.17?1.53:1.26)-.12*Math.sin(a+r),n-r,t+o+.11*Math.cos(2*r),i,i,i,.38*Math.sin(a),0,.19*Math.sin(a*31+r),a%2?0xa8bc7d:6723178,!1)}}t(`Spire`,92,4.52,-5,.13,1.14);let T=r(`flax`,0xffda73);T.emissive.set(0xffad27),T.emissiveIntensity=3.8;let E=new ft(.91,.16,5,12,Math.PI);for(let[t,n,r,i]of[[90,-14,9.3,.64],[94,3,8.65,.48]]){let s=n>0;e(v,h,t,(r-2)/2,n,2.9*i,r+2,2.9*i,0,0,0,0xffffff,!1);for(let a of s?[-.32,0]:[-.26,0,2.97])e(b,h,t,r+a*i,n,3*i,.24*i,3*i,0,0,0,0xffffff,!1);for(let o=0;o<8;o++){let c=iv*o/8,l=s?.81+.41*Math.cos(c*2):3;if(e(a,h,t+2.29*i*Math.sin(c),r+l*i*.5,n+2.29*i*Math.cos(c),.48*i,l*i,.48*i,c,0,0,0xffffff,!1),!s){let a=c+iv/16;e(E,h,t+2.11*i*Math.sin(a),r+1.98*i,n+2.11*i*Math.cos(a),i,i,i,a,0,0,0xffffff,!1)}}s||(e(y,g,t,r+6.6*i,n,3.49*i,7.24*i,3.49*i,0,0,0,0xffffff,!1),e(b,o,t,r+10.56*i,n,.074*i,1.69*i,.074*i,0,0,0,0xffffff,!1),e(b,_,t,r+.34*i,n,.81*i,.71*i,.81*i,0,0,0,0xffffff,!1),e(b,T,t,r+1.41*i,n,.54*i,1.47*i,.54*i,0,0,0,0xffffff,!1))}for(let t=0;t<15;t++){let n=-19+t*1.91,r=6.9+1.18*Math.cos(t*.66)+.34*Math.sin(t*1.77),i=89+1.9*Math.sin(t*.52);e(a,h,i,r*.5-1,n,2.08,r+2,2.1,0,0,0,0xddcdb3,!1),e(a,h,i-.89,r+.31,n,.29,.69,1.11,0,0,0,0xffefd1,!1),e(a,h,i-1.11,r*.5-1.13,n-.76,.74,r+2.24,.52,0,0,0,0xebd2a7,!1),e(a,h,i-.02,r-.19,n,2.37,.35,2.14,0,0,0,0xffefd1,!1)}}var{cos:vv,sin:yv,PI:bv}=Math,xv=2*bv;function Sv(e,t){let n=[],r=[],i=[],a=[],o=new $t;function s(e,t,i,s,c=1){let l=n.length/3;return n.push(e,t,i),o.setHex(s).multiplyScalar(c).toArray(r,l*3),a.push(e*7+t*2.7,i*8-t*3),l}function c(e,t,n,r){i.push(e,t,n,t,r,n)}let l=t?4:6,u=t?3:5,d=e=>.051*e*e-.024*yv(e*bv);for(let e=0;e<=l;e++){let t=e/l,n=.006-.003*t;for(let r=0;r<u;r++){let i=r*xv/u,a=s(d(t)+vv(i)*n,t*.86-.05,n*yv(i),0xafd256,.35+t*.66),o=a+1-(r===u-1?u:0);e&&c(a-u,a,o-u,o)}}for(let e=0;e<(t?4:7);e++){let n=.097+e*(t?.132:.085),r=e*2.39996,i=.196-.21*n;for(let e=0;e<4;e++){let t=e/3,a=i*t;for(let o=-1;o<=1;o++){let l=o*i*(.009+.21*yv(t*bv)),u=s(d(n)+a*vv(r)-l*yv(r),.86*n-.05+i*(1.9*t-1.42*t*t)+Math.abs(l)*.36,l*vv(r)+a*yv(r),o?9025114:0xbfcb4d,.27+.58*t+.32*n);e&&o>-1&&c(u-4,u-3,u-1,u)}}}if(e){let e=t?6:8,n=t?3:4,r=t?10:15;for(let t=0;t<e;t++){let i=t/(e-1),a=t*2.39996,o=1.96-1.69*i*i+.13*yv(4*t),l=.56+.44*i,u=.087-.046*i;for(let e=0;e<=n;e++){let i=e/n;for(let f=0;f<r;f++){let p=f*xv/r,m=.5+.5*vv(p*5),h=.003+u*(.29*yv(i*bv*.72)+i**4*(.113+.15*m))*(1+.091*yv(p+t)),g=i*u*(1+.126*m*i**3+.081*vv(p+t)),_=g*yv(o)+h*vv(p)*vv(o),v=.86*l-.05+g*vv(o)-h*vv(p)*yv(o),y=s(d(l)+_*vv(a)-h*yv(p)*yv(a),v,_*yv(a)+h*yv(p)*vv(a),e===0?6847783:e===n?0xd9b7ff:e===1?5709974:0x9d6aef,.69+.38*m+.44*i),b=y+1-(f===r-1?r:0);e&&c(y-r,y,b-r,b)}}}}else{let e=t?9:13;for(let t=0;t<e;t++){let n=t*xv/e;for(let e=0;e<=2;e++)for(let t=-1;t<=1;t++){let r=[.009,.057,.091+.008*yv(3*n)][e],i=n+t*(e===2?.18:.31),a=s(d(1)+r*vv(i),.81+.025*e-.009*e*e+.029*vv(i)*e*.5+.008*t*t,r*yv(i),[0xc3630c,0xffbc14,0xffef79][e],1.22+.33*e);e&&t>-1&&c(a-4,a-3,a-1,a)}}let n=s(d(1),.845,0,0xffc548);for(let t=0;t<e;t++){let r=t*xv/e,a=s(d(1)+.031*vv(r),.825+.009*vv(r),.031*yv(r),9580804);i.push(n,a===n+e?n+1:a+1,a)}}let f=new oe;return f.name=e?`Bellflower`:`Marigold`,f.setAttribute(`position`,new M(n,3)),f.setAttribute(`color`,new M(r,3)),f.setAttribute(`uv`,new M(a,2)),f.setIndex(i),f.computeVertexNormals(),f.userData.viewRange=t?17:25,f}var Cv=[[-7.47,27.84,.85,.57],[-6.06,27.56,.74,.62],[-5.15,26.06,.74,.79],[-11.78,27.92,.59,.65],[-10.15,32.28,.73,.39],[-5.96,32.47,.73,.31],[-4.47,34.41,.7,1.04],[-3.72,36.64,.72,.56],[-2.63,36.05,.69,.66],[2.4,36.59,.78,1.08],[2.98,35.42,.56,.67],[1.99,27.09,.61,.41],[9.51,31.68,.71,.39],[10.78,32.47,.52,.65],[9.41,26.61,1.11,.58],[-25.11,33.38,.84,.69],[-26.25,28.37,1.19,.71],[-27.35,27.98,.84,.49],[-2.57,40.86,1.56,1.01],[3.07,39.58,1.08,1.39],[-8.23,20.7,1.15,.84]];function wv({terrain:e,mobile:t,put:n,tex:r,occlude:i,tufts:a,herbs:o,blocks:s}){let c=Du(e),l=[Sv(!1,t),Sv(!0,t)],u=pl(new Ne({side:2,vertexColors:!0,map:r.flax,emissiveMap:r.flax,emissive:3485998}),`meadow`),d=s.filter(([e,t,n])=>n<2&&e>-32&&e<15&&t>20&&t<41);for(let[e,[r,s,f,p]]of Cv.entries()){let m=381+e*1973,h=()=>(m=Math.imul(m,1664525)+0x3c6ef35f>>>0)/4294967296,g=xv*h();i(r,s,Math.max(f,p)*1.23,.54);for(let i=0;i<48;i++){let m=g+i*2.39996,_=Math.sqrt((i%16+h())/16),v=r+vv(m)*f*_,y=s+yv(m)*p*_,b=xv*h(),x=h(),S=.76+.54*h();if(Kn(v,y)<1.73||Gn(v,y)||Rn(v,y)<1.72||An.some(([e,t])=>Math.abs(v-e)<3.21&&Math.abs(y-t)<2.89)||d.some(([e,t,n])=>(v-e)**2+(y-t)**2<(n+.15)**2))continue;let C=c(v,y);if(i<14){let t=e%3!=1&&_<.67||e%3==1&&_>.68,r=S*(1-.35*_)*(t?.93:.55),i=t?x<.4?0xbbd8ff:0xffe6ff:x<.28?0xffba70:0xfff9c2;n(l[+t],u,v,C.y,y,r,r,r,b,0,0,i,!1)}else if(!t||i<32){let t=(.54-.25*_)*S;n(a[x<.42?0:1+e%3],o,v,C.y-.023,y,.49*S,t,.49*S,b,0,0,0xe3eabc,!1)}}}}var Tv=N,Ev=new Tv(0,1,0),Dv=Math.PI*2,Ov=(e,t,n)=>new Tv(t*Math.cos(e),n,t*Math.sin(e));function kv(e){return(t,n)=>t+(n-t)*((e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296)}function Av(e){let t=[],n=[],r=[],i=[],a=[];function o(e,i,a,o){return t.push(e.x,e.y,e.z),n.push(i,a),r.push(o,o,o),t.length/3-1}function s(e,t,n,r){i.push(e,t,n,e,n,r)}function c(){let o=new oe;o.name=e;for(let[e,i,a]of[[`position`,t,3],[`uv`,n,2],[`color`,r,3]])o.setAttribute(e,new M(i,a));o.setIndex(i),o.computeVertexNormals();let s=o.attributes.normal,c=new Tv,l=new Tv;for(let[e,t]of a){c.fromBufferAttribute(s,e).add(l.fromBufferAttribute(s,t)).normalize();for(let n of[e,t])s.setXYZ(n,c.x,c.y,c.z)}return o}return{point:o,quad:s,bake:c,join:(e,t)=>a.push([e,t])}}function jv(e,t,n){let r=kv((e?54013:961)+t*2717),i=z1(`Woodland tips`,n,2747+t*21),a=Av(`Woodland bark`),o=Av(`Woodland sprays`),s=[],c=[];function l(e,r,i,o=!1,c=!1){let l=1;if(c){l=n?3:5;let[t,i,a,o,s]=e,c=new ue(t,i,a,o),u=new pe(o,o.clone().lerp(s,.43).addScaledVector(o.clone().sub(a),.36),s);e=c.getPoints(l*2).concat(u.getPoints(l).slice(1));let[d,f,p]=r;r=e.map((e,t)=>t<=l*2?P.lerp(d,f,t/(2*l)):P.lerp(f,p,t/l-2))}else if(o||!n&&e.length>2){let t=new ve(e);l=o&&!n?3:2,e=t.getPoints((e.length-1)*l),r=e.map((e,t)=>{let n=Math.floor(t/l);return P.lerp(r[n],r[n+1]??r[n],t/l)})}let u=0,d=new Tv(.12,0,1);c&&d.copy(Ev);for(let f=0;f<e.length;f++){let p=e[f],m=e[Math.max(0,f-1)],h=e[Math.min(e.length-1,f+1)],g=o&&f===0?Ev:h.clone().sub(m).normalize(),_=new Tv().crossVectors(g,d).normalize();d.crossVectors(_,g).normalize(),u+=p.distanceTo(m);let v=c?P.smoothstep(u,0,.018)*(1-P.smoothstep(u,.018,.052)):0,y=c?.5+.5*P.smoothstep(u,.001,.031):1;for(let e=0;e<=i;e++){let c=Dv*e/i,m=o?1-P.smoothstep(p.y,.005,.143):0,h=Math.cos(5*c+t+u*3.1),g=.079*h+.047*Math.sin(3*c+u*8.46),b=y*r[f]*(1+g+v*(.18-.17*Math.cos(c))+m*(.109+.373*Math.max(h,0)**3)),x=p.clone().addScaledVector(d,b*Math.cos(c)).addScaledVector(_,b*Math.sin(c)),S=(.43+.64*P.smoothstep(x.y,-.024,.119))*(1+1.27*g)*(1-.32*v),C=.027*Math.sin(c*2+u*22+t)+.012*h,w=a.point(x,e/i,u*(o?5.84:8.41)+C,S);if(e===i&&a.join(w-i,w),f&&e&&a.quad(w-i-2,w-i-1,w,w-1),f&&f%l===0&&e===i){let e=o?n?6:9:i>=6?4:i,t=l*(i+1),r=w-i;for(let n=1;n<=e;n++){let a=w-i+Math.round(i*n/e);s.push(r-t,a-t,a,r-t,a,r),r=a}}}}if(c)return e[l]}function u(t,i,a,s,l,u=!1,d=r){let f=i.clone().normalize(),p=new Tv().crossVectors(f,Ev).normalize().applyAxisAngle(f,s),m=new Tv().crossVectors(p,f).normalize(),h=d(0,1)<.5?0:.5,g=e?.5:0;if(u)return;let _=n?1:2;for(let e=0;e<=_;e++){let r=e/_;for(let s of[-1,0,1]){let u=t.clone().addScaledVector(i,r);u.addScaledVector(p,s*a*(.37+.158*r)),u.addScaledVector(m,a*(.107*Math.abs(s)-.21*Math.sin(Math.PI*r)));let d=o.point(u,h+.25+s*.246,g+.009+r*.488,l*(.42+.59*r));if(e&&s>-1&&o.quad(d-4,d-3,d,d-1),e===_&&s===1){let e=d-2-3*_;n?c.push(e,e+1,d-2,e+1,d,d-2,e+1,e+2,d):c.push(e,e+1,d-1,e,d-1,d-2,e+1,e+2,d,e+1,d,d-1)}}}}let d=[],f=[],p=e?14:10,m=Ov(r(0,Dv),e?r(.009,.058):r(.038,.125),0);for(let n=0;n<=p;n++){let r=n/p,i=e?.993:.82,a=n===0?-.085:n===1?.018:(n-1)*i/(p-1),o=m.clone().multiplyScalar(r*r);n>1&&o.add(Ov(4*r+t,(e?.009:.029)*Math.sin(r*7),0)),o.y=a,d.push(o),f.push((e?.018:.024)*(1.02-r**(e?1.19:1.65))*(n<2?1.27:1))}l(d,f,n?11:21,!0);for(let e=0;e<6;e++){let t=e*2.39,i=r(.056,.097);n&&e>=4||l([d[1].clone().lerp(d[2],.54),Ov(t,.023,.032),Ov(t+.12,i*.57,.004),Ov(t,i,-.042)],[.012,.017,.009,.002],n?4:7)}if(e){let e=5+t%3;for(let t=2;t<p;t++){let i=t/p;for(let a=0;a<(t<e?2:5);a++){let o=t*2.4+a*Dv/5+r(-.43,.43),s=(.026+.334*(1-i)**.85)*r(.74,1.13),c=t<e||r(0,1)<.05,f=d[t].clone().lerp(d[t+1],.24+.245*Math.sin(13*o+t)),p=f.clone().add(Ov(o,s*(c?.145:.49),r(-.052,.008)+i*.033));if(l([f,p],[c?.004:.008-.004*i,c?.002:.003],n?3:4),c)continue;let m=f.clone().lerp(p,.18),h=r(.84,1.24)*(.96+.65*i),g=.116*i-.068;u(m,Ov(o,s*1.05,.121*i+r(-.039,.016)),s*.86,r(-.76,.76),h),u(f,Ov(o+.16*Math.sin(7*o),s*.9,g),s*.69,.28*Math.sin(7*o),h*.79);for(let e of[-1,1]){let i=Ov(o+.53*e,s*.72,g+r(-.053,.038));if(u(p,i,s*.76,e*.83,h),t%2==0){let t=p.clone().addScaledVector(i,.57);n||l([p,t],[.0021,72e-5],3),u(t,Ov(o+e*.59,s*.43,-.058),s*.34,e*.86,h,n)}}}}}else{let e=kv(95531+t*71);for(let t=0;t<15;t++){let a=4+Math.floor(t*.38),o=2.4*t+r(-.27,.27),s=(.26-.014*a)*r(.63,1.61),c=d[a].clone().lerp(d[a+1],r(.04,.79)),f=c.clone().add(Ov(o,s*.58,r(.017,.132))),p=f.clone().add(Ov(o+.32,s*.45,r(.061,.115))),m=r(.71,1.34)*(.56+.05*a);if(a<=6){let r=t%2==0?1:-1,d=e(.028,.054),h=s*e(.088,.171)*r,g=c.clone().addScaledVector(Ev,-.024),_=c.clone().lerp(f,.17).add(Ov(o+1.57,h*.45,d)),v=c.clone().lerp(f,.63).add(Ov(o+1.57,h,-d*.62)),y=.0146-a*96e-5,b=l([g,_,v,f,p],[y,.0053,.0021],n?7:10,!1,!0),x=o+r*e(.84,1.82),S=e(.024,.043),C=b.clone().add(Ov(x,S,e(-.006,.018))),w=C.clone().add(Ov(x+.63,S*.77,e(-.012,.025)));l([b,C,w],[.0029,.00168,81e-5],n?3:4),i.sprig(w,Ov(x,.041,e(-.02,.024)),.035,m),i.sprig(C,Ov(x+r*1.14,.026,-.028),.03,m*.83),n||i.sprig(w,Ov(x-r*.86,.032,.024),.031,m*.76);let T=e(-1.3,1.3);u(C,Ov(x+.67,.091,-.046),.094,T,m*.86,!1,e),u(w,Ov(x-.28,.067,.039),.069,-.79*T,m,!1,e)}else l([c,f,p],[.017-a*85e-5,.008,.003],n?4:6);for(let e of[-1,1]){let c=f.clone().add(Ov(o+e*1.09,s*.54,r(.024,.072)));l([f,c],[.006,.0017],n?3:4),u(f,Ov(o+e*1.09,s*.93,r(.078,.158)),.21,e*.67,m);let d=Ov(o+e*.81,s*.72,r(-.052,.085));u(c,d,.155,e*1.39,m*.85);let p=c.clone().addScaledVector(d,.64);l([c,p],[.0024,81e-5],3),(!n||e<0)&&i.sprig(p,Ov(o+e*.87,.048,-.039),.039,m),u(p,Ov(o+e*1.19,.079,-.048+.036*Math.sin(5*t)),.084,e*.86,m,a<=5||n&&e>0)}n&&t%2!=0||i.sprig(p,Ov(o+.37,.031,.009),.043,m);for(let e=0;e<4;e++)u(p,Ov(o+e*1.73,r(.064,.17),r(.087,.201)),r(.116,.198),r(-1.51,1.51),m)}}for(let t=0;t<5;t++){let n=e?.068:.15;u(d[p-1],Ov(t*2.4,n*r(.31,1),n*r(1,1.6)),n*1.26,t*.73,1.12)}let h=a.bake(),g=o.bake();function _(e,t,n,r){let i=new oe;i.name=n;for(let[t,n]of Object.entries(e.attributes))i.setAttribute(t,n);i.setIndex(t),e.userData.tiers={far:i,reach:r,padding:.05}}return _(h,s,`Distant bark`,n?2.45:3.3),_(g,c,`Distant sprays`,n?3.14:4.08),{bark:h,leaves:g,tips:e?null:i.bake()}}function Mv({put:e,mapped:t,tex:n,mobile:r,focus:i}){let a=t(`bark_brown_01`,0xb4a8a0);a.vertexColors=!0,a.normalScale.set(.99,1.18),a.roughness=.94,a.onBeforeCompile=e=>{e.uniforms.lichen={value:n.leafy_grass},e.vertexShader=`varying vec3 logPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      logPoint=position*length(instanceMatrix[1].xyz)+vec3(instanceMatrix[3].x,0.,instanceMatrix[3].z);
    `),e.fragmentShader=`varying vec3 logPoint; uniform sampler2D lichen;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec3 fleck=texture2D(lichen,logPoint.xy*.57+vec2(logPoint.z,-logPoint.x)*.397).rgb;
      // Moss creeps up wet roots and follows the upper side of a bough.
      // Measure slope before the bark normal map perturbs the surface.
      float slope=dot(normalize(vNormal),viewMatrix[1].xyz);
      float foot=1.-smoothstep(.16,1.39,logPoint.y-1.78*(fleck.g-.2));
      float ridge=smoothstep(.04,.91,slope);
      float moss=max(foot,ridge*.86)*smoothstep(.096,.27,fleck.g);
      vec3 patina=vec3(.034,.051,.011)+fleck*vec3(.245,.39,.066);
      diffuseColor.rgb=mix(diffuseColor.rgb,patina,moss*.88);
      float bloom=smoothstep(.274,.364,fleck.g+.028*ridge);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.274,.316,.172),bloom*.47);
    `)};let o=L1(n.sprays,i),s=L1(n[`pear-leaves`],i,!0);hu(a,i);let c=[!1,!0].map(e=>Array.from({length:5},(t,n)=>jv(e,n,r))),l=kv(5118),u=[0xc0cf97,0xffcb89,0xb9dbcd,0xf2a36e,0xe3dc92],d=[9878990,0xbdce97,0xb0cad4,0x9cbbb8,0xcbd6c1];return(t,n,r,i,f,p,m=!1)=>{let h=c[Number(f)],{bark:g,leaves:_,tips:v}=h[Math.floor(l(0,h.length))],y=i*l(.82,1.23),b=(f?d:u)[Math.floor(l(0,5))];m||(e(g,a,t,n,r,y,i,y,p),e(_,o,t,n,r,y,i,y,p,0,0,b),v&&e(v,s,t,n,r,y,i,y,p,0,0,b,!1))}}function Nv({put:e,tex:t,mobile:n,land:r,road:i,exclude:a,terrain:o,occlude:s,blocks:c}){let l=pl(new Ne({map:t.meadow,alphaTest:.29,side:2,vertexColors:!0,emissiveMap:t.meadow,emissive:5264434}),`meadow`),u=Array.from({length:4},(e,t)=>{let r=Av(`Meadow`);for(let e=0;e<(n?2:3);e++){let i=e*(n?1.57:1.047);for(let n=0;n<3;n++){let a=n*.5;for(let o of[-1,1]){let s=Ov(i,.48*o*(1+.21*a),a*.72-.089);s.add(Ov(i+1.57,.156*a*a+.052*e,0));let c=r.point(s,.25+t%2*.5+o*.246,(t>>1)*.5+.007+a*.487,.38+.77*a);n&&o>0&&r.quad(c-3,c-2,c,c-1)}}}return r.bake()});wv({terrain:o,occlude:s,put:e,mobile:n,tex:t,tufts:u,herbs:l,blocks:c});let d=kv(257);for(let t=0;t<(n?11400:21800);t++){let t=d(-71,66),n=d(-79,73),o=r(t,n);if(o<-.28||t>39&&Math.abs(n-20)<1.92)continue;let s=i(t,n);if(s<1.6||t>-11&&t<12&&n>21&&n<41)continue;let c=.49*Math.sin(.61*t+.3*n)+.38*Math.cos(.57*n)+.4*Math.cos(t*1.63-n*.66);if(c<-.33&&s>2.66)continue;let f=c>.46||s<2.6&&d(0,1)<.25,p=Math.sin(t*.31)*Math.cos(.34*n)+Math.sin(n*.29)*.41,m=f?p<-.31?1:p<.36?2:3:0,h=d(.47,1.26),g=h*(.46+.28*c)*(f?1.21:.91),_=d(0,Dv),v=.43*Math.cos(_),y=-.43*Math.sin(_);if(a(t,n))continue;let b=Math.atan2(r(t+v,n+y)-r(t-v,n-y),.86);e(u[m],l,t,o-.031,n,h,g,h,_,b,0,p>.1?0xffefc9:0xc2dcad,!1)}}var Pv=2*Math.PI,{cos:Fv,sin:Iv,abs:Lv}=Math;function Rv({ending:e,vigil:t,archive:n,rosette:r,bell:i,rose:a,hamlet:o,group:s,blocks:c,put:l,prefab:u,tex:d,shade:f,mapped:p,box:m,cyl:h,orb:g,brass:_,marble:v,warm:y,r:b,mobile:x}){let S=x?215:328,C=new xe(164,164,S,S).rotateX(-Math.PI/2),{position:w,uv:T}=C.attributes,E=[];for(let e=0;e<w.count;e++){let t=w.getX(e),n=w.getZ(e),r=Wn(t,n),i=Kn(t,n),a=Math.hypot(Wn(t+.65,n)-r,Wn(t,n+.65)-r),o=P.smoothstep(Math.hypot(t+43.61,n+7.43)+.13*Iv(n*6+t*4),.84,2.307),s=Un(t,n),c=Math.max(1-P.smoothstep(s,4,4.52),(1-P.smoothstep(i,1.05,2.38))*o),l=P.smoothstep(a,.23,.7);E.push(c,l,.81+.12*Math.sin(t*.45-n*.36)+.07*Iv(3*t+n)),w.setY(e,ir(t,n,r)-.125*(1-P.smoothstep(s,3.69,4.21))),T.setXY(e,t/3,n/3)}C.setAttribute(`color`,new M(E,3)),C.computeVertexNormals();let D=C.attributes.color;function O(e,t,n,r){let i=S/164,a=(e+82)*i,o=(t+82)*i,s=n*i;for(let e=Math.max(0,Math.ceil(a-s));e<=Math.min(a+s,S);e++)for(let t=Math.max(0,Math.ceil(o-s));t<=Math.min(o+s,S);t++){let n=((a-e)**2+(o-t)**2)/(s*s),i=e+t*(S+1);n<1&&D.setZ(i,Math.max(.15,D.getZ(i)*(1-r*(1-n)**2)))}}let k=p(`leafy_grass`,0xffffff);k.vertexColors=!0,k.onBeforeCompile=e=>{e.uniforms.shingle={value:d.ganges_river_pebbles},e.uniforms.shingleNormal={value:d[`ganges_river_pebbles-n`]},e.uniforms.stone={value:d.mossy_cobblestone},e.uniforms.rock={value:d.marble_cliff_02},e.uniforms.paver={value:d[`mossy_cobblestone-r`]},e.uniforms.roadNormal={value:d[`mossy_cobblestone-n`]},e.vertexShader=`varying float elevation,straw;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      elevation=position.y;
      // Continue the sun-bleached bands from pasture.js beyond the last
      // rendered blades. This low frequency varies over entire hillsides.
      straw=smoothstep(-.03,.86,.57*sin(dot(position.xz,vec2(.266,.124)))+.49*cos(position.z*.369)+.036*elevation);
    `),e.fragmentShader=`varying float elevation,straw; uniform sampler2D stone,rock,paver,roadNormal,shingle,shingleNormal;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      vec3 meadow=texture2D(map,mat2(.206,.087,-.087,.206)*vMapUv).rgb;
      float grassMix=smoothstep(.083,.337,meadow.g);
      vec3 grass=mix(diffuseColor.rgb,meadow,.24)*mix(vec3(.22,.38,.16),vec3(.61,.74,.27),grassMix);
      grass*=mix(vec3(.78,.97,.81),vec3(1.48,1.08,.72),straw);
      vec3 gravel=texture2D(rock,vMapUv*.85).rgb;
      float edge=smoothstep(.22,.79,vColor.r+.68*(gravel.g-.35)+.37*(meadow.g-.29));
      // The bright joints of the roughness scan sit below worn stone.
      // Trace only nearby road fragments. Use the original gradients at
      // the depth discontinuities so fine detail stays steady in motion.
      vec2 road=vMapUv*.86;
      vec2 dx=dFdx(road),dy=dFdy(road);
      float relief=edge*(1.-smoothstep(4.,11.,length(vViewPosition)));
      if(relief>.01){
        vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        vec2 ray=.0056*relief*eye.xz/max(.27,eye.y);
        float previous=smoothstep(.879,.912,textureGrad(paver,road,dx,dy).g);
        for(int i=1;i<=5;i++){
          if(previous<=0.)break;
          float depth=float(i)*.2;
          float gap=smoothstep(.879,.912,textureGrad(paver,road-ray*depth,dx,dy).g)-depth;
          if(gap<=0.)road-=ray*(depth+.2*gap/(previous-gap));
          previous=gap;
        }
      }
      float joint=smoothstep(.878,.911,textureGrad(paver,road,dx,dy).g);
      float damp=smoothstep(.13,.41,meadow.g*.61+gravel.g*.39);
      vec3 path=textureGrad(stone,road,dx,dy).rgb;
      path*=mix(vec3(1.03,1.,.98),vec3(.69,.75,.81),damp)*(1.-.39*joint);
      float tide=1.-smoothstep(-.24,.31,elevation+.57*(gravel.g-.24));
      vec2 bankUV=vMapUv*(3./2.16);
      vec3 shingleColor=texture2D(shingle,bankUV).rgb;
      float wet=1.-smoothstep(-.48,-.18,elevation+.13*(shingleColor.g-.21));
      grass=mix(grass,gravel*vec3(.49,.53,.45),tide);
      diffuseColor.rgb=mix(mix(grass,gravel*.87,vColor.g),mix(path,gravel,.066)*vec3(1.,1.02,1.07),edge)*vColor.b;
      diffuseColor.rgb=mix(diffuseColor.rgb,shingleColor*vColor.b*(1.-.45*wet),tide);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,mix(.78-.36*damp,.95,joint),edge*(1.-tide));
    `).replace(`#include <normal_fragment_maps>`,`
      vec3 localNormal=mix(texture2D(normalMap,vMapUv).xyz,textureGrad(roadNormal,road,dx,dy).xyz,edge)*2.-1.;
      localNormal=mix(localNormal,texture2D(shingleNormal,bankUV).xyz*2.-1.,tide);
      normal=normalize(tbn*vec3(localNormal.xy*mix(.58,1.24,edge),localNormal.z));
    `)},l(C,k,0,0,0,1,1,1,0,0,0,0xffffff,!1);let A=p(`weathered_brown_planks`,8606518),j=p(`white_sandstone_bricks_03`,0xc88660),ee=p(`metal_plate`,5011577),te=p(`worn_mossy_plasterwall`,0xfff4db),ne=p(`old_sandstone_02`,0xe8c692),re=p(`weathered_brown_planks`,3678754);A.color.setRGB(.69,.56,.49),re.color.setRGB(.34,.3,.28);let ie=p(`antique`,6964781),ae=new xe().rotateX(-Math.PI/2),oe=(e,t,n)=>l(ae,f,e,Yn(e,t)+.038,t,n,1,n,0,0,0,0xffffff,!1),se=(e,t,n,r)=>{c.push([e,t,n,Yn(e,t)+r]),oe(e,t,3.8*n)},ce=(e,t,n,r,i,a,o,s=0)=>l(m,o,e,t,n,r,i,a,0,0,s),le=new Se(5.9,6.6,5.1);Qt(le,2.8);let ue=Z0({put:l,prefab:u,box:m,orb:g,cyl:h,mapped:p,timber:A,black:re,lime:ne,brass:_,wall:te,mobile:x}),de=new Se(6.09,2.4,5.29);Qt(de,2.32);let fe=p(`white_sandstone_bricks_03`,0xc2aa8e),pe=_0({rose:a,mapped:p,put:l,prefab:u,solid:se,mobile:x,tex:d}),me=U0(x),he=[],ge=p(`worn_mossy_plasterwall`,0xc27a55);ge.vertexColors=!0,ge.normalScale.setScalar(.32);let _e=[],ve=[],ye=[];function be([e,t,n],r){let i=[-3,0,3].flatMap(n=>[-2.65,0,2.65].map(r=>Wn(e+n,t+r))),a=Math.max(Yn(e,t),Math.max(...i)-.31),o=n?5.27:3.34;ve[r]=a;let s=Math.min(...i)-.42,c=a+.66-s,d=[0xfff9e4,0xffd69a,0xfff8ee,0xe6e1ca,0xedcbbb][r%5],f=ue(e,a+o,t,r,d);r!==1&&(se(e,t,3.27,o+f+a-Yn(e,t)),l(le,te,e,a+o-3.3,t,1,1,1,0,0,0,d)),l(de,fe,e,s+c*.5,t,1,c/2.4,1),ce(e,a+.67,t,6.22,.136,5.43,ne);for(let i of[-1,1]){if(r!==1)for(let n of[-1,1])_e.push([e+i*2.53,t+n*2.16,.632,a+o]);ce(e+i*2.99,a+o-.16,t,.19,.28,5.36,A),ce(e+i*2.99,a+2.78,t,.19,.21,5.36,A);for(let n of[-2.4,-1.15,1.15,2.4])ce(e+i*2.99,a+o*.5,t+n,.22,o,.15,A);for(let n=-2.56;n<2.8;n+=.63)ce(e+3.24*i,a+o-.157,t+n,.56,.163,.125,re);if(r===0&&i<0||r===3&&i>0||r===4&&i<0||r===9&&i<0?(ii({prefab:u,put:l,box:m,timber:A,black:re,planting:pe},e+i*2.965,a,t,i,r),_e.push([e+i*3.23,t,.66,a+2.56])):u([0,1,2,4,6].includes(r)?`Casement`:`Fanlight`,e+i*2.96,a+.98,t,i*Math.PI/2,1,r,i),r===1||r===2)for(let n of[-1,1])ce(e+i*3.018,a+1.79,t+1.824*n,.186,2.117,.12,A,n*.51);if(r===0&&i===1){u(`Casement`,e+2.97,a+3.26,t,Math.PI/2,1.096,r,i),ce(e+3.17,a+3.18,t,.54,.24,2.1,re);for(let n=-3;n<=3;n++)pe.cluster(e+3.36,a+3.38,t+.264*n,.212,.193,.288,61,1);for(let n of[-1,1])u(`Fanlight`,e+2.96,a+3.16,t+n*1.838,Math.PI/2,.823,r,n)}else if(n){for(let n of[-1,1])ce(e+i*2.99,a+3.97,t+.53*n,.17,2.01,.165,A,n*.53);for(let n of[-1,1])u(`Fanlight`,e+i*2.96,a+3.18,t+n*1.73,i*Math.PI/2,.84,r,n)}let s=i===1?0:Math.PI,c=t+i*2.56;if(r===6&&i<0){ce(e,a+2.94,c,6.21,.32,.25,re),ce(e,a+o-.16,c,6.21,.29,.27,re);for(let t of[-1,1])ce(e+2.79*t,a+o*.5,c,.26,o,.22,A),u(`Fanlight`,e+2.073*t,a+3.29,c,s,.841,r,t),l(m,A,e+t*.64,a+4.01,c,.16,2.52,.184,0,t*.57)}else{if(r!==1){let n=.57,o=[`DialPortal`,`SwallowPortal`,`DialPortal`,`QuillPortal`,`Oakdoor`,`QuillPortal`,`Oakdoor`,`QuillPortal`,`Oakdoor`,`SwallowPortal`][r],l=o===`DialPortal`?.931:o===`QuillPortal`?.95:1;u(o,e,a+n,c,s,l);let d=P.clamp(Math.ceil((a+n-Wn(e,t+i*3.48))/.167),2,8),f=Math.max(.085,(a+n-Wn(e,t+i*(2.91+.255*d)))/d);for(let r=0;r<d;r+=3){let o=Math.min(d-1,r+2),s=t+i*(2.913+(o+r)*.1335),c=a+n-f*r;for(let t of[-1,0,1]){let n=e+t*(.57+.046*o);c>Wn(n,s)+.22&&_e.push([n,s,.476,c+.08])}}for(let r=0;r<d;r++){let o=t+i*(2.913+r*.267),s=Math.min(a-.36,Wn(e-1,o)-.16,Wn(e+1,o)-.16),c=a+n-f*r;c<=s||(ce(e,(c+s)/2,o,1.79+.1*r,c-s,.41,fe),ce(e,c,o,1.88+.1*r,.08,.42,ne))}}else i>0&&u(`Fanlight`,e,a+1.12,c,s,.925,r,i);ce(e,a+o-.16,t+i*2.6,6.21,.29,.27,re),ce(e,a+2.78,t+i*2.62,6.19,.16,.28,A);for(let n of[-2.84,-1.02,1.02,2.84])ce(e+n,a+o*.5,t+i*2.58,.15,o,.2,A);for(let t of[-1,1]){let o=[1,2,5,7].includes(r);u(o?`Casement`:`Fanlight`,e+t*1.91,a+.959,c,s,o?.919:1,r,i*t),n&&u(`Fanlight`,e+t*2.03,a+3.22,c,s,.91,r,i*t)}if(n&&(u(`Oakdoor`,e,a+2.905,c,s,.9),u(`Gallery`,e,a+2.86,c,s),i>0&&[0,2,5].includes(r)))for(let t of[-1,1]){let n=e+t*.967,i=c+1.193;ce(n,a+3.46,i,1.49,.231,.313,r===2?A:ee);for(let e of[3.36,3.555])ce(n,a+e,i+.16,1.53,.03,.036,_);for(let e=-2;e<=2;e++){let t=n+.295*e;for(let e of[-1,1])for(let n of[-1,1])l(m,_,t+e*.071,a+3.458+.041*n,i+.164,.166,.013,.013,0,-e*n*.526);l(g,_,t,a+3.458,i+.164,.038,.038,.019)}for(let e of[-1,1])ce(n+.51*e,a+3.483,i-.16,.073,.301,.145,ie),ce(n+.51*e,a+3.335,i,.077,.064,.371,ie),l(m,ie,n+.51*e,a+3.214,i-.044,.063,.071,.352,0,0,-.653);pe.sill(n,a+3.587,i,1,+(r===0)),r===2&&pe.train([[n,a+3.57,i],[n+.35*t,a+3.7,i+.16],[n+.59*t,a+3.6,i+.24],[n+.71*t,a+3.17,i+.217],[n+.651*t,a+3.02+.18*t,i+.192]],0,1.51)}if(r===1&&i<0||r===0&&i>0){let t=e-2.788,n=c+i*.94;u(r===1?`SwallowSign`:`FoundrySign`,t,a+2.25,n,-i*Math.PI/2,.886),ce(t,a+3.11,c+i*.773,.124,.125,1.699,re),ce(t,a+2.872,c+i*.407,.093,.119,.995,A,-i*.627)}Pe(e,a,c,i,r,n)}}let p=e+(r%3?-1.77:1.75),h=t+(r%2?.91:-1.35),v=a+o+f*(.76+r%3*.076)+.56;ce(p,(a+o+v)*.5,h,.708,v-a-o,.667,fe),ce(p,v,h,.91,.204,.865,ne),ce(p,v-.27,h,.786,.093,.78,j);let y=-Math.sign(p-e)*f/3.48,b=a+o+f*(1-Math.abs(p-e)/3.48);l(m,ee,p,b+.079,h,.981*Math.hypot(1,y),.106,.963,0,Math.atan(y)),ce(p,v-.139,h,.84,.061,.803,re),ce(p,v+.103,h,.813,.078,.782,fe);let x=r%2;for(let e of x?[-.194,.194]:[0]){let t=x?1:1.22;l(me,ge,p+e,v,h,t),[0,1,3,7].includes(r)&&e<=0&&he.push([p+e,v+.608*t,h,r*2.41])}}let Ce=new xe(1,1,72,16),we=Ce.attributes.position;for(let e=0;e<we.count;e++){let t=we.getX(e)+.5,n=.5-we.getY(e),r=Fv(t*Pv*9),i=Math.max(0,(n-.8125)/.1875),a=Math.min(1,n/.8125),o=Iv(t*Math.PI)*Iv(a*Math.PI);we.setXYZ(e,t-.5,-.51*a-.196*o+.022*r*a-i*(.171-.064*r),a*1.37+.024*r*i-.026*i)}Ce.computeVertexNormals(),Ce.computeBoundingBox();let Te=Ce.clone(),Ee=p(`flax`,0xffffff);Ee.vertexColors=!0,Ee.side=2;let De=Ce.clone(),Oe=Ce.clone(),ke=[],Ae=[],je=Ce.attributes.uv,Me=Te.attributes.uv;for(let e=0;e<je.count;e++){let t=je.getX(e),n=je.getY(e);je.setXY(e,.002+t*.996,.502+.496*n),Me.setXY(e,.002+t*.996,.002+.496*n);let r=Math.floor(t*9+.5)%2;new $t(n?r?0xa13324:0xffedc9:0xe8c682).toArray(ke,e*3),new $t(n?r?2512724:0xffedc9:0xe8c682).toArray(Ae,e*3)}De.setAttribute(`color`,new M(ke,3)),Oe.setAttribute(`color`,new M(Ae,3));let Ne=p(`flax`,0xffffff);Ne.name=`Guild embroidery`,Ne.side=2,Ne.map=d.needlework,Ne.onBeforeCompile=e=>{e.uniforms.weft={value:d.flax},e.fragmentShader=`uniform sampler2D weft;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec3 thread=texture2D(weft,vMapUv*vec2(2.15,1.52)).rgb;
      diffuseColor.rgb*=.415+thread*1.14;
    `)};function Pe(e,t,n,r,i,a){let o=r>0?[2,3,6,8].includes(i):[0,1,5,7].includes(i);for(let o of[-1,1]){let s=e+o*1.91;if(![1,2,5,7].includes(i)&&(i+o*r)%3!=0)for(let e of[-1,1]){let a=s+.822*e,o=i%2?A:ee;ce(a,t+1.49,n+.126*r,.386,1.13,.089,o);for(let i of[-1,1])ce(a,t+1.49+i*.36,n+.177*r,.387,.057,.044,re),l(g,_,a-.135*e,t+1.49+i*.36,n+.207*r,.025);l(m,o,a,t+1.49,n+.188*r,.063,.76,.039,0,.38*e)}if([1,2,5].includes(i)){let e=n+r*.42;ce(s,t+.87,e,1.52,.184,.314,i===1?ee:A);for(let n of[-1,1])ce(s+n*.489,t+.847,e+r*.16,.056,.241,.052,ie);pe.sill(s,t+.963,e,r,i%2)}if(a){pe.sill(e+o*2.03,t+3.17,n+.31*r,r,i%3),ce(e+o*2.03,t+3.073,n+.31*r,1.29,.194,.389,A);for(let i of[-1,1])ce(e+o*2.03+i*.438,t+3.073,n+.517*r,.066,.235,.034,ie)}}if(!o)return;let s=t+(i===1?3.162:2.754),c=i===0||i===2,d=i===1,f=Ce.boundingBox.max.z*.75+.416;ye.push({x:e,z:n+r*f/2,rx:1.955,rz:f/2,lip:s+Ce.boundingBox.min.y}),l(c?Ce:d?Te:i%2?Oe:De,c||d?Ne:Ee,e,s,n+.416*r,3.77,1,.75,r>0?0:Math.PI,0,0,i%3==0?0xb4ccc4:0xfff3eb),ce(e,s-.041,n+.249*r,3.91,.123,.427,re);for(let t of[-1,1]){let i=e+t*1.874,a=n+1.442*r,o=Yn(i,a)-.102;ce(i,(o+s-.44)*.5,a,.089,Math.max(.05,s-.44-o),.089,re),l(m,A,i,s-.256,n+.768*r,.062,.088,1.51,0,0,.359*r),l(g,_,i,s-.383,a,.061,.123,.061),se(i,a,.082,s-o)}if(ce(e,s-.52,n+1.435*r,3.91,.068,.071,A),i===2||i===6||i===1)for(let t of[-1,1]){if(i===2&&t<0)continue;let a=e+t*2.464,o=n+.868*r;u(`Cask`,a,Yn(a,o)-.059,o,t,.88),t>0&&u(`Hawser`,a,Yn(a,o)-.059+.7876,o,-.25,.74),se(a,o,.32,.84)}}An.forEach(be);let Fe=G0(s,he),Ie=new Map,Le=[];function Re(e,t){let n=Yn(e,t);Le.push([e,n,t]),u(`Streetlamp`,e,n,t),c.push([e,t,.237,n+2.79,`lamp`]),e===17.32&&Ie.set(c.at(-1),[20,-23,.237]),oe(e,t,1.5)}for(let[e,t]of[[-3.7,34],[3.6,32],[-3.44,25.08],[8,29],[27,18],[39,18],[17.32,-22.87],[-36,11],[-7.75,-.379]])Re(e,t);function ze(e){let t=o.getObjectByName(e).clone();return t.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,e.castShadow=e.receiveShadow=!0)}),s.add(t),t}let Be=Qi({moving:ze,group:s,tex:d,put:l,prefab:u,box:m,timber:A,black:re,lime:ne,fieldstone:fe,mapped:p,cyl:h,orb:g,blocks:c,mobile:x}),{board:Ve,planks:He}=N0(p);F0({put:l,prefab:u,blocks:c,mapped:p,box:m,cyl:h,timber:A,black:re,lime:ne,brass:_,iron:ie,planting:pe,board:Ve,planks:He});let Ue=Ha(He);for(let e=0;e<21;e++){let t=39+e*.34,n=Yn(t,20),r=Math.atan2(Yn(Math.min(46,t+.1),20)-Yn(Math.max(39,t-.1),20),.2);l(Ve,Ue,t,n-.088,20,.994/Math.cos(r),1,1,0,r,0,e%3?0xffead3:0xd9bfaa);for(let e of[-1,1])l(m,re,t,n-.247,20+1.155*e,.36/Math.cos(r),.238,.177,0,r);for(let r of[-1,1]){let i=20+r*1.48;if(e%5==0){let r=ir(t,i,Wn(t,i))-.84;l(h,A,t,(n+.7+r)/2,i,.135,n+.7-r,.135),l(h,ie,t,n+.63,i,.147,.089,.147),e===5||e===20?(Le.push([t,n+.69,i,.54]),u(`Streetlamp`,t,n+.69,i,0,.54)):l(h,_,t,n+.707,i,.14,.037,.14)}l(h,ie,t,n+.005,20+r*1.155,.017,.024,.017)}}Rr({put:l,blocks:c,cyl:h,orb:g,box:m,black:re,iron:ie,brass:_,slate:ee}),se(42.37,18.996,.318,.88),se(43.05,19.018,.23,.84),u(`Cask`,42.37,Yn(42.37,20),18.996,.1,.91),u(`Cask`,43.05,Yn(43.05,20),19.018,.6,.69),u(`Hawser`,43.05,Yn(43.05,20)+.895*.69,19.018,.34,.58),u(`Hawser`,44.92,Jn(44.92),20.916,.71,1.31);for(let e of[18.895,19.45])l(m,re,46.24,.146,e,.67,.085,.064),l(m,ie,46.102,.008,e,.577,.051,.056,0,.54);for(let e=0;e<4;e++){let t=46.046+.175*e;l(m,A,t,.214,19.18,.17,.057,.704);for(let e of[18.895,19.45])l(h,_,t,.243,e,.013,.003,.013)}let We=ze(`Ferryboat`);We.position.set(47.33,rr,20);let Ge={value:0},Ke={value:new Wt(-1,0)},qe=Bu({ferry:We,group:s,mapped:p,put:l,moving:ze,pulse:Ke,tex:d,mobile:x});Hu({put:l,prefab:u,mapped:p,mobile:x,terrain:C});let Je,Ye;for(let[e,[r,i]]of hn.entries()){let a=Qn(r,i);for(let{px:e,pz:t,bottom:n}of a.piers){let o=a.base-n;ce(e,n+o/2,t,1.51,o,1.51,fe),ce(e,a.base-.085,t,1.63,.19,1.63,ne),u(`Pier`,e,a.base,t,a.yaw),se(e,t,.78,a.base+4.62-Yn(e,t)),a.yaw&&Ie.set(c.at(-1),[r+3*Math.sign(e-a.tx),i-1.7,.78])}u(`Arc`,a.tx,a.base,a.tz,a.yaw);let o=b0[e];if(o){C0({prefab:u,put:l,fieldstone:fe,solid:se,planting:pe},o,a),Ie.set(c.at(-1),[r+(e===0?6.86:e%2?-5:5),i-6,3.28]);continue}let d=e===5?23:16,f=r+(e===5?-5:5),p=i-6,g=Wn(f,p),_=Math.min(...Array.from({length:24},(e,t)=>Wn(f+3.68*Iv(t*Pv/24),p+3.68*Fv(t*Pv/24))))-.54,y=e===5?15.93:d;if(l(h,ne,f,(g+y+_)/2,p,3.29,y+g-_,3.29),l(h,fe,f,(g+.67+_)/2,p,3.69,g+.67-_,3.69),e===5)Ye=M0({vigil:t,group:s,span:a,tx:f,tz:p,base:g,put:l,prefab:u,marble:v,cyl:h,slate:ee,box:m,timber:A,fieldstone:fe,black:re}),se(f,p,3.28,d+11);else{for(let e=0;e<3;e++)l(h,v,f,g+d-e*.24,p,3.63-.15*e,.19,3.63-.15*e);for(let e=0;e<10;e++){let t=e*Pv/10;u(`Fanlight`,f+3.28*Iv(t),g+d-2.91,p+3.28*Fv(t),t,1.29,3,e%2?1:-1);let n=t+Pv/20;l(m,fe,f+3.24*Iv(n),(g+d+_)/2-.2,p+3.24*Fv(n),.37,d+g-_-.4,.49,n)}Je=Oa({archive:n,group:s,span:a,tx:f,tz:p,base:g,h:d,put:l,prefab:u,marble:v,cyl:h,slate:ee,box:m}),se(f,p,3.28,d+6)}}se(-6,1,.95,3.69),se(8,-42,.95,3.44);let Xe=Zu({prefab:u,moving:ze,blocks:c,put:l,tex:d,box:m,brass:_,orb:g}),[Ze,Qe]=an,$e=Yn(Ze,Qe)+.48;u(`Belltree`,Ze,$e,Qe);let et=dn({moving:ze,group:s},Ze,$e,Qe);for(let e of[-3.9,-1.84]){let t=Math.min($e-.23,Yn(e,31.61)-.39);ce(e,(t+$e)/2,31.61,.68,$e-t,.69,fe),se(e,31.61,.34,3.71)}let tt={value:new N},nt=Mv({put:l,mapped:p,tex:d,mobile:x,focus:tt}),rt=pl(p(`leafy_grass`,0xebffb4),`grass`);rt.side=2,rt.vertexColors=!0;let it=dv(x),at=p(`marble_cliff_02`,0xb7afa2),ot=mv(p,d),st=ku(),ct=[0,1,2].map(e=>pv(e,x)),lt=(e,t)=>!c.some(n=>{let[r,i,a]=Ie.get(n)||n;return(e-r)**2+(t-i)**2<(a+.82)**2})&&!mn.some(([,n,r])=>(e-n)**2+(t-r)**2<7),ut=(e,t,n)=>Un(e,t)<4.03+n||Math.hypot(e-17.32,t+22.87)<.55+n||b0.some(r=>r&&(e-r.x)**2+(t-r.z)**2<(r.radius+n)**2),dt=new Set;pe.street();let ft=(e,t,n)=>e>8&&e<28&&t>15&&t<32&&Rn(e,t)<n,pt=(e,t)=>e>-11&&e<12&&t>21&&t<41,mt=(e,t,n)=>gn.some(([r,i,a])=>(e-r)**2+(t-i)**2<(n+(a?1.27:.54))**2);for(let e=0;e<9400;e++){let t=b(-70,68),n=b(-79,73),r=Wn(t,n);if(!(r<-.3||Ln(t,n)<1.73||t>39&&Lv(n-20)<2)){if(e%7==1&&lt(t,n)&&!pt(t,n)){let i=b(.23,1.1),a=.88+.35*Iv(e),o=b(0,Pv),s=b(-.2,.2),u=t<-11&&t>-29&&Lv(n-31)<4&&Rn(t,n)<1.65+i*1.37||ft(t,n,1.73)||ut(t,n,i)||mt(t,n,i*1.72);u||(l(ct[e%3],ot,t,r-.105*i,n,i*1.32,i*a,i,o,s,0,[0xa4a99e,0xd1c9b9,0xacb6bc,0xc0baac][e%4]),st.add(t,n,i,o),O(t,n,i*1.72,.88)),i>.69&&(c.push([t,n,i*.78,r+i*.68]),u&&dt.add(c.at(-1)))}else{let i=b(.71,1.63),a=b(0,Pv);!ft(t,n,1.73)&&Un(t,n)>4.17&&!(Lv(t-7)<3.15&&n>31.04&&n<37.65)&&!Ji(t,n)&&(!x||e%2==0)&&!(t>-1.9&&t<1.17&&n>20.87&&n<27.05)&&l(it,rt,t,r-.038,n,i,i,i,a,0,0,0xffffff,!1)}}}for(let e=0;e<2550;e++){let t=b(-68,65),n=b(-71,66),r=Wn(t,n);if(pt(t,n)||r<.08||Ln(t,n)<2.78||!lt(t,n)||Math.sin(.23*t)+Fv(n*.2)<-.46||Lv(t-kn(n))<6)continue;let i=b(4,10.3),a=n<-17||t<-34&&e%2==0,o=ft(t,n,2.78)||ut(t,n,i*(a?.17:.32))||ha(t,n,i*(a?.2:.34)+.65)||mt(t,n,i*.031);if(nt(t,r,n,i,a,b(0,Pv),o),c.push([t,n,i*.031,r+i*.45]),o?dt.add(c.at(-1)):O(t,n,i*.31,.81),e%24==0){let e=b(0,Pv);o||u(`Fern`,t+.49,Wn(t+.49,n+.155)-.07,n+.155,e,.56)}}for(let e=c.length-1;e>=0;e--)dt.has(c[e])&&c.splice(e,1);c.push(..._e);let ht={put:l,prefab:u,blocks:c,moving:ze,box:m,black:re,timber:A,brass:_,wall:te,lime:ne,planting:pe,occlude:O,cyl:h,fieldstone:fe,group:s,tex:d},gt=Si({...ht,group:s,shade:f,mapped:p,iron:ie}),_t=ni(ht,ve[2]);ri(ht,10.48,ve[1]+2.97,31.96,1),ri(ht,-11.01,ve[3]+2.48,22.03,3),Nv({put:l,tex:d,mobile:x,terrain:C,occlude:O,blocks:c,land:Wn,road:Ln,exclude:(e,t)=>ft(e,t,1.6)||Ji(e,t)||Un(e,t)<4.41}),gv({terrain:C,put:l,mapped:p,mobile:x,r:b,land:Wn,river:kn,road:Rn,rock:at,occlude:O});let vt=Dr(s,d,x);_v({put:l,prefab:u,tex:d,mapped:p,mobile:x,box:m,brass:_,pressure:vt.pressure});let yt=Xl({group:s,tex:d,pulse:Ke,bell:i,rosette:r,put:l}),bt=H0({prefab:u,moving:ze,group:s,blocks:c,tex:d,mapped:p,planting:pe,occlude:O,orb:g,mobile:x});e===`home`&&ta({roof:ue,put:l,prefab:u,box:m,cyl:h,board:Ve,planks:He,black:re,timber:A,iron:ie,brass:_,wall:te,planting:pe,blocks:c}),va(ht);let xt=T0(s,d,x),St=o.getObjectsByProperty(`isMesh`,!0).find(e=>e.material.name===`Amberglass`).material;se(...ba,.62,1.96);let Ct=Aa({prefab:u,moving:ze,group:s,solid:se,put:l,box:m,lime:ne,planting:pe}),wt=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),Tt=!1,Et=(e,t)=>{Fe(e,wt?.matches),Je.tick(e,t,Et.note),Ye.tick(e,Et.play,Et.stilled,wt?.matches),Et.paper?.tick(e,t.paper,wt?.matches),Ct.tick(e),et.tick(e),_t.tick(e),St.userData.candle.value=e,bt(e,t,Et.play),Et.mill=Be(e,t),vt.update(e,t),Xe.visible=t.delivered,Ge.value=Et.mill.flood?1:Et.mill.lift,We.position.y=rr+.031*Iv(e*1.48)+.018*Fv(e*2.41),We.rotation.set(.008*Iv(e*1.29),.032+.018*Fv(e*.44),.022*Iv(e*1.47+.4)),qe(e,t.ferry,Et.play,Tt),yt(t.ferry,Et.play,Tt),Tt=!1},Dt=rn(s,Le),Ot=Fu(s,C,d,x,st);return Et.tower=Ye,Et.meridian=Je,Et.chime=Ct,Et.founders=et,Et.inn=gt,Et.mask=js(We,ze,d),Et.awnings=ye,Et.swallowClock=_t,Et.lake={terrain:C,ferry:We,flow:Ge,pulse:Ke,impact:vt.impact,recall:()=>{Tt=!0}},Et.field=(e,t,n,r,i)=>{tt.value.copy(i||n.position),Dt(tt.value),Et.mask.select(n.position),xt(n),Ot(e,t,n,r,i)},Et}var zv={PaleStone:[`old_sandstone_02`,0xfff6e1],Quay:[`white_sandstone_bricks_03`,0xc2b39e],Copper:[`metal_plate`,4491132],FiredClay:[`roof_slates_02`,0xcc6945],Recess:[`antique`,3560808],Stalk:[`leafy_grass`,0xffffff],Corolla:[`flax`,0xffffff],LeafGold:[`antique`,0xe8b04c]};function Bv(e,t){let[n,r]=zv[e.name];e.color.set(r),e.map=t[n],e.normalMap=t[n+`-n`]||null,e.roughnessMap=t[n+`-r`]||null,e.normalScale.setScalar(.71),e.roughness=e.name===`Recess`?.18:.86,(e.name===`Corolla`||e.name===`Stalk`)&&(e.side=2,pl(e,`briar`),e.name===`Corolla`&&(e.emissiveMap=t.flax,e.emissive.set(2495246))),e.name===`LeafGold`&&(e.metalness=.56),e.name===`Copper`&&(e.metalness=.28)}var Vv=[[-16.26,9.75,-52.81,.32,4,2,0xffdbac],[-22.93,7.82,-50.34,-.163,3,2,0xe5c1a8,9212819],[-28.36,3.11,-47.51,-.47,2,2,0xf9eed1],[-9.57,6.57,-50.54,.574,2,1,0xffe4c6],[-17.7,5.61,-46.71,.12,3,1,0xb77859]],Hv=[[-12.4,10.06,-53.8,.32,1.06,3],[-23.74,7.49,-54.39,-.163,.741,3],[-6.19,3.24,-47.8,.35,.697,2]],Uv=[...Vv.map(([e,t,n,r,i])=>[e,t,n,r,i*1.11,2.4]),...Hv.map(([e,t,n,r,i])=>[e,t,n,r,i*1.41,i*1.41]),[-12.44,5.63,-45.86,.32,4.32,.93],[-11.5,2.98,-42.08,0,3.98,2.21]].map(([e,t,n,r,i,a])=>({x:e,y:t,z:n,c:Math.cos(r),s:Math.sin(r),w:i,d:a}));function Wv(e,t,n){let r=e-n.x,i=t-n.z;return Math.max(Math.abs(n.c*r-n.s*i)-n.w,Math.abs(n.s*r+n.c*i)-n.d)}function Gv(e,t){let n=e+17,r=t+52,i=Math.hypot((n+r*.48)*.684,r),a=.5*Math.sin(.82*e-.29*t)+.61*Math.sin(t*.85+e*.295)+.21*Math.sin(2.44*e+t),o=1-P.smoothstep(i+a,6.1,14.4),s=1-P.smoothstep(i+a,4.2,9.7),c=-2.4+o*(9.6+a)+s*3.1;for(let n of Uv)c=Math.min(c,n.y-.35+Math.max(0,Wv(e,t,n)-.8)*3.68);let l=P.smoothstep(t,-44.3,-40.7)*(1-P.smoothstep(Math.abs(e+11.5),4.6,6.4));return P.lerp(c,-2.4,l)}var Kv=[{tower:2,at:3*wd+.19,sound:`quayBell`},{tower:1,at:3*wd+1.172,sound:`ridgeBell`},{tower:0,at:3*wd+2.331,sound:`watchBell`}];function qv(e){let t=0;return(n,r,i=!1)=>{if(!(n<0||t===Kv.length&&n>10))for(let a of Kv){let o=e[a.tower],s=n-a.at;a===Kv[t]&&s>=0&&(t++,s<.15&&r?.(a.sound,o.position));let c=s*(a.tower===0?4.7:5.86),l=P.smoothstep(s,-.46,0),u=1-P.smoothstep(s,3.8,5.6),d=.49*l*u*Math.cos(c)*Math.exp(-Math.max(s,0)*.71);o.rotation.z=i?0:d}}}function Jv({models:e,group:t,put:n,mapped:r,tex:i,mobile:a,box:o}){let s=[],c=903,l=(e,t)=>e+(t-e)*((c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296),u=r(`white_sandstone_bricks_03`,0xe7dace),d=r(`old_sandstone_02`,0xffeed6),f=r(`worn_mossy_plasterwall`,0xf3dcc4),p=r(`antique`,4077615),m=r(`roof_slates_02`,5797236),h=r(`weathered_brown_planks`,7947049),g=new Map,_=h0(),v=new Ne({map:i.orchard,side:2,alphaTest:.37}),y=e.Briar.getObjectByName(`Blush`);function b(e,t,r,i,o,s){let c=Math.cos(s),u=Math.sin(s),d=Math.ceil(i*12);for(let f=0;f<d;f++){let p=i*((f+.5)/d-.5),m=o*(.41+.38*Math.cos(4*p)+.37*l(0,1));for(let i=0;i<=m/.073;i++){let o=p+.065*Math.sin(i*.71+f*4),d=l(-.069,.074)+.058*Math.cos(i*.85),m=e+o*c+d*u,h=r-o*u+d*c,g=t-i*.073+l(-.1,.08),b=l(.196,.417),x=l(-1.3,1.3),S=[8957787,8425543,0xbbcb74,5863495][(f+i)%4];a&&(f+i)%2!=0||n(_,v,m,g,h,b,b,b,s,x,1.17,S,!1),(f*47+i*19)%12==0&&(y.geometry.userData.shared=y.material.userData.shared=!0,n(y.geometry,y.material,m+.091*u,g,h+.091*c,.094,.115,.094,s,x,1.42,f%2?0xf37998:0xc92452,!1))}}}function x(t,r,i,a=0){let s=Math.cos(a),c=Math.sin(a);function l(e,o,l,u,d,f=1,p=1,m=1,h=0,g=0xffffff){n(e,o,t+s*l+c*d,r+u,i+s*d-c*l,f,p,m,a+h,0,0,g,!1)}function u(e,t,n,r,i,a,s,c,u=0){let d=[i,a,s].join(`,`),f=o;if(Math.max(i,a,s)>1.9){if(!g.has(d)){let e=new Se(i,a,s);Qt(e,2.38),g.set(d,e)}f=g.get(d),l(f,e,t,n,r,1,1,1,u,c)}else l(f,e,t,n,r,i,a,s,u,c)}function d(t,n,r,i,a=1,o=0,s=a,c=a,u=0xffffff){e.Headland.getObjectByName(t).traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,l(e.geometry,e.material,n,r,i,s,a,c,o,u))})}return{wall:u,piece:d}}function S(e,t,n,r,i,a,o,s=0xffe3c4){let{wall:c,piece:l}=x(e,t,n,r),p=2.22*i,m=4.79,h=2.68*a;c(u,0,-(t+2)*.5,0,p+.51,t+2,5.3100000000000005,0xa7a29a),c(d,0,0,0,p+.64,.291,5.43),c(f,0,h*.5,0,p,h,m,o);for(let e=0;e<a;e++){let t=e*2.68;c(d,0,t+.23,0,p+.19,.148,4.98);for(let e=0;e<i;e++)l(`Bifora`,2.22*(e-(i-1)/2),t+.545,m/2,.872);for(let e of[-1,1]){for(let n of[-1,1])l(`Bifora`,e*p/2,t+.545,n*1.03,.82,e*Math.PI/2);c(d,e*(p/2-.117),t+1.33,m/2,.245,2.66,.241)}}l(`Pantile`,0,h+.23,0,.79,0,p/8,m/5,s);let g=2.822,_=i>2?1.06:0;c(d,_,.36,2.712,2.273,.289,.48),b(e+Math.sin(r)*g+Math.cos(r)*_,t+.63,n+Math.cos(r)*g-Math.sin(r)*_,2.13,1.36,r)}function C(n,r,i,a,o,c){let{wall:l,piece:f}=x(n,r,i,a),p=2.95*o*c;l(u,0,-(r+2)*.5,0,3.04*o,r+2,3.04*o,9671041),l(u,0,p/2,0,2.64*o,p,2.64*o);for(let e=0;e<c;e++){let t=e*2.95*o;l(d,0,t,0,2.89*o,.23*o,2.89*o);for(let e=0;e<4;e++){let n=e*Math.PI/2;f(`Bifora`,1.32*o*Math.sin(n),t+.63*o,1.32*o*Math.cos(n),.88*o,n)}}for(let e of[-1,1])for(let t of[-1,1])l(d,e*1.244*o,p/2,t*1.244*o,.285*o,p,.285*o);f(`Campanile`,0,p,0,o);let m=e.Headland.getObjectByName(`GateBell`).clone();m.traverse(e=>{e.isMesh&&(e.geometry.userData.shared=e.material.userData.shared=!0,e.castShadow=!1)}),m.position.set(n,r+p+2.86*o,i),m.scale.setScalar(o),m.rotation.order=`YXZ`,m.rotation.y=a,s.push(m),t.add(m)}let w=x(-11.5,-.88,-40);for(let e of[-1,0,1]){w.piece(`WaterArch`,e*2.4,0,0);for(let t of[-1,1])w.wall(p,2.4*e+t*1.078,1.51,-1.58,.232,3.35,1.84,6311490);w.wall(p,e*2.4,1.61,-1.62,2.395,3.39,.31,5388594);for(let t of[-1,1])w.wall(p,2.4*e+t*1.074,.44,.024,.314,.77,.193,9019283);for(let t=-4;t<=4;t++)w.wall(h,e*2.4+t*.242,1.49,-1.24,.105,3.14,.12,6835530)}w.wall(u,0,1.44,-3.69,7.23,4.69,2.48,0xbeb9ac);for(let e of[-1,1]){w.wall(u,e*3.69,1.57,-1.42,.51,3.85,3.2),n(o,p,-11.5+e*5.6,1.955,-39.968,4.542,.087,.089,0,-e*Math.atan2(.244,.28),0,0xf5c990,!1);for(let t=0;t<14;t++){let n=3.68-t*.244,r=e*(3.92+t*.28);w.wall(d,r,n,-.69,.314,.087,1.66),t%3==0&&(w.wall(u,r,n+.267,.032,.136,.628,.167),w.wall(d,r,n+.59,.032,.205,.104,.212)),w.wall(u,r,n/2,-.69,.28,n,1.58,0xada18c)}}w.wall(d,0,3.7,-2.18,7.69,.32,4.51);for(let e=-12;e<=12;e++)w.wall(d,.298*e,4.16,0,.105,.72,.127);w.wall(d,0,4.58,0,7.53,.145,.22);for(let e of[-1,1]){w.wall(h,2.77*e,.27,.794,.169,2.448,.172),w.wall(h,e*5.87,.36,-2.57,5.11,.16,2.22),w.wall(h,e*7.923,.36,-.63,.88,.16,1.86);for(let t=0;t<5;t++)w.wall(h,e*(4.03+.98*t),-.22,-3.19,.175,2.036,.19),w.wall(p,e*(4.03+.98*t),.742,-3.19,.207,.083,.223);b(-11.5+e*2.73,3.68,-39.81,1.34,1.56,0),w.wall(p,2.77*e,1.44,.794,.211,.098,.212)}for(let e of Vv)S(...e);for(let e of Hv)C(...e);let T=x(-12.2,5.63,-45.14,.32);for(let e=-2;e<=2;e++)T.piece(`WaterArch`,e*1.692,0,0,.705);T.wall(u,0,-3.905,-.81,8.52,7.81,1.73,0xaaa18e),T.wall(d,0,0,-.71,8.66,.225,1.85),T.wall(m,0,2.756,-.665,8.78,.169,1.95);for(let e of[-3.34,-1.73,1.56,3.28])b(-12.2+Math.cos(.32)*e+.066,5.92,-45.14-Math.sin(.32)*e+.18,1.61,2.31,.32);for(let e of[-3.31,-.76,3.56])b(-12.2+Math.cos(.32)*e+.105,8.52,-45.14-Math.sin(.32)*e+.33,1.68,1.54,.32);S(32.97,2.48,-55.97,-.73,3,1,0xf3b682),S(37.85,3.05,-54.77,-.36,2,2,0xfff1db);let E=r(`marble_cliff_02`,0xadaba3),D=[0,1,2].map(e=>fv(e,a?2:4)),O=new $e({map:i.island_tree_01,color:new $t(2.27,2.54,1.92),side:2,alphaTest:.26}),k=O.clone();k.map=i.fir_tree_01,k.color.setRGB(3.21,3.12,2.85);let A=Cl();for(let e of[-1,1])for(let[t,r,i,a]of[[2.98,3.87,-1.035,3.11],[2.91,3.87,-2.71,2.4]])w.wall(u,e*t,r+.317,i,.746,.634,.75),w.wall(d,e*t,r+.624,i,.86,.143,.86),n(A,k,-11.5+e*t,r-.36,-40+i,.164*a,a,.164*a,l(0,6.28),0,0,9481592,!1);for(let e=0;e<10;e++){let t=-3.48+e*.756,r=l(.54,1.05);n(A,O,-11.5+t,2.87,-40.32,.58,r,.49,l(0,6.28),0,0,9286483,!1)}for(let e of[-1,1])for(let t=0;t<20;t++){let r=l(0,6.28),i=l(0,1.75),a=-11.5+e*(9.58+i*Math.sin(r)),o=-40.62+i*Math.cos(r),s=l(.24,1.16);n(D[t%3],E,a,-.56,o,s,s*l(.57,1.21),s*.85,r,.08,.04,7833222,!1)}for(let e=0;e<965;e++){let t=l(-38,2),r=l(-61,-36),i=Gv(t,r);if(i<-.63||i>8.97||r>-44.62&&Math.abs(t+11.5)<6.31)continue;let o=l(.39,1.68),s=Math.min(...Uv.map(e=>Wv(t,r,e)));if(s<.32)continue;e%3==0&&s>o*1.07&&n(D[Math.floor(e/3)%3],E,t,i-.31,r,o,o*l(1.05,2.25),o*.84,.28,l(-.24,.19),.08,0xb3bab4,!1);let c=e%7==0,u=c?l(2.8,5.11):l(1.06,3.12),d=u*(c?.114:l(.28,.53)),f=l(0,6.28),p=l(-.045,.045);a&&e%2==0||s<d*.69||n(A,c?k:O,t,i-.45,r,d,u,d,f,p,0,c?7639692:e%3==0?0xc0ad57:0x9dae78,!1)}return qv(s)}function Yv({put:e,mapped:t,projectUV:n}){let r=[],i=(e,t,n,i)=>r.push(new Ai(n,.07,i,1,.012).translate(e,.032,t));for(let e of[-1,1]){for(let[t,n]of kd.runs){let r=e*kd.x;for(let e of[-1,1]){i(r,(e<0?t:n)+e*.046,kd.width+.194,.098);let a=Math.ceil((n-t)/.76),o=(n-t)/a;for(let n=0;n<a;n++)i(r+e*(kd.width*.5+.046),t+o*(n+.5),.1,o-.005)}}let t=(e<0?kd.inner:kd.outer)+e*.047;for(let e=0;e<48;e++){let n=new Nt;n.moveTo(t-.054,0);for(let[e,r]of[[-.054,.055],[-.042,.067],[.042,.067],[.054,.055],[.054,0]])n.lineTo(t+e,r);let i=new ct(n.getPoints(),4,e*Math.PI/24,Math.PI/24-.0017);r.push(i.toNonIndexed())}}let a=lt(r);n(a,1.8),e(a,t(`old_sandstone_02`,0xe8cba7),0,0,0)}function Xv(e,t){e.onBeforeCompile=e=>{e.uniforms.limestone={value:t.old_sandstone_02},e.vertexShader=`varying vec3 paving;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      paving=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),e.fragmentShader=`varying vec3 paving; uniform sampler2D limestone;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 p=paving.xz;
      vec2 local=p-vec2(0.,14.*floor(p.y/14.+.5));
      float garden=step(7.,abs(p.y));
      float circle=length(local);
      float radius=mix(3.71,1.98,garden);
      float theta=atan(local.y,local.x);
      float stripe=abs(p.x)-3.58;
      float crossing=abs(local.y)-2.46;
      float straight=stripe;
      stripe=abs(p.x)<3.58?stripe:crossing;
      if(abs(p.x)>3.58&&crossing>0.)stripe=min(crossing,straight);
      if(abs(p.x)<3.58&&crossing<0.)stripe=-sqrt(stripe*stripe+crossing*crossing);
      float arc=circle-radius;
      float path=abs(p.x)<4.47?p.y:p.x;
      float d=min(abs(stripe),abs(arc));
      float run=abs(stripe)<abs(arc)?path:theta*radius;
      float aa=max(.002,.55*fwidth(d));
      vec3 surface=texture2D(limestone,p*.33).rgb;
      float grain=dot(diffuseColor.rgb,vec3(.36,.44,.2));
      float chalk=smoothstep(.017,.32,grain);
      // Stagger the joints and cut the chipped edges in world space so the
      // stones line up where the three lateral paths cross the long walk.
      vec2 block=p/vec2(.774,.512)+.017*(surface.rg-.5);
      block.x+=.5*mod(floor(block.y),2.);
      vec2 id=floor(block);
      float hue=fract(52.982*fract(dot(id,vec2(.06711,.005837))));
      vec2 f=fract(block);
      vec2 edges=min(f,1.-f)*vec2(.774,.512);
      float edge=min(edges.x,edges.y);
      float pixel=max(.001,.56*length(fwidth(p)));
      float grout=1.-smoothstep(.007-pixel,.007+pixel,edge+.016*(surface.g-.27));
      float lip=(1.-smoothstep(.006,.026+pixel,edge))*(1.-grout);
      vec3 stone=mix(vec3(.21,.156,.095),vec3(.34,.286,.216),hue)*(.36+.94*chalk)+surface*.54;
      stone*=1.+lip*(f.y<.5?.24:-.18)-.63*grout;
      vec3 brick=vec3(.294,.051,.021)*(.66+grain*3.);
      vec3 gold=vec3(.71,.435,.119)*(.87+grain);
      float border=1.-smoothstep(.21-aa,.21+aa,d);
      float line=1.-smoothstep(.012-aa,.012+aa,abs(d-.171));
      float centre=abs(sin(run*8.01))*.105;
      float knot=1.-smoothstep(.014-aa,.014+aa,abs(d-centre));
      float seam=1.-smoothstep(.006-aa,.006+aa,abs(fract(run*2.52)-.5));
      vec3 inlay=mix(brick,gold,line*.98+knot*.64);
      inlay*=1.-.56*seam;
      float tile=abs(fract((theta+.1)*15.28)-.5);
      float rose=abs(circle-1.11-.47*cos(theta*12.));
      float inner=garden*(1.-smoothstep(1.61,1.63,circle));
      stone=mix(stone,mix(surface*.27+vec3(.039,.093,.07),gold,1.-smoothstep(.018-aa,.018+aa,rose)),inner*.85);
      float cuts=(1.-smoothstep(.011,.026,tile))*step(abs(arc),.56);
      diffuseColor.rgb=mix(stone,inlay,border)*(1.-.31*cuts);
    `)}}function Zv({put:e,prefab:t,projectUV:n,box:r,brass:i,marble:a,mapped:o,solid:s}){let c=o(`white_sandstone_bricks_03`,0xffeed9),l=o(`worn_mossy_plasterwall`,0xf3ddc4),u=o(`metal_plate`,3298147),d=s(1515296,.3,.38),f=o(`wood_table_001`,5141603),p=new Map;function m(t,r,i,a,o,s,c,l=0,u=2.84){let d=[o,s,c,u].join(`,`);if(!p.has(d)){let e=new Se(o,s,c);n(e,u),p.set(d,e)}e(p.get(d),t,r,i,a,1,1,1,l)}let h=new Ie(.098,1,1,4,1).rotateY(Math.PI/4),g=new Nt;g.moveTo(-.56,-1),g.lineTo(.56,-1),g.lineTo(.56,.94),g.absarc(0,.94,.56,0,Math.PI,!1),g.closePath();let _=new he(g,12),v=new Yt({roughness:.31,metalness:.18});v.onBeforeCompile=e=>{e.vertexShader=`varying vec2 panePoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      panePoint=position.xy;
    `),e.fragmentShader=`varying vec2 panePoint;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec2 p=panePoint;
      float sun=smoothstep(-1.,1.4,p.y+.13*sin(8.*p.x));
      float ripple=.035*sin(p.x*24.+p.y*4.)+.022*sin(16.*p.y);
      float rim=1.-smoothstep(.42,.56,length(vec2(p.x,max(p.y-.94,0.))));
      float shine=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
      vec3 sky=vec3(.09,.19,.25)*(.08+.52*sun+shine+ripple);
      outgoingLight=outgoingLight*.38+rim*(sky+diffuseColor.rgb*(.43+.32*sun));
      #include <opaque_fragment>
    `)};let y=new Nt;y.absarc(0,0,.68,0,Math.PI,!1),y.absarc(0,0,.555,Math.PI,0,!0),y.closePath();let b=new We(y,{depth:.105,curveSegments:12,bevelSegments:1,bevelThickness:.014,bevelSize:.014});n(b,1.42);let x=[2639194,4218470,1521732,3166556,8537120,2178121,3625048];function S(t,n,o){let s=Math.PI/2;e(_,v,-10.711,t,n,1,1,1,s,0,0,x[o%x.length],!1),e(b,l,-10.693,t+.94,n,1,1,1,s),e(r,a,-10.565,t+1.543,n,.23,.265,.145),e(r,d,-10.68,t,n,.05,1.95,.055);for(let i of[-.35,.3,.94])e(r,d,-10.67,t+i,n,.052,.044,1.12);for(let a=-1;a<=1;a++){let o=a*.82;e(r,i,-10.65,t+.27*Math.cos(o)+.94,n+.27*Math.sin(o),.04,.55,.027,0,0,o)}for(let s of[-1,1]){let c=.17+.17*((o+s+2)%4),u=n+s*(.686+.22*Math.cos(c)),p=-10.677+.22*Math.sin(c);e(r,f,p,t-.02,u,.074,1.9,.441,s*c);for(let n of[-.72,.72])e(r,i,p+.047*Math.cos(c),t+n-.02,u-s*.047*Math.sin(c),.027,.049,.4,s*c);e(r,l,-10.628,t,n+s*.619,.21,2.01,.108),e(r,a,-10.59,t+.928,n+s*.619,.31,.122,.21),e(r,d,-10.68,t,n+s*.292,.04,1.95,.022)}e(r,l,-10.56,t-1,n,.52,.11,1.49)}for(let t=-2;t<=2;t++){let n=t*8;m(c,-15,11.86,n,8.48,7.19,8);for(let e=0;e<2;e++)for(let r=-1;r<=1;r++)S(10.36+e*3.18,n+r*2.48,6*(t+2)+r+1+e*3);for(let e of[8.44,11.99,15.23,15.54])m(l,-14.5,e,n,9.94,.26,8);e(h,u,-15,16.9,n,6.99,3.04,6.57);for(let t=-4;t<=4;t++)e(r,a,-9.6,15.04,n+.83*t,.53,.37,.31)}m(c,-13,8.17,0,8.16,.33,36);for(let e=-6;e<=6;e++)t(`Parapet`,-10.12,11.99,e*3,Math.PI/2)}function Qv({models:e,put:t,shadow:n,tuft:r,blades:i}){let a=119,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=e.Headland.getObjectByName(`Foxglove`).getObjectsByProperty(`isMesh`,!0);for(let e of s)e.geometry.userData.shared=e.material.userData.shared=!0;function c(e,n,r,i){let a=o()*Math.PI*2;for(let o of s){let s=o.material.name===`Stalk`?9677402:i;t(o.geometry,o.material,e,.008,n,r,r,r,a,0,0,s)}}let l=0xffc674,u=0xfff3d9,d=0xf28c94,f=0xd33862,p=[[.415,u],[1.56,l],[2.23,f],[3.173,d],[4.19,l],[5.01,u],[5.65,d]];for(let[e,a]of p){n(Math.sin(e)*2.22,Math.cos(e)*2.22,1.31);for(let n=0;n<21;n++){let a=e+o()*.33-.165,s=2.178+.24*o(),c=.48+.51*o();t(r,i,s*Math.sin(a),.013,s*Math.cos(a),c,c,c,o()*6.28,0,0,n%2?0xc1cf82:0x9ca351,!1)}for(let t=-2;t<=2;t++){let n=e+t*.047,r=2.23+.143*o();c(r*Math.sin(n),r*Math.cos(n),.91-.125*Math.abs(t)+.32*o(),t===1?u:a)}}for(let e of[-1,1])for(let[a,s,p]of[[4.83,7.36,d],[4.66,4.89,u],[5.22,8.52,f],[5.42,-16.6,l],[4.81,-7.44,d],[5.74,-4.21,u],[5.28,16.51,f]]){n(e*a,s,1.53);for(let n=0;n<9;n++){let l=e*(a+o()*.65-.23),d=s+o()*1.34-.67;c(l,d,.61+.87*o(),n%4==0?u:p),t(r,i,l,.013,d,1.07,1.61,1.07,o()*6.28,0,0,0xadca69,!1)}}}function $v(e,t,n){let r=[],i=[],a=[],o=[],s=new $t(8536606),c=new $t(0xffcd78),l=new $t(3764842),u=new $t;function d(e,t,n){let d=r.length/3;for(let f=0;f<=e;f++)for(let p=0;p<=t;p++){let[m,h,g,_,v]=n(f/e,p/t),y=m*Math.cos(g),b=m*Math.sin(g);if(r.push(y,h,b),o.push(b*1.17+.24,h+.38*y),u.copy(s).lerp(c,_).lerp(l,v),i.push(u.r,u.g,u.b),!f||!p)continue;let x=d+f*(t+1)+p;a.push(x-t-2,x-1,x,x-t-2,x,x-t-1)}}let f=2*Math.PI/16;for(let e=0;e<3;e++){let t=.6+1.13*e,r=1.48-.47*e;d(8,n?8:14,(n,i)=>{let a=2*i-1,o=r-.112+.22*n-.027*a*a,s=(.061-.01*e)*(1+.44*n),c=Math.exp(-98*(Math.abs(a)-.77)**2),l=.024*c+.011*a*a,u=1.224-.084*(1-n)**4-.072*n**6+.009*Math.sin(Math.PI*n);return[o,t+u+l,Math.atan2(a*s,o),.27+.71*c,.48*(1-c)]}),d(n?6:10,n?10:20,(e,n)=>{let i=2*n-1,a=Math.sin(e*2.15),o=.5+.5*Math.cos(i*5*Math.PI),s=i*(.018+.12*a),c=.878+.321*e-.043*i*i*e+.019*(o-1)*e,l=r*(1-.139*(1-e)**3)+(.062-.032*e)*Math.cos(32*s);return[Math.max(l,r+.046-(1-e)**2*r*.123)+.019*a+.034*o*a,t+c,s,.17+.75*o,.65*(1-o)*(1-e)]}),d(n?5:7,n?10:16,(e,n)=>{let i=Math.PI*2*(e-.5),a=.012+.003*Math.cos(8*Math.PI*n);return[r+.041+a*Math.cos(i),t+1.172+a*Math.sin(i),f*(n-.5),.87-.19*Math.sin(i),.04]});let i=[[.68,.33,.02],[.76,r*.57,.064],[.822,r*.76,.072],[.936,r*.91,.06],[1.106,r*.98,.032],[1.174,r,.011]];d(n?5:10,n?4:8,(e,n)=>{let r=Math.min(4,Math.floor(e*5)),[a,o,s]=i[r].map((t,n)=>P.lerp(t,i[r+1][n],5*e-r)),c=n*2-1,l=Math.sin(e*Math.PI)**2,u=f*.5+c*(.015+.043*l),d=1-Math.abs(c);return[o+s*Math.cos(32*u)+.022*d-.009,a+t-.013*d,u,.15+.74*d,.46*(1-d)]}),d(6,5,(e,n)=>{let r=n*2-1,i=r*(.024+.108*Math.sin(e*Math.PI));return[.229+.05*P.smoothstep(e,.12,.43)+.028*Math.cos(e*7)+.035*(1-r*r),t+.38+.32*e,i,.9-.76*r*r,.26*r*r]})}d(9,6,(e,t)=>{let n=2*t-1,r=Math.sin(e*Math.PI);return[.18-.065*e+r*(.147-.032*n*n),4.09+.39*e+.05*r*n*n,n*(.015+.161*r),.39+.6*(1-Math.abs(n)),.49*(1-e)]});let p=new oe;p.setAttribute(`position`,new M(r,3)),p.setAttribute(`uv`,new M(o,2)),p.setAttribute(`color`,new M(i,3)),p.setIndex(a),p.computeVertexNormals();let m=t(`antique`);m.name=`Scalloped bronze`,m.vertexColors=!0,m.side=2,m.metalness=.64,m.roughness=.39,m.normalScale.setScalar(.32),m.emissiveMap=m.map,m.emissive.set(2364679);for(let t=0;t<16;t++)e(p,m,0,0,0,Cd,Cd,Cd,t*f,0,0,[0xfffee6,0xe2eddf,0xece3d6][t%3],!1)}function ey(e){let{widthSegments:t,heightSegments:n}=e.parameters,r=e.attributes.position,i=e.index.array,a=i.slice(),o=new N,s=[],c=Math.ceil(Math.max(t,n)/16),l=0;for(let e=0;e<n;e+=c){let u=Math.min(n,e+c),d=e/c%2==1;for(let n=0;n<t;n+=c){let f=d?Math.max(0,t-n-c):n,p=d?t-n:Math.min(t,n+c),m=new be,h=l;for(let n=e;n<=u;n++){for(let e=f;e<=p;e++)m.expandByPoint(o.fromBufferAttribute(r,n*(t+1)+e));if(n===u)break;let e=6*(n*t+f),s=6*(n*t+p);i.set(a.subarray(e,s),l),l+=s-e}s.push({bounds:m.expandByScalar(.01),start:h,count:l-h})}}e.clearGroups(),e.addGroup(0,i.length,0);let u=s.map(()=>({start:0,count:0,materialIndex:0}));return(t,n)=>{let r=e.groups,i=null,a=0;for(let e of s)!t.intersectsBox(e.bounds)&&!n.intersectsBox(e.bounds)?i=null:(i||(i=r[a]=u[a],a++,i.start=e.start,i.count=0),i.count+=e.count);r.length=a}}function ty(e,t){let n=Td[e],r=t?32:52,i=t?6:9,a=new xe(1,1,i,r),{position:o,normal:s,uv:c}=a.attributes,l=Math.hypot(n.reach,.52);for(let t=0;t<=r;t++){let a=t/r,[u,d]=n.point(a),f=.52-2*n.drop*a,p=Math.hypot(n.reach,f),m=(.031-e*.0033)*Math.sqrt(l/p),h=1+.89*Math.exp(-a*5.7);for(let e=0;e<=i;e++){let r=t*(i+1)+e,l=-Math.PI*2*e/i,g=Math.cos(l),_=Math.sin(l),v=m*g/h;o.setXYZ(r,u-v*f/p,d+v*n.reach/p,m*h*_),s.setXYZ(r,-g*f/p*h,g*n.reach/p*h,_/h),c.setXY(r,a,e/i)}}return a.normalizeNormals(),a.computeBoundingSphere(),a.boundingSphere.radius+=.041,a}var ny=`
  uniform float time;
  varying vec3 world,norm;
  varying vec2 coord;
  varying float seed;
  void main(){
    float t=uv.x;
    seed=float(gl_InstanceID)*2.39996;
    float travel=t-time/${wd};
    float ripple=sin(travel*24.+seed)+.42*sin(travel*61.-seed*.75);
    vec3 p=position;
    // Keep the lip anchored. Turbulence travels with the water.
    p+=normal*(.001+.0035*t)*ripple;
    p.z+=t*t*(.011*sin(seed+travel*15.)+.006*sin(33.*travel-seed));
    mat4 transform=modelMatrix*instanceMatrix;
    world=(transform*vec4(p,1.)).xyz;
    norm=mat3(transform)*normal;
    coord=vec2(t,uv.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,ry=`
  uniform sampler2D noise,sky;
  uniform float front,time;
  uniform vec3 light;
  varying vec3 world,norm;
  varying vec2 coord;
  varying float seed;
  void main(){
    float t=coord.x;
    if(t>front)discard;
    float travel=t-time/${wd};
    vec2 arc=vec2(cos(coord.y*6.2831853),sin(coord.y*6.2831853));
    vec2 grain=texture2D(noise,vec2(.43*travel,seed)+arc*.046).rg-.5;
    float ridges=sin(travel*83.+seed+grain.y*7.);
    vec3 n=normalize(norm+vec3(grain.x,grain.y+.16*ridges,grain.x*.65)*(.41+t));
    vec3 v=normalize(cameraPosition-world);
    float rim=1.-abs(dot(v,n));
    vec3 r=reflect(-v,n);
    vec2 st=vec2(atan(r.z,r.x)*.15915494+.752,asin(clamp(r.y,-1.,1.))*.31831+.5);
    vec3 env=texture2D(sky,st).rgb;
    float sun=pow(max(0.,dot(r,light)),79.);
    float glitter=pow(max(0.,dot(r,normalize(light+vec3(.04,.31,.12)))),17.);
    float dusk=smoothstep(-.35,.17,r.y);
    vec3 reflected=mix(vec3(.056,.076,.048),env,dusk);
    float broken=smoothstep(.57,1.,t);
    float air=smoothstep(.17,.61,grain.x+.19*ridges+.14*broken);
    float fresnel=.14+.74*rim*rim;
    vec3 clear=mix(vec3(.043,.115,.106),reflected,.38+fresnel*.58);
    vec3 water=clear+vec3(.62,.77,.78)*(air*.67+rim*.09)
        +vec3(1.,.92,.76)*(sun*3.4+glitter*.35);
    float alpha=.31+fresnel*.56+air*.32+sun;
    alpha*=1.-broken*smoothstep(.17,.36,-grain.y-.19*ridges);
    gl_FragColor=vec4(water,min(1.,alpha));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function iy(e,t){let n=e?9:19,r=[],i=[],a=359,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[e,t]of Td.entries())for(let a=0;a<16;a++){let s=a*2*Math.PI/16;for(let a=0;a<n;a++)r.push(t.radius*Math.cos(s),t.height,t.radius*Math.sin(s)),i.push(e,o(),o(),o())}let s=new oe;s.setAttribute(`position`,new M(r,3)),s.setAttribute(`seed`,new M(i,4)),s.computeBoundingSphere(),s.boundingSphere.radius+=.24;let c=new De(s,new _e({uniforms:{time:t.clock,splash:t.splash},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform float time;
      uniform vec3 splash;
      varying float glint;
      void main(){
        float period=.106+.21*seed.y;
        float age=fract(time/period+seed.z)*period;
        float cycle=floor(time/period+seed.z);
        vec2 axis=normalize(position.xz);
        float a=seed.w*6.2831853+.82*sin(cycle+seed.z*16.);
        vec3 p=position;
        p.xz+=(cos(a)*axis+sin(a)*vec2(axis.y,-axis.x))*(.012+age*(.13+.39*seed.z));
        p.y+=4.905*age*(period-age);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float size=(3.8+7.6*seed.w)/max(.1,-mv.z);
        gl_PointSize=clamp(size,1.,4.);
        glint=step(age,splash[int(seed.x)])*smoothstep(.15,1.5,size)
          *(.19+.57*pow(abs(sin(seed.z*54.+age*13.)),4.));
      }`,fragmentShader:`
      varying float glint;
      void main(){
        vec2 d=(gl_PointCoord-.5)*vec2(2.4,1.83);
        gl_FragColor=vec4(.89,.97,1.,glint*(1.-smoothstep(.06,1.,dot(d,d))));
      }`}));return c.name=`Bowl spray`,c}function ay(e,t,n,r){let i=iy(n,r),a=Td.map((i,a)=>{let o=new _e({uniforms:{time:r.clock,front:{value:0},noise:{value:t.ripples},sky:{value:t.sky},light:r.sunDir},transparent:!0,depthWrite:!1,vertexShader:ny,fragmentShader:ry}),s=new bt(ty(a,n),o,16);for(let e=0;e<16;e++)s.setMatrixAt(e,new qt().makeRotationY(e*2*Math.PI/16));return s.scale.setScalar(Cd),s.visible=!1,e.add(s),s});return i.visible=!1,e.add(i),(e,t)=>{i.visible=t>0&&e[2]>=0;for(let[n,r]of a.entries())r.visible=n>=3-t,r.material.uniforms.front.value=e[n]>=0?1:Td[n].arrival*Math.max(0,1+e[n]/wd)}}function oy(e,t){if(t?.x!==0||t.y!==35||e.zoom!==1||e.aspect>2.52)return!1;let{x:n,y:r,z:i}=e.position;if(n<.19||n>.54||r<2.5||r>2.9||i<37.3||i>40.7||e.view?.enabled)return!1;let a=e.matrixWorld.elements;return e.fov===(e.aspect<1?69:54)&&Math.abs(a[8])<1e-6&&Math.abs(a[9]-Math.sin(.071))<1e-6&&a[10]>0}function sy(e){let t=new qt,n=new qt,r,i,a=!1,o=!1,s=!1;e.renderOrder=10,e.onAfterRender=()=>{a&&(r.endQuery(r.ANY_SAMPLES_PASSED),a=!1,o=!0)};function c(){i=null,a=o=s=!1}function l(e){return!t.equals(e.matrixWorld)||!n.equals(e.projectionMatrix)}return{revealed:e=>s&&l(e),occluded(e,t){return o?(s&&l(e)&&(s=!1),r.getQueryParameter(i,r.QUERY_RESULT_AVAILABLE)?(o=!1,s=!r.getQueryParameter(i,r.QUERY_RESULT),s&&=!l(e)):s):s=oy(e,t)},sample(e,s){o||(r||(r=e.getContext(),r.canvas.addEventListener(`webglcontextlost`,c)),i??=r.createQuery(),i&&(t.copy(s.matrixWorld),n.copy(s.projectionMatrix),r.beginQuery(r.ANY_SAMPLES_PASSED,i),a=!0))},dispose(){r?.canvas.removeEventListener(`webglcontextlost`,c),i&&r.deleteQuery(i),c()}}}function cy(){let e=new qt,t=new qt;return{changed(n){let r=e.elements,i=n.matrixWorld.elements,a=r[12]-i[12],o=r[13]-i[13],s=r[14]-i[14];if(a*a+o*o+s*s>.65**2||r[8]*i[8]+r[9]*i[9]+r[10]*i[10]<.9925)return!0;let c=t.elements,l=n.projectionMatrix.elements;return Math.abs(c[0]-l[0])>.08*c[0]||Math.abs(c[5]-l[5])>.08*c[5]},remember(n){e.copy(n.matrixWorld),t.copy(n.projectionMatrix)}}}function ly(e,t,n){return t.y>n+.19?0:e===0?Ad(t.x,t.z)?kd.height:0:e===1&&Gc(t)?Math.max(0,n-Wc(t.x,t.z)):e===3?Math.max(0,n-Jd(t.x,t.z)):e===5?Math.max(0,n-Ws(t.x,t.z)):0}var uy=6,dy=1.48;function fy(e,t){let n=Array.from({length:uy},()=>new st(0,0,-10,0)),r=Array.from({length:uy},()=>new Wt),i=0,a=-10;function o(e,t,o,s,c){n[i].set(e,t,c,s),r[i].set(-Math.sin(o),-Math.cos(o)),i=(i+1)%uy,a=c}return{marks:n,headings:r,disturb:o,landing(n,r,i,a){let s=ly(e,n,t);if(!s)return 0;let c=(i?2.36:1.41)*(.55+.45*Math.min(1,s/.17));o(n.x,n.z,r+Math.PI,c,a);for(let s of[-1,1]){let l=r+s*Math.PI/2,u=i?.93:.39,d=n.x-u*Math.sin(l),f=n.z-u*Math.cos(l);ly(e,{x:d,y:n.y,z:f},t)&&o(d,f,l,c*.86,a)}return s},strike(n,r,i,a,s){let c=ly(e,n,t);if(!c)return 0;let l=(.29+.71*a)*(.43+.61*Math.sqrt(Math.min(1,c/.32)));return o(n.x,n.z,r-i*.21,l,s),c},active:e=>e-a<dy,spraying:e=>e-a<.64}}var py=`
  #ifdef WADING
    uniform vec4 marks[${uy}];
    uniform vec2 headings[${uy}];
    uniform bool disturbed;
    uniform float immersed;
    uniform vec3 heading;
  #endif`,my=`
  #ifdef WADING
    float froth=0.,shadow=0.;
    // The hem parts water on either side while the pressure from a
    // planted foot remains at the landing point. On the stairs neither
    // the moving cloth nor the steps can reach the pool below.
    if(immersed>0.&&dist<1.52&&world.y<.11&&!lake){
      vec2 prow=vec2(dot(trail,vec2(-heading.y,heading.x)),dot(trail,heading.xy));
      float back=max(0.,-prow.y);
      float radius=heading.z+min(.37,.33*back);
      float bow=length(prow*vec2(1.,.73))-radius;
      float trace=mix(bow,abs(prow.x)-radius,smoothstep(.04,.31,back));
      trace+=.052*wave.y;
      float drive=walker.z*(1.-smoothstep(.0,1.3,back));
      float curl=drive*exp(-abs(trace)*15.);
      wave+=normalize(trail+vec2(.0001))*cos(trace*52.)*.82*curl;
      froth+=curl*(.74+.55*wave.x);
      shadow+=.21*curl;
    }
    if(disturbed&&world.y<.11&&!lake){
      vec2 turbulence=texture2D(ripples,p*.71-time*.073).gr-.5;
      for(int i=0;i<${uy};i++){
        vec4 mark=marks[i];
        float age=time-mark.z;
        if(age<0.||age>=${dy})continue;
        vec2 drift=headings[i],v=p-mark.xy-drift*min(.13,age*.51);
        float front=.09+age*1.35;
        float limit=front+.27;
        if(dot(v,v)>limit*limit)continue;
        vec2 side=vec2(-drift.y,drift.x);
        vec2 local=vec2(dot(v,side),dot(v,drift)*(.74+.19*age));
        float r=length(local);
        float facing=local.y/max(.04,r);
        float t=r-front+(.032+.078*age)*(wave.x+.69*wave.y)+.066*turbulence.x;
        float force=mark.w*(1.-smoothstep(.0,${dy},age));
        float packet=exp(-abs(t)*(12.-4.*age));
        float swell=cos(49.*t-12.*t*t)*packet;
        wave+=v/max(.06,r)*swell*force*(.92-.26*facing);
        shadow+=force*max(.0,-swell)*.49;
        // A thin aerated edge, broken by the existing fine ripple texture.
        float edge=exp(-abs(t+.036)*27.);
        float air=exp(-4.3*r)*(1.-smoothstep(.04,.77,age));
        float bubbles=(.39+turbulence.y)*smoothstep(.0,.058,age);
        froth+=force*(air*1.71+edge*.49*exp(-3.2*age))*(1.-.41*facing)*max(.0,bubbles*2.);
      }
    }
  #endif`,hy=`
  #ifdef WADING
    if(!lake&&world.y<.11){
      vec2 ankle=p-walker.xy;
      float shade=exp(-3.74*length(ankle*vec2(1.,.86)));
      water*=1.-min(.7,shadow+.66*shade*immersed);
      if(froth>.008){
        vec2 grains=texture2D(ripples,p*1.76+wave*.023-time*.029).rg;
        float foam=smoothstep(.21,.89,froth*(.38+1.66*abs(grains.x-grains.y))+.21*grains.x);
        vec3 white=vec3(.69,.85,.89)*(.48+min(1.4,dot(water,vec3(.7,1.,.59))));
        water=mix(water,white,min(.68,foam*min(.82,froth*2.)));
      }
    }
  #endif`;function gy(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=(e,t,n,r,i,s,u,d)=>{a.push(Math.cos(t),n,Math.sin(t)),o.push(i,s),c.push(e),l.push(r,u,d)},d=147,f=()=>(d=Math.imul(d,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<uy;e++){let t=n?9:15;for(let n of[0,2.12,-2.12]){let r=1.1+f()*.78;for(let i=0;i<=t;i++){let a=i/t,o=n+r*(a-.5),l=Math.sin(a*Math.PI),d=.56+(.85+f()*.83)*l,p=.77+.73*f(),m=c.length;for(let t=0;t<3;t++)u(e,o,d,p,a,t*.5,0,0);i&&s.push(m-3,m,m+1,m-3,m+1,m-2,m-2,m+1,m+2,m-2,m+2,m-1)}}for(let t=0;t<(n?36:78);t++){let t=f()*6.2832,n=.96+f()*1.97,r=.62+f()*1.85,i=.0025+.0072*f()**2,a=c.length;for(let a=0;a<4;a++)u(e,t,n,r,a&1,a>>1,i,1);s.push(a,a+1,a+2,a+2,a+1,a+3)}}let p=new oe;p.setAttribute(`position`,new M(a,3)),p.setAttribute(`uv`,new M(o,2)),p.setAttribute(`slot`,new M(c,1)),p.setAttribute(`launch`,new M(l,3)),p.setIndex(s);let m=new _e({uniforms:{marks:i.marks,headings:i.headings,clock:i.clock,noise:{value:t.ripples},sky:{value:t.sky},surface:{value:r}},transparent:!0,depthWrite:!1,side:2,vertexShader:`
      attribute float slot;
      attribute vec3 launch;
      uniform vec4 marks[${uy}];
      uniform vec2 headings[${uy}];
      uniform float clock,surface;
      varying vec2 st;
      varying float mist,drop;
      varying vec3 sheen;
      void main(){
        int i=int(slot);
        vec4 hit=marks[i];
        float t=clock-hit.z;
        st=uv;drop=launch.z;mist=0.;sheen=vec3(0.);
        if(t<0.||t>.64){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec2 d=headings[i];
        vec2 radial=d*position.x+vec2(-d.y,d.x)*position.z;
        float impulse=sqrt(hit.w);
        float vy=min(3.07,position.y*impulse);
        float h=vy*t-4.905*t*t;
        float radius=.079+launch.x*impulse*t;
        vec2 center=hit.xy+d*(.48*t+.045);
        float span=drop>.5?1.:.65+.35*uv.y;
        vec2 p=center+radius*span*radial;
        vec3 point=vec3(p.x,surface+max(.0,h)*(drop>.5?1.:uv.y),p.y);
        vec4 view=modelViewMatrix*vec4(point,1.);
        if(drop>.5){
          vec3 velocity=mat3(modelViewMatrix)*vec3(radial.x*launch.x,vy-9.81*t,radial.y*launch.x);
          vec2 dir=normalize(velocity.xy+vec2(.0001));
          view.xy+=launch.y*impulse*(dir*(uv.y*2.-1.)*(1.+.82*length(velocity.xy))
            +vec2(dir.y,-dir.x)*(uv.x*2.-1.));
        }
        mist=smoothstep(.0,.033,h)*(1.-smoothstep(.13,.41,t)*(1.-drop));
        sheen=vec3(radial.x,.86,radial.y);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      uniform sampler2D noise,sky;
      varying vec2 st;
      varying float mist,drop;
      varying vec3 sheen;
      void main(){
        if(mist<=.01)discard;
        vec2 q=st*2.-1.;
        float bead=dot(q,q);
        if(drop>.5&&bead>1.)discard;
        vec3 n=normalize(sheen);
        vec2 lightUV=vec2(.5+atan(n.z,n.x)*.15915,.59+.14*st.y);
        vec3 light=texture2D(sky,lightUV).rgb;
        float speck=texture2D(noise,st*vec2(1.1,.44)).r;
        float tip=smoothstep(.57,.98,st.y);
        float body=drop>.5?.77*(1.-smoothstep(.32,1.,bead)):
          (.15+tip*.42)*smoothstep(.015,.28,st.y)*smoothstep(.31,.76,speck+tip*.071);
        vec3 tint=vec3(.086,.192,.243)+light*.47;
        float flash=drop>.5?1.-smoothstep(.01,.58,length(q-vec2(.0,.19))):tip*speck;
        gl_FragColor=vec4(tint+vec3(1.43,1.49,1.37)*flash,body*mist);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new F(p,m);return h.name=`Foot spray`,h.frustumCulled=h.visible=!1,e.add(h),h}var{sin:_y,cos:vy,hypot:yy}=Math,{smoothstep:by}=P;function xy(e){let t=(t,n,r,i,a=!1)=>({bounds:new Ke(new N(t,e,n),Math.max(r,i)+1.2),rx:r,rz:i,stream:a,spooked:-100,last:null,travel:0}),n=[t(45.13,24.53,1.05,1.81),t(50.5,19.1,1.26,2.14)];for(let e of jn)for(let r of[-1,1]){let i=e+r*3.93;n.push(t(kn(i),i,1.16,1.39,!0))}return n}function Sy(e){return by(e,0,.24)*(1-by(e,.24,1.47))}function Cy(e){let t=P.clamp(e/.24,0,1),n=P.clamp((e-.24)/1.23,0,1),r=e=>e*e*e*(1-.5*e);return .24*r(t)+1.23*(n-r(n))}function wy(e,t,n,r,i){let a=e.bounds.center;e.last!==null&&t<e.last&&(e.travel=0,e.spooked=-100),e.last=t,(n&&r>.18&&yy(n.x-a.x,n.z-a.z)<5.4||i)&&t-e.spooked>4.6&&(e.spooked>=0&&(e.travel+=Cy(2)),e.spooked=t)}var Ty=[.574,.36,.441,.31,.49,.372,.413,.303],Ey=[0,.61,1.09,1.16,1.81,2.38,2.46,3.01];function Dy(e,t,n){let{x:r,z:i}=e.bounds.center,a=n*2.39+i,o=t-e.spooked-.047*n,s=e.spooked>=0?Cy(o):0,c=.395*t+e.travel+s+i*.74-Ey[n]+.127*_y(t*.72+a),l=.777+(n%2?.164:-.134)+.055*vy(.67*t+a),u=i+e.rz*l*_y(c);return{x:(e.stream?kn(u):r)+e.rx*l*vy(c),z:u,phase:a,age:o}}function Oy(e,t){let n=8.6;return t-((t+e.bounds.center.z*.41)%n+n)%n}function ky(e,t,n){let{x:r,z:i,phase:a,age:o}=Dy(e,t,n),s=Dy(e,t+.035,n),c=-Math.atan2(s.z-i,s.x-r),l=Ty[n],u=by(o,0,.34)*(1-by(o,1.23,3.8)),d=.225+n%4*.052+.061*_y(.81*t+a)+u*(e.stream?.18:.44),f=t-Oy(e,t),p=n===0?(1-by(f,0,.89)+by(f,7.63,8.6))*(1-u):0;return{x:r,y:e.bounds.center.y-P.lerp(d,.121,p),z:i,yaw:c,size:l,rush:Sy(o),phase:a+5*(e.travel+(e.spooked>=0?Cy(o):0)),rise:p}}function Ay(e,t,n,r){let i=xy(n),a=new qt,o=t.uniforms.clock,s=r?5:8,c=t.uniforms.feeding.value,l,u,d=!1,f=0;async function p(){let{scene:r}=await Et(new Bt,`Dace`,`?v=scale1`),a=r.getObjectByName(`Dace`);if(a.material.dispose(),d){a.geometry.dispose();return}let o=new _e({name:`Under the ripples`,uniforms:{...t.uniforms,lakeHeight:{value:n}},vertexShader:Ny,fragmentShader:t.fragmentShader,defines:{SHOAL:1,SCHOOL_SIZE:s},side:2,vertexColors:!0});l=new bt(a.geometry,o,s*i.length),l.name=`Vesper dace`,l.layers.set(1),l.renderOrder=11,l.visible=!1,l.frustumCulled=!1,l.instanceMatrix.setUsage(Mt),l.instanceColor=new Ot(new Float32Array(l.instanceMatrix.count*3),3).setUsage(Mt),e.add(l)}return{select(e,n,r){let d=0,m=1/0;c.z=-1;let h=o.value;for(let g of i){let i=n.position.distanceTo(g.bounds.center);if(i>17||!e.intersectsSphere(g.bounds))continue;if(!l){!u&&h>=f&&(u=p().catch(()=>{u=null,f=o.value+6}));return}let _=t.uniforms.pulse.value.x,v=g.bounds.center,y=t.uniforms.splashes.value&&t.uniforms.marks.value.some(e=>h>=e.z&&h-e.z<.39&&yy(e.x-v.x,e.y-v.z)<4.4);wy(g,h,r,t.uniforms.walker.value.z,y||!g.stream&&_>=0&&_<1.6);let b=Oy(g,h);if(h-b<1.6&&i<m&&!(b>g.spooked&&b<g.spooked+3.8)){let e=ky(g,b,0);c.set(e.x+.39*e.size*vy(e.yaw),e.z-.39*e.size*_y(e.yaw),h-b),m=i}for(let e=0;e<s;e++){let t=ky(g,h,e);a.makeRotationFromEuler(My.set(0,t.yaw,t.rise*.39,`YXZ`)),a.scale(jy.setScalar(t.size)).setPosition(t.x,t.y,t.z),l.setMatrixAt(d,a),l.instanceColor.setXYZ(d++,t.phase,t.rush,1-by(i,10,17))}}l&&(l.visible=d>0,l.count=d,d&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0))},dispose(){d=!0,l&&(l.removeFromParent(),l.dispose(),l.geometry.dispose(),l.material.dispose())}}}var jy=new N,My=new me,Ny=`
  uniform float clock,lakeHeight;
  uniform mat4 textureMatrix;
  uniform sampler2D ripples;
  varying vec4 projected;
  varying vec3 world,scales,face;
  varying vec2 detail;
  varying float immersion,clarity;
  void main(){
    float phase=instanceColor.x;
    float tail=1.-smoothstep(-.62,.31,position.x);
    float beat=9.6*clock+phase+5.9*position.x+.32*sin(phase+2.3*clock);
    float amplitude=.128+.124*instanceColor.y;
    vec3 p=position;
    p.z+=tail*tail*sin(beat)*amplitude;
    p.x+=.027*tail*tail*sin(beat)*sin(beat);
    p.y+=tail*.023*cos(beat+.31);
    vec3 fish=(instanceMatrix*vec4(p,1.)).xyz;
    vec3 n=normal;
    n.x-=n.z*amplitude*tail*(tail*5.9*cos(beat)-2.*sin(beat));
    face=normalize(mat3(instanceMatrix)*n);
    detail=uv;
    scales=color.rgb*mix(vec3(.37,.79,.91),vec3(1.7,.58,.118),.5+.5*sin(float(gl_InstanceID%SCHOOL_SIZE)*5.14+1.6));
    clarity=instanceColor.z;
    immersion=max(.002,lakeHeight-fish.y);
    vec2 toEye=cameraPosition.xz-fish.xz;
    float height=max(.02,cameraPosition.y-lakeHeight);
    vec2 ray=toEye*inversesqrt(1.773*height*height+.773*dot(toEye,toEye));
    vec2 adjusted=toEye-ray*immersion;
    ray=adjusted*inversesqrt(1.773*height*height+.773*dot(adjusted,adjusted));
    vec2 surface=fish.xz+ray*immersion;
    vec2 wave=texture2D(ripples,surface*.213+clock*vec2(-.024,.019)).xy-.5;
    surface+=immersion*.117*wave;
    world=vec3(surface.x,lakeHeight,surface.y);
    projected=textureMatrix*vec4(surface.x,-surface.y,0.,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    gl_Position.z-=.000023*(1.-immersion);
  }
`,Py=class e extends F{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new $t(8355711):new $t(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ht,d=new N,f=new N,p=new N,m=new qt,h=new N(0,0,-1),g=new st,_=new N,v=new N,y=new st,b=new qt,x=new At(a,o,{samples:l,type:Tt}),S=new _e({name:c.name===void 0?`unspecified`:c.name,uniforms:et.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Py.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Fy={uniforms:{...Py.ReflectorShader.uniforms,ripples:{value:null},bed:{value:null},crest:{value:-10},lift:{value:0},clock:{value:0},sunDir:{value:new N},light:{value:new $t},walker:{value:new N}},vertexShader:`
    uniform mat4 textureMatrix;
    uniform float lift,crest;
    varying vec4 projected;
    varying vec3 world;
    void main(){
      vec3 point=position+vec3(0.,0.,lift);
      world=(modelMatrix*vec4(point,1.)).xyz;
      #ifdef BATHS
        float d=length(world.xz-vec2(0.,${ef}))-crest;
        float edge=min(7.85-abs(world.x),13.3-abs(world.z));
        float swell=.286*exp(-d*d*3.1)*smoothstep(.2,1.5,edge);
        point.z+=swell;
        world.y+=swell;
      #endif
      projected=textureMatrix*vec4(point,1.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
    }`,fragmentShader:`
    uniform vec3 color,sunDir,light,walker;
    ${py}
    #ifdef OPERA
      uniform vec2 bow;
    #endif
    #ifdef BELFRY
      uniform vec4 keel;
      uniform float current;
    #endif
    #ifdef GARDEN
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 sunMatrix;
      uniform float vent;
      uniform int count;
      uniform vec3 drops[20];
    #endif
    uniform sampler2D tDiffuse,ripples,bed;
    uniform float clock,crest;
    #ifdef BATHS
      uniform vec4 pressure;
      void spring(inout vec2 wave,inout float impact,vec2 offset,float flow){
        float r=length(offset);
        if(flow>.008 && r<1.84){
          float fade=flow*(1.-smoothstep(.14,1.84,r));
          // Reflections trace the small standing waves. Broken white
          // foam belongs only to the air entrained at the impact point.
          float d=r+wave.y*.124+wave.x*.057;
          float ripple=sin(26.*d-clock*10.4)+.48*sin(d*43.-clock*15.3);
          wave+=normalize(offset+vec2(.0001))*fade*.144*ripple;
          impact+=flow*(1.-smoothstep(.01,.32,r+.24*wave.x));
        }
      }
    #endif
    #ifdef COURT
      uniform float overflow;
      uniform vec3 landings,levels,splash;
    #endif
    varying vec4 projected;
    varying vec3 world;
    void main(){
      vec2 p=world.xz;
      vec3 view=normalize(cameraPosition-world);
      bool lake=world.y<-.3;
      float time=clock;
      vec2 st=p*(lake?.116:.264);
      vec2 wave=texture2D(ripples,st+time*vec2(.014,.019)).xy-.5;
      wave+=.57*(texture2D(ripples,st.yx*2.35+time*vec2(-.024,.019)).yx-.5);
      float radius=length(p);
      float impact=0.;
      #ifdef COURT
        bool shallow=world.y<.14&&!lake;
        float pulse=0.;
        if(shallow){
          float front=radius-${kd.inner}-overflow*2.83;
          pulse=step(0.,overflow)*exp(-front*front*1.94);
          wave*=.32+.19*smoothstep(-.4,.4,-front);
          wave+=p/radius*pulse*.16*cos(front*17.);
        }else if(!lake){
          // Fold the circle around the nearest spout. Adjacent wave fronts
          // meet half way between two streams. No rings in a sealed bowl.
          wave*=.43;
          float sector=6.2831853/16.0;
          float a=floor(atan(p.y,p.x)/sector+.5)*sector;
          int tier=world.y<levels.x+.1?0:world.y<levels.y+.1?1:2;
          vec2 offset=p-landings[tier]*vec2(cos(a),sin(a));
          float d=length(offset);
          float t=splash[tier];
          float activeFall=smoothstep(.0,.09,t-d*.58)*(1.-smoothstep(.013,.066,abs(world.y-levels[tier])));
          // Foam drifts outwards from each impact. Break the perfect
          // concentric rings with a second, slower train of ripples.
          vec2 foam=texture2D(ripples,p*1.4+vec2(-.21,.16)*time).rg-.5;
          float wake=d+.031*foam.x+.023*wave.y;
          float ring=sin(113.*wake-21.*time+wave.x*2.)+.5*sin(71.*wake-14.*time+7.*a);
          wave+=activeFall*offset/max(.001,d)*ring*.68*exp(-8.*d);
          float froth=1.-smoothstep(.009,.109,wake+foam.y*.081);
          impact=activeFall*froth*(.63+1.6*abs(foam.x-foam.y));
        }else wave*=.72;
      #endif
      vec2 trail=p-walker.xy;
      float dist=length(trail);
      #ifdef BATHS
        vec2 delta=p-vec2(0.,${ef});
        float ring=length(delta)-crest;
        float edge=min(7.85-abs(p.x),13.3-abs(p.y));
        float surge=exp(-ring*ring*2.7)*smoothstep(.15,.55,edge);
        wave+=normalize(delta+vec2(.001))*(.45*ring*surge+.071*exp(-.56*abs(ring))*sin(17.*ring));
        float breadth=1.44*sqrt(pressure.w);
        vec2 foot=vec2(delta.x-clamp(delta.x,-breadth,breadth),delta.y+.05);
        float dr=length(foot);
        float spray=sqrt(pressure.w);
        wave+=normalize(foot+vec2(.001))*.192*spray*sin(dr*17.-time*9.)*exp(-.68*dr);
        wave*=.83;
        impact=spray*(1.-smoothstep(.01,1.08,dr+wave.x*.91));
        // A deep green band under the coping, with reflected light
        // breaking up into thin, travelling highlights in the shallows.
        wave+=.37*(texture2D(ripples,p*.082-time*vec2(.014,.028)).rg-.5);
        ${Kd.map(([e,t],n)=>`spring(wave,impact,p-vec2(`+e.toFixed(5)+`,`+t.toFixed(5)+`),pressure[`+n+`]);`).join(`
`)}
      #endif
      #ifdef OPERA
        wave*=.58;
        float shade=0.,lace=0.;
        if(dist<8.){
          // Intersect the actual asymmetric hull (tools/gondola.py)
          // with the water 61 mm below the boat's local origin.
          vec2 crossBeam=vec2(-bow.y,bow.x);
          float along=dot(trail,bow);
          float a=clamp(along/3.43,-1.,1.);
          float side=dot(trail,crossBeam)-.066*(1.-a*a);
          float sheer=(.54+.102*a)*a*a*a*a+.37*pow(abs(a),14.);
          float t=(.283-sheer)/.692;
          float width=(.552+.213*max(0.,t))*pow(max(0.,1.-pow(abs(a),2.32)),.87);
          float edge=max(abs(side)-width,-t*.77)+.035*wave.y;
          float contact=1.-smoothstep(-.05,.44,edge);
          shade=.57*contact;
          wave+=crossBeam*sign(side)*.092*cos(edge*24.-time*4.3)*contact;
          // The leading edge parts the water in either direction. Dampen
          // the crests at the walls and where the keel slows to a stop.
          float astern=2.86-along*sign(walker.z);
          if(astern>0. && abs(walker.z)>.002){
            float run=abs(walker.z);
            float ridge=abs(side)-.17-.33*astern-.092*sqrt(astern)+.16*wave.x;
            float speed=run*smoothstep(0.,.54,astern)*
              (1.-smoothstep(1.65,7.9,astern))*smoothstep(.0,.47,min(5.4-abs(p.x),9.35-abs(p.y-3.)));
            // Wavelets trail the crest and break intermittently. Their
            // phase varies down the hull, even in the middle of a turn.
            float eddy=astern*6.4-4.1*time+sin(7.*p.x+wave.y);
            float crestLine=ridge+.065*sin(eddy)+.049*sin(1.73*eddy-4.*ridge);
            float envelope=exp(-2.87*abs(crestLine))*speed;
            float crestWave=envelope*(cos(16.*crestLine)+.34*sin(eddy+9.*ridge));
            wave+=(crossBeam*sign(side)+.34*bow*sign(walker.z))*crestWave*.42;
            shade+=.24*max(0.,-crestWave);
            lace=(.24+.19*sin(eddy))*envelope*exp(-8.*abs(crestLine))+.41*speed*exp(-14.*abs(edge));
          }
        }
      #endif
      #ifdef BELFRY
        // Longer wind streaks across open water leave the nave sheltered.
        float fetch=smoothstep(18.,38.,-p.y);
        vec2 swell=texture2D(ripples,p*vec2(.047,.132)+time*vec2(.008,-.022)).rg-.5;
        wave=wave*(.31+.29*fetch)+swell*vec2(.28,.65)*fetch;
      #endif
      #ifdef GARDEN
        wave*=.32;
        // A flower displaces a short train of capillary waves on contact.
        // Only wet petals less than a second old contribute to this loop.
        for(int i=0;i<count;i++){
          vec2 offset=p-drops[i].xy;
          float d=length(offset),t=drops[i].z;
          float front=d-.081-t*.66;
          float pressure=exp(-19.*abs(front))*(1.-smoothstep(.0,.84,t));
          wave+=offset/max(.05,d)*.164*cos(63.*front)*pressure;
        }
        wave+=.16*(texture2D(ripples,p*.083+time*vec2(.007,-.009)).yx-.5);
      #endif
      ${my}
      #ifdef BELFRY
        // Hull-sized contact shadow and the two diverging crests. The
        // cutwater changes ends when Ivo backs away from the landing.
        vec2 delta=p-keel.xy;
        if(dot(delta,delta)<114.){
          vec2 crossBeam=vec2(keel.w,-keel.z);
          float along=dot(delta,keel.zw),sideways=dot(delta,crossBeam);
          float beam=.75*pow(max(0.,1.-pow(min(1.,abs(along)/3.03),2.1)),.79);
          float edge=abs(sideways)-beam+wave.x*.05;
          shadow+=.41*(1.-smoothstep(-.05,.42,edge))*(1.-smoothstep(2.64,3.2,abs(along)));
          float behind=2.86-along*sign(current);
          if(behind>0. && abs(current)>.018){
            float bow=abs(sideways)-.16-.322*behind+.093*wave.y;
            float drive=abs(current)*smoothstep(0.,.39,behind)*(1.-smoothstep(2.,11.,behind));
            float pressure=exp(-abs(bow)*5.)*drive;
            float peak=cos(bow*23.)*pressure;
            wave+=crossBeam*sign(sideways)*peak*.91;
            shadow+=max(0.,-peak)*.34;
            froth+=drive*(.86*exp(-abs(bow)*21.)+.51*exp(-abs(edge)*12.)*
              (1.-smoothstep(2.58,3.,abs(along))));
          }
        }
      #endif
      if(lake)wave*=.54;
      vec3 normal=normalize(vec3(wave.x,2.7,wave.y));
      float fresnel=pow(1.-clamp(dot(view,normal),0.,1.),4.);
      vec2 reflected=projected.xy/projected.w;
      reflected+=wave*vec2(.061,.098)/max(1.,projected.w*.13);
      vec3 mirror=texture2D(tDiffuse,clamp(reflected,.003,.997)).rgb;
      vec3 floorColor=texture2D(bed,p*.47+wave*.086).rgb;
      vec3 body=lake?vec3(.029,.157,.189):color*(.62+floorColor*1.35+length(wave)*.36);
      float glint=pow(max(0.,dot(normal,normalize(view+sunDir))),365.);
      vec3 water=mix(body,mirror,(lake?.34:.27)+.68*fresnel)+light*glint*3.1;
      #ifdef COURT
        if(shallow){
          float margin=radius<3.6?min(radius-${kd.inner},${kd.outer}-radius):
            ${kd.width/2}-abs(abs(p.x)-${kd.x});
          vec2 lightPath=texture2D(ripples,p*.32+wave*.18+time*.012).xy;
          float lens=pow(1.-abs(lightPath.x-lightPath.y),14.);
          vec3 tile=vec3(.039,.193,.157)*(.48+floorColor*1.6+length(wave)+lens*.46);
          water=mix(tile,mirror,.39+.55*fresnel)*(.53+.47*smoothstep(.0,.13,margin));
          water+=light*glint*.92+pulse*(.24+lens)*vec3(.38,.93,.87);
          water+=vec3(.35,.76,.83)*exp(-3.2*dist)*walker.z*(.11+length(wave));
        }else if(!lake){
          float rim=world.y<.65?1.81:1.105-.367*floor((world.y-1.29)/.88);
          float edge=smoothstep(.0,.16,rim-radius);
          vec3 marble=texture2D(bed,p*.47+wave*.041).rgb;
          vec2 focus=texture2D(ripples,p*.41+wave*.15-time*.019).xy;
          float caustic=pow(1.-abs(focus.x-focus.y),17.);
          vec3 basin=vec3(.045,.176,.145)*(.49+marble*1.72+caustic*.63);
          water=mix(basin,mirror,.37+.51*fresnel)*(.56+.44*edge)+light*glint*.81;
        }
      #endif
      #ifdef GARDEN
        // Cast the ironwork and planting into the shallows. Offset the
        // projected shadow by refraction at the rippled surface, not by
        // camera motion. The skylight lies above the middle of the pond.
        vec3 uvz=(sunMatrix*vec4(world+vec3(wave.x,.031,wave.y)*.45,1.)).xyz;
        vec2 texel=1./vec2(textureSize(sunDepth,0));
        float sunlit=.25*(texture(sunDepth,uvz+vec3(texel,.0))+
          texture(sunDepth,uvz-vec3(texel,.0))+
          texture(sunDepth,uvz+vec3(texel.x,-texel.y,.0))+
          texture(sunDepth,uvz-vec3(texel.x,-texel.y,.0)));
        vec2 pane=p+sunDir.xz*17.82/sunDir.y+vec2(5.32,6.);
        float opening=1.-smoothstep(1.38,2.52,length(pane*vec2(1.,.77)));
        float shore=1.-smoothstep(3.36,6.45,abs(p.x));
        vec2 sampleAt=p*.54+wave*.23-view.xz*.145;
        vec3 gravel=texture2D(bed,sampleAt).rgb;
        vec2 f=texture2D(ripples,sampleAt*.43+wave*.24+time*.012).xy;
        float caustic=pow(1.-abs(f.x-f.y),9.);
        vec3 moss=mix(vec3(.24,.26,.055),vec3(.027,.121,.078),shore);
        vec3 shallows=moss*(.45+gravel*2.8);
        float beam=sunlit*(.69+.87*opening+1.53*vent*opening);
        vec3 sand=vec3(.135,.291,.181)*(.24+gravel*2.46+1.16*caustic);
        body=shallows*.52+beam*sand;
        water=mix(body,mirror,.28+.622*fresnel)+light*glint*sunlit;
      #endif
      #ifdef BATHS
        vec2 q=p+sunDir.xz*(${qg}-world.y)/sunDir.y;
        float windowDist=100.;
        ${Kg.map(([e,t,n])=>`windowDist=min(windowDist,length(q-vec2(`+e+`,`+t+`))-`+n+`);`).join(`
`)}
        float sunlit=1.-smoothstep(-1.64,.6,windowDist+wave.y*2.03);
        vec2 rays=texture2D(ripples,p*.23+wave*.23+time*.018).xy;
        float lens=abs(rays.x-rays.y);
        float caustic=1.-smoothstep(.0,.074+min(.21,fwidth(lens)*.5),lens);
        float shallows=1.-smoothstep(.06,1.25,edge);
        vec3 turquoise=mix(vec3(.051,.29,.238),vec3(.118,.427,.31),shallows);
        body=turquoise*(.57+floorColor*1.41)*(.55+sunlit*(.73+caustic*1.43));
        water=mix(body,mirror,.31+.53*fresnel)+light*glint*sunlit;
        water+=sunlit*(.13+.68*caustic)*vec3(.46,.93,.97)*(.16+length(wave));
        water*=.61+.39*smoothstep(-.05,.47,edge);
        float spindrift=smoothstep(.31,.76,rays.y+length(wave)*.63);
        vec2 foamUV=p*1.22+wave*.059-vec2(.02,time*.18);
        vec2 bubbles=texture2D(ripples,foamUV).rg;
        float air=abs(bubbles.x-bubbles.y);
        float lace=impact*(.37+1.6*air+.53*rays.y);
        water=mix(water,vec3(.75,.93,.89)*(.69+air*1.76),smoothstep(.18,.94,lace));
        impact*=.23;
        water+=surge*(vec3(.14,.83,1.36)+vec3(1.34,.83,1.48)*spindrift*2.4);
        water+=vec3(.35,.76,.83)*exp(-1.91*abs(ring+.54))*spindrift;
      #endif
      #ifdef OPERA
        vec2 opening=p+sunDir.xz*18.6/sunDir.y-vec2(6.55,-5.54);
        float beam=1.-smoothstep(6.23,9.14,length(opening)+wave.y*1.83);
        float rim=smoothstep(.0,.56,min(5.41-abs(p.x),9.37-abs(p.y-3.)));
        vec2 f=texture2D(ripples,p*.23+wave*.18+time*.013).xy;
        float rays=pow(1.-abs(f.x-f.y),9.);
        water=mix(vec3(.016,.052,.045)*(1.+floorColor)+beam*vec3(.43,.64,.31)*(.57+rays),mirror,.52+.397*fresnel);
        water+=beam*(light*glint+vec3(.76,.67,.29)*(.096+.27*rays));
        water*=(.52+.48*rim)*(1.-shade);
        if(lace>.002){
          vec2 bubbles=textureLod(ripples,p*1.14+wave*.16+time*.061,1.).rg;
          float foam=smoothstep(.48,.79,bubbles.r+.21*bubbles.g);
          water=mix(water,vec3(.86,.87,.69),min(.68,foam*lace));
        }
      #endif
      #ifdef BELFRY
        float outer=smoothstep(14.,42.,-p.y);
        vec3 depths=mix(vec3(.016,.022,.03)*(.6+floorColor),vec3(.066,.121,.167),outer);
        vec3 moon=normalize(vec3(${Math.sin(ml)},${Math.tan(hl)},${-Math.cos(ml)}));
        float shimmer=pow(max(0.,dot(normal,normalize(view+moon))),320.);
        water=mix(depths,mirror,.46+.43*fresnel)+mix(light*glint*.37,vec3(.46,.51,.57)*shimmer,fetch);
        water+=vec3(.104,.159,.229)*outer*.42;
        water=mix(water,vec3(.14,.223,.324),smoothstep(41.,112.,distance(world,cameraPosition))*.77);
      #endif
      ${hy}
      water+=vec3(.39,.58,.63)*impact*(.5+length(wave));
      if(lake)water=mix(water,vec3(.31,.43,.48),smoothstep(21.,84.,distance(world,cameraPosition))*.73);
      gl_FragColor=vec4(water,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`};function Iy(e,t,n,r,i,a,o){let s=t===0,c=t===6?rr:t===0?.55*Cd:t===1?-.024:t===3?Rd:t===4?-.106:t>=4?-.013:-.52,l=[];function u(e,t,n,r){l.push(new Ae(r*Cd,80).translate(e,-n,t*Cd-c))}if(t===6&&l.push(new xe(410,410)),(t===0||t===2)&&l.push(new xe(230,230).translate(0,0,-.52-c)),t===1&&l.push(new xe(37.8,45)),t===3&&l.push(new xe(15.89,26.86,r?46:84,r?80:146)),t===5&&l.push(new xe(244,260)),t===4&&l.push(new xe(10.98,18.88).translate(0,-3,0)),s){l.push(new Le(kd.inner,kd.outer,128).translate(0,0,kd.height-c));for(let e of[-1,1])for(let[t,n]of kd.runs)l.push(new xe(kd.width,n-t).translate(e*kd.x,-(t+n)*.5,kd.height-c));u(0,.55,0,2.315);for(let e=0;e<3;e++)u(0,1.803+e*1.13,0,1.416-.47*e)}let d=lt(l),f=new Py(d,{shader:Fy,textureWidth:r?384:768,textureHeight:r?224:448,color:[1800573,1460549,3502468,1799030,3547435,1453888,2644078][t],multisample:0,clipBias:.001});t===3&&(f.name=`Spring pool`,f.material.defines.BATHS=1,f.material.uniforms.pressure={value:o}),t===4&&(f.material.defines.OPERA=1,f.material.uniforms.bow={value:new Wt(0,-1)}),t===5&&(f.material.defines.BELFRY=1),f.rotation.x=-Math.PI/2,f.position.y=c;let p=f.material.uniforms;t===5&&(p.keel={value:a?.keel??new st(1e3,1e3,0,1)},p.current={value:0}),p.ripples.value=n.ripples,p.bed.value=n.marble_mosaic_tiles;let m,h,g;if([0,1,3,5].includes(t)){let i=s?kd.height:c;m=fy(t,i),g=new Wt,f.material.defines.WADING=1,Object.assign(p,{marks:{value:m.marks},headings:{value:m.headings},disturbed:{value:!1},immersed:{value:0},heading:{value:new N(0,-1,.19)}}),h=gy(e,n,r,i,p)}let _;t===1&&(f.material.defines.GARDEN=1,p.bed.value=n.ganges_river_pebbles,Object.assign(p,e.userData.summers,{vent:e.userData.vent,sunDepth:{value:null},sunMatrix:{value:new qt}}));let v=i?or(f.material,n,i):null,y=v&&nr(e,p,c),b=v&&Ay(e,f.material,c,r),x=v&&sy(f),S=f.onBeforeRender,C=cy(),w=-1;f.onBeforeRender=function(e,t,n){v?.bind(),_?.map&&(p.sunDepth.value=_.map.depthTexture,p.sunMatrix.value=_.matrix),w<0&&!e.extensions.has(`EXT_color_buffer_float`)&&(this.getRenderTarget().texture.type=yt);let i=p.clock.value;if(i>=w&&i-w<(r?.098:.049)&&!x?.revealed(n)&&!C.changed(n))return;let a=w<0?p.walker.value:null;w=i,x?.occluded(n,a)||(v&&cu(this.getReflectionCamera(n)),S.call(this,e,t,n)),C.remember(n),x?.sample(e,n)},e.add(f);let T;return s&&(f.material.defines.COURT=1,p.overflow={value:-1},p.landings={value:new N(...Td.map(e=>e.radius))},p.levels={value:new N(...Td.map(e=>e.height))},p.splash={value:new N(-1,-1,-1)},T=ay(e,n,r,p)),{height:c,fish:b,splash:v?.waves.strike,depthAt(e){return m?ly(t,e,s?kd.height:c):0},landing(e,t,n,r){return m?.landing(e,t,n,r)??0},footstep(e,t,n,r,i){return m?.strike(e,t,n,r,i)??0},crest(e){p.crest.value=e},update(e,n,r,i,o=3,l=o*wd+.3,u=!1){if(v?.update(n),y?.show(v.waves.update(e)),a&&(a.update(e,c,m.disturb,a.quiet),p.current.value=a.flow),m){let n=p.heading.value,i=r.x-g.x,a=r.z-g.y,o=Math.hypot(i,a);o>1e-4&&n.set(i/o,a/o,u?.34:.19),g.set(r.x,r.z),p.disturbed.value=m.active(e),p.immersed.value=+(ly(t,r,s?kd.height:c)>0),h.visible=m.spraying(e)}if(t===1&&(_=n.shadow),s){let e=Ed(l);p.overflow.value=P.clamp(e[0],-1,12);let t=e.map(e=>P.clamp(e,-1,1));p.splash.value.fromArray(t),T(t,o)}if(s){let e=Math.hypot(r.x,r.z);p.lift.value=(c-kd.height)*P.smoothstep(e,2.4,4)+(kd.height+.52)*P.smoothstep(e,17,21)}f.position.y=c-p.lift.value,p.clock.value=e,t===4&&p.bow.value.set(-Math.sin(r.yaw??0),-Math.cos(r.yaw??0)),p.sunDir.value.copy(n.position).sub(n.target.position).normalize(),p.light.value.copy(n.color).multiplyScalar(n.intensity*.5),p.walker.value.set(r.x,r.z,s&&!Ad(r.x,r.z)||t===1&&!Gc(r)?0:i)},dispose(){y?.dispose(),b?.dispose(),x?.dispose(),v?.dispose(),f.removeFromParent(),d.dispose(),f.dispose()}}}var Ly=[`Rose`,`Lancets`,`Lamp`,`Armillary`,`Stall`,`Carillon`],Ry=[`wood_table_001`,`metal_plate`,`marble_mosaic_tiles`,`brown_leather`];function zy(e,t){let n={Rosewood:[0,0xffe6c6],Ironwork:[1,5866630],Bronze:[1,0xd18d56],Ormolu:[1,0xffbc61],Faience:[2,4567739],Curtain:[4,0xb27569]}[e.name];if(n){let r=n[0]===1?`antique`:Ry[n[0]]||`velour_velvet`;e.map=t[r],e.normalMap=t[r+`-n`],e.roughnessMap=t[r+`-r`],e.normalScale.setScalar(n[0]===1?.32:.56),e.color.set(n[1]),n[0]===4&&(e.side=2)}(e.name===`Flame`||e.name===`Crystal`)&&(e.emissive.set(e.name===`Flame`?0xff8c32:0xf9cb92),e.emissiveIntensity=e.name===`Flame`?4.5:.48)}function By(e,t){let[n,r]={GateLime:[`old_sandstone_02`,0xfff1d8],GateStone:[`worn_mossy_plasterwall`,0xf3dbbc],GateTile:[`marble_mosaic_tiles`,3764860],FeastFlax:[`flax`,0xfff5dc],FeastPearwood:[`wood_table_001`,9722431],FeastChina:[`flax`,0xfff7df],FeastGold:[`antique`,0xf3bd74],FeastBlue:[`marble_mosaic_tiles`,4285049],FeastFruit:[`worn_mossy_plasterwall`,0xffbc38]}[e.name];e.map=t[n],e.normalMap=t[n+`-n`],e.roughnessMap=t[n+`-r`],e.color.set(r),e.normalScale.setScalar(e.name.startsWith(`Gate`)?.64:e.name===`FeastFruit`?.076:.21),e.name===`FeastFruit`&&(e.color.setRGB(1,.72,.084),e.roughness=.54,e.emissive.set(0x9a6512),e.emissiveIntensity=.22,e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 skin;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        skin=position;
      `),e.fragmentShader=`varying vec3 skin;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec3 flecks=texture2D(map,vMapUv*1.23).rgb;
        float ripe=smoothstep(-.044,.092,skin.x+.21*(flecks.g-.34));
        float pores=texture2D(map,vMapUv*4.).g;
        vec3 peel=mix(vec3(.497,.478,.071),vec3(.993,.566,.049),smoothstep(.16,.54,flecks.r));
        peel=mix(peel,vec3(.95,.18,.035),ripe*.69);
        diffuseColor.rgb=peel*(.61+flecks.g*.7)*(.76+.33*smoothstep(.153,.32,pores));
      `)}),e.name===`FeastFlax`&&(e.side=2,pl(e,`linen`))}function Vy({group:e,blocks:t,put:n,prefab:r,shadow:i,cyl:a,orb:o,mapped:s,warm:c,bush:l}){let u=s(`flax`,0xffddaa);function d(s,d,f){r(`FeastLinen`,s,0,d);for(let e=-1;e<=1;e++)t.push([s+e*.94,d,.762,1.22]);i(s,d,4.81,2.64);for(let e of[-1,1]){let n=e*f,a=s+.64*e;r(`FeastSetting`,a,.91,d+.324*n,n>0?0:Math.PI),r(`FeastCup`,a+.183*n,.91,d+.067*n);let o=d+(e<0?1.103:.943)*n;r(`FeastChair`,a,0,o,(n>0?Math.PI:0)+e*(e<0?.36:.083)),i(a,o,1.42),t.push([a,o,.336,1.16])}r(`FeastEwer`,s,.91,d,.42),l(s,1.42,d,.251,69,!0);for(let e=0;e<4;e++){let t=s-1.11+.089*Math.cos(e*2.39),r=d+.086*Math.sin(e*2.39),i=.17+.058*e;n(a,u,t,.91+i*.5,r,.033,i,.033),n(o,c,t,.95+i,r,.016,.047,.016)}for(let e=0;e<4;e++)r(`FeastPear`,s+1.09+.085*Math.cos(e*1.57),1.004,d+.097*Math.sin(e*1.57),e,.56);let p=new Ce(0xffbb60,2.15,2.8,1.8);p.position.set(s-1.11,1.34,d),e.add(p)}d(-4.4,11.38,-1),d(6.18,-10.51,1);for(let e of[-1,1])for(let n of[-17,-7,4.8,15.2]){let a=e*5.25;r(`Lamp`,a,.014,n,0,.87),i(a,n,1.49),t.push([a,n,.34])}}var Hy=new Bt().setMeshoptDecoder(ie),Uy=new Ft,Wy=(e=0,t=0,n=0)=>new N(e,t,n),Gy=Math.PI*2,Ky=`monastery_stone_floor`,qy=`old_sandstone_02`,Jy=`leafy_grass`,Yy=`bark_brown_01`,Xy=`velour_velvet`,Zy=`white_sandstone_bricks_03`,Qy=`worn_mossy_plasterwall`,$y={Claret:Xy,SleeveVelvet:Xy,Travertine:Qy,Lime:Qy,Ashlar:Zy,Velvet:Xy,Brocade:`gilt`},e2=[`Shade`,`Warden`,`Automaton`],t2=new Set([`Passage`,`Race`,`Observatory`,`Well`,`Beacon`,`EastBank`,`Glasshouse`,`Playhouse`,`Winding`,`Rosette`,`Narrows`,`Pavilions`,`Headland`,`Briar`,`Feast`,`Vigil`,`Reliquary`,`Aria`,`Bath`,`Archive`,`Fern`,`Lancets`,`Conservatory`,...A1,...e2,`Hamlet`,`Ferry`,`Mara`,`Arc`,`Pier`,`Basin`,`Spire`,`Sentinel`]),n2={1:()=>i(()=>import(`./conservatory-CVuChccl.js`),__vite__mapDeps([0,1,2,3,4]),import.meta.url),2:()=>i(()=>import(`./archive-9oPZIc3u.js`),__vite__mapDeps([5,1,2,3,4]),import.meta.url),3:()=>i(()=>import(`./baths-CMn34j20.js`),__vite__mapDeps([6,1,2,3]),import.meta.url),4:()=>i(()=>import(`./opera-utIfA_Oz.js`),__vite__mapDeps([7,2,3,8,1]),import.meta.url),5:()=>i(()=>import(`./belfry-4iFPvx4H.js`),__vite__mapDeps([9,8,1,2,3]),import.meta.url)};async function r2(e,t=!1,n){let r={},i={},a={},o=Qh(a,e=>n2[e]()),s=sg(),c=ag(e,t),l=ug(Uy,s),u=Qh(i,async t=>{if(t.startsWith(`face-`)){let e=await Uy.loadAsync(new URL(Object.assign({"./sittings/face-Della.webp":D_,"./sittings/face-Ivo.webp":O_,"./sittings/face-Linn.webp":k_,"./sittings/face-Remy.webp":A_,"./sittings/face-Ves.webp":j_})[`./sittings/${t}.webp`],import.meta.url).href);return e.colorSpace=Ve,e.anisotropy=4,e}if(t===`radiance`)return l(t,`./textures/radiance.webp`);if(t===`branchTips`)return I1();if(M1.has(t)){let n=await Uy.loadAsync(`./textures/`+t+(e?`-compact`:``)+`.webp`);return n.colorSpace=Ve,n.anisotropy=4,n}let n=t===`sky`?`alps`:t,r=e&&k1[t]?`compact/`:``,i={sprays:`?v=pear1`,relief:`?v=relief2`}[t]||``,a=await l(t,`./textures/`+r+n+`.webp`+i);return a.wrapS=de,t===`sky`?(a.mapping=303,a.colorSpace=Ve):t===`skyline`?(a.generateMipmaps=!1,a.minFilter=St):t!==`clouds`&&(!/-[nr]$/.test(t)&&![`ripples`,`relief`,`goldwork`,`enamel`].includes(t)&&(a.colorSpace=Ve),a.wrapT=de,a.anisotropy=4),a}),d={},f=$h(d,async n=>{let r=e&&t2.has(n.replace(/(Court|Hall)$/,``))?`-compact`:``,i=n===`Mara`&&t?`Rider`:n,a=n===`Mara`||A1.includes(n),o=n===`Ivo`?`?v=temple1`:n===`Della`?`?v=jaw1`:n===`Linn`?`?v=ashore1`:i===`Rider`?`?v=shoulders1`:n===`Mara`?`?v=court10`:n===`Ves`?`?v=bearing1`:n===`Remy`?`?v=forelock2`:a?`?v=portrait2`:{Pavilions:`?v=lunette1`,Automaton:`?v=mantle1`,Warden:`?v=dial1`,Shade:`?v=flight3`,Hand:`?v=grip1`,Briar:`?v=sprig1`,Hamlet:`?v=stonework1`,Crossing:`?v=swallows1`,Feast:`?v=sun2`,Vigil:`?v=lace3`,Reliquary:`?v=star1`,Archive:`?v=loft1`,Conservatory:`?v=turned3`,Bath:`?v=apse1`,Aria:`?v=loge5`}[i]||``,{scene:c,animations:l}=await Et(Hy,i+r,o);return await lg(c,s,i+r),(i===`Rider`||A1.includes(i))&&(c.animations=l),c.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=e.name!==`Cameo`)}),c},r,!!rg);function p(n,o=n){let s=d[n];n===`Warden`&&e&&dt(s);let l=rg&&Object.keys(rg).find(e=>rg[e][n])||o;if(a2(l,s,i,t,a),l===`Pavilions`&&n!==l&&s.traverse(e=>{e.isMesh&&Kt(e.geometry,e.material,i)}),n!==o&&r[o].add(s),n===`Mara`||A1.includes(n)){let r={[n]:s};ss(r,c.get(n),e,t),i0(r,e,t)}r[n]=s}function m(e,n=0){let i=e?.level??e,a=typeof e==`object`?e:null,s=Zh(i,a);if(rg&&(i===6||i===void 0)){let[e,t]=a?.checkpoint?Zn(a.checkpoint,a.ferry):[0,35];for(let n of Object.values(rg))for(let r of Object.keys(n))(!a||o0(r,{x:e,z:t})||r===`Ferry`&&a.ending===`mill`)&&s.push(r)}let l=ig(s,i);s.push(...l.keys());let h=o(i===void 0?Object.keys(n2):n2[i]?[i]:[]),g=f(i,a,s),_=u([...O1(i,t),...j1(s)]),v=c.prepare(s);if(h||v||_||g||!s.every(e=>r[e]||!rg&&e===`Ferry`&&r.Hamlet))return Promise.all([h,v,_,g]).then(()=>{for(let e of s)!r[e]&&d[e]&&p(e,l.get(e))},async t=>{if(!n)throw t;return await new Promise(e=>setTimeout(e,n===2?250:1e3)),m(e,n-1)})}async function h(e){r[e]||(await Promise.all([f(6,null,[e]),c.prepare([e]),u(j1([e]))]),r[e]||p(e))}async function g(e){r[e]||(await f(6,null,[e]),r[e]||p(e))}return await m(n,2),{models:r,tex:i,rooms:a,prepare:m,preparePerson:h,prepareDetail:g,prepareWarden:()=>g(`Warden`),activate:N1(i,t),shade:Sl()}}function i2(e){let t=`varying vec3 jointPoint,rightAxis,upAxis;
`;e.vertexShader=t+e.vertexShader.replace(`#include <project_vertex>`,`
    #include <project_vertex>
    jointPoint=position*1000.;
    mat3 headAxes=mat3(modelViewMatrix);
    #ifdef USE_SKINNING
      headAxes*=mat3(skinMatrix);
    #endif
    rightAxis=normalize(headAxes[0]);
    upAxis=normalize(headAxes[1]);
  `),e.fragmentShader=`#define THROAT
`+t+yo+Co+e.fragmentShader}function a2(e,t,n,r,i){let a={Claret:0xf7c7b1,SleeveVelvet:0xffe6da,Travertine:0xe9d9c5,Lime:0xfff8ea,Ashlar:0xf5ebd8,Velvet:0xffe6da,Brocade:0xffd691};t.traverse(t=>{if(!t.isMesh)return;let o=t.material;if(e===`Passage`){Kt(t.geometry,o,n),o.name===`Alabaster`&&(o.map=n.old_sandstone_02,o.normalMap=n[`old_sandstone_02-n`],o.roughnessMap=n[`old_sandstone_02-r`]||null);return}if(e===`Pavilions`)return y0(o,n);if(e===`Rosette`){Bv(o,n),o.name===`Copper`&&(o.color.set(5407866),o.emissiveMap=n.flax,o.emissive.set(1588795),o.normalScale.setScalar(.42),o.roughness=.34),o.name===`LeafGold`&&(o.color.set(0xffcc79),o.metalness=.68,o.roughness=.41,o.emissiveMap=n.antique,o.emissive.set(8868389));return}if(e===`Headland`||e===`Narrows`)return Bv(o,n);if(e===`Briar`)return q_(t,n);if(e===`Della`&&Hh(o,n))return;if((e===`Feast`||e===`Winding`)&&By(o,n),(e===`Vigil`||e===`Reliquary`)&&f0(o,n),e===`Aria`&&i[4].ariaMaterial(o,n),e===`Bath`&&i[3].bathMaterial(o,n),e===`Archive`&&u0(o,n),e===`Conservatory`&&m0(o,n),e===`Hamlet`||e===`Ferry`){if(o.name===`SpunHemp`)return Ba(o,n);o.name===`Velvet`&&(o.side=2),o.name===`MidnightEnamel`&&ei(o);let e=K_[o.name];if(e){let r={LostSilk:.139,RoseRibbon:.175,Kingfisher:.19,LeafGold:.24};if(Qt(t.geometry,r[o.name]||1.26,o.name===`OrchardBark`),o.map=n[e],o.normalMap=n[e+`-n`],o.roughnessMap=n[e+`-r`]||null,r[o.name]&&(o.side=2,o.normalScale.setScalar(o.name===`LostSilk`?.49:.22),o.name===`LeafGold`&&(o.color.set(0xf1ad52),o.roughness=.47,o.normalScale.setScalar(.41)),o.name===`LostSilk`&&o.color.set(2516061)),o.name===`OrchardBark`&&(o.color.set(0xc2af99),o.normalScale.setScalar(.81),o.onBeforeCompile=e=>{e.uniforms.moss={value:n.leafy_grass},e.vertexShader=`varying vec3 wood;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
              #include <begin_vertex>
              wood=position;
            `),e.fragmentShader=`varying vec3 wood; uniform sampler2D moss;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
              #include <map_fragment>
              vec3 stain=texture2D(moss,wood.xz*.641+wood.y*.31).rgb;
              float age=smoothstep(.03,.41,stain.g+.13*stain.r-.31*wood.y);
              diffuseColor.rgb=mix(diffuseColor.rgb,stain*vec3(.39,.55,.28),age*.92);
              diffuseColor.rgb*=.42+.58*smoothstep(-.03,.453,wood.y);
            `)}),o.name.startsWith(`Lily`)&&(o.side=2,o.normalScale.setScalar(.23)),o.name===`Wellstone`&&o.color.set(0xdedbc3),o.name===`ChasedCopper`&&o.color.set(4356463),o.name===`VesperSlate`&&o.color.set(9345418),o.name===`Heartwood`&&o.color.set(0xddba9a),o.name===`ChestnutPlank`&&o.color.set(0xd99061),o.name===`MarinePaint`&&o.color.set(4758686),o.name===`WinePaint`&&o.color.set(0xcf462d),o.name===`Cotta`&&o.color.set(0xf49b72),o.name===`Verdigris`&&(o.color.set(4166029),o.normalScale.setScalar(.32),o.emissiveMap=o.map,o.emissive.set(1062449),o.roughnessMap=null),o.name===`BellGold`&&(o.roughnessMap=null,o.normalScale.setScalar(.27),o.emissiveMap=o.map,o.emissive.set(7094814)),o.name===`Patina`&&o.color.set(7580328),o.name===`Amberglass`&&G1(o,n),o.name===`Honeyglass`||o.name===`Amberglass`){let t=o.name===`Honeyglass`;o.emissive.set(t?0xffbe61:0xff9742),o.emissiveMap=n[e],o.emissiveIntensity=t?4.7:.13}}}if(o.name===`PinGold`||o.name===`PinGlass`){let e=o.name===`PinGlass`;o.map=e?n.marble_mosaic_tiles:n.antique,o.color.set(e?1357996:0xe9b66f),o.metalness=e?.24:.74,o.roughness=e?.19:.36,o.emissive.set(e?214849:3743494),o.emissiveIntensity=e?.81:.39,o.side=2,t.frustumCulled=!1}if([`BroochGold`,`LakeOpal`,`StockGold`,`StockOpal`,`CourtOpal`].includes(o.name)){let e=o.name.endsWith(`Opal`);o.map=e?n.gilt:n.antique,o.color.set(e?1294248:0xe8c08f),o.emissive.set(e?85322:3482382),o.emissiveIntensity=e?.65:.29,o.metalness=e?.13:.71,o.roughness=e?.16:.36,o.envMapIntensity=e?1.95:1.41,e&&(o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
            vec3 vein=texture2D(map,vMapUv*1.72).rgb;
            float inclusion=smoothstep(.07,.53,vein.g);
            diffuseColor.rgb*=mix(vec3(.12,.17,.24),vec3(.69,.85,.66),inclusion);
          `).replace(`#include <opaque_fragment>`,`
            vec3 viewDir=normalize(vViewPosition);
            float facing=max(0.,dot(normal,viewDir));
            vec3 mirror=reflect(-viewDir,normal);
            float glow=max(0.,dot(normal,normalize(vec3(.18,-.46,.65))));
            outgoingLight*=.63+.45*facing;
            outgoingLight+=vec3(.002,.25,.19)*glow*glow*(.21+inclusion);
            float glimmer=max(0.,dot(mirror,normalize(vec3(-.64,.78,.62))));
            outgoingLight+=vec3(.8,1.,1.)*(.46*pow(glimmer,11.)+1.67*pow(glimmer,64.));
            #include <opaque_fragment>
          `)}),o.side=2,t.frustumCulled=!1}o.name===`EarSkin`&&(t.frustumCulled=!1,t.receiveShadow=!1,o.map=n.flax,o.color.setRGB(.392,.151,.108),o.metalness=0,o.roughness=.76,o.onBeforeCompile=e=>{e.uniforms.skinTile={value:vo()},i2(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
          vec2 local=(vec2(vMapUv.x,1.-vMapUv.y)-vec2(.5,.26))/12.;
          float grain=texture2D(map,vMapUv).r;
          diffuseColor.rgb*=pigmentAt(vec3(local,0.))*(.92+.19*grain);
          // The left lobe flares into the cheek just ahead of the stud.
          // Let the crease fade out around its lower edge, keeping the
          // bowl and outer rim in the original sculpted cartilage.
          float base=1.-smoothstep(1591.,1606.,jointPoint.y);
          float seam=1.-smoothstep(59.+3.*base,65.+3.*base,jointPoint.x);
          float jawMix=step(0.,jointPoint.x)*seam*(1.-smoothstep(1598.,1614.,jointPoint.y));
          vec3 anchor=vec3(55.,jointPoint.y,25.);
        `).replace(`#include <color_fragment>`,`
          #include <color_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,jawPigment(anchor)*(1.12+.05*base),jawMix);
        `).replace(`#include <normal_fragment_maps>`,`
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,jawNormal(anchor,rightAxis,upAxis),jawMix));
          roughnessFactor=mix(roughnessFactor,.77,jawMix);
        `).replace(`#include <opaque_fragment>`,`
          outgoingLight+=diffuseColor.rgb*vec3(.17,.103,.08);
          ${wo}
          ${bo}
          #include <opaque_fragment>
        `)}),o.name===`NeckSkin`&&(t.frustumCulled=!1,t.receiveShadow=!1,o.map=n.flax,o.color.setRGB(.436,.198,.139),o.onBeforeCompile=e=>{e.uniforms.skinTile={value:vo()},i2(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
          // Throat UVs are bind-space metres scaled by three. Shade the
          // underside of the moving jaw without a shadow-map edge.
          vec2 point=vec2(vMapUv.x+.012,1.-vMapUv.y)/3.;
          float jaw=smoothstep(1.493,1.571,point.y-.24*abs(point.x));
          float rim=1.-smoothstep(1.483,1.495,point.y-.105*abs(point.x));
          float edge=smoothstep(.023,.043,abs(point.x));
          float ear=smoothstep(1.524,1.581,point.y)*edge;
          float pores=texture2D(map,vMapUv*3.1).r;
          float tendon=abs(point.x)-.011-.36*(point.y-1.482);
          float cleft=1.-smoothstep(.0,.009,abs(tendon-.006));
          // Combine occlusion as fractions of the remaining light.
          // An additive penalty crushed the skin under the earring.
          // The outer curve of the jaw emerges from under the chin.
          float cheek=smoothstep(.03,.057,point.x)*smoothstep(1.548,1.589,point.y);
          float occlusion=(1.-.54*jaw*(1.-.62*cheek))*(1.-.19*edge)*(1.-.27*rim);
          diffuseColor.rgb*=pigmentAt(vec3(point,0.))*(.894+.27*pores)*occlusion;
          diffuseColor.rgb*=vec3(1.,.99,1.035)-cleft*vec3(.105,.137,.111);
          float jawMix=jawBand(jointPoint);
          diffuseColor.rgb=mix(diffuseColor.rgb,jawPigment(jointPoint),jawMix);
        `).replace(`#include <normal_fragment_maps>`,`
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,jawNormal(jointPoint,rightAxis,upAxis),jawMix));
          roughnessFactor=mix(roughnessFactor,.77,jawMix);
        `).replace(`#include <opaque_fragment>`,`
          // A warm bounce from the collar reaches below the jaw, even
          // when the sun is behind the cheek and throat.
          outgoingLight+=(.092+.18*(1.-jaw))*diffuseColor.rgb;
          outgoingLight*=1.-.11*ear;
          ${wo}
          ${bo}
          #include <opaque_fragment>
        `)},o.roughness=.84,o.metalness=0),e===`Mara`&&!r&&$o(o,n),e===`Crossing`&&[`Jade`,`Sunstone`,`Moonstone`].includes(o.name)&&(o.emissive.copy(o.color),o.emissiveIntensity=.75),e===`Hand`&&o.color.set(r?0xd3a18d:0xe4beac),e2.includes(e)&&Ct(t,n),Ly.includes(e)&&zy(o,n),e===`Fern`&&(o.alphaTest=.47,o.transparent=!1,o.side=2);let s=$y[o.name];if((o.name===`Chestnut`||o.name===`Hair`)&&(o.color.set(o.name===`Chestnut`?5518121:3153434),o.roughness=e===`Mara`?.65:.34),!s)return Kt(t.geometry,o,n);if(o.map=n[s],o.normalMap=n[s+`-n`],o.roughnessMap=n[s+`-r`]||null,o.normalScale.setScalar(s===Xy?.48:.86),o.color.set(a[o.name]),s===`gilt`&&(o.color.set(0xffedce),o.metalness=.16,o.roughness=.54,o.side=2),s===Xy){o.side=2,o.roughness=.71;let e=new te;Yt.prototype.copy.call(e,o),e.sheen=1;let r=o.name===`SleeveVelvet`;e.color.set(o.name===`Claret`?7353914:r?7357250:8935779),e.roughnessMap=null,e.roughness=.81,e.normalScale.setScalar(.68),e.emissive.set(524547),e.sheenColor.set(r?5579292:8860474),e.sheenRoughness=.59,e.onBeforeCompile=e=>{r&&(e.uniforms.border={value:n.needlework},e.uniforms.stays={value:n.goldwork},e.fragmentShader=`uniform sampler2D border,stays;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
            #include <map_fragment>
            // Wrap the gold hem of the clockmaker's sun banner around
            // the folded upper sleeve. Keep the red velvet between threads.
            float band=(vMapUv.y-.643)*4.6+.055*cos(12.566*vMapUv.x);
            vec3 seam=texture2D(border,vec2(vMapUv.x*2.,.57+band*.131)).rgb;
            float thread=smoothstep(.094,.41,seam.g)*(1.-smoothstep(.41,.5,abs(band)));
            if(vMapUv.x>1.5){
              vec2 st=vMapUv-vec2(2.,0.);
              float edge=min(st.x,1.-st.x);
              float relief=texture2D(stays,vec2(st.x*2.,.72*st.y)).g;
              vec2 leaf=vec2(.5+2.67*(edge-.153),1.53-1.42*st.y);
              vec3 flower=texture2D(stays,leaf).rgb;
              float piping=min(abs(edge-.066),abs(edge-.30));
              float cord=1.-smoothstep(.0008,.002+.45*fwidth(st.x),piping);
              float wire=min(abs(st.y-.365),abs(st.y-.09));
              float belt=1.-smoothstep(.003,.009+.6*fwidth(st.y),wire);
              float vine=flower.r*(1.-smoothstep(.097,.109,abs(edge-.153)))*smoothstep(.365,.41,st.y);
              float beltLeaf=texture2D(border,vec2(st.x*5.,.57+(st.y-.22)*.47)).g;
              float braid=smoothstep(.094,.41,beltLeaf)*(1.-smoothstep(.099,.115,abs(st.y-.22)));
              float clasp=smoothstep(.047,.105,edge);
              thread=max(max(belt*(.33+.67*clasp),braid*clasp),max(cord*smoothstep(.368,.39,st.y),vine));
              diffuseColor.rgb*=vec3(1.34,.88,.95)*(.63+.61*relief);
            }
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.237,.066),thread*.84);
          `).replace(`#include <roughnessmap_fragment>`,`
            #include <roughnessmap_fragment>
            roughnessFactor=mix(roughnessFactor,.41,thread);
          `).replace(`#include <metalnessmap_fragment>`,`
            #include <metalnessmap_fragment>
            metalnessFactor=thread*.53;
          `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
          float nap=1.-abs(dot(normal,normalize(vViewPosition)));
          float dye=texture2D(map,vMapUv*3.1).r;
          float rim=pow(clamp(nap,0.,1.),2.32);
          float weave=texture2D(map,vMapUv*9.4).r;
          outgoingLight*=.55+dye*.99+weave*.66;
          outgoingLight+=vec3(.146,.034,.031)*rim*(.25+1.6*dye);
          #include <opaque_fragment>
        `)},e.customProgramCacheKey=()=>r?`sleeve-velvet`:`court-velvet`,t.material=e}Kt(t.geometry,t.material,n)})}function o2(e){let t=new Set,n=new Set,r=new Set;return e.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),e.userData.rowingGlove&&e.skeleton.dispose(),e.geometry&&(e.geometry.userData.shared?r:n).add(e.geometry),Array.isArray(e.material))for(let n of e.material)n.userData.shared||t.add(n);else e.material&&!e.material.userData.shared&&t.add(e.material)}),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),e.removeFromParent(),e=>{e.traverse(e=>r.delete(e.geometry));for(let e of r)e.dispose()}}function s2(e,{models:t,tex:n,shade:r,rooms:i,prepareDetail:a},o,s,c){let l=new Ht;e.add(l);let u=315+o,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296,f=(e,t)=>e+(t-e)*d(),p=[0xffe6c6,0xc0dfcc,0xf3d4a0,0xfff9df,0xe7b566,9673652][o],m=[],h=new Map,g=new ae,_=new Se,v=new Ie(1,1,1,20),y=new ke(1,16,10),b=(e,t=0,n=.76)=>new Yt({color:e,roughness:n,metalness:t}),x=(e,t=0xffffff)=>new Yt({map:n[e],normalMap:n[e+`-n`]||null,roughnessMap:n[e+`-r`]||null,color:t,normalScale:new Wt(.7,.7)}),S=b(0xc59b4f,.73,.32),C=x(qy,p);b(4469550),x(Ry[1],5669767);let w=new $e({color:0xffdd94});new $e({color:9895924});function T(e,t,n,r,i,a=1,o=a,s=a,c=0,l=0,u=0,d=0xffffff,f=!0){let p=e.uuid+t.uuid+f;h.has(p)||h.set(p,{g:e,m:t,shadow:f,arr:[]}),g.position.set(n,r,i),g.rotation.set(u,c,l),g.scale.set(a,o,s),g.updateMatrix(),h.get(p).arr.push([g.matrix.clone(),new $t(d)])}function E(e,n,r,i,a=0,s=1,c=0,l=1){let u=o===6&&[`Abbey`,`CopperLantern`,`CarvedGate`].includes(e),d=e.startsWith(`Vigil`)&&t.Reliquary?.getObjectByName(e);(t[e]||d||(u?t.Narrows:e.startsWith(`Porch`)?t.Pavilions:e.startsWith(`Feast`)?t.Feast:e.startsWith(`Vigil`)?t.Vigil:e.startsWith(`Aria`)?t.Aria:e.startsWith(`Bath`)?t.Bath:e.startsWith(`Archive`)?t.Archive:e.startsWith(`Palm`)?t.Conservatory:t.Hamlet).getObjectByName(e)).traverse(t=>{if(!t.isMesh)return;t.geometry.userData.shared=t.material.userData.shared=!0;let o=t.material.name===`Amberglass`?W1(c,l,e===`Fanlight`):0xffffff;T(t.geometry,t.material,n,r,i,s,s,s,a,0,0,o,!u)})}function D(e,t,n,r,i,a,o=4){let s=new Se(n,.32,r);Qt(s,o),T(s,a,e,i-.16,t,1,1,1,0,0,0,0xffffff,!1)}function O(e,t){E(`Pier`,e,0,t),A(e,t,3.8),m.push([e,t,.75])}let k=new xe,A=(e,t,n,i=n)=>T(k,r,e,.017,t,n,i,1,0,0,-Math.PI/2,0xffffff,!1),j,ee;if(o===6)j=Rv({ending:c,vigil:t.Vigil,archive:t.Archive,rosette:t.Rosette,bell:t.Headland.getObjectByName(`GateBell`),rose:t.Briar,hamlet:t.Hamlet,group:l,blocks:m,put:T,prefab:E,tex:n,shade:r,mapped:x,box:_,cyl:v,orb:y,brass:S,marble:C,warm:w,r:f,mobile:s});else if(o===5)j=i[o].belfry({put:T,prefab:E,slab:D,blocks:m,tex:n,models:t,mapped:x,box:_,cyl:v,group:l,r:f,mobile:s});else if(o===4)j=i[o].opera({put:T,prefab:E,slab:D,shadow:A,blocks:m,tex:n,models:t,mapped:x,box:_,cyl:v,orb:y,group:l,brass:S,r:f,mobile:s});else if(o===3)j=i[o].baths({put:T,prefab:E,slab:D,shadow:A,shade:r,blocks:m,tex:n,models:t,mapped:x,box:_,cyl:v,orb:y,group:l,brass:S,r:f,mobile:s});else if(o===2)j=i[o].cliffArchive({put:T,prefab:E,slab:D,shadow:A,shade:r,blocks:m,tex:n,models:t,mapped:x,box:_,cyl:v,orb:y,group:l,brass:S,r:f,mobile:s});else if(o===1)j=i[o].winterGarden({put:T,prefab:E,slab:D,shadow:A,blocks:m,tex:n,models:t,mapped:x,box:_,cyl:v,orb:y,group:l,brass:S,r:f,mobile:s});else{let e=x(Yy,0xc0ad98);A(0,0,8.5);let r=x(Ky,0xfff8ee);Xv(r,n),Yv({put:T,mapped:x,projectUV:Qt}),r.roughness=.68,D(0,0,38,48,-.047,x(Jy,0xa7c077),4),D(0,0,9,47.9,.005,r,3.2);for(let e of[-14,0,14])D(0,e,37.9,6,.012,r,3.2);for(let e of[-1,1]){for(let t of[4.1,4.35])T(_,S,e*t,.018,0,.048,.015,47);for(let t=-6;t<=6;t++)E(`Parapet`,t*3,0,e*22);for(let t=-7;t<=7;t++)E(`Parapet`,e*18.7,0,t*3,Math.PI/2);for(let t=-3;t<=3;t++){let n=6*t;O(e*9,n),t<3&&E(`Arc`,e*9,0,n+3,Math.PI/2),t%2==0&&(O(e*15,n),E(`Arc`,e*12,0,n))}O(e*3,18),E(`Arc`,e*6,0,18)}E(`Arc`,0,0,18),E(`FeastSunArch`,0,0,6);for(let e=-3;e<3;e++)E(`Parapet`,e*3+1.5,8.49,6);for(let e of[-1,1]){for(let t of[6,-18])O(e*4.68,t),E(`FeastSideArch`,e*6.84,0,t);E(`Parapet`,e*6.84,8.49,-18,0,1.44);let t=e*4.86;T(_,C,t,8.99,-18,.83,1,.84),T(_,C,t,9.52,-18,.97,.12,.98),E(`FeastTazza`,t,9.58,-18,0,1.07)}{let e=x(Zy,0xf5ebd8);for(let t of[-1,1]){let n=t*9;for(let[t,r,i,a]of[[.72,.44,8.15,36.73],[1.14,.095,7.98,36.94],[1.21,.17,8.41,37.14]]){let o=new Se(t,r,a);Qt(o,2.3),T(o,e,n,i,0)}for(let t=-3;t<3;t++)for(let r=-16;r<=16;r++){let i=6*r/33,a=3.36-Math.sqrt(Math.max(0,3.32**2-i*i));T(_,e,n,7.96-a/2,6*t+3+i,.66,a,.184)}for(let e=0;e<12;e++)E(`Parapet`,n,8.48,e*3-16.5,Math.PI/2);for(let e=0;e<84;e++)T(_,C,n,7.88,e*.43-17.86,1.05,.17,.21)}}function i(e,t,n,r){let i=r*.5;E(`Spire`,e,n-11*i,t,0,i),n>16*i&&T(v,C,e,n*.5-8.5*i-1,t,r*1.12,n-17*i+4,r*1.12)}Zv({put:T,prefab:E,projectUV:Qt,box:_,brass:S,marble:C,mapped:x,solid:b}),lv({put:T,mapped:x,tex:n,mobile:s,r:f,peninsula:Gv}),ee=Jv({models:t,group:l,put:T,mapped:x,tex:n,mobile:s,box:_});{let e=x(Zy,0xb5b1a3),t=new ft(2.65,.42,8,36,Math.PI);for(let n=0;n<7;n++){let r=5.8*n-15,i=n===3?1.39:3.3;if(T(_,e,54,i/2-.56,r,1.53,i+1.12,1.19),T(_,C,54,i,r,1.86,.34,1.62),T(_,e,54,.31,r,1.89,1.61,1.66),[0,1,4,5].includes(n)){T(t,C,54,3.27,r+2.9,1,1,1.37,Math.PI/2),T(_,e,54,6.43,r+2.9,1.66,.53,5.81),T(_,C,54,6.72,r+2.9,1.88,.16,5.81);for(let t=0;t<23;t++){let n=5.8*(t+.5)/23-2.9,i=3.14-Math.sqrt(Math.max(0,2.96**2-n*n));T(_,e,54,6.32-i*.5,r+2.9+n,1.16,i,.26)}for(let e=0;e<2;e++)E(`Parapet`,54,6.81,r+1.45+2.9*e,Math.PI/2,.963)}}i(54,-15,14,1.94),i(54,19.8,10,1.32)}m.push([0,0,2.65*Cd]),E(`Basin`,0,0,0,0,Cd),$v(T,x,s);let a=new Yt({map:n.orchard,alphaTest:.47,side:2,roughness:.88});pl(a,`foliage`);let o=h0(),c=X_({rose:t.Briar,put:T,mobile:s});function u(e,t,n,r,i,s,l=!1){for(let c=0;c<i;c++){let i=f(0,Gy),l=r*Math.sqrt(d()),u=f(-1,1),p=Math.sqrt(1-u*u),m=e+l*p*Math.cos(i),h=t+u*l*.79,g=n+l*p*Math.sin(i),_=[9084491,0xb7d26c,4547650,8229966,0xc2b356][Math.floor(d()*5)],v=f(.16,.405)*Math.min(1.21,r/.54),y=f(-1.5,1.5),b=f(-1,1);c%2==0&&T(o,a,m,h,g,v*.77,v*.77,v*.77,i,y,b,_),s&&c%(r<.3?4:12)==0&&(d(),d())}l||c.tips(e,t,n,r,r*.8,r,i,s?e*n>0?0:2:-1)}let p=V1(T,n,s),h=H1(T,n,s);function g(e,t,n){A(e,t,4),m.push([e,t,.51]);let r=f(0,Gy),i=n/4.64;return E(`Boughs`,e,-.035,t,r,i),p(e,-.035,t,r,i),Wy(e+i*(.11*Math.cos(r)+.05*Math.sin(r)),i-.035,t+i*(.05*Math.cos(r)-.11*Math.sin(r)))}function k(t,n){let r=new Dt(t,22,n,10),{position:i,uv:a}=r.attributes,o=Wy(),s=Wy();for(let e=0;e<i.count;e++){let n=a.getX(e);t.getPointAt(n,s),o.fromBufferAttribute(i,e).lerp(s,.94*n**1.21+.032*Math.sin(27*n)),i.setXYZ(e,o.x,o.y,o.z),a.setX(e,n*t.getLength()/1.48)}r.computeVertexNormals(),T(r,e,0,0,0)}for(let e of[-1,1]){let n=e*6.34;A(n,-15,4.52);for(let[e,r,i]of[[2.08,.14,.07],[1.94,.09,.18],[1.76,.49,.42],[1.87,.09,.68],[2.01,.12,.79]]){let a=new Se(e,r,e);Qt(a,1.8),T(a,t.Pier.getObjectByProperty(`isMesh`,!0).material,n,i,-15)}T(_,S,n,.8,-15,1.96,.07,1.96),E(`Sentinel`,n,2.47,-14.61,-e*.69,1.36),m.push([n,-15,1.2])}{let e=dv(),r=new Yt({map:n.flax,side:2,vertexColors:!0,roughness:.88});Qv({models:t,put:T,shadow:A,tuft:e,blades:r});for(let n of[-1,1]){{let e=g(n*7.38,12,7);for(let t=0;t<4;t++){let r=Wy(n*(.21+t*.94),3.93+t*.51+(n<0?.36:0),12+f(-1.41,1.24)),i=e.clone().lerp(r,.17).add(Wy(.57*n,.84,.19*Math.sin(3*t))),a=e.clone().lerp(r,.54).add(Wy(.09,.85,.39*Math.cos(4*t))),o=new ve([e,i,a,r]);k(o,.157-t*.015);for(let e=0;e<3;e++){let t=o.getPointAt(.36+e*.195),n=t.clone().lerp(r,.41).add(Wy(f(-.72,.72),f(.38,1.02),f(-1.3,1.3)));k(new ve([t,t.clone().lerp(n,.43).add(Wy(.14,.28,-.087)),n]),.062-e*.009),h.grow(n,f(.62,.95))}h.grow(r,.92);for(let e=0;e<4;e++){let t=o.getPointAt(.5+e*.15),n=t.clone().add(Wy(f(-.38,.33),f(-.91,-.36),f(-.42,.39))),r=f(0,Gy),i=f(.68,.957),a=Wy(.025,.221,0).multiplyScalar(i).applyAxisAngle(Wy(0,1,0),r),s=n.clone().sub(a);k(new ve([t,t.clone().lerp(n,.63).add(Wy(.081,.015,.04)),n]),.029),h.grow(n,.2,!0),E(`FeastPear`,s.x,s.y,s.z,r,i)}}}if(n<0)for(let e=0;e<11;e++){let t=-4.08-e*.706+.23*Math.cos(e*3.71),n=-.81+.69*Math.sin(e*.549)+f(-.61,.62),r=.62+.13*Math.cos(e*2.7);E(`FeastPear`,t,.017+.166*r,n,f(0,6.28),r),A(t,n,.39)}for(let e of[-18,6]){for(let t=0;t<11;t++){let r=.29+t*.427,i=r*2.08+ +(n<0);u(n*4.68+.46*Math.cos(i),r,e+.47*Math.sin(i),.62+.13*Math.cos(t),s?63:116,!0,!0)}for(let t=0;t<11;t++){let r=t*.105;u(n*(e>0?4.51*Math.cos(r):6.84-1.68*Math.cos(r)),4.61+(e>0?2.94:2.26)*Math.sin(r),e+.68,.61,52,!0)}let t=n*4.68,r=r=>c.train(r.map(([r,i,a])=>[t+n*r,i,e+a]),n<0?2:0,1.57);r([[-.24,.037,.77],[-.42,.61,.535],[-.21,1.03,.403],[.27,1.62,.39],[.36,2.07,.27],[-.13,2.57,.412],[-.32,3.28,.27],[-.131,3.92,.52],[.086,4.36,.71],[-.27,4.72,.74],[e>0?-.89:.89,5.25,.72]]),r([[.32,.19,.727],[.21,.88,.395],[-.19,1.51,.415],[-.381,2.08,.205],[-.38,2.87,.115],[-.48,2.39,.24]]),r([[-.13,2.57,.412],[.166,2.848,.391],[.22,3.56,.357],[.092,4.11,.537],[.28,4.48,.736],[.37,4.05,.757],[.335,3.69,.67]]),A(n*4.68,e,4.49),u(n*4.65,.44,e+.71,1.02,182,!0)}for(let e=0;e<9;e++){let t=.43+e*.287,r=n*2.05*Math.sin(t),i=2.05*Math.cos(t);A(r,i,1.52),u(r,.31,i,f(.36,.63),s?42:78,!0)}let i=t.Fern.children;for(let e=0;e<(s?43:91);e++){let t=i[e%i.length],r=f(1.21,2.4);t.geometry.userData.shared=t.material.userData.shared=!0,T(t.geometry,t.material,n*f(4.48,8.65),0,f(-18,18),r,r,r,f(0,Gy))}for(let e of[-14,-3,10,18])g(n*12.23,e,f(6,8.5));for(let e of[-18,-12,-6,0,6,12,18]){for(let t=0;t<6;t++)u(n*(9+.39*Math.sin(t)),.68+t*.8,e+.4*Math.cos(t),.82,s?91:157,!0,!0);c.train([[-.45,.32,.604],[-.429,1.37,.157],[-.22,1.96,.417],[.281,2.614,.356],[.36,3.251,.211],[.077,3.78,.41],[-.067,4.43,.702],[-.468,4.76,.721]].map(([t,r,i])=>[n*(9+t),r,e+i]),e>0?0:2,1.1),u(n*8.15,.42,e,1,155,!0)}for(let e=0;e<=24;e++){let t=e*Math.PI/24;u(n*6+3.16*Math.cos(t),4.6+3.1*Math.sin(t),18.25,.61,52,!0)}for(let e of[-13,-7,7,13]){A(n*5.6,e,6,3);for(let t=0;t<4;t++)u(n*(4.97+t*.6),.37,e,.71,158,!0)}for(let e=0;e<320;e++)T(c.fallen.geometry,c.fallen.material,n*f(.5,6.8),.022,f(-18,18),.063,.026,.062,f(0,6),.01,.04,e%2?0xa32045:0xff9a9c,!1);for(let t=0;t<(s?680:1670);t++){let t=n*f(4.5,18.3),i=f(-21,21);if(Math.abs(Math.abs(i)-14)<3||Math.abs(i)<3)continue;let a=f(.41,.96);T(e,r,t,-.051,i,a,a,a,f(0,Gy),0,0,d()>.5?9350230:0xb6be6f,!1)}}}for(let e of[-1,1]){for(let[t,n]of[[7.23,1],[-16.82,.83]]){let r=e*4.02,i=1.04*n;E(`FeastTazza`,r,.014,t,e*.26,n),A(r,t,1.83),m.push([r,t,.48*n,1.6*n]),u(r,i+.12,t,.54*n,s?98:158,!0);for(let a=0;a<5;a++){let o=a*1.27+.36*e,s=(e,a)=>[r+n*e*Math.cos(o),i+n*a,t+n*e*Math.sin(o)];c.train([s(.09,0),s(.32,.23),s(.53,.07),s(.54,-.22),s(.37,-.43+.16*Math.sin(a))],a%3,1.18)}u(r+e*.51,.32,t+.33,.52,97,!0)}u(e*4.86,10.79,-18,.76,94,!0),c.train([[4.83,10.68,-17.94],[4.53,10.86,-17.56],[4.42,10.17,-17.48],[4.57,9.57,-17.43],[4.52,8.96,-17.46],[4.46,8.32,-17.11],[4.61,7.89,-17.21]].map(([t,n,r])=>[e*t,n,r]),2,1.4),c.train([[4.72,3.98],[4.32,4.57],[4.17,5.26],[3.58,6.21],[2.65,7.04],[2.09,7.23],[1.85,6.93]].map(([t,n])=>[e*t,n,6.78]),e<0?2:0,1.64)}h.finish(),Vy({group:l,blocks:m,put:T,prefab:E,shadow:A,cyl:v,orb:y,mapped:x,warm:w,bush:u})}let te=[...h.values()];G_(te);let ne=o===6&&matchMedia(`(prefers-reduced-motion: reduce)`),re=o===6&&U_(l,j.lake.terrain,t.Briar.getObjectByName(`Confetti`),r,te.find(e=>e.g.name===`Damask`)?.arr||[],s),ie;for(let{g:e,m:t,arr:r,shadow:i}of h.values()){Kt(e,t,n);let a=new bt(e,t,r.length);r.forEach(([e,t],n)=>{a.setMatrixAt(n,e),a.setColorAt(n,t)}),o===6&&e===j.lake.terrain&&(ie=ey(e),a.material=[t]),a.castShadow=i,a.receiveShadow=!0,l.add(a)}o===6&&ms[c]&&(j.visit=_s({group:l,blocks:m},{models:t,tex:n},c));let oe=Iy(l,o,n,s,j?.lake,j?.boat?.wake,j?.pressure),se=o===0||o===1?Q_(l,t.Briar.getObjectByName(`Blush`).geometry,s):null,ce=o===1?j.detail():null,le=o===1?d1(l,s):null;if(o===6&&rg){let e=c0(l,t,rg,a),n=j.field;j.field=(t,r,i,a,o)=>{e(i.position,a,o),n(t,r,i,a,o)}}let ue=o===6?Z_(t.Briar,s):null;if(ue){let e=new Map;t.Hamlet.getObjectByName(`FanlightFar`).traverse(t=>{t.isMesh&&(Kt(t.geometry,t.material,n),t.geometry.userData.shared=!0,e.set(t.material.name,t.geometry))}),t.Hamlet.getObjectByName(`Fanlight`).traverse(t=>{let n=t.isMesh&&e.get(t.material.name);n&&ue.set(t.geometry,{far:n,reach:s?11:14,padding:.012})})}let de=o===6?du(l,oe.height,(e,t,n,r,i)=>{ie(e,t),j.field(e,t,n,r,i),re(n,r,i,ne.matches),oe.fish.select(e,n,i)},ue):le?e=>{le(e),ce(e),se?.(e)}:se;return{group:l,blocks:m,update:j,select:de,water:oe,peal:ee,boat:j?.boat,path:Tc(m,[`court`,`garden`,`library`,`baths`,`opera`,`belfry`][o],c===`home`?ea:null)}}var c2=12,l2=32,u2=1/120,d2=2*Math.PI,f2=P.clamp;function p2(){let e=new Float32Array(93),t=new Float32Array(93);function n(n,r,i){for(let a=Math.max(0,Math.ceil((n-i)*100));a<=Math.min(92,(n+i)*100);a++){let o=Math.sqrt(Math.max(0,i*i-(a*.01-n)**2));e[a]=Math.min(e[a],r-o),t[a]=Math.max(t[a],r+o)}}function r(r){e.fill(1),t.fill(-1);let i=.073+r.y;for(let e=0;e<=24;e++){let t=e/24;n(i+t*(r.kneeY-i),.019+r.z+t*(r.kneeZ-r.z),.067),n(r.kneeY+t*(.88-r.kneeY),.019+r.kneeZ*(1-t),.07+.01*t)}n(i,.019+r.z,.071);for(let n=91;n>=0;n--)e[n]=Math.min(e[n],e[n+1]+.0063),t[n]=Math.max(t[n],t[n+1]-.0081);for(let n=1;n<93;n++)e[n]=Math.min(e[n],e[n-1]+.012),t[n]=Math.max(t[n],t[n-1]-.012)}return{front:e,back:t,fit:r}}function m2(e,t){let n=f2(t*100,0,91.999),r=Math.floor(n);return e[r]+(e[r+1]-e[r])*(n-r)}function h2(e,t,n,r){let{x:i,z:a}=e,o=.36,s=f2((n(i+o,a)-n(i-o,a))/(2*o),-.6,.6),c=f2((n(i,a+o)-n(i,a-o))/(2*o),-.6,.6),l=Math.cos(t),u=Math.sin(t);return r.set(l*s-u*c,u*s+l*c)}function g2(e,t=!1){let n=[],r=[],i=[];function a(e,t,i){let a=n[e],o=n[t];r.push({a,b:o,k:i,length:a.home.distanceTo(o.home)})}for(let e=0;e<=c2;e++){let t=e/c2;for(let e=0;e<l2;e++){let r=d2*e/l2,i=new N((.15+.11*t+.112*t*t)*Math.cos(r),1-t*.97,(.125+.109*t+.206*t*t)*Math.sin(r)+.097*t*t);n.push({home:i,p:i.clone(),last:i.clone(),d:new N,u:t})}}for(let e=1;e<=c2;e++)for(let n=0;n<l2;n++){let r=e*l2+n,i=e*l2+(n+1)%l2;a(r,r-l2,.91),a(r,i,t?.31:.46),a(r,i-l2,t?.15:.22),a(i,r-l2,t?.15:.22),e>=2&&a(r,r-64,t?.085:.24)}e.traverse(e=>{if(!e.isMesh||e.material.name===`Walnut`)return;let t=e.geometry,n=t.attributes.position;n.setUsage(Mt),t.setAttribute(`normal`,new Ee(new Float32Array(n.count*3),3).setUsage(Mt));let r=n.array.slice(),a=new Uint16Array(n.count*2),o=new Float32Array(n.count*2),s=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let t=f2((1-n.getY(e))/.97,0,.999999),r=Math.atan2((n.getZ(e)-.097*t*t)/(.125+.109*t+.206*t*t),n.getX(e)/(.15+.11*t+.112*t*t)),i=(r/d2+1)*l2%l2,c=t*c2;a[e*2]=Math.floor(i)+l2*Math.floor(c),a[e*2+1]=(Math.floor(i)+1)%l2+l2*Math.floor(c),o[e*2]=i%1,o[e*2+1]=c%1;let l=r*11+1.23*Math.sin(5*r+3*t)+t*3.1,u=Math.sin(Math.PI*t)*(.008+.008*t),d=l+t*6.8+1.18*Math.cos(4*r-7*t);s[e*2]=u*(Math.cos(d)+.42*Math.sin(2*l+4*t)),s[e*2+1]=u*Math.sin(d)}i.push({g:t,pos:n,rest:r,cells:a,weights:o,creases:s,lining:e.material.name===`Brocade`})});let o=p2(),s=p2(),c=0,l=0,u=null,d=0,f=0,p=new N;function m(){for(let e of n)e.p.copy(e.home),e.last.copy(e.p);c=l=d=f=0,u=null}function h(e,a,m,h,g,_){if(e<=0)return;let v=m-(u??m);u=m,f+=(f2(Math.atan2(Math.sin(v),Math.cos(v))/e,-9,9)-f)*Math.min(1,e*17);let y=a.dodge>0?10:4.7*a.run,b=f2((y-d)/e,-28,28);d=y;let x=a.kneel||0,S=a.waterline?.x||0,C=a.waterline?.y||0,w=-Math.cos(a.stride+.53)*a.run,T=Hg(a.stride,-1,a.run,_),E=Hg(a.stride,1,a.run,_);for(l+=Math.min(.05,e);l>=u2;){l-=u2,c+=u2;for(let{home:e,p:r,last:i,u:a}of n){if(!a)continue;let{x:n,y:o,z:s}=r,l=S>0?P.smoothstep(S-e.y,-.06,.02):0,u=C>0?P.smoothstep(C-o,-.08,.025):0,d=(t?.961:.951)-.048*l-.19*u,p=t?132-88*a:192-96*a,m=P.smoothstep(e.z,-.24,.39),h=y*y*(.14+(t?1.34:1.13)*m)*(1-.54*l),g=f*a*(t?5.43:4.08),_=t?Math.sin(e.x*19+e.z*11+c*3.1+a*5.7)*a*a*(.69+y*.63):0,v=w*e.x*16*(1-m);r.x+=d*(n-i.x)+u2*u2*((e.x-n)*p-s*g+w*3.4*a+_),r.y+=d*(o-i.y)+u2*u2*((e.y-o)*p-9.81-4.1*l+6.6*u+(h*(t?.75:.65)+_)*a+Math.abs(v)+Math.abs(g)*.16),r.z+=d*(s-i.z)+u2*u2*((e.z-s)*p+n*g+f2(h+y*u*6.4,0,36)*a+b*(t?.58:.37)*a-v+_*.7),i.set(n,o,s)}for(let e=0;e<4;e++){for(let{a:e,b:t,length:n,k:i}of r)p.subVectors(e.p,t.p),p.multiplyScalar((1-n/Math.max(1e-5,p.length()))*i*(t.u?.5:1)),e.p.sub(p),t.u&&t.p.add(p);for(let{p:e,u:r,home:i}of n){if(!r)continue;let n=Math.hypot(e.x,e.z),o=Math.min(.157+r*(t?.135:.065),Math.hypot(i.x,i.z));if(n<o&&n>1e-4&&(e.x*=o/n,e.z*=o/n),i.z<0&&i.y<.31){let t=a.run*P.smoothstep(-i.z,0,.24);e.y=Math.max(e.y,t*(.106+.62*Math.max(T.clearance,E.clearance)))}e.y=Math.max(.021-h,e.y)}}}for(let e of n)e.d.subVectors(e.p,e.home);let D=Math.min(1,a.run+.036*Math.abs(f)),O=D*Math.cos(a.stride-.71),k=D*Math.sin(a.stride-.71);o.fit(T),s.fit(E);let A=e=>(.132+e.y+Math.max(0,.176*e.pitch))*P.smoothstep(-e.z,-.19,.12),j=A(T),ee=A(E);for(let{g:e,pos:t,rest:r,cells:c,weights:l,creases:u,lining:d}of i){for(let e=0;e<t.count;e++){let i=c[e*2],f=c[e*2+1],m=l[e*2],v=l[e*2+1];p.copy(n[i].d).multiplyScalar((1-m)*(1-v)).addScaledVector(n[f].d,m*(1-v)).addScaledVector(n[i+l2].d,(1-m)*v).addScaledVector(n[f+l2].d,m*v);let y=e*3,b=r[y]+p.x,S=r[y+2]+p.z,C=r[y+1],w=P.smoothstep(-r[y+2],.012,.21),D=a.run*w*(1-P.smoothstep(C,.06,.41)),A=Math.max(.008-h,C+p.y+D*(.063+Math.max(T.clearance,E.clearance)*.37));if(a.run>.001&&C<.88){let t=u[2*e]*O+u[2*e+1]*k;b+=t*r[y]*5.7,S+=t*r[y+2]*5.5,A+=t*w*.58,b+=a.run*(r[y]*.067-p.x*.45)}if(C<.43&&a.run>.001&&w>0){let e=1-P.smoothstep(Math.abs(b+.091),.075,.235),t=1-P.smoothstep(Math.abs(b-.091),.075,.235),n=Math.max(e*j,t*ee)*P.smoothstep(-r[y+2],.018,.1);A+=Math.max(0,n*P.smoothstep(a.run,0,.33)-A+C)*(1-P.smoothstep(C,.04,.43))}if(x){let e=1-P.smoothstep(C,.015,.88),t=P.smoothstep(C,.72,1),n=Math.sin(6*Math.atan2(S,b)+C*23),r=x*e,i=-.61*x,a=Ug*x*(1-e),o=(C-1.01)*(Math.cos(i)-1)-S*Math.sin(i);A=Math.max(.009-h,A-a+t*o+r*(.041+.036*n)),S+=t*((C-1.01)*Math.sin(i)+S*(Math.cos(i)-1)),b+=r*(.78+.13*n)*b,S+=r*((.67+.1*n)*S+.065-w*.119)}if(g&&C>.65){let e=P.smoothstep(C,.65,.967);p.fromArray(r,y).applyMatrix4(g),b+=(p.x-b)*e,A+=(p.y-A)*e,S+=(p.z-S)*e}if(_&&C<.68){let e=f2(_.x*b+_.y*S,-.26,.39),t=1-P.smoothstep(C,.025,.68),n=Math.max(0,A-C);A+=t*(e<0?.4*e:Math.max(0,e-n*.86)),A=Math.max(A,e+.011-h)}if(A<.886&&a.run>1e-4){let t=(1-P.smoothstep(A,.71,.886))*P.smoothstep(a.run,0,.096),n=r[y+2],i=P.smoothstep(Math.abs(r[y]),.067,.126),c=1-P.smoothstep(Math.abs(n),.025,.168);b+=Math.sign(r[y])*Math.max(0,(d?.174:.198)-Math.abs(b))*c*i*t;let l=b+.091,f=b-.091,p=n<0,m=p?o.front:o.back,h=p?s.front:s.back,g=p?-1:1,_=Math.max(m2(m,A)*g-l*l*5.2,m2(h,A)*g-f*f*5.2),v=u[2*e]*O+u[2*e+1]*k,x=_+((d?.039:.06)+.32*(Math.abs(n)-.113)+v)-g*S;S+=g*.5*(x+Math.sqrt(x*x+65e-5))*t*P.smoothstep(Math.abs(n),.003,.063)}_&&C<.68&&(A=Math.max(A,f2(_.x*b+_.y*S,-.26,.39)+.011-h)),t.setXYZ(e,b,Math.max(.008-h,A),S)}t.needsUpdate=!0,e.computeVertexNormals()}}return{simulate:h,reset:m}}function _2(e,t,n){let r=new Set,i={yaw:0,pitch:.16,zoom:1,x:0,z:0,firing:!1,keys:r,aimX:0,aimY:0,aiming:!1,locked:!1,inspect:!1},a=()=>document.querySelector(`dialog[open]`),o=matchMedia(`(pointer:fine)`),s=!1,c=!1,l=!1,u=!1,d=null,f,p=document.getElementById(`instructions`),m=p?.textContent,h=!1,g=null,_=-1/0,v=-1/0;function y(){clearTimeout(g?.timer),g=null,i.firing=!1}function b(){y(),i.aiming=!1,i.aimX=i.aimY=0,f=d=null,h=!1,_=v=-1/0}function x(t){e.dataset.capture=t,p&&(p.textContent=t===`free`?m:`WASD move · `+(t===`look`?`Window look`:`Mouse look`)+` · Click cast · Esc release · E talk · J journal`)}function S(){s=!1,l=!0,b(),x(`free`),document.pointerLockElement===e&&document.exitPointerLock()}async function C(){if(!(i.inspect||a()||i.locked||s)&&(l=!1,x(`look`),!u&&e.requestPointerLock)){s=!0;try{await e.requestPointerLock({unadjustedMovement:!0})}catch(t){if(t.name!==`NotSupportedError`||u||l||a()||i.inspect){s=!1;return}try{await e.requestPointerLock()}catch{s=!1}}}}let w=()=>e.dataset.capture===`look`;i.suspend=()=>{a()||(c=i.locked||w()),S()},i.resume=()=>{c&&C(),c=!1};let T={KeyT:`face`,Digit1:`gear0`,Digit2:`gear1`,Digit3:`gear2`,KeyQ:`cycle`,Space:`bolt`,KeyF:`frost`,KeyR:`heal`,KeyE:`use`,ShiftLeft:`dash`,ShiftRight:`dash`,KeyJ:`journal`,KeyM:`journal`,Escape:`journal`};window.addEventListener(`keydown`,e=>{document.querySelector(`dialog[open]`)||e.code===`KeyT`&&(e.metaKey||e.ctrlKey||e.altKey)||(e.code===`KeyL`&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!i.inspect?(u=!w(),S(),u?(l=!1,x(`look`)):C()):e.code===`Escape`&&(i.locked||w())?S():(!e.repeat&&(!l||i.inspect)&&!w()&&o.matches&&/^(Key[WASD]|Arrow(Up|Left|Right|Down)|Space)$/.test(e.code)&&(i.inspect?c=!0:C()),e.code===`Space`&&document.activeElement?.tagName===`BUTTON`&&document.activeElement.blur(),r.add(e.code),T[e.code]&&(e.preventDefault(),e.repeat||n(T[e.code]))))}),window.addEventListener(`keyup`,e=>r.delete(e.code)),window.addEventListener(`blur`,()=>{r.clear(),i.x=i.z=0,c=!1,S()});let E=e=>i.zoom=Math.max(.185,Math.min(1.56,e));e.addEventListener(`wheel`,e=>{e.ctrlKey||e.metaKey||(e.preventDefault(),E(i.zoom*Math.exp(e.deltaY*(e.deltaMode===0?.0015:.034))))},{passive:!1});let D=new Map;function O(){let[e,t]=D.values();return Math.max(1,Math.hypot(e.x-t.x,e.y-t.y))}function k(t){if(i.inspect||i.locked||document.querySelector(`dialog[open]`))return;let n=e.getBoundingClientRect();i.aimX=(t.clientX-n.left)*2/n.width-1,i.aimY=1-(t.clientY-n.top)*2/n.height,i.aiming=!0}function A(e,t){document.querySelector(`dialog[open]`)||(i.yaw-=e*.0046,i.pitch=Math.max(-.71,Math.min(.93,i.pitch+t*.0032)),i.aimX=i.aimY=0,i.aiming=!i.inspect)}e.oncontextmenu=e=>e.preventDefault(),document.addEventListener(`pointerlockchange`,()=>{if(s=!1,i.locked=document.pointerLockElement===e,b(),i.locked){if(u){document.exitPointerLock();return}if(l||a()||i.inspect){S();return}h=!0,x(`locked`)}else w()||S()}),document.addEventListener(`pointerlockerror`,()=>{s=!1});function j(e){if(e.pointerType&&e.pointerType!==`mouse`||e.sourceCapabilities?.firesTouchEvents||l||i.inspect||!i.locked&&!w())return;let t=e.type===`pointerrawupdate`;if(t&&!i.locked||!t&&e.timeStamp<=_||e.type===`mousemove`&&e.timeStamp===v)return;let n=!i.locked&&d,r=e.movementX||(n?e.clientX-d.x:0),a=e.movementY||(n?e.clientY-d.y:0);if(d={x:e.clientX,y:e.clientY},r||a){if(t&&(_=e.timeStamp),e.type===`pointermove`&&(v=e.timeStamp),h){if(Math.abs(r)>340||Math.abs(a)>280)return;h=!1}g&&!i.firing&&(g.x+=r,g.y+=a,Math.hypot(g.x,g.y)>=7&&y()),A(r,a)}}for(let e of[`pointerrawupdate`,`pointermove`,`mousemove`])window.addEventListener(e,j,{capture:!0,passive:!0});document.addEventListener(`mouseleave`,()=>{i.locked||(d=null)});function ee(e){y(),g={id:e.pointerId,x:0,y:0,timer:setTimeout(()=>{a()||i.inspect||l?y():(i.firing=!0,n(`bolt`))},180)}}e.onpointerdown=t=>{if(t.button===2)u=!1,i.locked||w()?S():t.pointerType===`mouse`&&C();else if(t.button===0){if(t.pointerType===`mouse`&&!i.inspect){if(d={x:t.clientX,y:t.clientY},!i.locked&&!w()){C();return}i.locked||e.setPointerCapture(t.pointerId),ee(t)}else e.setPointerCapture(t.pointerId),f=t.pointerType===`touch`&&(D.set(t.pointerId,{x:t.clientX,y:t.clientY}),D.size>1)?null:{x:t.clientX,y:t.clientY,id:t.pointerId,d:0}}},e.onpointermove=e=>{if(D.has(e.pointerId)){let t=D.size===2?O():null;if(D.set(e.pointerId,{x:e.clientX,y:e.clientY}),t){E(i.zoom*t/O());return}}if(i.locked||e.pointerId!==f?.id)return;let t=e.clientX-f.x,n=e.clientY-f.y;f.d+=Math.abs(t)+Math.abs(n),f.x=e.clientX,f.y=e.clientY,f.d>=7&&A(t,n)},e.onpointerup=e=>{if(e.pointerType===`mouse`&&!i.inspect){let t=e.button===0&&g?.id===e.pointerId&&!i.firing;y(),t&&!l&&!a()&&n(`bolt`)}else D.delete(e.pointerId),!i.inspect&&f?.id===e.pointerId&&f.d<7&&(e.pointerType===`touch`?k(e):A(0,0),n(`bolt`),e.pointerType===`touch`&&A(0,0)),f=null},e.onpointercancel=e.onlostpointercapture=e=>{e.pointerType===`mouse`&&y(),D.delete(e.pointerId),f?.id===e.pointerId&&(f=null)};function te(e){if(!t.hasPointerCapture(e.pointerId))return;let n=t.getBoundingClientRect(),r=e.clientX-n.left-n.width*.5,a=e.clientY-n.top-n.height*.5,o=Math.max(24,Math.hypot(r,a));i.x=r/o,i.z=a/o,t.firstElementChild.style.transform=`translate(`+i.x*21+`px,`+i.z*21+`px)`}return t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),te(e)},t.onpointermove=te,t.onlostpointercapture=()=>{i.x=i.z=0,t.firstElementChild.style.transform=``},i}var v2=[{title:`The Orchard Court`,name:`A voice in the water`,verb:`Free the fountain`,goals:[[0,4]],enemies:[[-4,3],[4,-3],[0,-10]],story:`The bell struck thirteen. Now every family sets a place for someone they cannot remember. Pip, my brass owl, keeps repeating one name. Ivo.`,finish:`“Mara, can you hear me?” The fountain is speaking in the voice of my husband. How could I forget him? A trail of golden leaves leads to his winter garden.`},{title:`The Winter Garden`,name:`Summer under glass`,verb:`Wake the sleeping trees`,goals:[[-11,9],[11,-4],[-11,-14]],enemies:[[5,7],[-7,-1],[11,-10],[-5,-14]],story:`Ivo kept a record of every crossing in these trees. Light the three seeds. Their roots will remember what the bell took from us.`,finish:`Forty blossoms. Forty summers. Every flower opened on our wedding day. Ivo’s ledger is still in the library.`},{title:`The Cliff Library`,name:`The missing year`,verb:`Read the ferryman’s ledger`,goals:[[0,-11]],enemies:[[-5,4],[6,0],[-7,-12],[0,-8,1]],story:`An antlered keeper guards the ledger. Frost arrests his flight. A bolt will shatter the ice before he can move again.`,finish:`Ivo agreed to hold the lake back for one year. Someone renewed the contract every night and erased his name. I know the signature. It’s mine.`},{title:`The Peacock Baths`,name:`The old watercourse`,verb:`Freeze the springs`,goals:qd,enemies:[[-4,7],[7,2],[-7,-4],[4,-8],[-1,-13]],story:`Water is rising through the floor. Cast Frost beside each bronze peacock to send the water back to the millpond. Follow the sound up the stairs.`,finish:`The echo takes seven seconds to come back. There’s room in the old millpond. If only I could carry the bell’s voice that far.`},{title:`The Floating Opera`,name:`The broken aria`,verb:`Recover the lost notes`,goals:dc,enemies:[[-6.9,5.3],[6.8,6.1],[2.43,-3.88],[-4.2,-9.6],[0,-13.5,1]],story:`The empty theatre is singing our wedding song. Listen to the cello, harp and piano. Take the gondola across the flooded stalls or follow the side aisles. Silence the choir and play the aria on stage.`,finish:`My own voice fills the theatre. “Please. Just one more day.” I remember the water rising past the windows. The bell took me at my word, night after night.`},{title:`The Drowned Belfry`,name:`The last echo`,verb:`Break the old bargain`,goals:[Rs],enemies:[[3.9,5],[-3.4,1],[5.4,-5.3],[-7.63,-4.2],[.4,-4.76,2]],story:`I see Ivo at the oars. The boat has been seven minutes from shore for forty years. One last echo guards the crossing. Climb the candlelit stair on the left to reach the bell.`,finish:`“Mara, look at me. If you ring, I can come home. But the lake will follow. Let the bell fall silent and I can row on. Whatever you do, let tomorrow come.”`}],y2=`chronicles-journey-v1`;function b2(){return{crossing:vn(),area:0,opened:0,sparks:0,skills:[0,0,0],bond:null,seen:[],ending:null,rooms:v2.map(()=>({kills:[],lit:[],feather:!1,treasure:!1}))}}function x2(e){try{let t=JSON.parse(e),n=(e,t)=>Number.isInteger(e)&&e>=0&&e<=t,r=(e,t)=>Array.isArray(e)&&e.every(e=>n(e,t))&&new Set(e).size===e.length;if(!n(t.opened,6)||!n(t.area,Math.min(5,t.opened))||!n(t.sparks,500)||![null,void 0,`guard`,`spark`,`scout`].includes(t.bond)||!r(t.seen,5)||!Array.isArray(t.skills)||t.skills.length!==3||!t.skills.every(e=>n(e,4))||!Array.isArray(t.rooms)||t.rooms.length!==6||!t.rooms.every((e,t)=>r(e.lit,v2[t].goals.length-1)&&r(e.kills,v2[t].enemies.length-1)&&typeof e.feather==`boolean`&&typeof e.treasure==`boolean`)||![null,`home`,`still`,`mill`].includes(t.ending))return b2();t.rooms[0].windingKey!==!0&&delete t.rooms[0].windingKey;let i=t.rooms[1];n(i.records,3)||delete i.records,(i.vent!==!0||i.records!==3)&&delete i.vent;let a=t.rooms[2];for(let e of[`descended`,`sighted`,`shattered`])a[e]!==!0&&delete a[e];return a.sighted||delete a.shattered,t.crossing=yn(t.crossing),t}catch{return b2()}}var S2=(e,t=e.area)=>e.rooms[t].kills.length===v2[t].enemies.length&&e.rooms[t].lit.length===v2[t].goals.length;function C2(e,t,n){let r=e.rooms[e.area],i=v2[e.area];if(t===`windingKey`){if(e.area!==0||r.windingKey)return!1;r.windingKey=!0,e.sparks+=2}else if(t===`treasure`||t===`feather`){if(r[t])return!1;r[t]=!0,e.sparks+=t===`treasure`?3:1}else{if(![`kills`,`lit`].includes(t)||!Number.isInteger(n)||n<0||n>=(t===`kills`?i.enemies:i.goals).length||r[t].includes(n))return!1;r[t].push(n),e.sparks+=t===`kills`?2:1}return!0}function w2(e,t){let n=e.skills[t];return n===void 0||n>=4||e.sparks<4+n*2?!1:(e.sparks-=4+n*2,e.skills[t]++,!0)}function T2(e){return!S2(e)||e.area!==e.opened?!1:(e.opened++,e.sparks+=3,!0)}function E2(e,t){return(21+e*6)*(t?2.5:1)}function D2(e,t){return t===v2.length-1?!!e.ending:t<e.opened}function O2(e){return e.ending?[null,`Explore Lake Vesper · All six districts restored`]:e.opened>=v2.length?[`door5`,`Return to the Drowned Belfry to choose Ivo’s fate`]:[`door`+e.opened,`Visit `+v2[e.opened].title]}var k2=[`Enter the shining arch`,`Enter the shining arch`,`Enter the shining arch`,`Climb either stair beside the waterfall`,`Play the wedding aria on stage`,`Meet Ivo at the far end of the bridge`];function A2(e,t){if(D2(e,t))return`✓ `+v2[t].name;if(S2(e,t))return k2[t];let n=v2[t],r=e.rooms[t];return t===5&&r.kills.length===n.enemies.length?`Climb the west stair and release the escapement`:r.lit.length===n.goals.length?`Defeat the remaining shadows`:n.verb+` · `+r.lit.length+`/`+n.goals.length}function j2(e,t){let n=v2[t],r=e.rooms[t],i=[A2(e,t),`Shadows · `+r.kills.length+`/`+n.enemies.length,(r.feather?`✓ Feather`:`Feather missing`)+` · `+(r.treasure?`✓ Chest`:`Chest hidden`)];if(t===0&&i.push(r.windingKey?`✓ Pip’s winding key`:`Pip’s winding key · Search the western pear tree.`),t===1){let e=Number(!!(r.records&1))+Number(!!(r.records&2));i.push(`Ivo’s pages · `+e+`/2 in the upper galleries`),e===2&&i.push(r.vent?`✓ North vent opened`:`Open the north vent above the garden.`)}return t===2&&r.sighted&&i.push(r.shattered?`✓ Warden’s seal broken`:`✓ Warden studied from the telescope`),t===4&&!r.feather&&i.push(`Reach the royal box after defeating the choir.`),t===5&&!e.ending&&i.push(`For a third choice · `+e.rooms.filter(e=>e.feather).length+`/6 silver feathers`),i.join(`
`)}var M2=0xffcb62,N2=6094847,P2=0xdd6aff;function F2(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);for(let[e,t]of[[0,1],[.14,.91],[.32,.37],[.7,.1],[1,0]])r.addColorStop(e,`rgba(255,255,255,`+t+`)`);n.fillStyle=r,n.fillRect(0,0,64,64);let i=new fe(t),a=new Map,o=[];function s(e,t,n,r){a.has(t)||a.set(t,new Vt({map:i,color:t,transparent:!0,blending:2,depthWrite:!1}));let o=new it(a.get(t));return o.position.y=r,o.scale.setScalar(n),e.add(o),o}let c=new ft(1,.018,6,56),l=new Uint8Array(512);for(let e=0;e<128;e++)l.set([255,255,255,184+68*Math.cos(e*Math.PI/8)],4*e);let u=new Be(l,128,1);u.needsUpdate=!0;let d=new Map;function f(e,t,n,r=0){d.has(t)||d.set(t,new $e({map:u,color:t,transparent:!0,opacity:.88,blending:2,depthWrite:!1}));let i=new F(c,d.get(t));return i.position.y=r,i.scale.setScalar(n),i.rotation.x=Math.PI/2,e.add(i),i}let p=Array.from({length:120},()=>{let t=s(e,M2,.14,0);return t.visible=!1,t}),m=0;function h(t,n,r=15,i=2){for(let o=0;o<r;o++){let r=p[m++%p.length];if(a.has(n))r.material=a.get(n);else{let t=s(e,n,0,0);r.material=t.material,t.removeFromParent()}r.visible=!0,r.position.copy(t),r.userData.vel=Wy(Math.random()-.5,Math.random()-.17,Math.random()-.5).multiplyScalar(i),r.userData.life=.25+Math.random()*.52}}function g(t,n,r){let i=f(e,n,.1);i.position.copy(t),i.position.y+=.12,o.push({p:i,size:r,life:.54})}let _=[],v=[];for(let e=0;e<23;e++){let t=e*2.39996,n=Math.cos(t),r=Math.sin(t),i=e%5==0?1.06:.34+.39*Math.abs(Math.cos(e*13)),a=e%5==0?.054:.014;for(let[e,t,o,s]of[[.06,-a,0,.47],[.06,a,1,.47],[i,0,.5,.98]])_.push(e*n-t*r,e*r+t*n,0),v.push(o,s)}let y=new oe;y.setAttribute(`position`,new M(_,3)),y.setAttribute(`uv`,new M(v,2));let b=Array.from({length:6},()=>{let t=new Ht,n=new F(y,new $e({transparent:!0,side:2,map:i,depthWrite:!1,blending:2})),r=s(t,0xffdb94,1,0);r.material=r.material.clone();let a=f(t,M2,1);return a.rotation.x=0,a.material=a.material.clone(),t.add(n),e.add(t),t.visible=!1,{root:t,core:r,edge:a,flares:n}}),x=0;function S(e,t,n,r){let i=b[x++%b.length];i.age=0,i.size=r,i.root.visible=!0,i.root.position.copy(e),i.root.quaternion.copy(t.quaternion),i.flares.rotation.z=Math.random()*Math.PI,i.flares.material.color.set(n).multiplyScalar(5),i.core.material.color.set(n).multiplyScalar(3),i.edge.material.color.set(n).multiplyScalar(1.7)}function C(){for(let e of b)e.root.visible=!1;for(let e of p)e.visible=!1;for(let{p:e}of o)e.removeFromParent();o.length=0}function w(e){for(let t of b)if(t.root.visible){let n=t.age+=e,r=1-P.smoothstep(n,.018,.21);t.core.scale.setScalar(t.size*1.35*r),t.flares.scale.setScalar(t.size*(.86+n*2)),t.flares.material.opacity=r,t.edge.scale.setScalar(t.size*(.12+.64*(1-Math.exp(-11*n)))),t.edge.material.opacity=.67*(1-P.smoothstep(n,.048,.29)),n>=.29&&(t.root.visible=!1)}for(let t of p)t.visible&&(t.position.addScaledVector(t.userData.vel,e),t.userData.vel.y-=1.5*e,t.userData.life-=e,t.scale.setScalar(Math.max(0,t.userData.life*.39)),t.userData.life<=0&&(t.visible=!1));for(let t=o.length-1;t>=0;t--){let n=o[t];n.life-=e,n.p.scale.setScalar(n.size*(1-(n.life/.54)**2)),n.life<=0&&(n.p.removeFromParent(),o.splice(t,1))}}return{glow:s,burst:h,pulse:g,ring:f,tick:w,impact:S,clear:C}}var I2=.48;function L2(){let e=`idle`;return{get phase(){return e},begin(){e=`waiting`},advance(t){return e!==`waiting`||t>.48||t<=0?!1:(e=`open`,!0)},dash(){return e===`open`&&(e=`caught`,!0)},release(){let t=e===`caught`;return e=`idle`,t}}}function R2(e,t){let{x:n,z:r}=e.position,i=1.48,a=(t(n+i,r)-t(n-i,r))/(2*i),o=(t(n,r+i)-t(n,r-i))/(2*i),s=new N(-a,1,-o).normalize();e.quaternion.setFromUnitVectors(new N(0,0,1),s);let c=t(n,r);for(let e=0;e<16;e++){let s=i*Math.sin(e*Math.PI/8),l=i*Math.cos(e*Math.PI/8);c=Math.max(c,t(n+s,r+l)-a*s-o*l)}return e.position.y=c+.072,s}function z2(e,t,n){let r=L2(),i=new Ht,a=new Ht;e.add(i,a),i.visible=a.visible=!1;let o=n.ring(i,M2,1.52,.092),s=n.ring(i,M2,1.44,.084),c=[];for(let e=0;e<12;e++){let t=e*Math.PI/6,r=n.glow(i,M2,.29,0);r.position.set(Math.sin(t)*1.48,.13,Math.cos(t)*1.48),c.push(r)}let l=n.ring(i,N2,1.27,.15),u=[-1,0,1].map(e=>({side:e,out:n.glow(a,P2,1.08,0),back:n.glow(a,M2,1.28,0)})),d=new N,f=new N,p=new N,m=0,h=!1;function g(){r.release(),i.visible=a.visible=!1}return{get phase(){return r.phase},get flying(){return a.visible},begin(e){let n=R2(t,e);i.quaternion.setFromUnitVectors(new N(0,1,0),n),g(),r.begin(),l.visible=!1},charge(e){let n=r.advance(e);if(n&&(i.position.copy(t.position),i.visible=!0,t.visible=!1),i.visible){s.scale.setScalar(.28+1.16*e/I2),o.scale.setScalar(1.48+.071*Math.sin(13*e));for(let t of c)t.position.y=.12+.34*(1-e/I2)}return n},dash(){return r.dash()?(l.visible=!0,n.pulse(i.position,N2,2.1),!0):!1},cast(e){if(!r.release())return i.visible=!1,!1;d.copy(e),f.copy(i.position),f.y+=.59,p.subVectors(d,f),p.set(p.z,0,-p.x).normalize(),a.visible=!0,h=!1,m=0;for(let{out:e,back:t}of u)e.visible=!0,t.visible=!1,e.position.copy(d);return!0},fly(e,t,r){if(!a.visible)return!1;m+=e;let o=m>=.369;o&&!h&&(h=!0,i.visible=!1,n.burst(f,M2,23,3.8),r(f));let s=Math.min(1,o?(m-.369)/.319:m/.369),c=Math.sin(s*Math.PI);for(let{out:e,back:r,side:i}of u){e.visible=!o,r.visible=o;let a=o?r.position:e.position;o?a.lerpVectors(f,t,s):a.lerpVectors(d,f,s),a.addScaledVector(p,c*i*1.14),a.y+=c*(o?1.13:.35),n.burst(a,o?M2:P2,2,.61)}return!o||s<1?!1:(g(),!0)},cancel:g}}var B2=[[`Where is Ivo?`,`“The lake took him for a year,” Pip says. “Each night you made the clock start over. I tried to count the years, Mara, but I have only twelve teeth on my smallest wheel.”`],[`Why these trees?`,`“Ivo planted one seed for every promise he made you. The greatest one grew through the roof. I remember fixing the glass.”`],[`What is the keeper guarding?`,`“A receipt for a year of someone’s life. Would you believe they charged him interest?” Pip clicks his beak twice. “Freeze the keeper before you cast a bolt.”`],[`How do I stop the flood?`,`“You cannot stop a lake. You can give it somewhere else to go. Stand beside a spring, then cast Frost to turn its course.”`],[`Whose song is that?`,`“Yours. You used to sing to Ivo as he rowed. I can still play the last three notes.” Pip sings them, a little out of tune.`],[`Can we both go home?`,`“Find a silver feather in every district. Then I can fly the bell’s song to the millpond in the time it takes the clapper to fall.”`]],V2={guard:[2,0],scout:[1,4],spark:[0,2,4]},H2=[.18,.53,1.08],U2={scout:[`Seek feathers`,`I’ll light a blue trail to the silver feather in this district.`],guard:[`Guard Mara`,`When you’re near defeat, I’ll restore some health. I need time to wind up again.`],spark:[`Share magic`,`I’ll turn my spare seconds into magic for your spells.`]},W2=[[`Did he wind you?`,`Every morning. He’d turn the key twice, then wait for me to complain. I miss that second turn.`,[1,2]],[`What did he plant for me?`,`A pear tree. You made him promise you could pick the fruit from bed. He measured the window twice.`,[2,4,3]],[`Can you read the receipt?`,`Forty years, in his own hand. Look at that ink blot. That’s where I tried to stop the pen.`,[2,0]],[`Can you hear the mill?`,`There. The hollow note under the rushing water. That pipe runs all the way to the old pond.`,[0,2,0]],[`Play our song?`,`You sang this part when he lost the rhythm of the oars. I always came in a beat too soon.`,[4,3,1]],[`Are you afraid?`,`I’ve flown in storms. It’s the bit after the bell I’m afraid of. I’ve never heard this town quiet.`,[1,0]]],G2={home:[`What did you save?`,`The clock from the bakery. It smells of cinnamon every time the hour strikes.`,[1,3]],still:[`Will you come to the launch?`,`I’ve folded the ferry already. Will you write his name? My claws go right through the paper.`,[2,1,0]],mill:[`What did you see up there?`,`A wake in the reeds. Then his hand, waving. I nearly dropped all six feathers.`,[2,4,5]]},K2={voice:[`Did he hear me?`,`He stopped rowing in the middle of a stroke. He knew your voice before you finished his name.`,[3,1]],sluice:[`Can Linn still sing?`,`She tapped this on the rail. I played it back. We went on like that all the way to shore.`,[1,3,2]],both:[`Did Linn sing the right notes?`,`All but the last one. Della was laughing so hard she missed it too. I had to finish for them.`,[3,4,5]]};function q2(e,t){return e.ending&&G2[e.ending]?G2[e.ending]:t?e.crossing.ferry?K2[e.crossing.ferry]:e.crossing.letter?[`Why the two swallows?`,`The sisters used to whistle to each other from opposite banks. One call out, one call home.`,[2,4,2]]:[`What did you hear?`,`Three whistles, under the last bench. I looked, Mara. The cushion was still warm.`,[1,3,1]]:W2[e.area]}function J2(e,t,n,r,i,a){let o=n.position.clone(),s=n.quaternion.clone(),c=e.position.clone(),l=e.quaternion.clone(),u=t.rotation.y,d=n.visible,f=n.getObjectByName(`OwlHead`),p=f.quaternion.clone(),m=-1/0,h;for(let e of[0,.5,-.5,1,-1,1.56,-1.56,Math.PI]){let n=u+e,i=new N(-Math.sin(n),0,-Math.cos(n)),a=new N(Math.cos(n),0,-Math.sin(n));for(let o of[1,-1]){let s=(e,n,r)=>t.position.clone().addScaledVector(i,e).addScaledVector(a,n*o).add(new N(0,r,0)),c=s(.84,.12,1.56),l=s(-.48,.41,1.69),u=.38;for(let[e,t,n]of r)for(let r of[c,l])u=Math.min(u,Math.hypot(r.x-e,r.z-t)-n);let d=u-.047*Math.abs(e);d>m&&(m=d,h={perch:c,lens:l,front:i,across:a,sign:o,yaw:n})}}let{perch:g,lens:_,front:v,across:y,sign:b,yaw:x}=h,S=new N;t.rotation.y=x,n.visible=!0;let C=0,w=0,T=[],E=0;return{say(e){C=0,w=0,T=e,E=0},draw(t,r,o){C+=t;let s=o?0:C;E*=Math.exp(-t*9),w<T.length&&C>=H2[w]&&(a(T[w++]),E=1);let c=.027*Math.sin(s*3.1)+.007*Math.cos(s*16.8);n.position.copy(g).addScaledVector(y,.021*Math.sin(s*2.35)),n.position.y+=c,n.rotation.set(.05*Math.cos(s*2),x+Math.PI-.17*b,.048*Math.sin(s*2.7)),i(o?0:t,r,0),f.rotation.set(.06+(o?0:.19*E),.09*b+.12*Math.sin(s*2.9),b*(.095+.12*Math.sin(s*2.3)));let l=P.smoothstep(1/e.aspect,.95,2),u=P.clamp(.73/e.aspect,1,1.9),d=o?0:.048*P.smoothstep(C,0,3);return e.position.lerpVectors(g,_,u).addScaledVector(v,d),S.copy(g).addScaledVector(y,-b*(.17-.155*l)),S.y-=.088+.21*l,e.lookAt(S),e.position.distanceTo(n.position)},end(){e.position.copy(c),e.quaternion.copy(l),t.rotation.y=u,n.position.copy(o),n.quaternion.copy(s),f.quaternion.copy(p),n.visible=d}}}var Y2=(e,t)=>R.ending===`home`&&ea(e,t),X2=(e,t)=>Y2(e,t)?$i:vi(e,t),Z2=(e,t)=>Y2(e,t)||Xn(e,t),Q2=(e,t)=>Iu(e,t,Y2(e,t)?$i:Yn(e,t)),$2=e=>document.querySelector(e),e4=$2(`dialog`),t4=$2(`#realm`),n4=matchMedia(`(pointer:coarse)`).matches,r4=P.clamp,i4=new URLSearchParams(location.search),a4=(i4.get(`model`)||i4.get(`view`))!==`gown`,R=x2(a.getItem(y2)),o4=()=>a.setItem(y2,JSON.stringify(R)),z=()=>R.rooms[R.area],s4=()=>v2[R.area],c4=()=>R.rooms.filter(e=>e.feather).length,B=new le,V=new k(54,1,.08,186),l4=new we({canvas:t4,antialias:!0,powerPreference:`high-performance`});Me(l4,n4||/Android/i.test(navigator.userAgent)?2048:1/0),ne.lights_fragment_begin=nn(ne.lights_fragment_begin);var u4=c_(l4,n4),d4=!1,f4;function p4(e,t,n,r,i,a){for(let e of h3)e.detail?.(t,t4.height);for(let e of N4)e.detail?.(t,t4.height);q.select?.(t,i,J,K.visible?K.position:null),e.userData.vent=q.group.userData.vent?.value||0,d4?f4=u4(e,t,n,r,i,a,!0):u4(e,t,n,r,i,a)}l4.shadowMap.enabled=!0,l4.shadowMap.type=1,l4.toneMapping=4,l4.toneMappingExposure=1.04;function m4(){V.aspect=innerWidth/innerHeight,V.fov=V.aspect<1?69:54,V.updateProjectionMatrix(),l4.setPixelRatio(Math.min(devicePixelRatio,n4?1.32:1.55,Math.sqrt(235e4/(innerWidth*innerHeight)))),l4.setSize(innerWidth,innerHeight,!1)}m4(),window.addEventListener(`resize`,m4);var h4=new ge(0xffe6c6,3),g4=new It(0xe4eeff,0xd19b79,1.35);h4.castShadow=!0,h4.shadow.mapSize.setScalar(n4?1024:2048),Object.assign(h4.shadow.camera,{left:-24,right:24,top:25,bottom:-25,near:.5,far:90}),h4.shadow.camera.updateProjectionMatrix(),h4.shadow.normalBias=.014,h4.shadow.bias=-13e-5,h4.shadow.radius=1.5,h4.position.set(23,17,-11);var _4=new ge(0xffe6cc,1);_4.position.set(-6,4,8);var v4=new Ce(0xffead8,0,2.1,2);B.add(g4,h4,h4.target,_4,v4);var y4=F2(B),b4=new Ce(6618367,1,2.4),x4=Fg(B,n4),S4,H=_2(t4,$2(`#stick`),W6),C4={bolt:0,dash:1.37,frost:4.2,heal:6},w4={bolt:0,frost:0,heal:0,dash:0},T4=null,U=null;function E4(){T4?.view===U&&(U=null),T4?.finish(),T4=null,G.reach=null}var D4=null,O4=0,k4=0,A4=0,j4=0,M4=0,N4=[],P4=Wy(),F4=new Ce(0xff6752,0,3.8,2);B.add(F4);var W=matchMedia(`(prefers-reduced-motion: reduce)`),G={waterline:new Wt,hitAge:1,recoil:0,kneel:0,down:0,side:0,health:100,mana:100,attack:0,dodge:0,invulnerable:0,run:0,stride:0},I4={},L4=Wy(),R4=Ei(),z4,B4,V4,H4,U4,W4,G4,K4,K,q4,q,J4,J=0,Y4=0,X4=null,Z4=null,Q4,$4=!1,e3=!1,t3=!1,Y=!1,n3,r3=0,X=null,i3=null,a3=(e,t)=>Y?X2(e,t):R.area===5?Ws(e,t):R.area===3?Jd(e,t):R.area===1?X?.height??0:0,o3=()=>ym(V,H.aimX,H.aimY,K.position,h3,a3,Y?q.update.chime.point:null,Y?q.water.height:null),s3=y4.glow(B,N2,.12,0);s3.visible=!1;function c3(e){let t=R.crossing;bn(t,e)?(t.weapon=e,o4(),D6(),!G.attack&&!e3&&!T4&&!X?.moving&&!W.matches&&r3<.14&&(G.spell=gg(e)),Q(_n[e].name+` · `+_n[e].description),b(1+e)):Q(e===1?`Return the key to Remy at the mill.`:`Bring the light to Ves on the ridge.`)}function l3(e){let t=R.crossing;if(t.tracking=xn(t,e)?e:null,o4(),O3(),!Y)return t6();D6(),Q(E6()[1])}function u3(){let e=R.crossing;x3(`relics`,`Spellbook`,`Relics`,_n.map((t,n)=>t.name+` · `+(bn(e,n)?t.description+` `+t.cost+` magic.`:n===1?`Help Remy at the mill.`:`Help Ves on the ridge.`)).join(`

`)),_n.forEach((t,n)=>$((e.weapon===n?`✧ `:``)+t.name+(bn(e,n)?``:` · Locked`),()=>{if(bn(e,n)){c3(n),O3();return}let r=n===1?`mill`:`signal`;x3(`relic`,`Relic · `+t.cost+` magic`,t.name,t.description+`

`+xn(e,r)[1]+`. `+(n===1?`Remy will trade you the fan for the mill key.`:`Ves will give you the crown once the beacon burns.`)),$(`Track mission`,()=>l3(r)),$(`Back`,u3)})),$(`Back`,N3)}var d3={voice:`Ivo answered. Remy fled the mill.`,sluice:`Linn returned without her voice.`,both:`Linn came home singing.`};function f3(){let e=R.crossing,t=[[`mill`,`The stolen key`],[`signal`,`The watch fire`],[`delivered`,`A forgotten harmony`],[`ferry`,`The empty crossing`]];(e.swallows||e.register)&&t.push([`witness`,`Room thirteen`]);let n=t.map(([t,n])=>{let r=xn(e,t);return r?(t===e.tracking?`✧ `:``)+n+` · `+r[1]:t===`ferry`?e.ferry?`✓ `+n+` · `+d3[e.ferry]:`The empty crossing · Restore the mill and the signal first.`:`✓ `+n}),r=Y?`Lake Vesper`:s4().title;e.mask&&!e.delivered&&n.push(`The well on the brooch · `+(e.letter?`Take Linn’s letter to the red box.`:e.maskStory?`Linn hid her notes in the well north of the village.`:`Ask Della about the gold mask.`)),e.meridian&&n.push(`Cliff Library · `+wa(e)[0]+` from the brass globe on the ridge.`),Y&&R.ending&&n.unshift(gs(R)[1]);let i=Y?`Island missions`:s4().name,a=Y?``:A3()+`
`+(z().feather?`Feather found`:`Feather missing`)+` · `+(z().treasure?`Chest opened`:`Chest hidden`)+`

`;B.userData.court&&n.unshift(z().windingKey?`✓ Pip’s winding key`:`Pip’s winding key · Under the western pear tree by the lake.`),x3(`missions`,r,i,a+n.join(`
`));for(let[n,r]of t)xn(e,n)&&e.tracking!==n&&$(`Track `+r,()=>l3(n));e.tracking&&$(`Follow main story`,()=>l3(null)),$(`Districts`,p3),$(`Resume`,O3),$(`Back`,N3),Y||$(`Return to the island`,()=>{O3(),t6()})}function p3(){x3(`travel`,`Districts · `+v2.filter((e,t)=>D2(R,t)).length+`/6 complete`,`Districts`,`Choose a chapter to check its objectives and discoveries.`),v2.forEach((e,t)=>$(e.title+(D2(R,t)?` ✓`:t>R.opened?` · Locked`:``),()=>{let n=t>R.opened,r=n?R.opened:t,i=!Y&&R.area===r,a=n?`First finish `+v2[t-1].title+`.

Next stop · `+v2[r].title+`
`+A2(R,r):j2(R,t);x3(`missions`,e.title,n?`Locked`:e.name,a),p(e4,n?Y?6:R.area:t,a4,null,`missions`),$(i?`Resume here`:`Travel to `+v2[r].title,()=>{O3(),i||e6(r)}),$(`Back`,p3)})),$(`Back`,f3)}var m3=null,h3=[],Z=[],g3=[],_3={},v3=[],y3=0,b3;function Q(e,t=2800){$4?(clearTimeout(Q4),$2(`#say`).textContent=e,Q4=setTimeout(()=>$2(`#say`).textContent=``,t)):b3=[e,t]}function $(e,t,n=!1){let r=document.createElement(`button`);return r.textContent=e,r.disabled=n,r.onclick=t,$2(`nav`).append(r),r}function x3(e,t,n,r,i){D4=null,S3(t,n,r,i,e)}function S3(e,t,n,r,i){H.suspend(),p(e4,Y?6:R.area,a4,r,i),i?e4.dataset.page=i:delete e4.dataset.page,e4.dataset.chapter=r||``,H.keys.clear(),H.firing=!1,$2(`small`).textContent=e,$2(`h1`).textContent=t,$2(`p`).textContent=n,i&&document.body.dataset.paper===`D2`&&E_(e4,i),$2(`nav`).replaceChildren(),e4.open||e4.showModal(),e4.scrollTop=0,e4.querySelector(`section`).scrollTop=0,e4.querySelector(`p`).scrollTop=0}var C3=null,w3=null;function T3(){w3&&(w3.end(),w3=null,delete e4.dataset.speaking,e4.removeAttribute(`aria-label`),e4.querySelector(`p`).removeAttribute(`aria-live`))}function E3(e){let[t,n]=U2[e],[r,i,a]=q2(R,Y),o=e===`scout`&&!F3?`Show the trail in Controls to see my feather directions.`:e===`scout`?Y?`Take me through a district gate. I’ll mark the feather in blue. Here, follow the gold lights.`:z().feather?`We have this feather. Choose another district and I’ll mark the next one in blue.`:n:n;w3=J2(V,K,q4,q.blocks,B4,b),e4.dataset.speaking=`pip`,e4.setAttribute(`aria-label`,`Conversation with Pip`),e4.querySelector(`p`).setAttribute(`aria-live`,`polite`);function s(n){w3.say(n?a:V2[e]),S3(`Pip · `+t,``,n?i:o),n||$(r,()=>s(!0)),$(`Set out`,O3),$(`Change duty`,()=>{T3(),P3()})}s(!1)}function D3(){X?.finale&&(m(),X.finale=null,delete e4.dataset.speaking,e4.removeAttribute(`aria-label`),e4.querySelector(`p`).removeAttribute(`aria-live`),q4.visible=!0,tb())}function O3(){T3(),D3(),m(),C3&&(C3.song?.end(),C3.camera.end(),C3.key?.removeFromParent(),G.reach=null,C3=null,delete e4.dataset.speaking,e4.removeAttribute(`aria-label`),e4.querySelector(`p`).removeAttribute(`aria-live`),q4.visible=!0,tb()),e4.close(),H.resume(),G.invulnerable=Math.max(G.invulnerable,.75)}function k3(e,t){E4();let n=R.crossing,{id:r}=e,i=r===`ivo`?q.update.visit:null,{name:a,line:o,questions:s}=i?{name:`Ivo`}:np(n,r,R.ending);if(!C3){if(C3={camera:i?vs(V,K,i):sp(V,K,e,q.blocks,1.624),person:e,turn:null,eyes:xd(K,e,i)},r===`remy`&&n.key&&!n.mill){let e=q.group.getObjectByName(`ThornKey`).clone();e.name=`Mill demonstration`,e.scale.setScalar(.55),e.visible=!1,J4.add(e),C3.key=e}H.inspect=e3=t3=!1,H.x=H.z=0,G.evasion=null,G.run=G.attack=G.dodge=0,L6(),q4.visible=s3.visible=!1;for(let e of v3)e.visible=!1;Q(``),e4.dataset.speaking=r,e4.setAttribute(`aria-label`,`Conversation with `+a),e4.querySelector(`p`).setAttribute(`aria-live`,`polite`)}if(i){let e=ws[R.ending];function t(r){let[a,o]=e[r],s=Ds(a,o,J,`warm`),c=r<e.length-1?()=>t(r+1):null;C3.line=a===`ivo`?s:null,C3.turn=a===`mara`?{line:s}:null,C3.advance=c,C3.camera.reply(a===`mara`),S3(a===`mara`?`Mara`:`Ivo`,``,o),l(s),c?$(`Go on`,c):n[i.flag]||(n[i.flag]=!0,o4(),D6()),$(`Leave`,O3)}t(0);return}function c(i,o=-1){C3.turn=null;let u=r===`sister`&&n.ferry!==`both`,d=r===`della`?`worried`:r===`remy`?n.key&&!n.mill?`warm`:`worried`:r===`ves`?`guarded`:`warm`;u&&(C3.song=Ul(e.icon,K4.models.Crossing,J,b)),C3.line=u?null:Ds(r,i,J,d);let f=C3.line?.file;[`birds`,`both-birds`,`laughing`,`note-late`,`remembers`,`windows`,`ordinary`,`upstream`,`kitchen`,`flour`].includes(f)&&(C3.line.mood=`warm`),l(C3.line),C3.coat=r===`della`&&e.icon.userData.carry&&(f===`coat`||f===`birds`),C3.camera.reply(!1),S3(a,``,i),s.forEach(([e,t,r],i)=>{i!==o&&$(e,()=>{C3.camera.reply(!0),S3(`Mara`,``,e);let a=()=>{r!==`witness`&&r!==`maskStory`||n[r]||(n[r]=!0,n.tracking===r&&(n.tracking=null),o4(),D6()),c(t,i)},o=Math.max(1.35,e.length*.066);C3.turn={reply:a,line:Ds(`mara`,e,J,`ask`,o)},l(C3.turn.line),$(`Go on`,a)})}),r===`della`&&!n.met&&!n.ferry&&t(`I’ll find the crew`,`met`),r===`remy`&&n.key&&!n.mill&&t(`Return key · Take Thorn fan`,`mill`),r===`ves`&&n.lens&&!n.signal&&t(`Accept Cinder crown`,`signal`),$(`Leave`,O3)}c(o)}e4.addEventListener(`keydown`,e=>{if(!(C3||w3)||e.repeat)return;let t=[...e4.querySelectorAll(`button`)],n=t.indexOf(document.activeElement);if(e.code===`KeyE`||e.code===`Space`&&(C3?.turn||C3?.advance))e.preventDefault(),C3?.turn?.reply?C3.turn.reply():C3?.advance&&n<0?C3.advance():n>=0?t[n].click():t[0].focus();else if([`ArrowRight`,`ArrowLeft`,`ArrowUp`,`ArrowDown`].includes(e.code)){e.preventDefault();let r=[`ArrowDown`,`ArrowRight`].includes(e.code)?1:-1;t[n<0?0:(n+r+t.length)%t.length].focus()}});function A3(){return!Y&&R.area===2&&X?.up?z().sighted||!h3.some(e=>e.boss)?`Descend the spiral stair`:`Study the warden or descend the spiral stair`:!Y&&R.area===5&&!z().lit.length&&!h3.length?`Climb the west stair and release the escapement`:!Y&&R.area===4&&X.up?z().feather?`Return by either stair`:`Find the feather in the royal box`:Y||!S2(R)?j3():R.area===5?`Meet Ivo at the far end of the bridge`:R.area===4?`Play the wedding aria on stage`:R.area===3?X.up?`Follow the water to the arch`:`Climb either stair beside the waterfall`:X?.up?z().vent?`Descend to the garden`:z().records===3?`Open the north vent`:`Find Ivo’s pages · `+ +!!z().records+`/2`:R.area===1&&!z().vent?`Enter the arch or climb the spiral stairs`:`Enter the shining arch`}function j3(){if(Y)return E6()[1];let e=s4();return e.verb+` `+z().lit.length+`/`+e.goals.length+` · Shadows `+z().kills.length+`/`+e.enemies.length}var M3={home:`The low streets flooded. We built a new one on stilts.`,still:`Our streets stayed dry. Ivo is still out on the lake.`,mill:`The boat reached the reeds. Seven minutes late.`};function N3(){let e=R.crossing.ferry?d3[R.crossing.ferry]+` Return to the ferry to recall the crossing.`:`A ferry has reached the village without a soul aboard. Pip heard someone whistle from the seats.`,t=Y?r[R.ending]?.[0]??`The empty crossing`:s4().name,n=a.warning(`chronicles-journey-v1`)||(Y?M3[R.ending]??e:s4().story),i=A3();x3(`home`,Y?`Lake Vesper`:s4().title,t,n+`

`+i+`
`+L3()+` · `+c4()+`/6 silver feathers`,`mara`),$(`Resume`,O3),$(`Spells`,R3),$(`Travel`,z3),$(`Missions`,f3),$(`Relics`,u3),$(`Talk to Pip`,P3),$(`Controls`,I3),$(`Memories`,B3),$(_?`Sound on`:`Sound off`,()=>{h(),N3()}),R.ending&&$(`Ending`,()=>q3(R.ending)),$(`New journey`,()=>{x3(`reset`,`Chronicles`,`Start over?`,`This resets adventure progress on this device. Your optional memories are kept.`),$(`Cancel`,N3),$(`Start again`,()=>{O3();let e=b2();$3(6,()=>{R=e,R.introduced=!0,y3=0,ab=!1,c6(!0),N3()},{state:e})})})}function P3(){let[e,t]=E6(),[n,r]=Y?[`Where do we go next?`,e?t+`. `+(F3?`Follow the gold lights.`:`Turn on the trail in Controls for directions.`)+` Each district hides a silver feather.`:c4()<6?`Open Travel. The places without a star still hold a feather. I can show you the way once we get there.`:`We have all six feathers. Return to the bell if you want to hear my song.`]:B2[R.area],i=B.userData.court?z().windingKey?` I can keep time again.`:` I dropped my winding key under the pear tree west of the fountain.`:``,a=U2[R.bond];x3(`pip`,`Pip · Brass owl`,n,r+i+`

`+(a?`Current duty · `+a[0]:`Choose how Pip can help you.`));for(let[e,[t]]of Object.entries(U2))$(t,()=>{R.bond=e,o4(),E3(e)}).setAttribute(`aria-pressed`,String(R.bond===e));$(`Back`,N3)}var F3=a.getItem(`bells-trail`)!==`off`;function I3(){x3(`controls`,`Field guide`,n4?`Touch controls`:`Mouse and keyboard`,n4?`Move with the left stick. Tilt gently to sneak past Shades. Drag to look and pinch to zoom. Tap a shadow to cast, or hold Bolt to aim ahead.

Tap a prompt to talk or interact. Tap an enemy health bar to turn the camera towards it. Tap the compass for your journal and Relics to change spells. Use the snowflake to freeze, the heart to heal and the arrow to dodge.`:`Move with WASD. Hold C to sneak past Shades. Click once to capture. Move the mouse to look around without holding a button. Scroll to zoom. Click again to cast or hold Space to keep casting. Escape releases the mouse. Right-click to recapture. If the camera sticks, press L to switch to windowed mouse look.

E talks or interacts. J opens the journal. F freezes, R heals and Shift dodges. V inspects Mara. Press T to face the enemy on the health bar. Q cycles relics. The number keys 1, 2 and 3 equip them.`),$(F3?`Hide trail`:`Show trail`,()=>{F3=!F3,a.setItem(`bells-trail`,F3?`on`:`off`),I3()}),$(`Privacy`,()=>T((...e)=>x3(`privacy`,...e),$,I3)),$(`Resume`,O3),$(`Back`,N3)}function L3(){return R.sparks+(R.sparks===1?` spark`:` sparks`)}function R3(){let[e,t,n]=R.skills,r=(e,t)=>t(e)+(e<4?` → `+t(e+1):``),i=[`Bolt · `+r(e,e=>E2(e,!1))+` base damage. Frozen targets take 2.5×.`,`Frost · `+r(t,e=>(6.7+e*1.18).toFixed(1))+` m radius · 24 magic.`,`Heal · `+r(n,e=>36+e*11)+` health · 32 magic.`];x3(`spells`,`Spellbook · `+L3(),`Mastery`,i.join(`
`)+`

`+(R.skills.every(e=>e===4)?`All three spells have reached rank 5.`:`Spend sparks to advance one rank. Find them in chests, on missions and by defeating shadows.`)),[`Bolt`,`Frost`,`Heal`].forEach((e,t)=>{let n=R.skills[t],r=4+2*n;$(e+` `+(n+1)+(n===4?` · Max`:` → `+(n+2)+` · `+r+` sparks`),()=>{w2(R,t)&&(o4(),D6(),y(),R3())},n===4||R.sparks<r)}),$(`Back`,N3),$(`Resume`,O3)}function z3(){x3(`travel`,`Travel · Lake Vesper`,`Travel`,`✧ marks a feather you found. Enter the shining arch to open the next district.`),$(`Lake Vesper`,()=>{O3(),t6()}),v2.forEach((e,t)=>$(e.title+(R.rooms[t].feather?` ✧`:``)+(t>R.opened?` · Locked`:``),()=>{if(t<=R.opened){O3(),e6(t);return}let n=v2[R.opened],r=R.rooms[R.opened],i=A2(R,R.opened)+(S2(R,R.opened)?``:` · Shadows `+r.kills.length+`/`+n.enemies.length);x3(`locked`,`Travel · Locked`,e.title,`Finish `+v2[t-1].title+` to open this district.

Next stop · `+n.title+`
`+i),$(`Travel to `+n.title,()=>{O3(),e6(R.opened)}),$(`Back`,z3)})),$(`Back`,N3)}function B3(){let e=C(a.getItem(s));x3(`memories`,`Optional discoveries`,`The life before`,[a.warning(y2),w(e)].filter(Boolean).join(`

`)),$(`Enter memories`,()=>{location.href=`./memories.html`+(a4?`?model=tripo`:`?model=gown`)}),$(`Back`,N3)}function V3(){e3&&$6(!1),X.performance={start:performance.now(),elapsed:0,beat:-1},G.evasion=null,H.keys.clear(),H.firing=!1,G.dodge=0,P4.setScalar(0),$2(`main`).dataset.aria=``,g(),Q(xs[0],4050)}function H3(){m(),X.performance=null,delete $2(`main`).dataset.aria,Q(``),K3()}function U3(t){let n=X.performance;if(n.elapsed=Math.max(0,(t-n.start)*.001),n.elapsed>=7.56){H3();return}let r=Math.floor(n.elapsed/e);r!==n.beat&&(n.beat<2&&r>=2&&Q(xs[1],4200),n.beat=r,r<2&&(G.attack=.43),W.matches||(y4.pulse(K.position,r===3?N2:M2,3+r*1.12),y4.burst(K.position.clone().add(Wy(.78*Math.cos(r*Math.PI),.72,0)),M2,17,1.86))),K.rotation.y=Math.PI}var W3=[`court`,`garden`,`library`,`baths`,`opera`,`belfry`];function G3(e){let t=R.area,n=s4(),r=`Chapter `+(t+1);e?S3(r+` · `+n.title,n.name,n.story,t===5?`ivo`:`mara`):S3(r,n.title,n.finish,`mara`),l({file:(e?`arrive-`:`leave-`)+W3[t]})}function K3(){T2(R),o4();let e=R.area===5;if(e){L6(),X.finale={elapsed:0,choice:null,line:Ds(`ivo`,s4().finish,0,`worried`),quiet:W.matches},l(X.finale.line),q4.visible=s3.visible=!1;for(let e of v3)e.visible=!1;Q(``),e4.dataset.speaking=`ivo`,e4.setAttribute(`aria-label`,`Conversation with Ivo`),e4.querySelector(`p`).setAttribute(`aria-live`,`polite`),S3(`Ivo`,``,s4().finish),e4.dataset.chapter=`ivo`,nb(0)}else G3(!1);if(e){for(let[e,[t]]of Object.entries(r))$(t+(e===`mill`&&c4()<6?` · Needs 6 feathers`:``),()=>q3(e),e===`mill`&&c4()<6);$(`Find more feathers`,()=>{D3(),z3()})}else $(`Enter `+v2[R.area+1].title,()=>{O3(),e6(R.area+1)});$(`Return to the island`,()=>{O3(),t6(`door`+R.area)}),$(`Stay here`,O3)}function q3(e){R.ending=e,o4(),X?.finale?(m(),X.finale.choice=e,X.finale.elapsed=0,X.finale.reply=null,S3(r[e][0],``,r[e][1]),e4.dataset.chapter=e===`still`?`mara`:`ivo`,e===`home`&&f(`toll`),nb(0)):S3(`The end`,...r[e],e===`still`?`mara`:`ivo`),y(),$(`Keep exploring`,O3),$(`Journal`,()=>{D3(),N3()})}function J3(){S3(`A second chance`,`The hour turns back`,`Pip has carried you to safety. Defeated shadows and restored landmarks stay that way.`),$(`Return to the arch`,()=>{Y?t6():e6(R.area),O3()})}e4.oncancel=e=>{e.preventDefault(),G.health>0&&O3()};function Y3(e,t=1){let n=K4.models[e].clone();return n.scale.setScalar(t),n}function X3(e,t,n,r,i,a,o){let s=new Ht;s.position.set(t,a3(t,n),n),J4.add(s);let c=r?Y3(r,i):null;c&&s.add(c);let l=e===`gate`&&r===`Bell`,u=l?null:y4.ring(s,a,e===`gate`?1.42:.72,.06),d=e===`feather`?.72:1.04,f=c&&!l?y4.glow(s,a,d,1.3):null;Z.push({root:s,icon:c,ring:u,type:e,id:o,halo:f,size:d,scale:i})}var Z3=!1;function Q3(e,t=R,n=t.crossing.ferry){let r=e===6?Xh(gn,t.crossing.kills):Xh(v2[e].enemies,t.rooms[e].kills);return{level:e,ferry:n,ending:t.ending,survivors:r,checkpoint:t.crossing.checkpoint}}function $3(e,t,{ferry:n,person:r,state:i}={}){if(Z3)return;let a=r?K4.preparePerson(r):K4.prepare(Q3(e,i,n));if(!a)return t();let o=!0;Z3=!0,$2(`main`).inert=!0,H.keys.clear(),H.firing=!1;let s=$2(`#loading`),c=v2[e]?.title??`Lake Vesper`,l=setTimeout(()=>{s.textContent=r?`Meeting `+r+`…`:`Entering `+c+`…`,s.hidden=!1},220),u=setTimeout(f,3e4);function d(){o=!1,clearTimeout(u),clearTimeout(l),Z3=!1,$2(`main`).inert=!1,s.hidden=!0,Y4=performance.now()}function f(){d(),Q(r?`Could not reach `+r+`. Try again.`:`Could not reach `+c+`. Try travelling again.`,4800)}a.then(()=>{o&&(d(),t())},()=>{o&&f()})}function e6(e,t){e<0||e>R.opened||e>=v2.length||$3(e,()=>{t&&(R.crossing.checkpoint=t),R.area=e,c6(!1)})}function t6(e){$3(6,()=>{e&&(R.crossing.checkpoint=e),c6(!0)})}var[n6,r6]=Zn(`lens`);function i6([e,t,n=0],r,i,a){let o=Y3(n?`Warden`:`Shade`,n?1.12+.18*n:.63),s=n?130+n*54:42+6*a+(i?14:0),c=Wy(e,a3(e,t),t);o.rotation.order=`YXZ`,o.position.copy(c),J4.add(o);let l=!n&&r%3==1,u=Pt(o,n?`Warden`:`Shade`,a===5,l),d=y4.glow(o,N2,.72,n?1.71:1.24);d.position.z=-.32;let f=y4.ring(J4,P2,1.3);f.visible=!1,l&&(o.scale.multiplyScalar(.87),d.material=d.material.clone(),d.material.color.setHex(0xff6a37),d.userData.dyed=!0);let p=a===2&&n?cf(q.group,J4,K4.tex.flax,y4,n4):null,m=i&&n===2?z2(J4,f,y4):null;h3.push({model:o,motion:u,book:p,ward:m,detail:n?null:Pe(o),watch:i&&!n?ja(r):null,push:Wy(),roll:0,hitAge:1,skin:nt(o,l),id:r,hp:s,max:s,boss:n,base:c,core:d,warning:f,diver:l,dive:0,ice:0,attack:1.26+r%4*.41,charge:0})}async function a6(e){e.loading=!0;try{await K4.prepareWarden()}catch{e.loading=!1,e.retryAt=J+(e.retryAt?4:1.2);return}if(e===m3){for(let t of e.ids)i6(gn[t],t,!0,0);h3.sort((e,t)=>e.id-t.id),m3=null}}var o6=Math.max(..._n.map(e=>e.range))+1;function s6(e,t,n){let r=1/0;for(let t of m3.ids){let[n,i]=gn[t];r=Math.min(r,Math.hypot(e.x-n,e.z-i))}r>o6+22||(!m3.loading&&J>=m3.retryAt&&a6(m3),r>=o6||(e.x=t,e.z=n,J>=m3.noticeAt&&(m3.noticeAt=J+4,Q(`The northern ridge is still loading…`,3400))))}function c6(e){E4(),u(),U=null,Y=R.crossing.outside=e;let t=Y?0:R.area,n=R.crossing;c(Y?6:t),i3=t===3?tf():null,X=t===1?Fc(Wc):t===2?Lf(z()):t===3?Qd():t===4?Cc():t===5?{watch:!0}:null,o4();let r;if(q){for(let e of Z)e.passage?.dispose();J4.traverse(e=>{e.userData.dyed&&e.material.dispose()}),q.water.dispose(),r=o2(q.group),J4.removeFromParent()}if(K4.activate(Y?6:t),q=s2(B,K4,Y?6:t,n4,R.ending),tn(B,q.group,n4),r?.(B),q4.getObjectByName(`FeastKey`).visible=!!R.rooms[0].windingKey,J4=new Ht,B.add(J4),D4=null,h3=[],Z=[],g3=[],X4=Z4=null,Wo.reset(),R4.reset(),G.waterline.set(0,0),U4&&(U4.reset(),W4.reset()),z4.reset(),z4.chart?.(R.rooms,J),K.position.set(0,.028,15.2),K.rotation.y=0,H.yaw=0,H.pitch=e?.071:t===0?.051:t===1?-.039:t===2?-.092:.115,H.zoom=1,e3=t3=!1,H.inspect=H.aiming=H.firing=!1,H.aimX=H.aimY=0,r3=0,t===3&&(K.position.set(Zd[0],.016,Zd[1]),H.yaw=.169,H.pitch=-.068),t===4&&(K.position.set($s[0],.016,$s[1]),H.yaw=-.031,H.pitch=-.089,X.listener=K.position),t===5&&(K.position.set(Ls[0],Ws(...Ls)+.016,Ls[1]),H.yaw=-.032,H.pitch=-.065),t===2&&X.up&&(K.position.set(0,Df+.016,18.67),H.pitch=-.024),e){let[e,t]=n.checkpoint?Zn(n.checkpoint,n.ferry):[0,35],r=n.checkpoint===`boat`?e-2:e,i=n.checkpoint===`post`?t-1.93:n.checkpoint&&n.checkpoint!==`boat`?t+1.93:t;K.position.set(r,Yn(r,i)+.016,i),n.checkpoint===`boat`&&(H.yaw=K.rotation.y=-Math.PI/2),n.checkpoint===`post`&&(H.yaw=K.rotation.y=Math.PI)}N4.length=O4=k4=A4=j4=M4=0,y4.clear(),L6(),P4.setScalar(0),F4.intensity=0,Object.assign(G,{evasion:null,hitAge:1,recoil:0,kneel:0,down:0,side:0,health:100,mana:100,attack:0,dodge:0,invulnerable:1,run:0,stride:0,step:0,grade:null});for(let e in w4)w4[e]=0;B.userData.court=t===0&&!e,B.userData.court&&(q.waiting=!0,q.releasedAt=z().lit.length?J-12:1/0),B.userData.canopy=t===1,B.userData.archive=t===2,B.userData.baths=t===3,B.userData.opera=t===4,B.userData.belfry=t===5,B.fog=new E([9878225,7185815,0x9c937d,0xaa9e8c,6574150,6849940][t],[.0061,.009,.0072,.0089,.0101,.0084][t]),B.userData.court&&(B.fog.density=.0045),B.environmentIntensity=[.406,.56,.57,.393,.508,.335][t],h4.color.set([0xffe7be,0xfff6df,0xffdea6,0xfff0d7,0xffedcd,9682431][t]),h4.position.fromArray([[16,24,-19],[-8,24,-12],[6.1,17.4,-32],[6.7,34,-7.2],[-2.18,28,2.47],[6,9,-35]][t]),h4.intensity=[8.91,8.85,10.6,13.43,14.2,3.95][t],_4.intensity=[.25,.19,.62,.355,.39,.32][t],g4.intensity=[.57,.54,.64,.546,.533,.71][t],g4.groundColor.set(t>=4?7491954:0xb39c77),h4.target.position.set(0,0,0),e&&(bl(h4,K.position),h4.intensity=6.78,h4.color.set(0xffe6bd),g4.intensity=.91,B.fog.density=.0073,B.environmentIntensity=.54),V4(e?1.02:[1.32,1.19,1.14,1.66,1.52,.6][t],h4),t===5&&(q.update.play=f),(t===1||t===3)&&q.update(J,n,z().lit,!0,z().vent);let i=s4(),a=Y?gn:i.enemies;if(m3=null,a.forEach((r,i)=>{(e?n:z()).kills.includes(i)||(e&&r[2]&&!K4.models.Warden?(m3??={ids:[],retryAt:0,noticeAt:0},m3.ids.push(i)):i6(r,i,e,t))}),e){q.update.stilled=R.ending===`still`,q.update.stilled&&(q.update.paper=ca(q.group,K4.models.Vigil)),q.update.play=f,q.update(J,n),d6(),D6(),Q(n.met||n.key||n.letter||n.lens?E6()[1]:`Three whistles. An empty boat. Della is waiting by the bell.`,4400);return}if(i.goals.forEach(([e,n],r)=>{let i=z().lit.includes(r);t===2?(X3(i?`ledger`:`lit`,e,n,null,.85,M2,r),i&&g6(Z.at(-1))):i||X3(`lit`,e,n,[null,`Globe`,null,null,`Music note`,`Bell`][t],.85,M2,r)}),t===0&&!z().windingKey){X3(`windingKey`,-12.31,-1.7,null,1,M2);let e=Z.at(-1);e.label=`Wind Pip’s clock`,e.icon=K4.models.Feast.getObjectByName(`FeastKey`).clone(),e.icon.scale.setScalar(2.44),e.icon.rotation.order=`YXZ`,e.icon.rotation.x=-Math.PI*.5,e.root.add(e.icon),y4.glow(e.root,M2,.56,1.42)}if(t===3)for(let e of Z)e.label=`Cast Frost at the `+[`east`,`west`,`north`][e.id]+` spring`,y4.glow(e.root,N2,.72,.76);let o=t%2?-1:1;if(t===4){for(let e of Z)e.label=`Listen to the `+mc[e.id];for(let e of[0,1])X3(`gondola`,...uc[e],null,.71,N2,e),Z.at(-1).label=e?`Sail to the entrance`:`Sail to the stage`;z().treasure||X3(`treasure`,-10.43,15.31,`Crown`,.79,M2),z().feather||(X3(`feather`,...oc,`Silver feather`,.87,N2),Z.at(-1).upper=!0,Z.at(-1).root.position.y=ec),z().feather&&b6(),h3.length||S6(),x6()}if(t===5){for(let e of Z)e.label=`Release the escapement`;z().feather||X3(`feather`,...Bs,`Silver feather`,.87,N2),z().treasure||X3(`treasure`,...Vs,`Crown`,.79,M2)}t<4&&!z().feather&&X3(`feather`,...[[13,-10],[-13,16],Ef,[-15.99,9]][t],`Silver feather`,.87,N2),t<4&&!z().treasure&&X3(`treasure`,t===3?10:-o*12,[6,-7,-13,16,-5,9][t],`Crown`,.79,M2),S2(R)?T6():t===2&&_6(),D6(),S2(R)||z().lit.length===i.goals.length?Q(``):Q(t===2&&X.up?`Pip · The telescope is on your left. The stairs are on your right.`:i.name+` · `+i.verb,3700),$4&&!R.seen.includes(t)&&(R.seen.push(t),o4(),G3(!0),$(`Explore`,O3),$(`Talk to Pip`,()=>{m(),P3()}))}function l6(e){if(e.icon||!Z.includes(e))return;let{root:t,id:n}=e,r=R.crossing,i=e.icon=Kh(K4,n);n===`ves`&&(i.userData.signal(r),i.userData.constellation(R.rooms)),n===`della`&&i.userData.holdCoat(!r.ferry||r.ferry===`voice`),t.add(i),y4.glow(t,M2,.44,2.24)}async function u6(e,t=2){if(!e.icon&&Z.includes(e)){e.requested=!0;try{await K4.preparePerson(e.model)}catch{t&&setTimeout(()=>u6(e,t-1),t===2?1200:4e3);return}l6(e)}}function d6(){let e=R.crossing;for(let[t,n,r,i]of mn){if([`key`,`lens`,`letter`].includes(t)&&e[t])continue;let[a,o]=t===`remy`?Zn(t,e.ferry):[n,r];if([`della`,`remy`,`ves`].includes(t)){let e=new Ht;e.position.set(a,Yn(a,o),o),J4.add(e);let n=Gh(t),r={root:e,model:n,id:t,type:`person`,label:i};Z.push(r),K4.models[n]&&l6(r)}else{X3(`lead`,a,o,null,1,M2,t);let n=t===`boat`&&e.ferry;(n||[`key`,`lens`,`letter`,`post`].includes(t))&&(Z.at(-1).ring.visible=!1),Z.at(-1).label=n?`Recall the crossing`:i}}if(q.update.visit){let{x:e,z:t,icon:n}=q.update.visit,r=new Ht;r.position.set(e,a3(e,t-1.6),t-1.6),J4.add(r),Z.push({root:r,icon:n,id:`ivo`,type:`person`,label:`Talk to Ivo`})}q.update.paper&&(X3(`lead`,...ra,null,1,M2,`paper`),Z.at(-1).ring.visible=!1,Z.at(-1).label=e.paper?`Read the place card`:`Launch the paper ferry`),X3(`lead`,...kr,null,1,M2,`tideglass`),Z.at(-1).ring.visible=!1,X3(`lead`,...fa,null,1,M2,`spyglass`),Z.at(-1).ring.visible=!1,X3(`lead`,...ba,null,1,M2,`meridian`),Z.at(-1).ring.visible=!1,X3(`lead`,...ka,null,1,M2,`gleaners`),Z.at(-1).ring.visible=!1,Z.at(-1).label=`Ring the orchard bell`,X3(`lead`,ai,oi,null,1,M2,`register`),Z.at(-1).ring.visible=!1,X3(`lead`,...qr,null,1,M2,`swallows`);let t=Z.at(-1);if(t.ring.visible=!1,t.label=`Ring the swallow clock`,hn.forEach(([e,t],n)=>{X3(`door`,e,t,`Clock`,.84,n<=R.opened?N2:M2,n),Z.at(-1).label=v2[n].title}),e.ferry&&e.ferry!==`voice`){let e=new Ht,t=Kh(K4,`sister`);e.position.set(1,Yn(1,29),29),e.add(t),J4.add(e),Z.push({root:e,icon:t,id:`sister`,type:`person`,label:`Talk to Linn`})}}function f6(e,t=!1){L6(),G.evasion=null,G.attack=G.dodge=H.x=H.z=0,t&&q.update.lake.recall(),U=Zl(J,H,Rl(e,Z,S)),U.replay=t,O3()}function p6(e){e===`voice`&&l({file:`ivo-clock`}),e===`both`&&l({file:`ivo-harmony`})}function m6(e=!1){let t=R.crossing.ferry;S3(`The empty crossing`,`The far bank`,Tn[t]+(e?``:`

Six sparks gained.`),t===`voice`?`ivo`:null),p6(t),$(`Keep exploring`,O3)}function h6(e){let t=R.crossing,n=e.id;if(e.type===`person`&&!e.icon)return $3(6,()=>{l6(e),e.icon&&Z.includes(e)&&h6(e)},{person:e.model});if(n===`boat`&&q.update.mask.viewing){q.update.mask.use(J)?(Ms(R)&&(o4(),D6()),f(`ferry`,.08,.54)):Q(t.letter?`Pip · The well where we found Linn’s letter!`:`Pip · A well. Della might know who wore this.`,4200);return}if(n===`paper`){let e=t.paper,n=Ds(`mara`,Cs,J,`warm`),r=q.update.paper.release(J,H,e,K,n);e||(t.paper=!0,o4(),D6(),f(`paper`,0,.66)),!W.matches&&!e3&&r3<.14&&(U=r),l(n),U===r?(clearTimeout(Q4),$2(`#say`).textContent=`Mara · `+bs[0]):Q(`Mara · `+n.caption,6900);return}if(n===`spyglass`||n===`tideglass`){if(r3>=.14)return Q(`Pip · Let’s get clear of them first.`);e3&&$6(!1),f(`weight`,.08,.46),U=(n===`spyglass`?ya:Br)(J,H,W.matches),Q(``);return}if(n===`meridian`){let e=q.update.meridian;if(e.turning)return;Ta(R)&&(o4(),D6(),y()),q.update.note=b,e.turn(J),f(`weight`,.08,.56),!W.matches&&!e3&&r3<.14?(U=Da(J,H,t,q.update.tower.call),Q(``)):Q(wa(t,q.update.stilled)[1],3800);return}if(n===`founders`){let e=q.update.founders;if(!e.ring(J))return;f(`guildBell`,I6(e.point),.79);let[n,r]=Zn(`letter`),i=Wy(n,Yn(n,r),r);f(`wellReply`,I6(i),.77),!t.letter&&!W.matches&&!e3&&H.zoom>=.62&&r3<.14&&(U=pn(J,H,e.point,i)),Q(``);return}if(n===`gleaners`)return z6();if(n===`register`){e3&&$6(!1);let e=q.update.inn.book.use(J,H,W.matches);e===2&&ci(R)&&(o4(),D6()),f(e===2?`seal`:`paper`,-.08,.68),Q(e||t.witness?``:`Pip · Let’s ask Della about room thirteen.`,3200);return}if(n===`swallows`){let e=q.update.swallowClock;if(!e.wind(J,t.delivered,b))return;t.swallows=!0,o4(),f(`weight`,-.22,.48),!W.matches&&!e3&&H.zoom>=.62&&r3<.14&&(U=Qr(J,H,e.height)),Q(``);return}if(e.type===`door`){if(n>R.opened){Q(`The way is sealed. Complete `+v2[R.opened].title+` first.`);return}e6(n,`door`+n);return}[`remy`,`della`,`ves`,`boat`,`post`].includes(n)&&(t.checkpoint=n),o4();let r=(r,i)=>$(r,()=>{if(Cn(R,i)){if([`key`,`lens`,`letter`].includes(n)){if(e.root.removeFromParent(),Z.splice(Z.indexOf(e),1),Z4=null,n===`lens`){Z.find(e=>e.id===`ves`).icon?.userData.signal(t);let e=h3.find(e=>e.id===5);e&&(e.attack=.35),f(`omen`,0,.52)}else f(n===`letter`?`windlass`:`key`,I6(e.root.position)),!W.matches&&!e3&&(E4(),T4=fd(K,q,n))}i===`signal`&&(e.icon.userData.signal(t),!W.matches&&r3<.14&&(G.spell=gg(t.weapon))),o4(),D6(),[`key`,`lens`,`letter`,`post`].includes(n)||y()}if(O3(),i===`delivered`){let e=()=>{f(`latch`,.04,.59),l({file:`song-part`,start:J,duration:2.4}),b(3,2.13),Q(`Della · `+Xu,3100)};f(`paper`,.11,.84),W.matches||e3||r3>.14?e():(E4(),T4=ed(K,q,H,e),U=T4.view,Q(``))}else Q([`mill`,`signal`].includes(i)?`Equipped · `+_n[t.weapon].name:E6()[1],3900)});if(e.type===`person`)return k3(e,r);let[i,a,o]=En(t,n);n===`boat`&&t.ferry?S3(`The empty crossing`,`The far bank`,o,t.ferry===`voice`?`ivo`:null):S3(i,a,o),n===`boat`&&p6(t.ferry),n===`post`&&t.delivered&&b(3),[`key`,`lens`,`letter`].includes(n)&&!t[n]&&r({key:`Take the mill key`,lens:`Light the signal`,letter:`Keep the letter`}[n],n),n===`post`&&t.letter&&!t.delivered&&r(`Post the letter`,`delivered`),n===`boat`&&$(`Inspect the gold mask`,()=>{e3&&$6(!1),O3(),Q(``),E4(),L6(),G.evasion=null,G.dodge=G.attack=0,H.x=H.z=0,q.update.mask.examine(H),f(`paper`,.14,.36)});let s=!W.matches&&!e3&&H.zoom>=.62;if(n===`boat`&&t.ferry&&s&&$(`Relive the crossing`,()=>f6(t.ferry,!0)),n===`boat`&&!t.ferry&&t.mill&&t.signal)for(let[e,n]of[[`voice`,`Call Ivo · Flood the mill`],[`sluice`,`Save the mill · Lose the voice`],[`both`,`Sing with Della`]])(e!==`both`||t.delivered)&&$(n,()=>{O3(),$3(6,()=>c(e),{ferry:e})});$(`Leave`,O3);function c(e){if(wn(R,e)){o4(),f(`omen`),Q(``);for(let e of Z)e.root.traverse(e=>{e.userData.dyed&&e.material.dispose()}),e.root.removeFromParent();if(Z=[],Z4=null,d6(),D6(),!s)return m6();f6(e)}}}function g6(e){e.type=`ledger`,e.label=`Read the ledger again`,e.ring.visible=!1}function _6(){if(Z.some(e=>e.type===`stairs`)||(X3(`stairs`,...Af,null,1,M2,0),Object.assign(Z.at(-1),{upper:!0,label:`Descend to the library`}),Z.at(-1).root.position.y=Df,!z().sighted&&h3.some(e=>e.boss)&&(X3(`scope`,...kf,null,1,N2,0),Object.assign(Z.at(-1),{upper:!0,label:`Study the warden`}),Z.at(-1).root.position.y=Df)),S2(R)&&!Z.some(e=>e.type===`stairs`&&!e.upper)){let e=Z.find(e=>e.type===`scope`);e&&(e.root.removeFromParent(),Z.splice(Z.indexOf(e),1)),X3(`stairs`,...jf,null,1,M2,0),Z.at(-1).label=`Climb to the reading balcony`}for(let e of Z)e.root.visible=!!e.upper===X.up}function v6(){if(!X||R.area!==1)return;function e(e,t,n,r,i,a){X3(e,t[0],t.at(-1),a,.52,M2,i);let o=Z.at(-1);o.root.position.y=n?Ec:0,o.root.visible=n===X.up,Object.assign(o,{label:r,upper:n})}for(let t=0;t<2;t++){e(`stairs`,Mc(t,-1),!1,`Climb the spiral stair`,t),e(`stairs`,Mc(t,2),!0,`Descend to the garden`,t);let n=!!(z().records&1<<t);e(n?`reread`:`leaf`,kc[t].slice(0,2),!0,n?`Read again`:kc[t][2],t),Z.at(-1).ring.visible=!n}for(let e of rl){let t=new Ht;t.position.set(e.x,0,e.z),J4.add(t),Z.push({root:t,type:`snowdrops`,bench:e,label:`Examine the snowdrops`})}z().vent||e(`vent`,Ac,!0,`Open the north vent`,0)}function y6(e){if(e.type===`stairs`)e3&&$6(!1),X.reveal=null,X.enter(e.id,K.position),Z4=null;else{if(e.type===`scope`)z().sighted=!0,W.matches||(X.reveal=J),Q(`A crack under his antlers. Your first hit will break the seal.`,5200);else if(e.type===`vent`){if(z().records!==3){Q(`Two pages from Ivo’s log are missing. Search the east and west galleries.`);return}z().vent=!0,X.study=null,W.matches||(X.reveal=J,X.look=[H.yaw,H.pitch,H.zoom]),q.update.play=f,q.update(J,R.crossing,z().lit,W.matches,!0),R.sparks+=3,Q(`Forty summers drift down through the glass. · +3 sparks`,5400)}else{let t=Rf[e.id];z().records=(z().records||0)|1<<e.id,e.type=`reread`,e.label=`Read again`,e.ring.visible=!1,f(`paper`,0,.58);let n={...t,start:J};l(n),e3||(X.study={page:e.id,line:n},X.look=[H.yaw,H.pitch,H.zoom],X.reveal=J),e3?Q(`Ivo · `+kc[e.id][3],1e3*t.duration+650):Q(``),D6(),o4();return}e.type!==`vent`&&y(),y4.burst(e.root.position.clone().add(Wy(0,1,0)),M2,36,3),e.root.removeFromParent(),Z.splice(Z.indexOf(e),1),Z4=null,D6(),o4()}}function b6(){let e=new Ht;e.position.set(ac[0],ec,ac[1]),J4.add(e),Z.push({root:e,type:`score`,upper:!0,label:`Read the score`})}function x6(){for(let e of Z)e.root.visible=!!e.upper===X.up&&(e.type!==`gondola`||e.id===X.berth)}function S6(){if(!Z.some(e=>e.type===`stairs`)){for(let e of[0,1])for(let t of[!1,!0]){let[n,r,i]=hc(e,t);X3(`stairs`,n,i,null,1,M2,e);let a=Z.at(-1);a.root.position.y=r,Object.assign(a,{upper:t,label:t?`Return to the orchestra`:`Climb to the royal box`})}x6()}}function C6(){for(let e of[0,1])for(let t of[!1,!0]){let[n,r,i]=Xd(e,t);X3(`stairs`,n,i,null,1,M2,e);let a=Z.at(-1);a.root.position.y=r,Object.assign(a,{upper:t,label:t?`Return to the baths`:`Climb to the aqueduct`})}for(let e of Z)e.root.visible=!!e.upper===X.up}function w6(e,t){f(`passage`,I6(e),t<2?.49:.87,t)}function T6(e){if(Z.some(e=>e.type===`gate`))return;if(R.area===4){X3(`gate`,0,-11.67,null,1,M2),Z.at(-1).label=`Play the wedding aria`,S6();return}if(R.area===5){X3(`gate`,...zs,null,1,M2),Z.at(-1).label=`Listen to Ivo`;return}X3(`gate`,0,R.area===2?-24.13:-18,`Bell`,1,N2);let t=Z.at(-1);t.passage=iu(t,R.area,K4,W,e),R.area===3?(t.root.position.set(0,Pd,-20.11),t.upper=!0,C6()):R.area===2?_6():v6()}function E6(){if(R.crossing.tracking)return Sn(R.crossing);let e=gs(R);return e?.[0]?e:!R.crossing.ferry||!R.crossing.delivered?Sn(R.crossing):O2(R)}function D6(){$2(`#objective strong`).textContent=Y?`Lake Vesper`:s4().title,$2(`#objective span`).textContent=A3(),$2(`#rank`).textContent=`Mara · `+L3()}function O6(e,t){C2(R,e,t)&&(e===`feather`&&z4.chart?.(R.rooms,J,W.matches?-1:R.area),o4(),D6(),e!==`windingKey`&&(R.area===4&&z().kills.length===s4().enemies.length&&S6(),S2(R)&&R.area===4?(T6(),Q(`Pip · The aria is whole. Take your place in the circle on stage.`)):(R.area===5&&!h3.length&&!z().lit.length&&e===`kills`&&Q(`Pip · Follow the candles up the west stair. The catch is under the bell.`,5100),S2(R)&&R.area===5?(T6(),Q(`Pip · Look beyond the bell. His boat is moving again.`,4500)):!S2(R)||e!==`lit`&&e!==`kills`||(T6(w6),R.area===0?(Q(`Ivo · “Mara? Can you hear me?”    ·    Follow the lights to the lake arch.`,4400),l({file:`ivo-water`,start:J,duration:2.52})):Q(R.area===3?`Pip · The water has turned! Follow it up either staircase.`:`The crossing is open. Follow the gold lights.`)))))}var k6=e=>Math.hypot(e.position.x-K.position.x,e.position.z-K.position.z);function A6(e,t){return e.reduce((e,n)=>!e||k6(t(n))<k6(t(e))?n:e,null)}function j6(e,t=!1){l({...e,start:J}),Q(e.caption+(t?` · +1 spark`:``),e.duration*1e3+650)}function M6(e,t=!1){if(!e)return;if(Y)return h6(e);if(e.type===`score`){e3&&$6(!1);let e={...sc,start:J};X.study={score:!0,line:e},X.look=[H.yaw,H.pitch,H.zoom],X.reveal=J,Q(``),f(`paper`,0,.46),l(e);return}if(e.type===`snowdrops`){let t=nl(z());!e3&&!W.matches&&(X.study={...e.bench,memory:t},X.look=[H.yaw,H.pitch,H.zoom],X.reveal=J),j6(t),f(`chime`,0,.52);return}if(e.type===`gondola`){e3&&$6(!1),X.watch=!1,X.sail(K.position),G.evasion=null,G.dodge=0,P4.setScalar(0);for(let e of h3)P6(e),e.attack=Math.max(e.attack,1.3);f(`gondola`),Z4=null;return}if(e.type===`gate`){R.area===4?V3():K3();return}if(X&&(e.type===`stairs`||e.upper&&e.type!==`feather`))return y6(e);if(e.type===`lit`&&R.area===3&&!t){Q(`Cast Frost beside this spring.`);return}if(e.type===`lit`&&[2,5].includes(R.area)&&h3.some(e=>e.boss)){Q(`The antlered warden guards this seal.`);return}if(B.userData.archive&&(e.type===`lit`||e.type===`ledger`)){e3&&$6(!1);let t=e.type===`lit`&&!W.matches;e.type===`lit`&&(g6(e),O6(`lit`,e.id)),Q(``),f(`paper`,0,.63),X.study={ledger:!0,first:t,still:W.matches},X.look=[H.yaw,H.pitch,H.zoom],X.reveal=J;return}B.userData.court&&e.type===`lit`&&(q.releasedAt=J,y4.pulse(Wy(0,.51,0),N2,2.31));let n=e.type===`lit`&&R.area===3;if(y4.burst(e.icon?e.icon.getWorldPosition(Wy()):e.root.position.clone().add(Wy(0,.71,0)),n?N2:M2,34,4),e.type===`windingKey`){q4.getObjectByName(`FeastKey`).visible=!0,y(),y4.burst(q4.position,M2,22,1.45),y3=0,Q(`Pip · “Forty years late. And now I can tell you to the second.”  +2 sparks`,4900),e.root.removeFromParent(),Z.splice(Z.indexOf(e),1),O6(`windingKey`),Z4=null;return}if(B.userData.canopy&&e.type===`lit`){e.root.removeFromParent(),Z.splice(Z.indexOf(e),1),O6(`lit`,e.id),S2(R)||y();let t=tl[e.id];j6(t,!0),e3||W.matches||h3.length||(X.study={flower:e.id,memory:t},X.look=[H.yaw,H.pitch,H.zoom],X.reveal=J),Z4=null;return}let r=R.area===4&&e.type===`lit`;R.area===5&&e.type===`lit`?f(`release`):r?(X.solo={id:e.id,start:performance.now()},g(e.id)):(e.type!==`lit`||h3.length||z().lit.length+1<s4().goals.length)&&y(),Q({lit:r?[`The cello recalls his footsteps.`,`The harp recalls the rain on the windows.`,`The piano remembers your answer.`][e.id]+` · +1 spark`:n?[`Water pours into the east flume.`,`The west channel is running again.`,`The centre flume sings.`][e.id]+` · +1 spark`:`A memory returns · +1 spark`,treasure:`The lost crown · +3 sparks`,feather:`Silver feather · `+(c4()+1)+` / 6`}[e.type]),e.root.removeFromParent(),Z.splice(Z.indexOf(e),1),O6(e.type,e.id),e.type===`feather`&&R.area===4&&b6(),Z4=null}function N6(e,t){if(G.health<=0||G.invulnerable>0||G.dodge>0)return;G.health=Math.max(0,G.health-e),G.invulnerable=.61,e3&&$6(!1),P4.copy(t).setY(0).normalize().multiplyScalar(e>16?6.6:4.7),G.hitAge=0,G.side=r4((P4.x*Math.cos(K.rotation.y)-P4.z*Math.sin(K.rotation.y))*.2,-1,1),F4.position.copy(K.position).add(Wy(0,1.21,0)).addScaledVector(P4,-.054);let n=F4.position.clone().lerp(V.position,.16);y4.impact(n,V,0xff5929,W.matches?.36:.78),O4=G.health===0?.098:.058,F4.color.setHex(0xff5033),F4.intensity=9,y4.burst(F4.position,0xff653b,26,3.8),f(`hurt`),G.health<24&&R.bond===`guard`&&J>=y3&&(y3=J+38,G.health+=27,G.invulnerable=1.5,y4.pulse(U6(),N2,3),Q(`Pip restored 27 health.`),y()),G.health===0&&(G.run=G.attack=0,L6(),$2(`#use`).hidden=!0,$2(`#foe`).hidden=!0,Q(``),H.suspend(),H.keys.clear(),f(`fall`),s3.visible=!1)}function P6(e){e.dive&&f(`fold`,0,1,e.id),e.charge=e.dive=0,e.warning.visible=!1}function F6(e,t,n=_m(e),r=e.model.position.clone().sub(K.position)){if(!h3.includes(e))return;!Y&&R.area===2&&e.boss&&z().sighted&&!z().shattered&&(t+=42,z().shattered=!0,o4(),y4.pulse(n,N2,2.2),f(`shatter`,I6(e.model.position),.86),Q(`The warden’s seal shatters.`)),e.book?.active&&(e.ice>0?(e.book.cancel(),e.ice=3.1,y4.burst(n,N2,36,4.7),Q(`Frost caught the pages. The warden is exposed.`)):t=Math.max(1,Math.round(t*.16))),e.hp-=t,e.book&&e.hp>0&&e.ice<=0&&e.book.begin()&&(e.charge=0,e.warning.visible=!1,f(`warden`,I6(e.model.position),.95),Q(`Move out of the violet seals or cast Frost near the warden.`,3200)),f(e.ice||e.hp<=0?`shatter`:`impact`,I6(e.model.position),.82),e.awake=!0,e.disturbed=!0,e.hitAge=0,e.roll=Ut(e.model,n,r),e.push.copy(r).setY(0).normalize().multiplyScalar((e.boss?1.15:4.4)*(e.hp<=0?1.52:1));let i=e.skin.ignite(n,_m(e),e.ice>0),a=e.hp<=0||t>=35;O4=Math.max(O4,a?.092:.038),y4.impact(i,V,e.ice?N2:0xffae33,(a?1.24:.84)*(W.matches?.54:1)),y4.burst(i,e.ice?N2:M2,e.hp<=0?11:6,3.8),e.hp>0||(e.book?.cancel(),e.ward?.cancel(),P6(e),e.warning.removeFromParent(),h3.splice(h3.indexOf(e),1),e.age=0,e.speed=e.boss?.35:1.75,N4.push(e),Y?(R.crossing.kills.push(e.id),R.sparks+=2,o4(),D6()):O6(`kills`,e.id),G.mana=Math.min(100,G.mana+12),X4===e&&(X4=null))}function I6(e){let t=e.clone().sub(K.position);return(t.x*Math.cos(H.yaw)-t.z*Math.sin(H.yaw))/Math.max(.5,t.length())}function L6(){G.spell?.point&&G.spell.age<.086&&(G.mana=Math.min(100,G.mana+_n[G.spell.kind].cost),w4.bolt=0),G.spell=null,x4.clear(),b4.intensity=0}function R6(e,t,n=!1,r=0,i=0,a=0,o=null){let s=_n[i],c=y4.glow(J4,n?P2:s.color,n?1.28:i===2?.86:i===1?.26:.48,0);c.position.copy(e);let l=n?5.8+r:s.speed,u={p:c,kind:i,hostile:n,boss:r,speed:l,vel:t.clone().sub(e).normalize().applyAxisAngle(Wy(0,1,0),a).multiplyScalar(l),firstStep:o,life:n?3.5:s.range/l};g3.push(u),n||x4.trace(u)}function z6(){let e=q.update.chime;if(e.ring(J)){f(`orchardBell`,I6(e.point),.91),R.crossing.key||Q(`Pip · Now! Take the path up to the old roots.`,2400),y4.pulse(e.point,M2,1.56),y4.burst(e.point,M2,15,2.1);for(let t of h3)t.watch&&Na(t.watch,t.model.position,e.point,21,!0)}}function B6(e,t){if(Y)for(let n of h3)n.watch&&!n.ice&&!n.charge&&!n.dive&&Na(n.watch,n.model.position,e,t)}function V6(e,t){q.water.splash(e,J,t)&&f(`plunge`,I6(e),t*.71)}function H6(e){B6(e,18),y4.burst(e,_n[2].color,39,7),y4.pulse(e,_n[2].color,3.8),f(`impact`,I6(e));for(let t of[...h3]){let n=e.distanceTo(_m(t));n<=4.2&&(F6(t,E2(R.skills[0],t.ice>0)*_n[2].power*(1-.15*n)),t.ice=0)}}function U6(){let e=K.position;return B.userData.canopy&&e.y<-.024?Wy(e.x,-.009,e.z):B.userData.court&&Ad(e.x,e.z)?Wy(e.x,kd.height+.015,e.z):B.userData.belfry&&e.y<0?Wy(e.x,.025,e.z):B.userData.baths&&e.y<-.1?Wy(e.x,-.094,e.z):e}function W6(e){if(!(!$4||Z3||e4.open||G.health<=0)){if(e===`face`)!X4||e3||U||T4||X?.moving||X?.performance||X?.reveal!=null||(D4={enemy:X4,step:Sm(H,X4,W.matches)});else{if((e===`bolt`||e===`journal`)&&(D4=null),Y&&e!==`use`&&q.update.mask.viewing&&(q.update.mask.close(),tb()),Y&&e!==`use`&&q.update.inn.book.close(),T4?.posting&&e===`journal`)return N3();if(T4?.posting&&E4(),U?.paper&&m(),U){let t=U.spyglass&&e===`use`;if(t&&U.tide&&U.zoom&&Q(Vr(R.crossing),4600),U=null,tb(),t)return}if(X?.performance)(e===`use`||e===`journal`)&&(u(),H3());else{if(e===`journal`)return N3();if(X?.reveal!=null){if(X.reveal=null,X.study?.ledger){if(X.study=null,e===`use`&&Z4?.type===`ledger`)return}else if(X.study?.line){if(m(),Q(``),X.study=null,e===`use`&&(Z4?.type===`reread`||Z4?.type===`score`))return}else if(X.study?.memory&&(m(),Q(``),X.study=null,e===`use`&&Z4?.type===`snowdrops`))return}if(!X?.moving){if(e===`use`&&B.userData.baths&&Z4?.type===`lit`&&(e=`frost`),e===`use`)return M6(Z4);if(!Y&&R.area===2&&X?.up&&[`bolt`,`frost`].includes(e))return Q(`Descend the stairs to cast into the hall.`);if(e.startsWith(`gear`))return c3(+e.slice(-1));if(e===`cycle`){let e=R.crossing.weapon;do e=(e+1)%_n.length;while(!bn(R.crossing,e));return c3(e)}if(!(w4[e]>0)){if(e===`bolt`){let e=R.crossing.weapon,t=_n[e];if(G.mana<t.cost)return;e3&&($6(!1),tb()),w4.bolt=C4.bolt=t.delay,G.mana-=t.cost,G.attack=.425,tb();let{point:n}=o3();K.rotation.y=Math.atan2(K.position.x-n.x,K.position.z-n.z),G.spell=_g(e,n),f(e)}else if(e===`dash`){B6(K.position,12),w4.dash=C4.dash,G.dodge=mp,G.invulnerable=.42,f(`dash`);for(let e of h3)e.ward?.dash()&&f(`seal`,0,.61)}else if(e===`frost`){if(G.mana<24){Q(`Wait for your magic to refill.`);return}let e=6.7+R.skills[1]*1.18;G.mana-=24,w4.frost=C4.frost,G.attack=.47,(!G.spell?.point||G.spell.age>=.086)&&(G.spell=_g(3)),B6(K.position,14),x4.wave(3,U6(),e),f(`frost`);for(let t of[...h3])k6(t.model)<e&&(t.charge>0&&t.ward?.cancel(),t.ice=t.boss?1.65:3.3,P6(t),F6(t,9+R.skills[1]*3));if(B.userData.baths&&!X.up)for(let e of[...Z])e.type===`lit`&&k6(e.root)<3.3&&M6(e,!0)}else if(e===`heal`){if(G.mana<32||G.health===100){Q(G.health===100?`Health is full.`:`Healing needs 32 magic.`);return}G.mana-=32,G.health=Math.min(100,G.health+36+R.skills[2]*11),w4.heal=C4.heal,(!G.spell?.point||G.spell.age>=.086)&&(G.attack=.39,G.spell=_g(4)),x4.wave(4,U6(),2),f(`heal`)}}}}}}}function G6(e,t){for(let[n,r,i]of q.blocks){let a=e.x-n,o=e.z-r,s=Math.hypot(a,o);if(s<t+i){let c=(t+i)/(s||1);e.x=n+(a||1e-4)*c,e.z=r+o*c}}Y||(R.area===5?e===K.position?Ks(e):(e.x=r4(e.x,-9.6,9.6),e.z=r4(e.z,-15.86,17.92)):R.area===4?xc(e,e===K.position):R.area===2?If(e):(e.x=r4(e.x,-17.8,17.8),e.z=r4(e.z,-21.35,21.35)))}var K6=new Wt;function q6(e){let t=K.rotation.y,n=G.grade;U4.simulate(e,G,t,.016,z4.waist,n),W4.simulate(e,G,t,.016,z4.waist,n)}function J6(e){let t=G.health<=0;if(G.hitAge+=e,G.recoil=ot(G.hitAge),t&&(G.down+=e,G.kneel=P.smoothstep(G.down,.11,.82),G.down>=1.82)){J3();return}let n=H.keys,r=(e,t)=>Number(n.has(e)||n.has(t));(n.has(`Space`)||H.firing)&&W6(`bolt`);let i=Wy(H.x+r(`KeyD`,`ArrowRight`)-r(`KeyA`,`ArrowLeft`),0,H.z+r(`KeyS`,`ArrowDown`)-r(`KeyW`,`ArrowUp`)),a=t||X?.performance?0:r4(i.length(),0,1);Y&&n.has(`KeyC`)&&(a*=.37),Y&&(t||a>.08||G.dodge||G.hitAge<.12||e3||r3>.14)&&q.update.inn.book.close(),Y&&q.update.mask.viewing&&(t||a>.08||G.hitAge<.12||e3||r3>.14)&&q.update.mask.close(),U&&(t||a>.08||G.dodge||G.attack||e3||W.matches&&!U.spyglass||!U.crossing&&(G.hitAge<.12||r3>.14))&&(U=null),T4&&(t||a>.08||G.dodge||G.attack||G.hitAge<.12||H.aiming||e3||W.matches?E4():(G.reach=T4.pose(e),G.reach.seal&&f(`seal`,.19),T4.ended&&E4())),e3&&a>.08&&$6(!1);let o=Math.abs(i.x)>.34&&Math.abs(i.x)>Math.abs(i.z),s=Math.sign(i.x);if(i.applyAxisAngle(Wy(0,1,0),H.yaw),a4&&G.dodge===.24&&o&&!t&&(G.evasion={side:s,age:0,yaw:H.yaw,direction:i.clone().normalize()}),G.evasion){let n=G.evasion;if(n.age+=e,t||n.age>.563||X?.moving||G.reach)G.evasion=null;else if(G.dodge>0){i.copy(n.direction);let t=n.yaw-K.rotation.y;K.rotation.y+=Math.atan2(Math.sin(t),Math.cos(t))*Math.min(1,e*22)}}if(!X?.moving&&a>.08&&G.attack<.13&&!(G.evasion&&G.dodge)){let t=Math.atan2(-i.x,-i.z)-K.rotation.y;K.rotation.y+=Math.atan2(Math.sin(t),Math.cos(t))*Math.min(1,e*16)}G.dodge>0&&(!a&&!G.evasion&&i.set(0,0,-1).applyQuaternion(K.quaternion),y4.burst(K.position,N2,1));let c=K.position.x,l=K.position.z;if(X?.moving){let t=X.sailing;a=X.aboard?0:.79;let n=X.advance(K.position,e,W.matches),r=t&&X.aboard?yc(X.progress)[2]+(X.berth?Math.PI:0):Math.atan2(c-K.position.x,l-K.position.z);if((t||R.area===1||R.area===2)&&!W.matches){let t=r-K.rotation.y;K.rotation.y+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-e*12))}else K.rotation.y=r;if(n){if(R.area===4&&(G.invulnerable=Math.max(G.invulnerable,1.03),H.yaw=X.up?Math.sign(K.position.x)*.21:t&&X.berth?-.23:Math.PI,H.pitch=X.up?.133:.035,X.up&&!z().feather&&Q(`Pip · There, in the royal box. He saved you a seat.`,3600)),R.area===3&&(H.pitch=.117,H.yaw=X.up?Math.sign(K.position.x)*1.46:Math.PI),R.area===2&&!X.up&&(z().descended=!0,o4(),H.pitch=.061,H.yaw=.17),R.area===4)x6();else for(let e of Z)e.root.visible=!!e.upper===X.up;D6()}}else K.position.addScaledVector(i.normalize(),G.dodge>0?gp(G.dodge,e):4.7*a*e),kt(K.position,P4,e),X?.up&&X.limit?X.limit(K.position):X?.up?Pc(K.position,{x:c,z:l}):G6(K.position,.35);Y&&!Z2(K.position.x,K.position.z)&&(Z2(c,K.position.z)?K.position.x=c:(Z2(K.position.x,l)||(K.position.x=c),K.position.z=l)),m3&&s6(K.position,c,l),G.step=Vg(G,e,a,Math.hypot(K.position.x-c,K.position.z-l),a4),t||(G.health=Math.min(100,G.health+(r3<.1?e*1.1:0))),G.mana=Math.min(100,G.mana+e*(R.bond===`spark`?14.8:9.4));for(let t of[`attack`,`dodge`,`invulnerable`])G[t]=Math.max(0,G[t]-e);let u=B.userData.canopy&&!X.up&&!X.moving?Wc(K.position.x,K.position.z):X?.height??a3(K.position.x,K.position.z);if(K.position.y=u+.016,Vp(G.waterline,q.water.depthAt(K.position),G.run,e),Y){let{x:e,z:t}=K.position;q.update.inn.tick(J,K.position,f),bl(h4,K.position),H4.rotation.set(-Math.PI*.5-Math.atan((X2(e,t+.25)-X2(e,t-.25))*2),0,0)}else H4.rotation.x=-Math.PI*.5;H4.position.set(K.position.x,u+.03,K.position.z+.074),Wo.simulate(e,G,K.rotation.y);let d=G.spell?vg(G.spell,e):null;G.spell?.display?(a>.08||t||G.dodge||T4||e3||X?.moving||X?.performance||r3>.21||G.hitAge<.33||W.matches||G.spell.age>3.37)&&(G.spell=null):G.spell?.age>.43&&(G.spell=null),G.grade=Y?h2(K.position,K.rotation.y,X2,K6):null;let p;if(X?.performance){let e=X.performance.elapsed;p=Vo(e,0,Ss),p.listening=!0;let t=P.smoothstep(e,4.42,4.96)-P.smoothstep(e,5.12,5.83);p.lift-=.79*t,p.nod+=.086*t-.049*P.smoothstep(e,5.42,6.67),p.blink=Math.max(p.blink,t)}else if(U?.paper){v(J),p=Vo(J,0,U.line),p.listening=!0;let e=1-P.smoothstep(J-U.line.start,5.3,6.79);p.lift-=.81*e,p.nod+=.113*e}if(z4(e,J,G,e3||!!p,p),S4=n3(R.crossing.weapon,G.spell,e3||t||!!T4),d!==null){let{point:e,kind:t}=G.spell;B6(K.position,[6,11,15][t]);for(let n of t===1?[-.194,-.097,0,.097,.194]:[0])R6(S4.origin,e,!1,0,t,n,d)}U4&&(q6(e),Zo(J,p)),b4.position.copy(S4.origin),b4.color.setHex(T4?0xffbd72:hg[G.spell?.kind??R.crossing.weapon]),b4.intensity=T4?.048+.081*G.reach.amount:G.spell?(W.matches?.08:G.spell.display?.152:.33)*G.spell.lift:0,R4.update(q4,K,Y?Z:null,eb(),G.run,J,e,W.matches,X?.perch),B4(e,J,G.run),R.rooms[0].windingKey&&(q4.getObjectByName(`FeastKey`).rotation.z=Math.floor(J*2)*Math.PI/12)}function Y6(e){i3&&X.watch&&(G.attack>0||Math.hypot(K.position.x-Zd[0],K.position.z-Zd[1])>.55)&&(X.watch=!1),B.userData.belfry&&X.watch&&(G.attack>0||Math.hypot(K.position.x-Ls[0],K.position.z-Ls[1])>.55)&&(X.watch=!1),q.waiting&&(G.attack>0||Math.hypot(K.position.x,K.position.z-15.2)>.55)&&(q.waiting=!1);let t=B.userData.opera;t&&X.watch&&(G.attack>0||Math.hypot(K.position.x-$s[0],K.position.z-$s[1])>.55)&&(X.watch=!1);let n=0;for(let r of h3){r.hitAge+=e;let i=ot(r.hitAge);r.skin.heat.value=Math.max(0,1-r.hitAge/.16)**2;let a=r.model.position,o=k6(r.model),s=K.position.clone().sub(a);s.y=0,s.normalize();let c=Y&&r.id===5&&!R.crossing.lens&&!r.disturbed;if(!r.ice&&!r.dive){let t=a3(a.x,a.z)+(c?-.44:r.boss?.23:.53)+.13*Math.sin(J*2.7+r.id);r.diver&&r.charge>0&&(t+=1.94*P.smoothstep(.84-r.charge,0,.7)),r.recovery>0&&(r.recovery=Math.max(0,r.recovery-e),t=P.lerp(t,r.lowPoint,P.smoothstep(r.recovery,0,Qe))),r.watch?.lure?r.watch.lift=P.damp(r.watch.lift||0,.25+.47*(r.id%3),2.6,e):r.watch?.lift&&(r.watch.lift=P.damp(r.watch.lift,0,3.8,e)),r.thaw>0?(r.thaw=Math.max(0,r.thaw-e),a.y=P.lerp(t,r.frozenY,P.smoothstep(r.thaw,0,.43))):a.y=t+(r.watch?.lift||0)}if(c){r.core.scale.setScalar(.18);continue}if(q.waiting||(i3||B.userData.belfry)&&X.watch||t&&(X.watch||X.moving)||!Y&&R.area===2&&(X.up||X.moving)){r.model.rotation.y=Math.atan2(-s.x,-s.z),r.motion(e,J,0,r.id*2.41,!1,0),r.core.scale.setScalar((r.boss&&z().sighted?.76:.46)+.06*Math.sin(J*2.55));continue}r.ward&&!r.warned&&o<13.74&&(r.warned=!0,Q(`Pip · Dash on gold to turn his spell back!`,3640));let l=r.watch,u=l&&!r.ice&&!r.dive?Ia(r,K.position,q.blocks,a3,e,()=>{f(`shade`,I6(a),.76/(1+.08*o))}):!1,d=!l||u||r.charge>0||r.dive||r.ice?1:l.lure?.13:l.mode===`search`?.53:.06;if(n=Math.max(n,d*(1-P.smoothstep(o,3,18))),r.ice)r.thaw=.43,r.frozenY=a.y,r.frozenPitch=r.model.rotation.x,r.frozenYaw=r.model.rotation.y,r.frozenRoll=r.model.rotation.z;else if(!l&&!r.dive){let e=r.diver&&r.charge>0?Math.atan2(a.x-r.warning.position.x,a.z-r.warning.position.z):Math.atan2(-s.x,-s.z),t=r.thaw>0?r.frozenYaw-e:0;r.model.rotation.y=e+Math.atan2(Math.sin(t),Math.cos(t))*P.smoothstep(r.thaw||0,0,.43)}r.ice=Math.max(0,r.ice-e),r.skin.rime.value=P.smoothstep(r.ice,0,.42),r.diver&&r.core.material.color.setHex(r.ice?N2:0xff6a37),r.book?.active&&r.book.tick(e,J,_m(r),K.position,e=>f(`charge`,I6(e),.75),(e,t)=>{y4.burst(e,P2,39,6.6),y4.pulse(e,P2,2.46),f(`impact`,I6(e),1.2),t&&N6(16,s)});let p=r.book?.active?r.book.strength:r.charge>0?Math.sin(Math.PI*r.charge/.85)**2:0,m=P.smoothstep(r.recovery||0,0,Qe),h=r.dive>0?ee(1-Math.max(0,r.dive-e)/Xt):.82*m;r.motion(e,J,p,r.id*2.41,r.ice>0,i,0,h,r);let g=r.thaw>0?P.smoothstep(r.thaw,0,.43):0;if(r.ice||(r.model.rotation.z=r.roll*i*(r.boss?.068:.24)+(g?r.frozenRoll*g:0)),l&&!r.ice&&!r.dive&&(r.model.rotation.z+=l.bank*(1-g)),r.dive||(r.ice||(r.model.rotation.x=i*(r.boss?.13:.37)+(g?r.frozenPitch*g:.086*m)),kt(a,r.push,e),r.ice||(a.y+=Math.max(0,i)*.12)),r.core.scale.setScalar(r.ice?1.13:(r.boss?.45+p*.47:.54+p*1.22)+.07*Math.sin(J*6+r.id)),l&&!r.ice&&l.focus>.01&&r.core.scale.multiplyScalar(1+l.focus*(.47+.22*Math.cos(J*12))),r.book?.active)G6(a,.45);else if(r.ice)y4.burst(a.clone().add(Wy(0,1,0)),N2,1,.9);else if(!r.dive&&r.hitAge<(r.boss?.063:.122))G6(a,.45);else if(r.dive>0)r.dive=Math.max(0,r.dive-e),r.model.rotation.x=Jt(a,r.launch,r.warning.position,1-r.dive/Xt),r.dive||(r.warning.visible=!1,r.recovery=Qe,r.lowPoint=a.y,y4.burst(a,0xff6a37,21,3.8),y4.pulse(r.warning.position,P2,1.52),f(`impact`,I6(a)),k6(r.warning)<1.56&&N6(19,r.warning.position.clone().sub(r.launch)));else{if(r.charge>0){if(r.charge-=e,r.ward?.charge(r.charge)&&(q.update.tower.call(J-.505,!0),f(`wardBell`,I6(a),.79),y4.pulse(r.warning.position,M2,1.81)),r.warning.scale.setScalar(.6+r.charge*1.33),r.charge<=0){if(r.diver){r.launch=a.clone(),r.dive=Xt,f(`swoop`,I6(a),1,r.id);continue}r.warning.visible=!1;let e=r.boss?_m(r):a.clone().add(Wy(0,.85,0)),t=r.warning.position.clone().add(Wy(0,.86,0));if(f(`enemy`,I6(a)),r.ward?.cast(e))continue;if(R6(e,t,!0,r.boss),r.boss)for(let n of[-1,1])R6(e,t.clone().add(Wy(n*s.z*1.54,0,-n*s.x*1.54)),!0,r.boss)}}else if(l&&!u)La(r,e);else if(u||o<12.5||r.awake&&o<26){let t=B.userData.court?jd(a,s,o):Y&&r.id===5&&Md({x:a.x-n6,z:a.z-r6},s,o,1.53);if(t){a.x+=e*2.32*t.x,a.z+=e*2.32*t.z,r.model.rotation.y=Math.atan2(-t.x,-t.z),G6(a,.45);continue}if(o>4.1?a.addScaledVector(s,e*(r.boss?1.38:1.76)):o<2&&a.addScaledVector(s,-e),o<9&&!r.boss){let t=(r.id%2?1:-1)*e*(.81+.47*Math.sin(J*2.3+r.id));a.x+=t*s.z,a.z-=t*s.x}r.attack-=e,r.attack<0&&o<9.3&&(r.attack=r.boss?1.34:r.diver?3.2:2.55,r.charge=.84,r.warning.position.copy(K.position),r.warning.visible=!0,r.warning.position.y=U6().y+.04,r.ward?.begin(a3),f(r.boss?`warden`:r.diver?`dive`:`charge`,I6(a),.93))}else a.x+=e*(r.base.x+Math.sin(J*.7+r.id)*(Y?3.2:.69)-a.x),a.z+=e*(r.base.z+Math.cos(J+r.id)*(Y?2.45:.51)-a.z);G6(a,.45)}}if(Y){let t=h3.find(e=>e.ward?.flying);if(t){let n=_m(t);t.ward.fly(e,n,e=>{y4.impact(e,V,0xffcb62,W.matches?.45:.91),f(`chime`,I6(e),.87)})&&F6(t,84,n)}}r3=P.damp(r3,n,3,e);for(let n=g3.length-1;n>=0;n--){let r=g3[n],i=r.p.position,a=i.clone(),o=r.firstStep??e;if(r.firstStep=null,i.addScaledVector(r.vel,Math.min(o,r.life)),r.hostile){!(t&&X.moving)&&k6(r.p)<.62&&Math.abs(i.y-K.position.y-1)<1&&(N6(11+(Y?1:R.area)+4*r.boss,r.vel),r.life=0);let e=xm(a,i,[],q.blocks,a3,null,Y?q.water.height:null);e?.water&&V6(e.point,.86),e&&(r.life=0)}else{let e=xm(a,i,h3,q.blocks,a3,Y?q.update.chime.point:null,Y?q.water.height:null);if(e||r.life<=o){if(e&&i.copy(e.point),e?.water)V6(i,[1,.6,1.42][r.kind]),r.kind===2?H6(i):B6(i,13);else if(e?.bell)z6();else if(r.kind===2)H6(i);else if(e?.victim){let t=e.victim;F6(t,E2(R.skills[0],t.ice>0)*_n[r.kind].power,i,r.vel),t.ice=0}else e&&(B6(i,13),y4.burst(i,_n[r.kind].color,9,2),f(`impact`,I6(i),.33));r.life=0}}r.life-=o,r.life<=0?(r.p.removeFromParent(),g3.splice(n,1)):r.hostile&&y4.burst(i,P2,2,.29)}}var X6={treasure:`Open cache`,feather:`Take feather`,gate:`Cross the arch`};function Z6(e){let t=Q6();x_(J,K,H.yaw,Z,h3,q,R.bond,Y?6:R.area,X?.up,t);let n=o3();s3.visible=!e3&&(H.locked||H.aiming&&Math.abs(H.aimX)+Math.abs(H.aimY)<.001),s3.visible&&(s3.position.copy(V.position).lerp(n.point,.15),s3.scale.setScalar(V.position.distanceTo(s3.position)*.021));let r=Y?h3.filter(e=>!e.watch||e.watch.mode===`pursue`||e.ice||e.charge||e.dive):h3;if(X4=X?.up||X?.moving?null:n.focus||A6(r,e=>e.model),X4&&X4!==n.focus&&k6(X4.model)>11.8&&(X4=null),$2(`#foe`).hidden=!X4,X4){let e=Cm(V,X4),t=(X4.boss?`Antlered warden`:X4.diver?`Swooping shade`:`Shade`)+(X4.ice?` · Frozen`:``);$2(`#foe span`).textContent=e?t+` `+e:t,$2(`#foe meter`).value=X4.hp/X4.max}$2(`#life`).value=G.health,$2(`#mana`).value=G.mana;for(let[t,n]of Object.entries(w4))w4[t]=Math.max(0,n-e),T_($2(`#`+t),t,w4[t],C4[t])}function Q6(){if(X?.performance){Z4=null,$2(`#use`).hidden=!1,$2(`#use`).textContent=`Continue`;for(let e of v3)e.visible=!1;for(let e of Z)e.root.visible=!1;s3.visible=!1;return}if(B.userData.opera&&!X.moving&&x6(),Z4=X?.moving?null:A6(X?Z.filter(e=>e.root.visible):Z,e=>e.root),Z4&&k6(Z4.root)>2.55&&(Z4=null),Y){let e=q.update.chime;Z4?.id===`post`&&(T4?.posting?Z4=null:Z4.label=R.crossing.delivered?`Listen at the post box`:R.crossing.letter?`Deliver the letter`:`Examine the post box`),Z4?.id===`paper`&&(U?Z4=null:k6(Z4.root)>1.38?Z4=Z.find(e=>e.id===`boat`&&k6(e.root)<=2.55):R.crossing.paper&&(Z4.label=`Read the place card`)),Z4?.id===`tideglass`&&(k6(Z4.root)>1.71?Z4=Z.find(e=>e.id===`boat`&&k6(e.root)<=2.55):Z4.label=U?.tide?`Step back`:`Inspect the falls`),Z4?.id===`spyglass`&&(k6(Z4.root)>1.42?Z4=Z.find(e=>e.id===`ves`&&k6(e.root)<=2.55):Z4.label=U?.spyglass?`Step back`:`Look through the telescope`),Z4?.id===`meridian`&&(q.update.meridian.turning?Z4=null:Z4.label=wa(R.crossing)[0]),un(K.position)&&(Z4=q.update.founders.ready(J)?{id:`founders`,type:`lead`,label:`Ring the guild bell`}:null),Z4?.id===`gleaners`&&!e.ready(J)&&(Z4=null),!e.heard&&!R.crossing.key&&!e3&&!U&&K.position.distanceTo(e.point)<10.3&&(e.heard=!0,Q(`Pip · Cast at the orchard bell. The flock will follow the sound.`,4200))}Z4?.id===`register`&&(!_i(K.position)||k6(Z4.root)>1.947?Z4=null:Z4.label=q.update.inn.book.label),Z4?.id===`swallows`&&q.update.swallowClock.playing&&(Z4=null),Z4?.id===`boat`&&(Z4.label=q.update.mask.viewing?q.update.mask.label:R.crossing.ferry?`Recall the crossing`:`Examine the ferry`),$2(`#use`).hidden=!Z4,Z4&&($2(`#use`).textContent=X?.study&&X.reveal!=null?`Back`:Z4.label||X6[Z4.type]||s4().verb);for(let e of Z)if(e.type===`person`)e.icon?e.icon.userData.idle(J,K.position):$4&&!e.requested&&k6(e.root)<(e.id===`ves`?44:32)&&u6(e);else if(e.type===`gate`){let t=_u(V.position,K.position,e.root.position);e.passage?.update(J,K.position,t)}else if(e.icon){if(e.halo){let t=gu(V.position,K.position,e.root.position);e.icon.scale.setScalar(t*e.scale),e.halo.scale.setScalar(t*e.size)}e.icon.position.y=1.25+Math.sin(J*2+e.root.position.x)*.14,e.icon.rotation.y=e.type===`lit`?Math.atan2(K.position.x-e.root.position.x,K.position.z-e.root.position.z)+.28*Math.sin(J*1.31):J*1.06}if(!F3){for(let e of v3)e.visible=!1;return}let e=h3.find(e=>e.boss),t=B.userData.opera?X.up?z().feather?`stairs`:`feather`:S2(R)?`gate`:z().lit.length===3?`enemy`:`lit`:X&&R.area===3?X.up?`gate`:`stairs`:X?.up?R.area===2?Z.some(e=>e.type===`scope`)?`scope`:`stairs`:z().vent?`stairs`:z().records===3?`vent`:`leaf`:`gate`,n=A6(Z.filter(e=>e.root.visible&&(e.type===t||e.type===`lit`)),e=>e.root),r=!X?.up&&R.bond===`scout`&&Z.find(e=>e.type===`feather`&&e.root.visible);if(Y&&_i(K.position)){for(let e of v3)e.visible=!1;return}let i=Y?E6()[0]:null,a=Y?Z.find(e=>e.type===`door`?`door`+e.id===i:e.id===i)?.root:r?r.root:!X?.up&&e&&[2,5].includes(R.area)?e.model:n?.root||A6(h3,e=>e.model)?.model,o=X?.up?X.path:q.path,s=o&&a?o(K.position,a.position):null;if(v3[0].material.color.getHex()!==(r?6094847:0xffcb62))for(let e of v3)e.material.color.set(r?N2:M2);return v3.forEach((e,t)=>{if(e.visible=!!a&&!X?.moving,!e.visible)return;let n=k6(a),r=(t+J*.88)%v3.length;if(s){let t=r*2.15,i=Math.floor(t);if(!s[i]||n<1.38){e.visible=!1;return}let a=i===0?K.position:s[i-1],o=s[i];e.position.set(P.lerp(a.x,o.x,t-i),0,P.lerp(a.z,o.z,t-i))}else e.position.copy(K.position).lerp(a.position,Math.min(1,r*1.23/(n||1)));e.position.y=(X?.height??(B.userData.baths?0:a3(e.position.x,e.position.z)))+.25+.11*Math.sin(J*3+t),e.scale.setScalar(.22*Math.sin(r*Math.PI/v3.length)),e.visible=n>1.3&&r*1.23<n}),a}function $6(e){D4=null,t3=!1,e3=H.inspect=e,H.aiming=!1,H.aimX=H.aimY=0,H.zoom=e?.198:1,H.pitch=e?.046:.115,H.yaw=e?K.rotation.y-Math.PI+.27:K.rotation.y,e||H.resume()}window.addEventListener(`keydown`,e=>{$4&&!Z3&&G.health>0&&!e.repeat&&!e4.open&&e.code===`KeyV`&&(e3||H.suspend(),$6(!e3))});function eb(){if(t3||e3||W.matches)return 0;let e=P.smoothstep;return r4((H.zoom-.38)/.62,0,1)*(1-e(H.zoom,1,1.42))*e(V.aspect,1,1.58)*(1-k4)*(1-e(Math.abs(H.pitch),.29,.68))}function tb(t=0){let n=H.yaw,r=0;if(Y&&!e3&&!t3&&!H.aiming&&!W.matches&&V.aspect>1){T4&&!T4.posting&&(r=1);for(let e of Z){if(e.id!==`key`&&e.id!==`letter`)continue;let t=K.position.x-e.root.position.x,i=K.position.z-e.root.position.z,a=Math.hypot(t,i);if(a>4.6)continue;let o=(t*Math.sin(n)+i*Math.cos(n))/Math.max(.1,a);r=Math.max(r,P.smoothstep(o,.69,.97)*(1-P.smoothstep(a,2.4,4.6)))}}A4=P.damp(A4,r*(1-k4),7,t);let i=A4*r4((H.zoom-.58)/.42,0,1),a=P.smoothstep(Math.cos(n-K.rotation.y),.46,.92),o=G.reach?G.reach.examine*i*a:0;j4=P.damp(j4,o,T4?16:10,t);let s=G.spell?.display?G.spell.lift:0;M4=e3||W.matches?0:P.damp(M4,s,17,t);let c=M4*r4((H.zoom-.58)/.42,0,1),l=.237*i+.053*j4-.052*c,u=e3||W.matches?0:k4,d=eb()*(1-i)*(1-c),f=(V.aspect<1?5.7:3.98-.61*r4((H.zoom-.35)/.65,0,1)+.72*u-.95*i-1.42*j4-1.92*c)*H.zoom-1.024*d,p=r4((H.zoom-.23)/.77,0,1),h=t3?0:p*(V.aspect<1?.2+.29*u:.53+.38*u+.74*i-.762*j4),g=1.61-.355*p+.194*i-.093*j4+.145*c;D4&&((G.health<=0||!h3.includes(D4.enemy)||!D4.step(t,K.position,h,g,l))&&(D4=null),n=H.yaw);let _=H.pitch+l,y=K.position.clone().add(Wy(h*Math.cos(n),g,-h*Math.sin(n)));t3&&(y.y-=.34*P.smoothstep(H.zoom,.192,.343));let b=Wy(Math.sin(n)*Math.cos(_),Math.sin(_),Math.cos(n)*Math.cos(_)),x=f;for(let[e,t,r,i=1/0]of q.blocks){if(i<y.y-.05)continue;let a=e-y.x,o=t-y.z,s=a*b.x+o*b.z;if(s<=0||s>x+r)continue;let c=Math.abs(a*Math.cos(n)-o*Math.sin(n));c<r+.25&&(x=Math.min(x,Math.max(1.15,s-Math.sqrt((r+.25)**2-c**2))))}Y&&(x=Lu(y,b,x));let S=B.userData.court||B.userData.belfry?q.blocks:B.userData.opera&&X?.up?tc:null,C=S?Sd(K.position,y,b,x,S):1;C<1&&(x*=C,y.x=K.position.x+C*(y.x-K.position.x),y.z=K.position.z+C*(y.z-K.position.z));let w=p*(1-j4)*(1-c)*(1-P.smoothstep(x,1.15,2.81-.58*d));if(y.y+=w*(.49+.14*(1-C)),V.position.copy(y).addScaledVector(b,x),V.position.y+=w*.26*C,Y){V.position.y=Math.max(V.position.y,mu(V.position,K.position,Q2));for(let e of Z){if(e.type!==`person`||!e.icon||!e.root.visible)continue;let t=e.id===`ivo`?q.update.visit:null;V.position.y=pu(V.position,y,t||e.root.position,t?1.19:e.icon.userData.eyeHeight)}fu(V.position,y,q.update.awnings),$r(V.position,K.position,q.update.swallowClock.height),bi(V.position,y,K.position)}if(G.down&&(y.y-=.64*G.kneel,V.position.y-=.31*G.kneel),X?.reveal!=null){let e=X.look&&[H.yaw,H.pitch,H.zoom].some((e,t)=>e!==X.look[t]),t=X.study?.line;t&&v(J);let n=J-(t?.start??X.reveal);if(t){let e=X.study.score?t.caption:Bf(t,n);$2(`#say`).textContent!==e&&($2(`#say`).textContent=e)}let r=X.study?.ledger?X.study.first?15:12:t?t.duration+.64:X.study?.memory?X.study.memory.duration+.55:B.userData.canopy&&!X.study?Hc:3;(J-X.reveal>.36&&G.run>.23||n>r||e3||e||W.matches&&!t&&!X.study?.ledger)&&(X.reveal=null,X.study?.ledger&&(X.study=null),(t||X.study?.memory)&&(m(),X.study=null,Q(``)))}if(X?.performance){let t=X.performance.elapsed/e;if(!W.matches&&t<1)vc(t,V.position,y);else if(W.matches||t>=2){let e=W.matches?0:P.smoothstep(t,2,4),n=(.98-.26*e)*Math.max(1,.82/V.aspect);y.copy(K.position).y+=1.49+.06*e,y.x-=.081,V.position.copy(K.position).add(Wy((.29-.22*e)*n,1.63,n))}else{let e=P.smoothstep(t,1,2.58);y.copy(K.position).y+=1.17,V.position.copy(K.position).add(Wy(-2.87+4.49*e,1.97-.87*e,6.11-3.54*e))}}else if(X?.reveal!=null&&X.study?.score)X.focus=cc(W.matches?1.8:J-X.study.line.start,V.aspect,V.position,y);else if(X?.reveal!=null&&X.study?.ledger)X.focus=Sf(X.study.still?0:J-X.reveal,V.aspect,V.position,y,X.study.first);else if(X?.reveal!=null&&R.area===2){let e=h3.find(e=>e.boss);if(e){let t=J-X.reveal;y.copy(_m(e)),V.position.copy(y).add(Wy(-1.19+t*.33,1.03-t*.22,5.51-t*.38))}}else if(X?.reveal!=null&&X.study?.flower!=null)X.focus=q.update.flower(X.study.flower,J-X.reveal,V.aspect,V.position,y);else if(X?.reveal!=null&&X.study)X.focus=X.study.line?qf(X.study.page,W.matches?0:J-X.study.line.start,V.aspect,V.position,y):il(X.study,3*(J-X.reveal)/(X.study.memory.duration+.55),V.position,y);else if(X?.reveal!=null)el(J-X.reveal,V.position,y);else if(X?.camera)V.position.fromArray(X.camera),y.copy(K.position).y+=.98;else if(B.userData.belfry)V.position.x=r4(V.position.x,-10.51,10.51),V.position.z=Math.min(20.64,V.position.z),V.position.y=Math.max(V.position.y,.37,Ws(V.position.x,V.position.z)+.49),K.position.z<-11.53&&(V.position.y=Math.max(V.position.y,K.position.y+1.14));else if(X&&R.area===4){V.position.y=r4(V.position.y,(X.up?ec:0)+.34,X.up?8.21:4.63);let e=Math.hypot(V.position.x,Math.min(0,V.position.z+4)),t=X.up?Math.min(16.67,lc(Math.atan2(V.position.x,-4-V.position.z))+.29):16.87;e>t&&(V.position.x*=t/e,V.position.z<-4&&(V.position.z=-4+(V.position.z+4)*t/e)),V.position.z=Math.min(X.up?-.74:19.65,V.position.z),X.up&&e<14.95&&(V.position.y=Math.max(V.position.y,ec+2.27))}else if(X&&R.area===3)V.position.z=r4(V.position.z,-21.03,20.87),V.position.x=r4(V.position.x,-17.98,17.98),X.up?V.position.y=Math.max(Pd+.61,V.position.y):V.position.y=Math.max(.31,V.position.y);else if(X&&R.area===2)V.position.z=Math.min(V.position.z,X.up?21.16:19.49),X.up&&(V.position.y=Math.max(Df+.51,V.position.y));else if(X&&(V.position.x=r4(V.position.x,-17.94,17.94),V.position.z=r4(V.position.z,-21.02,21.02),X.up)){let e=Math.min(8.42-Math.abs(V.position.x),18.21-Math.abs(V.position.z));V.position.y=Math.max(V.position.y,Ec+.42+2.56*P.smoothstep(e,-.9,.75))}if(j4>0&&(y.x-=.254*j4*Math.cos(n),y.z+=.254*j4*Math.sin(n)),U&&!U(J,V,y)){U.tide&&U.zoom&&Q(Vr(R.crossing),4600);let{finished:e,replay:t}=U;U=null,e&&m6(t)}let T=$2(`main`);if(U?.paper){let e=`Mara · `+bs[J-U.line.start<4.96?0:1];T.dataset.coda!==e&&(T.dataset.coda=e,$2(`#say`).textContent=e)}else T.dataset.coda!==void 0&&($2(`#say`).textContent===T.dataset.coda&&($2(`#say`).textContent=``),delete T.dataset.coda);let E=!!X?.study?.ledger||!!U?.spyglass;T.hasAttribute(`data-ledger`)!==E&&T.toggleAttribute(`data-ledger`,E);let D=!!(X?.study?.line||X?.study?.memory);if(T.hasAttribute(`data-logbook`)!==D&&T.toggleAttribute(`data-logbook`,D),T.classList.toggle(`crossing`,!!(U?.take||U?.gateView)),Y&&q.update.inn.book.reading&&q.update.inn.book.view(H,V,y),V.lookAt(y),!W.matches&&G.hitAge<.33){let e=(1-G.hitAge/.33)**2;V.rotateX(.036*e*Math.sin(G.hitAge*39)),V.rotateZ(.025*e*(G.side||.5))}let O=V.getWorldDirection(Wy()),k=r4(K.position.clone().add(Wy(0,1.3,0)).sub(V.position).dot(O)-.07,0,4.35),A=Wy();for(let e of h3){e.skin.clearance.value=k;let t=A.copy(e.model.position).addScaledVector(ae.DEFAULT_UP,e.boss?1.84:1).sub(V.position).dot(O);e.core.visible=t>k*.87}for(let e of N4)e.skin.clearance.value=k;let j=q4.position.clone().sub(V.position),ee=j.dot(b);if(q4.visible=(!t3||H.zoom>.48)&&(ee<-x||ee>.36||j.addScaledVector(b,-ee).length()>.64),v4.position.set(-.42,1.96,-.66).applyQuaternion(K.quaternion).add(K.position),Y&&U&&q.update.swallowClock.playing)v4.position.copy(V.position).add(Wy(-.91,.54,-1.23)),v4.intensity=10.4;else if(Y&&_i(K.position))q.update.inn.book.reading&&(q4.visible=s3.visible=!1),v4.position.copy(K.position).add(Wy(.61,1.826,.93).applyAxisAngle(Wy(0,1,0),H.yaw)),v4.intensity=q.update.inn.book.reading?.14:1.482;else if(B.userData.canopy&&X?.moving)v4.position.copy(K.position).addScaledVector(O,-1.34),v4.position.y+=1.67,v4.intensity=2.57;else if((Y||B.userData.canopy)&&p>.05){let e=P.smoothstep(Math.cos(H.yaw-K.rotation.y),.05,.86);v4.position.copy(K.position).add(Wy(-.89,2.095,.864).applyAxisAngle(Wy(0,1,0),H.yaw)),v4.intensity=.44+p*(a4?4.7:2.86)*(.27+.73*e)}else(B.userData.belfry||B.userData.court)&&p>.64?(v4.position.copy(K.position).add(Wy(.72,1.74,1.08).applyAxisAngle(Wy(0,1,0),H.yaw)),v4.intensity=B.userData.court?4.71:2.28):v4.intensity=(1-p)*.38+(Y?.41:X?.68:B.userData.archive?.71:.086)}function nb(e){J+=e;let t=X.finale;t.elapsed+=e,t.choice||v(t.elapsed),t.choice===`mill`&&!t.reply&&t.elapsed>=(t.quiet?.45:3.74)&&(t.reply={file:`seven-minutes`,start:t.elapsed,duration:3.05},l(t.reply)),t.reply&&v(t.elapsed),q.update(J,R.crossing,z().lit,!1,!1,X);let{boat:n}=q,r=n.shoot(V,t);if(q.water.update(J,h4,n.boat.position,.41),v4.position.copy(n.boat.position).add(Wy(.31,1.42,.97)),v4.intensity=t.choice?.36:.53,t.choice===`mill`){let r=t.quiet?.3:P.smoothstep(t.elapsed,0,5.6);q4.visible=!0,q4.position.copy(n.boat.position).add(Wy(-2.87+6.84*r,1.87+.37*Math.sin(r*9.4),1.1-3*r)),q4.rotation.set(0,-1.34,.14*Math.cos(r*10)),B4(e,J,1)}else q4.visible=!1;p4(B,V,t.choice?.56:.41,r,h4,!0)}function rb(e){requestAnimationFrame(rb),document.hidden||Z3||ib(e)}function ib(e){let t=Math.max(0,(e-Y4)/1e3);Y4=e;let n=e4.open||W.matches?0:Math.min(t,O4);O4=Math.max(0,O4-t);let r=Math.min(.05,t-.89*n);if(e4.open){if(x(0,0,Y,!0),w3){p4(B,V,.37,w3.draw(r,J,W.matches),h4,!0);return}if(X?.finale){nb(r);return}if(C3){J+=r;let{person:e,turn:t}=C3;if(v(J),C3.advance){let e=t?.line||C3.line;J-e.start>e.duration+.33&&C3.advance()}else t?.reply&&J-t.line.start>=t.line.duration&&t.reply();G4(J,6);let{pitch:n}=C3.camera,i=C3.coat&&!C3.turn&&!W.matches?ap(J-C3.line.start,C3.line.cuff):0;C3.song?.prepare(J,W.matches);let a=e.icon.userData.idle(J,K.position,C3.turn?null:C3.line,-n,i,C3.song?.direct,W.matches),o=C3.turn?Ho(Vo(J,0,C3.turn.line),n):Uo(J,C3.line,n,i),s=C3.turn?.line??C3.line;if(G.reach=C3.key?ip(s,J,W.matches):null,n3(R.crossing.weapon,null,!0),Wo.simulate(r,G,K.rotation.y),z4(r,J,G,!0,o),U4&&(q6(r),Zo(J,o)),q.update?.(J,R.crossing,z().lit,!1,z().vent,X),q.water.update(J,h4,K.position,0),C3.key){let e=G.reach;C3.key.visible=!!e&&e.amount>.69,C3.key.visible&&(C3.key.position.copy(e.touch),C3.key.quaternion.copy(e.tilt))}C3.eyes(o,a,C3,i,G.reach);let c=s&&!W.matches?P.smoothstep(J-s.start,0,Math.min(3.2,s.duration)):.5,l=op(s,J,W.matches),u=s?.file===`whistles`&&!W.matches?P.smoothstep(J-s.start,2.52,5.46):0,d=C3.song?.show(V)??C3.camera.shoot(J,i,c,l,u,G.reach,W.matches?null:s);V.getWorldDirection(v4.position).multiplyScalar(Math.max(0,d-1.08)).add(V.position),v4.position.y+=V.aspect<1?.52:.32,v4.intensity=1.48,p4(B,V,.37,d,h4,!0)}return}J+=r;let i=B.userData.court?J-q.releasedAt:-1/0,a=Dd(i);q.peal?.(i,(e,t)=>f(e,I6(t),29/(12+t.distanceTo(K.position))),W.matches);let s=Y?Xi(R.crossing,K.position.x,K.position.z):0,c=Y?Hr(K.position,H.yaw,q.update.lake.impact.value.z,U?.tide&&U.zoom):null,l=Y?Math.max(s,c.level):B.userData.baths?(1-z().lit.length*.21)/(1+Math.hypot(K.position.x,K.position.z+12.8)*.081):Od(i,Math.hypot(K.position.x,K.position.z));if(x(Y?2:R.area,U?.crossing?0:r3,Y,!1,l,Y&&!s?c.pan:0),G4(J,Y?6:R.area,a),F4.intensity*=Math.exp(-r*13),X?.performance&&U3(e),e4.open||(J6(r),e4.open))return;if(G.step){let e=K.position;I4[G.step].getWorldPosition(L4);let t=q.water.footstep(L4,K.rotation.y,G.step,G.run,J),n=t?`water`:B.userData.canopy&&(X.up||X.moving)?`planks`:Y?_i(e)||Y2(e.x,e.z)?`planks`:qn(e.x,e.z):`stone`;Y&&B6(e,Ma(n,G.run)),o(n,G.step,G.run,t)}if(i3&&G.health>0&&(i3.tick(r,K.position,z().lit,e=>{f(`surge`),e&&Q(`Pip · A wave every seven seconds! Dash through it or stay on the marble.`,4300)},(e,t,n)=>{y4.burst(U6(),N2,21,3.8),N6(e,Wy(t,0,n))}),q.water.crest(i3.radius)),B.userData.belfry&&!z().lit.length){let e=Math.floor((J-.76)/3);if(X.tick!=null&&X.tick!==e){let t=e%2?-.72:.72;f(`weight`,t,.38/(1+.08*Math.abs(K.position.z-7)))}X.tick=e}G.health>0&&!U?.crossing&&!X?.study?.ledger&&Y6(r);for(let e=N4.length-1;e>=0;e--){let t=N4[e];vt(t,r,J,a3,e=>{let n=t.model.localToWorld(Wy(0,t.boss?1.48:1.12,0));n.y=a3(n.x,n.z);let r=q.water.landing(n,t.facing,!!t.boss,J);r?(n.y=R.area===0?r:q.water.height,y4.burst(n,6094847,t.boss?14:7,3),f(`plunge`,I6(n),t.boss?1.23:.68)):(y4.burst(e,0xffcb62,t.boss?44:23,t.boss?5:3),y4.pulse(e,0xffcb62,t.boss?2.45:1.13),f(`land`,I6(e),t.boss?1.35:.8)),b(4,.18)})&&N4.splice(e,1)}for(let e of h3)e.skin.follow();for(let e of N4)e.skin.follow();let u=N4.length||G.hitAge<.5?1:P.smoothstep(r3,.16,.71);k4=P.damp(k4,G.down?0:u,u>k4?6:2,r),x4.tick(r,J,G.spell,S4,W.matches,K.position,a3),y4.tick(r),tb(r),G.health>0?Z6(r):$2(`#life`).value=0;let d=Y&&q.update.meridian.turning,p=Y&&q.update.swallowClock.playing;if(q.update?.(J,R.crossing,z().lit,!1,z().vent,X),B.userData.archive){let e=!z().feather&&!X.up&&!X.moving&&G.health>0;q.update.project(J,K.position,e,W.matches)&&f(W.matches?`chime`:`quill`,I6(q.update.source),.75)}if(Y&&q.update.founders.answer(J,r)&&r3<.14&&q.update.founders.point.distanceTo(K.position)<5.2&&Q(fn(R.crossing),3700),s&&q.update.mill?.beat&&f(`paddle`,I6(Wy(...Li)),s*(1-.64*r3)),d&&!q.update.meridian.turning&&!W.matches&&r3<.14&&Math.hypot(K.position.x-ba[0],K.position.z-ba[1])<3.19&&Q(wa(R.crossing,q.update.stilled)[1],4100),p&&!q.update.swallowClock.playing&&r3<.14&&Math.hypot(K.position.x-qr[0],K.position.z-qr[1])<4.2){let e=R.crossing;Q(e.delivered?`Pip · Della’s note! She knows the ending now.`:e.letter?`Pip · One note missing. Della needs that letter.`:`Pip · Linn used to finish that tune by the old well.`,4300)}if(T4&&(T4.draw(G.reach),b4.position.copy(G.reach.palm).y+=.191),B.userData.opera){let[e,t,n]=yc(X.progress);q.water.update(J,h4,{x:e,z:t,yaw:n},bc(X.progress,n,X.berth))}else q.water.update(J,h4,K.position,G.run,a,i,!a4);if(X?.study&&X.reveal!=null)q4.visible=s3.visible=!1,X.study.line&&(v4.position.copy(V.position),v4.intensity=X.study.score?.049:.41),X.study.ledger&&(v4.position.copy(V.position).add(Wy(-.29,.49,.11)),v4.intensity=.35),p4(B,V,.37,X.focus,h4,!0);else if(U?.post&&U.distance)q4.visible=s3.visible=!1,v4.position.copy(V.position),v4.intensity=U.distance<1?.85:3.75,p4(B,V,.37,U.distance,h4,!0);else if(U?.portrait)q4.visible=s3.visible=!1,v4.position.copy(V.position),v4.position.y+=.39,v4.intensity=.78,p4(B,V,.37,U.distance,h4,!0);else if(U?.instrument){let e=K.visible,t=H4.visible;K.visible=H4.visible=q4.visible=s3.visible=!1;let n=V.zoom;U.zoom&&(V.zoom=U.zoom,V.updateProjectionMatrix());try{p4(B,V,U.tide&&U.zoom?.72:.37,U.distance,h4,!0)}finally{U.zoom&&(V.zoom=n,V.updateProjectionMatrix()),K.visible=e,H4.visible=t}}else if(U?.take)U.take.draw(U.age,J,V,v4,h4,[K,H4,q4,s3,...v3],(e,t)=>p4(B,e,.37,t,h4,!0));else if(Y&&q.update.mask.viewing)q4.visible=s3.visible=!1,p4(B,V,.37,q.update.mask.shoot(J,H,V,v4,W.matches),h4,!0);else if(X?.performance&&(W.matches||X.performance.beat>=2))q4.visible=s3.visible=!1,v4.position.copy(K.position).add(Wy(.73,1.92,-.43)),v4.intensity=.76,p4(B,V,.37,V.position.distanceTo(K.position.clone().add(Wy(0,1.63,.085))),h4,!0);else if(M4>.02&&!T4)p4(B,V,Math.min(H.zoom,.62-.264*M4),V.position.distanceTo(S4.origin),h4,!0);else if(j4>.01&&G.reach?.palm){let e=V.position.distanceTo(G.reach.palm);p4(B,V,.62-.315*j4,e,h4,!0)}else p4(B,V,H.zoom,H.zoom<.62?V.position.distanceTo(K.position.clone().add(Wy(0,1.63,0))):0,h4)}for(let e of[`frost`,`dash`,`heal`]){let t=$2(`#`+e);t.onpointerdown=t=>{t.button===0&&W6(e)},t.onclick=t=>{t.detail||W6(e)}}$2(`#foe button`).onclick=()=>W6(`face`);for(let e of[`use`,`journal`])$2(`#`+e).onclick=()=>W6(e);$2(`#bolt`).onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId),H.firing=!0,W6(`bolt`)},$2(`#bolt`).onlostpointercapture=()=>H.firing=!1;var ab=!1;function ob(){d(!0),Y&&!ab&&!R.crossing.ferry&&!_&&(ab=!0,f(`ferry`,.59))}document.addEventListener(`pointerdown`,ob,{capture:!0}),document.addEventListener(`keydown`,ob,{capture:!0});var sb=location.protocol===`capacitor:`||window.Capacitor?.isNativePlatform?.(),cb=`bells-first-draw-retry`;async function lb(){C_(),a4&&(document.body.dataset.rider=``);let e=i4.get(`view`),t=[`mara`,`gown`,`look`,`lake`].includes(e),n=Q3(!t&&(e===`island`||R.crossing.outside)?6:R.area);if(n.level===6&&$2(`#journal canvas`)&&__(),n.bellStart=(cg()||sb)&&Yh(n,R.crossing.checkpoint),K4=await r2(n4,a4,n),a4||document.body.dataset.hud===`C3`){let e=K4.tex.rider.image;e.alt=``,e.draggable=!1,$2(`#seal`).replaceChildren(e)}B.environment=K4.tex.radiance,V4=xl(B,K4.tex,W,l4.capabilities.maxTextureSize),B.environmentRotation.y=1.28,K=a4?new Ht:Y3(`Mara`),q4=Y3(`Automaton`,1.14),B4=Pt(q4,`Automaton`);let r=K4.models.Winding.getObjectByName(`FeastKey`).clone();if(r.position.set(0,-.014,.066),q4.add(r),a4)z4=gm(K,K4);else{for(let e of[`Bodice`,`Waves`,`Train`,`Overskirt`,`Left`,`Right`,`Boot-1`,`Boot1`])_3[e]=K.getObjectByName(e);z4=Gg(K,_3,K4),U4=g2(_3.Train),W4=g2(_3.Overskirt,!0)}if(a4)Hp(K.getObjectByName(`MaraTripo`),G.waterline);else for(let e of[_3.Train,_3.Overskirt])e.traverse(e=>{e.isMesh&&[`Velvet`,`Brocade`].includes(e.material.name)&&Hp(e,G.waterline)});for(let e of[-1,1])I4[e]=a4?K.getObjectByName(e>0?`RightFoot`:`LeftFoot`):_3[`Boot`+e];H4=new F(new xe(1.69,2.1),K4.shade),H4.rotation.x=-Math.PI/2,B.add(K,q4,b4,H4),G4=dl(B,n4),v3=Array.from({length:9},()=>y4.glow(B,M2,.14,.08));let i=v3[0].material.clone();for(let e of v3)e.material=i;if(n3=yg(K,K4),t){let e=R.crossing.outside;e6(R.area),R.crossing.outside=e,o4()}else n.bellStart?c6(!0):e===`island`||R.crossing.outside?t6():e6(R.area);if(e===`mara`&&$6(!0),(e===`lake`||e===`gown`)&&R.area<2&&(K.position.set(17.6,.016,1.6),K.rotation.y=H.yaw=-1.55,H.pitch=.069),e===`look`&&(R.area===0&&K.position.set(0,.016,17.1),R.area===1&&K.position.set(-17.5,.016,14),H.yaw=K.rotation.y-Math.PI+.16,H.zoom=.354,H.pitch=.028,e3=t3=!0),e===`gown`&&(H.yaw=K.rotation.y+.53,H.zoom=.463,H.pitch=.115,e3=!0),H.inspect=e3,q4.position.copy(K.position),sb){$2(`#loading`).textContent=`Lighting `+(Y?`Lake Vesper`:s4().title)+`…`;let e=()=>new Promise(e=>requestAnimationFrame(e));await e(),(location.protocol===`capacitor:`||window.Capacitor?.getPlatform?.()===`ios`)&&(d4=!0,ib(await e()),d4=!1,await f4,f4=null),ib(await e());let t=l4.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(n){t.flush();try{let r=0,i=performance.now();for(;;){let a=t.clientWaitSync(n,0,0);if(a===t.WAIT_FAILED)throw Error(`GPU rejected the first frame`);if(a!==t.TIMEOUT_EXPIRED)break;let o=await e();if(r+=Math.min(250,o-i),i=o,r>3e4)throw Error(`First frame timed out`)}}finally{t.deleteSync(n)}}if(await e(),t.isContextLost())throw Error(`Graphics context lost during startup`);try{sessionStorage.removeItem(cb)}catch{}}$2(`main`).hidden=!1,$2(`#loading`).hidden=!0,$4=!0,!R.seen.length&&!R.ending&&!R.introduced?(Y?R.introduced=!0:R.seen.push(R.area),o4(),Q(Y?`An empty boat. Three whistles. Speak to Della by the bell.`:n4?`Tap the compass for your story and spells`:`J · Open the journal for your story and spells`,5500)):b3&&Q(...b3),b3=null;let o=a.warning(y2);o&&Q(o,8500),a.onChange=(e,t)=>{e===`chronicles-journey-v1`&&t&&Q(t,8500)},requestAnimationFrame(rb)}lb().catch(e=>{let t=$2(`#loading`);if(console.error(`Startup failed`,t.textContent,String(e),e?.stack),sb)try{if(!sessionStorage.getItem(cb)){sessionStorage.setItem(cb,`1`),location.reload();return}}catch{}let n=document.createElement(`button`);n.textContent=`Try again`,n.onclick=()=>location.reload();let r=document.createElement(`div`);r.textContent=`The district could not load. `,r.append(n),t.replaceChildren(r),t.hidden=!1,n.focus()});export{fc as $,Kd as A,Dc as B,gf as C,Yd as D,vf as E,Cl as F,yc as G,Oc as H,fl as I,nc as J,_c as K,pl as L,Fd as M,Pd as N,$d as O,Ld as P,gc as Q,al as R,Tf as S,lf as T,jc as U,Ec as V,ec as W,ic as X,rc as Y,ac as Z,Df as _,fv as a,Is as at,kf as b,h0 as c,Ps as ct,$_ as d,Ys as et,Kg as f,Of as g,Mf as h,sv as i,Js as it,Rd as j,zd as k,u1 as l,ps as lt,Yf as m,jv as n,Fs as nt,lv as o,Xs as ot,n_ as p,pc as q,dv as r,qs as rt,g0 as s,Ns as st,v2 as t,Ws as tt,X_ as u,Ef as v,pf as w,bf as x,Nf as y,$c as z};