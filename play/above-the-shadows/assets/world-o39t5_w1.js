import{$ as e,A as t,B as n,C as r,Ct as i,D as a,Dt as o,E as s,F as c,G as l,H as u,I as d,J as f,K as p,L as m,M as h,N as g,O as _,Ot as v,P as y,Q as b,R as x,S,St as C,T as w,Tt as T,U as E,W as D,X as O,Y as k,Z as A,_ as j,_t as M,a as N,at as ee,c as P,ct as te,d as ne,dt as re,et as ie,f as ae,ft as F,g as oe,gt as I,h as se,ht as ce,i as le,it as ue,j as de,k as fe,l as pe,lt as me,m as he,mt as ge,n as _e,nt as ve,o as ye,ot as be,p as xe,pt as L,q as Se,r as Ce,rt as we,s as R,st as Te,t as z,tt as B,u as Ee,ut as et,v as tt,vt as nt,w as rt,wt as it,x as at,xt as ot,y as st,yt as ct,z as lt}from"./index-DqD9TcNK.js";var ut=`attached`,dt=1e3,ft=1001,pt=1002,mt=1003,ht=1004,gt=1005,_t=1006,vt=1007,yt=1008,bt=1009,xt=1010,St=1011,Ct=1012,V=1013,H=1014,wt=1015,Tt=1016,Et=1017,en=1018,tn=1020,nn=35902,rn=35899,an=1021,on=1022,sn=1023,cn=1026,ln=1027,un=1028,dn=1029,fn=1030,pn=1031,mn=1033,hn=33776,gn=33777,_n=33778,vn=33779,yn=35840,bn=35841,xn=35842,Sn=35843,Cn=36196,wn=37492,Tn=37496,En=37488,er=37489,tr=37490,nr=37491,rr=37808,ir=37809,ar=37810,or=37811,sr=37812,cr=37813,lr=37814,ur=37815,dr=37816,fr=37817,pr=37818,mr=37819,hr=37820,gr=37821,_r=36492,vr=36494,yr=36495,br=36283,xr=36284,Sr=36285,Cr=36286,wr=2200,Tr=2201,Er=2202,ei=2300,ti=2301,ni=2302,ri=2303,ii=2400,ai=2401,oi=2402,si=2500,ci=2501,li=3200,ui=`srgb`,di=`srgb-linear`,fi=`linear`,pi=`srgb`,mi=7680,hi=35044,gi=35048,_i=2e3;function vi(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xi(){let e=bi(`canvas`);return e.style.display=`block`,e}var Si={};function Ci(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ti(...e){let t=e.join(` `);t in Si||(Si[t]=!0,U(...e))}function Ei(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ea={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ta=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},na=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ra=1234567,ia=Math.PI/180,aa=180/Math.PI;function oa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(na[e&255]+na[e>>8&255]+na[e>>16&255]+na[e>>24&255]+`-`+na[t&255]+na[t>>8&255]+`-`+na[t>>16&15|64]+na[t>>24&255]+`-`+na[n&63|128]+na[n>>8&255]+`-`+na[n>>16&255]+na[n>>24&255]+na[r&255]+na[r>>8&255]+na[r>>16&255]+na[r>>24&255]).toLowerCase()}function sa(e,t,n){return Math.max(t,Math.min(n,e))}function ca(e,t){return(e%t+t)%t}function la(e,t,n){return(1-n)*e+n*t}function ua(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function da(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fa(e,t){if(t.constructor===Float32Array)return e;let n=da(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pa(e,t){if(t.constructor===Float32Array)return e;let n=da(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G={DEG2RAD:ia,RAD2DEG:aa,generateUUID:oa,clamp:sa,euclideanModulo:ca,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:la,damp:function(e,t,n,r){return la(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ca(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ra=e);let t=ra+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ia},radToDeg:function(e){return e*aa},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:ua,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pa,denormalize:fa},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sa(this.x,e.x,t.x),this.y=sa(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sa(this.x,e,t),this.y=sa(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ma=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sa(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ga.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ga.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sa(this.x,e.x,t.x),this.y=sa(this.y,e.y,t.y),this.z=sa(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sa(this.x,e,t),this.y=sa(this.y,e,t),this.z=sa(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new q,ga=new ma,_a=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ti(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(va.makeScale(e,t)),this}rotate(e){return Ti(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(va.makeRotation(-e)),this}translate(e,t){return Ti(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},va=new _a,ya=new _a().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ba=new _a().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xa=function(){let e={enabled:!0,workingColorSpace:di,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sa(e.r),e.g=Sa(e.g),e.b=Sa(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ca(e.r),e.g=Ca(e.g),e.b=Ca(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?fi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[di]:{primaries:t,whitePoint:r,transfer:fi,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:r,transfer:pi,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),e}();function Sa(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ca(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wa,Ta=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wa===void 0&&(wa=bi(`canvas`)),wa.width=e.width,wa.height=e.height;let t=wa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sa(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sa(t[e]/255)*255):t[e]=Sa(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ea=0,eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(to(r[t].image)):e.push(to(r[t]))}else e=to(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function to(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ta.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var no=0,ro=new q,io=class e extends ta{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ft,i=ft,a=_t,o=yt,s=sn,c=bt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=oa(),this.name=``,this.source=new eo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _a,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dt:e.x-=Math.floor(e.x);break;case ft:e.x=e.x<0?0:1;break;case pt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dt:e.y-=Math.floor(e.y);break;case ft:e.y=e.y<0?0:1;break;case pt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};io.DEFAULT_IMAGE=null,io.DEFAULT_MAPPING=300,io.DEFAULT_ANISOTROPY=1;var ao=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sa(this.x,e.x,t.x),this.y=sa(this.y,e.y,t.y),this.z=sa(this.z,e.z,t.z),this.w=sa(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sa(this.x,e,t),this.y=sa(this.y,e,t),this.z=sa(this.z,e,t),this.w=sa(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends ta{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ao(0,0,e,t),this.scissorTest=!1,this.viewport=new ao(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new io({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},so=class extends oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends io{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lo=class extends io{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/uo.setFromMatrixColumn(e,0).length(),i=1/uo.setFromMatrixColumn(e,1).length(),a=1/uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(po,e,mo)}lookAt(e,t,n){let r=this.elements;return _o.subVectors(e,t),_o.lengthSq()===0&&(_o.z=1),_o.normalize(),ho.crossVectors(n,_o),ho.lengthSq()===0&&(Math.abs(n.z)===1?_o.x+=1e-4:_o.z+=1e-4,_o.normalize(),ho.crossVectors(n,_o)),ho.normalize(),go.crossVectors(_o,ho),r[0]=ho.x,r[4]=go.x,r[8]=_o.x,r[1]=ho.y,r[5]=go.y,r[9]=_o.y,r[2]=ho.z,r[6]=go.z,r[10]=_o.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=uo.set(r[0],r[1],r[2]).length(),o=uo.set(r[4],r[5],r[6]).length(),s=uo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fo.copy(this);let c=1/a,l=1/o,u=1/s;return fo.elements[0]*=c,fo.elements[1]*=c,fo.elements[2]*=c,fo.elements[4]*=l,fo.elements[5]*=l,fo.elements[6]*=l,fo.elements[8]*=u,fo.elements[9]*=u,fo.elements[10]*=u,t.setFromRotationMatrix(fo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_i,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_i,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},uo=new q,fo=new J,po=new q(0,0,0),mo=new q(1,1,1),ho=new q,go=new q,_o=new q,vo=new J,yo=new ma,bo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sa(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sa(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sa(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sa(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sa(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sa(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yo.setFromEuler(this),this.setFromQuaternion(yo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bo.DEFAULT_ORDER=`XYZ`;var xo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},So=0,Co=new q,wo=new ma,To=new J,Eo=new q,es=new q,ts=new q,ns=new ma,rs=new q(1,0,0),is=new q(0,1,0),as=new q(0,0,1),os={type:`added`},ss={type:`removed`},cs={type:`childadded`,child:null},ls={type:`childremoved`,child:null},us=class e extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=oa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new bo,r=new ma,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new _a}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(rs,e)}rotateY(e){return this.rotateOnAxis(is,e)}rotateZ(e){return this.rotateOnAxis(as,e)}translateOnAxis(e,t){return Co.copy(e).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rs,e)}translateY(e){return this.translateOnAxis(is,e)}translateZ(e){return this.translateOnAxis(as,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(To.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?To.lookAt(es,Eo,this.up):To.lookAt(Eo,es,this.up),this.quaternion.setFromRotationMatrix(To),r&&(To.extractRotation(r.matrixWorld),wo.setFromRotationMatrix(To),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ss),ls.child=e,this.dispatchEvent(ls),ls.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),To.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),To.multiply(e.parent.matrixWorld)),e.applyMatrix4(To),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,ts),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,ns,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};us.DEFAULT_UP=new q(0,1,0),us.DEFAULT_MATRIX_AUTO_UPDATE=!0,us.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ds=class extends us{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fs={type:`move`},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ds;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ms={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hs={h:0,s:0,l:0},gs={h:0,s:0,l:0};function _s(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xa.workingColorSpace){return this.r=e,this.g=t,this.b=n,xa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xa.workingColorSpace){if(e=ca(e,1),t=sa(t,0,1),n=sa(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_s(i,r,e+1/3),this.g=_s(i,r,e),this.b=_s(i,r,e-1/3)}return xa.colorSpaceToWorking(this,r),this}setStyle(e,t=ui){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=ms[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return xa.workingToColorSpace(vs.copy(this),e),Math.round(sa(vs.r*255,0,255))*65536+Math.round(sa(vs.g*255,0,255))*256+Math.round(sa(vs.b*255,0,255))}getHexString(e=ui){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xa.workingColorSpace){xa.workingToColorSpace(vs.copy(this),t);let n=vs.r,r=vs.g,i=vs.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xa.workingColorSpace){return xa.workingToColorSpace(vs.copy(this),t),e.r=vs.r,e.g=vs.g,e.b=vs.b,e}getStyle(e=ui){xa.workingToColorSpace(vs.copy(this),e);let t=vs.r,n=vs.g,r=vs.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(gs);let n=la(hs.h,gs.h,t),r=la(hs.s,gs.s,t),i=la(hs.l,gs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vs=new Y;Y.NAMES=ms;var ys=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends us{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bo,this.environmentIntensity=1,this.environmentRotation=new bo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xs=new q,Ss=new q,Cs=new q,ws=new q,Ts=new q,Es=new q,ec=new q,tc=new q,nc=new q,rc=new q,ic=new ao,ac=new ao,oc=new ao,sc=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xs.subVectors(e,t),r.cross(xs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xs.subVectors(r,t),Ss.subVectors(n,t),Cs.subVectors(e,t);let a=xs.dot(xs),o=xs.dot(Ss),s=xs.dot(Cs),c=Ss.dot(Ss),l=Ss.dot(Cs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ws)!==null&&ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ws)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ws.x),s.addScaledVector(a,ws.y),s.addScaledVector(o,ws.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ic.setScalar(0),ac.setScalar(0),oc.setScalar(0),ic.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ic,i.x),a.addScaledVector(ac,i.y),a.addScaledVector(oc,i.z),a}static isFrontFacing(e,t,n,r){return xs.subVectors(n,t),Ss.subVectors(e,t),xs.cross(Ss).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xs.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),xs.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ts.subVectors(r,n),Es.subVectors(i,n),tc.subVectors(e,n);let s=Ts.dot(tc),c=Es.dot(tc);if(s<=0&&c<=0)return t.copy(n);nc.subVectors(e,r);let l=Ts.dot(nc),u=Es.dot(nc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ts,a);rc.subVectors(e,i);let f=Ts.dot(rc),p=Es.dot(rc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Es,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ec.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ec,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cc=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(uc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(uc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=uc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,uc):uc.fromBufferAttribute(r,t),uc.applyMatrix4(e.matrixWorld),this.expandByPoint(uc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,uc),uc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vc),yc.subVectors(this.max,vc),fc.subVectors(e.a,vc),pc.subVectors(e.b,vc),mc.subVectors(e.c,vc),hc.subVectors(pc,fc),gc.subVectors(mc,pc),_c.subVectors(fc,mc);let t=[0,-hc.z,hc.y,0,-gc.z,gc.y,0,-_c.z,_c.y,hc.z,0,-hc.x,gc.z,0,-gc.x,_c.z,0,-_c.x,-hc.y,hc.x,0,-gc.y,gc.x,0,-_c.y,_c.x,0];return!Sc(t,fc,pc,mc,yc)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,fc,pc,mc,yc))?!1:(bc.crossVectors(hc,gc),t=[bc.x,bc.y,bc.z],Sc(t,fc,pc,mc,yc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,uc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(uc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(lc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lc=[new q,new q,new q,new q,new q,new q,new q,new q],uc=new q,dc=new cc,fc=new q,pc=new q,mc=new q,hc=new q,gc=new q,_c=new q,vc=new q,yc=new q,bc=new q,xc=new q;function Sc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xc.fromArray(e,a);let o=i.x*Math.abs(xc.x)+i.y*Math.abs(xc.y)+i.z*Math.abs(xc.z),s=t.dot(xc),c=n.dot(xc),l=r.dot(xc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cc=new q,wc=new K,Tc=0,Ec=class extends ta{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=hi,this.updateRanges=[],this.gpuType=wt,this.version=0,this._normalizationScale=e===void 0?void 0:da(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix4(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyNormalMatrix(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.transformDirection(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pa(e,this.array):Math.round(e*t)}},el=class extends Ec{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tl=class extends Ec{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends Ec{constructor(e,t,n){super(new Float32Array(e),t,n)}},nl=new cc,rl=new q,il=new q,al=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(il)),this.expandByPoint(rl.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ol=0,sl=new J,cl=new us,ll=new q,ul=new cc,dl=new cc,fl=new q,pl=class e extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ol++}),this.uuid=oa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vi(e)?tl:el)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _a().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sl.makeRotationFromQuaternion(e),this.applyMatrix4(sl),this}rotateX(e){return sl.makeRotationX(e),this.applyMatrix4(sl),this}rotateY(e){return sl.makeRotationY(e),this.applyMatrix4(sl),this}rotateZ(e){return sl.makeRotationZ(e),this.applyMatrix4(sl),this}translate(e,t,n){return sl.makeTranslation(e,t,n),this.applyMatrix4(sl),this}scale(e,t,n){return sl.makeScale(e,t,n),this.applyMatrix4(sl),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ll).negate(),this.translate(ll.x,ll.y,ll.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ul.setFromBufferAttribute(n),this.morphTargetsRelative?(fl.addVectors(this.boundingBox.min,ul.min),this.boundingBox.expandByPoint(fl),fl.addVectors(this.boundingBox.max,ul.max),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(ul.min),this.boundingBox.expandByPoint(ul.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new al);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(ul.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dl.setFromBufferAttribute(n),this.morphTargetsRelative?(fl.addVectors(ul.min,dl.min),ul.expandByPoint(fl),fl.addVectors(ul.max,dl.max),ul.expandByPoint(fl)):(ul.expandByPoint(dl.min),ul.expandByPoint(dl.max))}ul.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fl.fromBufferAttribute(a,t),o&&(ll.fromBufferAttribute(e,t),fl.add(ll)),r=Math.max(r,n.distanceToSquared(fl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ec(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ec(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fl.fromBufferAttribute(e,t),fl.normalize(),e.setXYZ(t,fl.x,fl.y,fl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ec(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=hi,this.updateRanges=[],this.version=0,this.uuid=oa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=oa()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var gl=new q,_l=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:da(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix4(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyNormalMatrix(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.transformDirection(e),this.setXYZ(t,gl.x,gl.y,gl.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ci(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ec(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ci(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pa(e,this.data.array):Math.round(e*t)}},vl=new q,yl=new q,bl=new _a,xl=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vl.subVectors(n,t).cross(yl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bl.getNormalMatrix(e),r=this.coplanarPoint(vl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sl=0,Cl=class extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=oa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wl=class extends Cl{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tl,El=new q,eu=new q,tu=new q,nu=new K,ru=new K,iu=new J,au=new q,ou=new q,su=new q,cu=new K,lu=new K,uu=new K,du=class extends us{constructor(e=new wl){if(super(),this.isSprite=!0,this.type=`Sprite`,Tl===void 0){Tl=new pl;let e=new ml(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Tl.setIndex([0,1,2,0,2,3]),Tl.setAttribute(`position`,new _l(e,3,0,!1)),Tl.setAttribute(`uv`,new _l(e,2,3,!1))}this.geometry=Tl,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),eu.setFromMatrixScale(this.matrixWorld),iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eu.multiplyScalar(-tu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fu(au.set(-.5,-.5,0),tu,a,eu,r,i),fu(ou.set(.5,-.5,0),tu,a,eu,r,i),fu(su.set(.5,.5,0),tu,a,eu,r,i),cu.set(0,0),lu.set(1,0),uu.set(1,1);let o=e.ray.intersectTriangle(au,ou,su,!1,El);if(o===null&&(fu(ou.set(-.5,.5,0),tu,a,eu,r,i),lu.set(0,1),(o=e.ray.intersectTriangle(au,su,ou,!1,El))===null))return;let s=e.ray.origin.distanceTo(El);s<e.near||s>e.far||t.push({distance:s,point:El.clone(),uv:sc.getInterpolation(El,au,ou,su,cu,lu,uu,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fu(e,t,n,r,i,a){nu.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ru.copy(nu):(ru.x=a*nu.x-i*nu.y,ru.y=i*nu.x+a*nu.y),e.copy(t),e.x+=ru.x,e.y+=ru.y,e.applyMatrix4(iu)}var pu=new q,mu=new q,hu=new q,gu=new q,_u=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pu.copy(this.origin).addScaledVector(this.direction,t),pu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mu.copy(e).add(t).multiplyScalar(.5),hu.copy(t).sub(e).normalize(),gu.copy(this.origin).sub(mu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hu),o=gu.dot(this.direction),s=-gu.dot(hu),c=gu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mu).addScaledVector(hu,d),f}intersectSphere(e,t){if(e.radius<0)return null;pu.subVectors(e.center,this.origin);let n=pu.dot(this.direction),r=pu.dot(pu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,F=j-ee*N,oe=M-P*N,I=F*ae-oe*ie,se=ne*oe-re*F,ce=ie*re-ae*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vu=class extends Cl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new J,bu=new _u,xu=new al,Su=new q,Cu=new q,wu=new q,Tu=new q,Eu=new q,ed=new q,td=new q,nd=new q,Z=class extends us{constructor(e=new pl,t=new vu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ed.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Eu.fromBufferAttribute(s,e),a?ed.addScaledVector(Eu,r):ed.addScaledVector(Eu.sub(t),r))}t.add(ed)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xu.copy(n.boundingSphere),xu.applyMatrix4(i),bu.copy(e.ray).recast(e.near),xu.containsPoint(bu.origin)===!1&&(bu.intersectSphere(xu,Su)===null||bu.origin.distanceToSquared(Su)>(e.far-e.near)**2)||(yu.copy(i).invert(),bu.copy(e.ray).applyMatrix4(yu),(n.boundingBox===null||bu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=id(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=id(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=id(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=id(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nd.copy(s),nd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nd);return c<n.near||c>n.far?null:{distance:c,point:nd.clone(),object:e}}function id(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Cu),e.getVertexPosition(c,wu),e.getVertexPosition(l,Tu);let u=rd(e,t,n,r,Cu,wu,Tu,td);if(u){let e=new q;sc.getBarycoord(td,Cu,wu,Tu,e),i&&(u.uv=sc.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=sc.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=sc.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};sc.getNormal(Cu,wu,Tu,t.normal),u.face=t,u.barycoord=e}return u}var ad=new ao,od=new ao,sd=new ao,cd=new ao,ld=new J,ud=new q,dd=new al,fd=new J,pd=new _u,md=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ut,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cc),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ud),this.boundingBox.expandByPoint(ud)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new al),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ud),this.boundingSphere.expandByPoint(ud)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dd.copy(this.boundingSphere),dd.applyMatrix4(r),e.ray.intersectsSphere(dd)!==!1&&(fd.copy(r).invert(),pd.copy(e.ray).applyMatrix4(fd),this.boundingBox===null||pd.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,pd))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ao,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():U(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;od.fromBufferAttribute(r.attributes.skinIndex,e),sd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ad.copy(t),t.set(0,0,0,0)):(ad.set(t.x,t.y,t.z,1),t.set(0,0,0)),ad.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=sd.getComponent(e);if(r!==0){let i=od.getComponent(e);ld.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(cd.copy(ad).applyMatrix4(ld),r)}}return t.isVector4&&(t.w=ad.w),t.applyMatrix4(this.bindMatrixInverse)}},hd=class extends us{constructor(){super(),this.isBone=!0,this.type=`Bone`}},gd=class extends io{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mt,l=mt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=new J,vd=new J,yd=class e{constructor(e=[],t=[]){this.uuid=oa(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){U(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:vd;_d.multiplyMatrices(i,t[r]),_d.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gd(t,e,e,sn,wt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(U(`Skeleton: No bone found with UUID:`,r),i=new hd),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},bd=class extends Ec{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xd=new J,Sd=new J,Cd=[],wd=new cc,Td=new J,Ed=new Z,ef=new al,tf=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Td)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xd),wd.copy(e.boundingBox).applyMatrix4(xd),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new al),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xd),ef.copy(e.boundingSphere).applyMatrix4(xd),this.boundingSphere.union(ef)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ed.geometry=this.geometry,Ed.material=this.material,Ed.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(n),e.ray.intersectsSphere(ef)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xd),Sd.multiplyMatrices(n,xd),Ed.matrixWorld=Sd,Ed.raycast(e,Cd);for(let e=0,n=Cd.length;e<n;e++){let n=Cd[e];n.instanceId=i,n.object=this,t.push(n)}Cd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gd(new Float32Array(r*this.count),r,this.count,un,wt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nf=new al,rf=new K(.5,.5),af=new q,of=class{constructor(e=new xl,t=new xl,n=new xl,r=new xl,i=new xl,a=new xl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nf)}intersectsSprite(e){return nf.center.set(0,0,0),nf.radius=.7071067811865476+rf.distanceTo(e.center),nf.applyMatrix4(e.matrixWorld),this.intersectsSphere(nf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(af.x=r.normal.x>0?e.max.x:e.min.x,af.y=r.normal.y>0?e.max.y:e.min.y,af.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(af)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sf=new J,cf=class e{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new of),n[e].setFromProjectionMatrix(sf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new of),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lf=class extends Cl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uf=new q,df=new q,ff=new J,pf=new _u,mf=new al,hf=new q,gf=new q,_f=class extends us{constructor(e=new pl,t=new lf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)uf.fromBufferAttribute(t,e-1),df.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=uf.distanceTo(df);e.setAttribute(`lineDistance`,new X(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mf.copy(n.boundingSphere),mf.applyMatrix4(r),mf.radius+=i,e.ray.intersectsSphere(mf)===!1)return;ff.copy(r).invert(),pf.copy(e.ray).applyMatrix4(ff);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=vf(this,e,pf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=vf(this,e,pf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=vf(this,e,pf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=vf(this,e,pf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(uf.fromBufferAttribute(s,i),df.fromBufferAttribute(s,a),n.distanceSqToSegment(uf,df,hf,gf)>r)return;hf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(hf);if(!(c<t.near||c>t.far))return{distance:c,point:gf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var yf=new q,bf=new q,xf=class extends _f{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)yf.fromBufferAttribute(t,e),bf.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+yf.distanceTo(bf);e.setAttribute(`lineDistance`,new X(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Sf=class extends _f{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Cf=class extends Cl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new J,Tf=new _u,Ef=new al,ep=new q,tp=class extends us{constructor(e=new pl,t=new Cf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ef.copy(n.boundingSphere),Ef.applyMatrix4(r),Ef.radius+=i,e.ray.intersectsSphere(Ef)===!1)return;wf.copy(r).invert(),Tf.copy(e.ray).applyMatrix4(wf);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ep.fromBufferAttribute(l,n),np(ep,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ep.fromBufferAttribute(l,a),np(ep,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function np(e,t,n,r,i,a,o){let s=Tf.distanceSqToPoint(e);if(s<n){let n=new q;Tf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var rp=class extends io{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ip=class extends io{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ap=class extends io{constructor(e,t,n=H,r,i,a,o=mt,s=mt,c,l=cn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},op=class extends ap{constructor(e,t=H,n=301,r,i,a=mt,o=mt,s,c=cn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sp=class extends io{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cp=class e extends pl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lp=class e extends pl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},up=class e extends pl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dp=class e extends up{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fp=class e extends pl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sa(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sa(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mp=class extends pp{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hp=class extends mp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _p=new q,vp=new q,yp=new gp,bp=new gp,xp=new gp,Sp=class extends pp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vp.subVectors(r[0],r[1]).add(r[0]),c=vp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_p.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_p),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bp.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xp.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bp.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xp.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yp.calc(s),bp.calc(s),xp.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wp(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Ep=class extends pp{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tp(e,r.x,i.x,a.x,o.x),Tp(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},em=class extends pp{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tp(e,r.x,i.x,a.x,o.x),Tp(e,r.y,i.y,a.y,o.y),Tp(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tm=class extends pp{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nm=class extends pp{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rm=class extends pp{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wp(e,r.x,i.x,a.x),wp(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},im=class extends pp{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wp(e,r.x,i.x,a.x),wp(e,r.y,i.y,a.y),wp(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},am=class extends pp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cp(o,s.x,c.x,l.x,u.x),Cp(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},om=Object.freeze({__proto__:null,ArcCurve:hp,CatmullRomCurve3:Sp,CubicBezierCurve:Ep,CubicBezierCurve3:em,EllipseCurve:mp,LineCurve:tm,LineCurve3:nm,QuadraticBezierCurve:rm,QuadraticBezierCurve3:im,SplineCurve:am}),sm=class extends pp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new om[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new om[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cm=class extends sm{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tm(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rm(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ep(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new am([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lm=class extends cm{constructor(e){super(e),this.uuid=oa(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cm().fromJSON(n))}return this}};function um(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vm(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pm(a,o,n,s,c,l,0),o}function dm(e,t,n,r,i){let a;if(i===hh(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fh(i/r|0,e[i],e[i+1],a);return a&&ih(a,a.next)&&(ph(a),a=a.next),a}function fm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ih(n,n.next)||rh(n.prev,n,n.next)===0)){if(ph(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cm(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hm(e,r,i,a):mm(e))t.push(c.i,e.i,l.i),ph(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gm(fm(e),t),pm(e,t,n,r,i,a,2)):o===2&&_m(e,t,n,r,i,a):pm(fm(e),t,n,r,i,a,1);break}}}function mm(e){let t=e.prev,n=e,r=e.next;if(rh(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&th(i,s,a,c,o,l,m.x,m.y)&&rh(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rh(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Tm(p,m,t,n,r),v=Tm(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&th(s,u,c,d,l,f,y.x,y.y)&&rh(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&th(s,u,c,d,l,f,b.x,b.y)&&rh(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&th(s,u,c,d,l,f,y.x,y.y)&&rh(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&th(s,u,c,d,l,f,b.x,b.y)&&rh(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ih(r,i)&&ah(r,n,n.next,i)&&lh(r,i)&&lh(i,r)&&(t.push(r.i,n.i,i.i),ph(n),ph(n.next),n=e=i),n=n.next}while(n!==e);return fm(n)}function _m(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nh(o,e)){let s=dh(o,e);o=fm(o,o.next),s=fm(s,s.next),pm(o,t,n,r,i,a,0),pm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vm(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Em(o))}i.sort(ym);for(let e=0;e<i.length;e++)n=bm(i[e],n);return n}function ym(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bm(e,t){let n=xm(e,t);if(!n)return t;let r=dh(n,e);return fm(r,r.next),fm(n,n.next)}function xm(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ih(e,n))return n;do{if(ih(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&eh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sm(e,t){return rh(e.prev,e,t.prev)<0&&rh(t.next,e,e.next)<0}function Cm(e,t,n,r){let i=e;do i.z===0&&(i.z=Tm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wm(i)}function wm(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Tm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Em(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function eh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function th(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&eh(e,t,n,r,i,a,o,s)}function nh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ch(e,t)&&(lh(e,t)&&lh(t,e)&&uh(e,t)&&(rh(e.prev,e,t.prev)||rh(e,t.prev,t))||ih(e,t)&&rh(e.prev,e,e.next)>0&&rh(t.prev,t,t.next)>0)}function rh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ih(e,t){return e.x===t.x&&e.y===t.y}function ah(e,t,n,r){let i=sh(rh(e,t,n)),a=sh(rh(e,t,r)),o=sh(rh(n,r,e)),s=sh(rh(n,r,t));return!!(i!==a&&o!==s||i===0&&oh(e,n,t)||a===0&&oh(e,r,t)||o===0&&oh(n,e,r)||s===0&&oh(n,t,r))}function oh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sh(e){return e>0?1:e<0?-1:0}function ch(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ah(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lh(e,t){return rh(e.prev,e,e.next)<0?rh(e,t,e.next)>=0&&rh(e,e.prev,t)>=0:rh(e,t,e.prev)<0||rh(e,e.next,t)<0}function uh(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function dh(e,t){let n=mh(e.i,e.x,e.y),r=mh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fh(e,t,n,r){let i=mh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ph(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hh(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gh=class{static triangulate(e,t,n=2){return um(e,t,n)}},_h=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vh(e),yh(n,e);let a=e.length;t.forEach(vh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yh(n,t[e]);let o=gh.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bh=class e extends pl{constructor(e=new lm([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xh:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!_h.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];_h.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=_h.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=_h.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);F(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function F(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sh(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new om[i.type]().fromJSON(i)),new e(r,t.options)}},xh={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function Sh(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ch=class e extends fp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wh=class e extends pl{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=sa(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`uv`,new X(o,2)),this.setAttribute(`normal`,new X(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Th=class e extends fp{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eh=class e extends pl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},eg=class e extends pl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new K;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new X(s,3)),this.setAttribute(`normal`,new X(c,3)),this.setAttribute(`uv`,new X(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tg=class e extends pl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ng=class e extends pl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rg=class e extends pl{constructor(e=new im(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new om[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ig(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(og(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(og(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ag(e){let t={};for(let n=0;n<e.length;n++){let r=ig(e[n]);for(let e in r)t[e]=r[e]}return t}function og(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xa.workingColorSpace}var lg={clone:ig,merge:ag},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fg=class extends Cl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ig(e.uniforms),this.uniformsGroups=sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ao().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _a().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pg=class extends fg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Q=class extends Cl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mg=class extends Q{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sa(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ti(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ti(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hg=class extends Cl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=li,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gg=class extends Cl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _g(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function yg(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function bg(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function xg(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Sg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cg=class extends Sg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ii,endingEnd:ii}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ai:i=e,o=2*t-n;break;case oi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ai:a=e,s=2*n-t;break;case oi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wg=class extends Sg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tg=class extends Sg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Eg=class extends Sg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=n_(n,t,g,y,r);i[p]=e_(x,o,_,b,m)}return i}};function e_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function t_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function n_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=e_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=t_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var r_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_g(t,this.TimeBufferType),this.values=_g(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_g(e.times,Array),values:_g(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vg(e.settings)&&(n.settings={inTangents:_g(e.settings.inTangents,Array),outTangents:_g(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ei:t=this.InterpolantFactoryMethodDiscrete;break;case ti:t=this.InterpolantFactoryMethodLinear;break;case ni:t=this.InterpolantFactoryMethodSmooth;break;case ri:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ei;case this.InterpolantFactoryMethodLinear:return ti;case this.InterpolantFactoryMethodSmooth:return ni;case this.InterpolantFactoryMethodBezier:return ri}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vg(this.settings)&&(i_(this.settings.inTangents,e),i_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vg(this.settings)&&(a_(this.settings.inTangents,e),a_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ni,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function i_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function a_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}r_.prototype.ValueTypeName=``,r_.prototype.TimeBufferType=Float32Array,r_.prototype.ValueBufferType=Float32Array,r_.prototype.DefaultInterpolation=ti;var o_=class extends r_{constructor(e,t,n){super(e,t,n)}};o_.prototype.ValueTypeName=`bool`,o_.prototype.ValueBufferType=Array,o_.prototype.DefaultInterpolation=ei,o_.prototype.InterpolantFactoryMethodLinear=void 0,o_.prototype.InterpolantFactoryMethodSmooth=void 0;var s_=class extends r_{constructor(e,t,n,r){super(e,t,n,r)}};s_.prototype.ValueTypeName=`color`;var c_=class extends r_{constructor(e,t,n,r){super(e,t,n,r)}};c_.prototype.ValueTypeName=`number`;var l_=class extends Sg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ma.slerpFlat(i,0,a,c-o,a,c,s);return i}},u_=class extends r_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new l_(this.times,this.values,this.getValueSize(),e)}};u_.prototype.ValueTypeName=`quaternion`,u_.prototype.InterpolantFactoryMethodSmooth=void 0;var d_=class extends r_{constructor(e,t,n){super(e,t,n)}};d_.prototype.ValueTypeName=`string`,d_.prototype.ValueBufferType=Array,d_.prototype.DefaultInterpolation=ei,d_.prototype.InterpolantFactoryMethodLinear=void 0,d_.prototype.InterpolantFactoryMethodSmooth=void 0;var f_=class extends r_{constructor(e,t,n,r){super(e,t,n,r)}};f_.prototype.ValueTypeName=`vector`;var p_=class{constructor(e=``,t=-1,n=[],r=si){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=oa(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(h_(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(r_.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=yg(o);o=bg(o,1,c),s=bg(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new c_(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m_(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return c_;case`vector`:case`vector2`:case`vector3`:case`vector4`:return f_;case`color`:return s_;case`quaternion`:return u_;case`bool`:case`boolean`:return o_;case`string`:return d_}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function h_(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=m_(e.type),n;if(e.times===void 0){let t=[],n=[];xg(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),vg(e.settings)&&(n.settings={inTangents:_g(e.settings.inTangents,Float32Array),outTangents:_g(e.settings.outTangents,Float32Array)}),n}var g_={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(__(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!__(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function __(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var v_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},y_=class{constructor(e){this.manager=e===void 0?v_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};y_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var b_={},x_=class extends Error{constructor(e,t){super(e),this.response=t}},S_=class extends y_{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=g_.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(b_[e]!==void 0){b_[e].push({onLoad:t,onProgress:n,onError:r});return}b_[e]=[],b_[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&U(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=b_[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new x_(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{g_.add(`file:${e}`,t);let n=b_[e];delete b_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=b_[e];if(n===void 0)throw this.manager.itemError(e),t;delete b_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},C_=new WeakMap,w_=class extends y_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g_.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=C_.get(a);e===void 0&&(e=[],C_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=bi(`img`);function s(){l(),t&&t(this);let n=C_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}C_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),g_.remove(`image:${e}`);let n=C_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}C_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),g_.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},T_=class extends y_{constructor(e){super(e)}load(e,t,n,r){let i=new io,a=new w_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},E_=class extends us{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},e1=class extends E_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(us.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},t1=new J,n1=new q,r1=new q,i1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=bt,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new of,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ao(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;n1.setFromMatrixPosition(e.matrixWorld),t.position.copy(n1),r1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){t1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(t1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(t1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},a1=new q,o1=new ma,s1=new q,c1=class extends us{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(a1,o1,s1),s1.x===1&&s1.y===1&&s1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(a1,o1,s1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(a1,o1,s1),s1.x===1&&s1.y===1&&s1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(a1,o1,s1.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},l1=new q,u1=new K,d1=new K,f1=class extends c1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){l1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(l1.x,l1.y).multiplyScalar(-e/l1.z),l1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(l1.x,l1.y).multiplyScalar(-e/l1.z)}getViewSize(e,t){return this.getViewBounds(e,u1,d1),t.subVectors(d1,u1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},p1=class extends i1{constructor(){super(new f1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=aa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},m1=class extends E_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(us.DEFAULT_UP),this.updateMatrix(),this.target=new us,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new p1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},h1=class extends i1{constructor(){super(new f1(90,1,.5,500)),this.isPointLightShadow=!0}},g1=class extends E_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new h1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_1=class extends c1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},v1=class extends i1{constructor(){super(new _1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},y1=class extends E_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(us.DEFAULT_UP),this.updateMatrix(),this.target=new us,this.shadow=new v1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},b1=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},x1=new WeakMap,S1=class extends y_{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&U(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&U(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g_.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{x1.has(a)===!0?(r&&r(x1.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return g_.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),x1.set(s,t),g_.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});g_.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},C1=-90,w1=1,T1=class extends us{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new f1(C1,w1,e,t);r.layers=this.layers,this.add(r);let i=new f1(C1,w1,e,t);i.layers=this.layers,this.add(i);let a=new f1(C1,w1,e,t);a.layers=this.layers,this.add(a);let o=new f1(C1,w1,e,t);o.layers=this.layers,this.add(o);let s=new f1(C1,w1,e,t);s.layers=this.layers,this.add(s);let c=new f1(C1,w1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},E1=class extends f1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},e0=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){ma.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;ma.multiplyQuaternionsFlat(e,a,e,t,e,n),ma.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},t0=RegExp(`[\\[\\]\\.:\\/]`,`g`),n0=`[^\\[\\]\\.:\\/]`,r0=`((?:WC+[\\/:])*)`.replace(`WC`,n0),i0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,n0),a0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,n0),o0=RegExp(`^`+r0+`([^\\[\\]:\\/]+)?`+i0+a0+`$`),s0=[`material`,`materials`,`bones`,`map`],c0=class{constructor(e,t,n){let r=n||l0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},l0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(t0,``)}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);s0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};l0.Composite=c0,l0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},l0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},l0.prototype.GetterByBindingType=[l0.prototype._getValue_direct,l0.prototype._getValue_array,l0.prototype._getValue_arrayElement,l0.prototype._getValue_toArray],l0.prototype.SetterByBindingTypeAndVersioning=[[l0.prototype._setValue_direct,l0.prototype._setValue_direct_setNeedsUpdate,l0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[l0.prototype._setValue_array,l0.prototype._setValue_array_setNeedsUpdate,l0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[l0.prototype._setValue_arrayElement,l0.prototype._setValue_arrayElement_setNeedsUpdate,l0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[l0.prototype._setValue_fromArray,l0.prototype._setValue_fromArray_setNeedsUpdate,l0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u0=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ii,endingEnd:ii};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Tr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case ci:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case si:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Er;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=ai,r.endingEnd=ai):(r.endingStart=e?this.zeroSlopeAtStart?ai:ii:oi,r.endingEnd=t?this.zeroSlopeAtEnd?ai:ii:oi)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},d0=new Float32Array(1),f0=class extends ta{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new e0(l0.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new wg(new Float32Array(2),new Float32Array(2),1,d0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?p_.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?si:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new u0(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?p_.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function p0(e,t,n,r){let i=m0(r);switch(n){case an:return e*t;case un:case dn:return e*t/i.components*i.byteLength;case fn:case pn:return e*t*2/i.components*i.byteLength;case on:return e*t*3/i.components*i.byteLength;case sn:case mn:return e*t*4/i.components*i.byteLength;case hn:case gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _n:case vn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bn:case Sn:return Math.max(e,16)*Math.max(t,8)/4;case yn:case xn:return Math.max(e,8)*Math.max(t,8)/2;case Cn:case wn:case En:case er:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tn:case tr:case nr:case rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ir:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ar:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case or:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ur:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _r:case vr:case yr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case br:case xr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Sr:case Cr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function m0(e){switch(e){case bt:case xt:return{byteLength:1,components:1};case Ct:case St:case Tt:return{byteLength:2,components:1};case Et:case en:return{byteLength:2,components:4};case H:case V:case wt:return{byteLength:4,components:1};case nn:case rn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function h0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function g0(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var _0={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _a},alphaMap:{value:null},alphaMapTransform:{value:new _a},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _a}},envmap:{envMap:{value:null},envMapRotation:{value:new _a},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _a}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _a}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _a},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _a},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _a},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _a}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _a}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _a}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _a},alphaTest:{value:0},uvTransform:{value:new _a}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _a},alphaMap:{value:null},alphaMapTransform:{value:new _a},alphaTest:{value:0}}},v0={basic:{uniforms:ag([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:_0.meshbasic_vert,fragmentShader:_0.meshbasic_frag},lambert:{uniforms:ag([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:_0.meshlambert_vert,fragmentShader:_0.meshlambert_frag},phong:{uniforms:ag([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_0.meshphong_vert,fragmentShader:_0.meshphong_frag},standard:{uniforms:ag([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_0.meshphysical_vert,fragmentShader:_0.meshphysical_frag},toon:{uniforms:ag([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:_0.meshtoon_vert,fragmentShader:_0.meshtoon_frag},matcap:{uniforms:ag([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:_0.meshmatcap_vert,fragmentShader:_0.meshmatcap_frag},points:{uniforms:ag([$.points,$.fog]),vertexShader:_0.points_vert,fragmentShader:_0.points_frag},dashed:{uniforms:ag([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_0.linedashed_vert,fragmentShader:_0.linedashed_frag},depth:{uniforms:ag([$.common,$.displacementmap]),vertexShader:_0.depth_vert,fragmentShader:_0.depth_frag},normal:{uniforms:ag([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:_0.meshnormal_vert,fragmentShader:_0.meshnormal_frag},sprite:{uniforms:ag([$.sprite,$.fog]),vertexShader:_0.sprite_vert,fragmentShader:_0.sprite_frag},background:{uniforms:{uvTransform:{value:new _a},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_0.background_vert,fragmentShader:_0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _a}},vertexShader:_0.backgroundCube_vert,fragmentShader:_0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_0.cube_vert,fragmentShader:_0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_0.equirect_vert,fragmentShader:_0.equirect_frag},distance:{uniforms:ag([$.common,$.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_0.distance_vert,fragmentShader:_0.distance_frag},shadow:{uniforms:ag([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:_0.shadow_vert,fragmentShader:_0.shadow_frag}};v0.physical={uniforms:ag([v0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _a},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _a},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _a},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _a},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _a},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _a},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _a},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _a},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _a},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _a},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _a},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _a},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _a}}]),vertexShader:_0.meshphysical_vert,fragmentShader:_0.meshphysical_frag};var y0={r:0,b:0,g:0},b0=new J,x0=new _a;x0.set(-1,0,0,0,1,0,0,0,1);function S0(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(y0,cg(e)),n.buffers.color.setClear(y0.r,y0.g,y0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new cp(1,1,1),new fg({name:`BackgroundCubeMaterial`,uniforms:ig(v0.backgroundCube.uniforms),vertexShader:v0.backgroundCube.vertexShader,fragmentShader:v0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(x0),l.material.toneMapped=xa.getTransfer(i.colorSpace)!==pi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new Eh(2,2),new fg({name:`BackgroundMaterial`,uniforms:ig(v0.background.uniforms),vertexShader:v0.background.vertexShader,fragmentShader:v0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xa.getTransfer(i.colorSpace)!==pi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function C0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function w0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function T0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function E0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xl,s=new _a,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ev=class extends so{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cp(5,5,5),i=new fg({name:`CubemapFromEquirect`,uniforms:ig(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_t),new T1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tv=256,nv=3,rv=20,iv=256,av=16,ov=3,sv=new q,cv=new Y,lv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new T1(1,10,null),this._boxMesh=new Z(new cp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cv));let h=new T1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tv,ua(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uv(e,!1,!1),n=Math.log2(e)-nv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=pv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/av);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ov)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(iv*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function uv(e,t,n){return new ev(e,{minFilter:yt,generateMipmaps:t,type:Tt,colorSpace:di,depthBuffer:n})}function dv(e,t,n){return new fg({name:e,uniforms:t,vertexShader:_0.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fv(){return dv(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pv(){return dv(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:av}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mv(){return dv(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hv(){return dv(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gv(){return dv(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _v(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ev(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new lv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ti(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?tl:el)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sv(e,t,n){let r=new WeakMap,i=new ao;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new co(h,p,m,u);g.type=wt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Cv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tv(e,t,n,r,i,a){let o=new so(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pl;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new pg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new _1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new so(t,n,{type:Tt,depthBuffer:!1,stencilBuffer:!1}),c=new so(t,n,{type:Tt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ap(t,n),a===!0&&(l.format=ln,l.type=tn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ev=new io,ey=new ap(1,1),ty=new op(1),ny=new co,ry=new lo,iy=new rp,ay=[],oy=[],sy=new Float32Array(16),cy=new Float32Array(9),ly=new Float32Array(4);function uy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ay[i];if(a===void 0&&(a=new Float32Array(i),ay[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function py(e,t){let n=oy[t];n===void 0&&(n=new Int32Array(t),oy[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function my(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dy(n,t))return;e.uniform2fv(this.addr,t),fy(n,t)}}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dy(n,t))return;e.uniform3fv(this.addr,t),fy(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dy(n,t))return;e.uniform4fv(this.addr,t),fy(n,t)}}function vy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fy(n,t)}else{if(dy(n,r))return;ly.set(r),e.uniformMatrix2fv(this.addr,!1,ly),fy(n,r)}}function yy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fy(n,t)}else{if(dy(n,r))return;cy.set(r),e.uniformMatrix3fv(this.addr,!1,cy),fy(n,r)}}function by(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fy(n,t)}else{if(dy(n,r))return;sy.set(r),e.uniformMatrix4fv(this.addr,!1,sy),fy(n,r)}}function xy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dy(n,t))return;e.uniform2iv(this.addr,t),fy(n,t)}}function Cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dy(n,t))return;e.uniform3iv(this.addr,t),fy(n,t)}}function wy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dy(n,t))return;e.uniform4iv(this.addr,t),fy(n,t)}}function Ty(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dy(n,t))return;e.uniform2uiv(this.addr,t),fy(n,t)}}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dy(n,t))return;e.uniform3uiv(this.addr,t),fy(n,t)}}function t2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dy(n,t))return;e.uniform4uiv(this.addr,t),fy(n,t)}}function n2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n2(ey):Ev,n.setTexture2D(t||a,i)}function i2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ry,i)}function a2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n2(ty):iy,n.setTextureCube(t||a,i)}function o2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ny,i)}function s2(e){switch(e){case 5126:return my;case 35664:return hy;case 35665:return gy;case 35666:return _y;case 35674:return vy;case 35675:return yy;case 35676:return by;case 5124:case 35670:return xy;case 35667:case 35671:return Sy;case 35668:case 35672:return Cy;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ey;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return o2}}function c2(e,t){e.uniform1fv(this.addr,t)}function l2(e,t){let n=uy(t,this.size,2);e.uniform2fv(this.addr,n)}function u2(e,t){let n=uy(t,this.size,3);e.uniform3fv(this.addr,n)}function d2(e,t){let n=uy(t,this.size,4);e.uniform4fv(this.addr,n)}function f2(e,t){let n=uy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p2(e,t){let n=uy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m2(e,t){let n=uy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h2(e,t){e.uniform1iv(this.addr,t)}function g2(e,t){e.uniform2iv(this.addr,t)}function _2(e,t){e.uniform3iv(this.addr,t)}function v2(e,t){e.uniform4iv(this.addr,t)}function y2(e,t){e.uniform1uiv(this.addr,t)}function b2(e,t){e.uniform2uiv(this.addr,t)}function x2(e,t){e.uniform3uiv(this.addr,t)}function S2(e,t){e.uniform4uiv(this.addr,t)}function C2(e,t,n){let r=this.cache,i=t.length,a=py(n,i),o;dy(r,a)||(e.uniform1iv(this.addr,a),fy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n2(ey):Ev;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w2(e,t,n){let r=this.cache,i=t.length,a=py(n,i);dy(r,a)||(e.uniform1iv(this.addr,a),fy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ry,a[e])}function T2(e,t,n){let r=this.cache,i=t.length,a=py(n,i),o;dy(r,a)||(e.uniform1iv(this.addr,a),fy(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n2(ty):iy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E2(e,t,n){let r=this.cache,i=t.length,a=py(n,i);dy(r,a)||(e.uniform1iv(this.addr,a),fy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ny,a[e])}function e4(e){switch(e){case 5126:return c2;case 35664:return l2;case 35665:return u2;case 35666:return d2;case 35674:return f2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return h2;case 35667:case 35671:return g2;case 35668:case 35672:return _2;case 35669:case 35673:return v2;case 5125:return y2;case 36294:return b2;case 36295:return x2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return E2}}var t4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s2(t.type)}},n4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e4(t.type)}},r4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i4=/(\w+)(\])?(\[|\.)?/g;function a4(e,t){e.seq.push(t),e.map[t.id]=t}function o4(e,t,n){let r=e.name,i=r.length;for(i4.lastIndex=0;;){let a=i4.exec(r),o=i4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a4(n,l===void 0?new t4(s,e,t):new n4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r4(s),a4(n,e)),n=e}}}var s4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l4=37297,u4=0;function d4(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var f4=new _a;function p4(e){xa._getMatrix(f4,xa.workingColorSpace,e);let t=`mat3( ${f4.elements.map(e=>e.toFixed(4))} )`;switch(xa.getTransfer(e)){case fi:return[t,`LinearTransferOETF`];case pi:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function m4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+d4(e.getShaderSource(t),r)}return i}var h4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g4=new q;function _4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function v4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function y4(e){return e!==``}function b4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S4=/^[ \t]*#include +<([\w\d./]+)>/gm;function C4(e){return e.replace(S4,w4)}function w4(e,t){let n=_0[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C4(n)}var T4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E4(e){return e.replace(T4,e3)}function e3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r3={302:`ENVMAP_MODE_REFRACTION`},i3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y4).join(`
`),p=_4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y4).join(`
`)).length>0&&(g+=`
`)):(h=[t3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y4).join(`
`),g=[t3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_0.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h4[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_0.colorspace_pars_fragment,function(e,t){let n=p4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xa.getLuminanceCoefficients(g4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g4.x.toFixed(4)}, ${g4.y.toFixed(4)}, ${g4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y4).join(`
`)),o=C4(o),o=b4(o,n),o=x4(o,n),s=C4(s),s=b4(s,n),s=x4(s,n),o=E4(o),s=E4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c4(i,i.VERTEX_SHADER,v),x=c4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m4(i,b,`vertex`),n=m4(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s4(i,m),w=v4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o3=0,s3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c3(e),t.set(e,n)),n}},c3=class{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}};function l3(e,t,n,r,i,a){let o=new xo,s=new s3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=v0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,B=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,et=_e&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?st.length-1:null,envMapSize:re?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:I,emissiveMap:se,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:B,transmission:_e,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&xa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&xa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=v0[t];n=lg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d3),r.length>1&&r.sort(t||f3),i.length>1&&i.sort(t||f3)}}}function m3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p3,e.set(t,[i])):n>=r.length?(i=new p3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function g3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _3=0;function v3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function y3(e){let t=new h3,n=g3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(v3);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=_3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function b3(e){let t=new y3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function x3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new b3(e),t.set(n,[a])):r>=i.length?(a=new b3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var S3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w3=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],T3=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],E3=new J,e6=new q,t6=new q;function n6(e,t,n){let r=new of,i=new K,a=new K,o=new ao,s=new hg,c=new gg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:S3,fragmentShader:C3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new pl;m.setAttribute(`position`,new Ec(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Z(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new so(i.x,i.y,{format:fn,type:Tt,minFilter:_t,magFilter:_t,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ap(i.x,i.y,wt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=cn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mt,d.map.depthTexture.magFilter=mt}else l.isPointLight?(d.map=new ev(i.x),d.map.depthTexture=new op(i.x,H)):(d.map=new so(i.x,i.y),d.map.depthTexture=new ap(i.x,i.y,H)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=cn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mt,d.map.depthTexture.magFilter=mt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e6.setFromMatrixPosition(l.matrixWorld),e.position.copy(e6),t6.copy(e.position),t6.add(w3[t]),e.up.copy(T3[t]),e.lookAt(t6),e.updateMatrixWorld(),n.makeTranslation(-e6.x,-e6.y,-e6.z),E3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(E3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new so(i.x,i.y,{format:fn,type:Tt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r6(e,t){let n=new function(){let t=!1,n=new ao,r=null,i=new ao(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ea[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new ao().fromArray(P),re=new ao().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),F(e.CULL_FACE),ce(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?oe(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):bi(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?fi:xa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[dt]:e.REPEAT,[ft]:e.CLAMP_TO_EDGE,[pt]:e.MIRRORED_REPEAT},ie={[mt]:e.NEAREST,[ht]:e.NEAREST_MIPMAP_NEAREST,[gt]:e.NEAREST_MIPMAP_LINEAR,[_t]:e.LINEAR,[vt]:e.LINEAR_MIPMAP_NEAREST,[yt]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function I(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=I(n.start,r.width,4),c=I(t.start,r.width,4);n.start<=i+1&&a===c&&I(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xa.getPrimaries(xa.workingColorSpace),r=o.colorSpace===``?null:xa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ln,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=p0(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=p0(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xa.getPrimaries(xa.workingColorSpace),r=o.colorSpace===``?null:xa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ln,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function a6(e,t){return{convert:function(n,r=``){let i,a=xa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,c6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fg({vertexShader:o6,fragmentShader:s6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new Eh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l6=class extends ta{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new c6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new f1;T.viewport=new ao;let E=new f1;E.viewport=new ao;let D=[T,E],O=new E1,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ps,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ps,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ps,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ln:cn,a=_.stencil?tn:H);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new so(d.textureWidth,d.textureHeight,{format:sn,type:bt,depthTexture:new ap(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new so(f.framebufferWidth,f.framebufferHeight,{format:sn,type:bt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=aa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new h0;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new f1,o.layers.enable(n),o.viewport=new ao,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},u6=new J,d6=new _a;d6.set(-1,0,0,0,1,0,0,0,1);function f6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function p6(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var m6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h6=null;function g6(){return h6===null&&(h6=new gd(m6,16,16,fn,Tt),h6.name=`DFG_LUT`,h6.minFilter=_t,h6.magFilter=_t,h6.wrapS=ft,h6.wrapT=ft,h6.generateMipmaps=!1,h6.needsUpdate=!0),h6}var _6=class{constructor(e={}){let{canvas:t=xi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mn,pn,dn]),g=new Set([bt,H,Ct,tn,Et,en]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ui;let j=0,M=0,N=null,ee=-1,P=null,te=new ao,ne=new ao,re=null,ie=new Y(0),ae=0,F=t.width,oe=t.height,I=1,se=null,ce=null,le=new ao(0,0,F,oe),ue=new ao(0,0,F,oe),de=!1,fe=new of,pe=new cf,me=!1,he=!1,ge=new J,_e=new q,ve=new ao,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?I:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),W(`WebGLRenderer: `+e.message),e}function gt(){Ce=new vv(L),Ce.init(),pt=new a6(L,Ce),we=new T0(L,Ce,e,pt),R=new r6(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new xv(L),z=new u3,B=new i6(L,Ce,R,z,we,pt,Te),Ee=new _v(T),et=new g0(L),mt=new C0(L,et),tt=new yv(L,et,Te,mt),nt=new Cv(L,tt,et,mt,Te),ut=new Sv(L,we,B),st=new E0(z),rt=new l3(T,Ee,Ce,we,mt,st),it=new f6(T,z),at=new m3,ot=new x3(Ce),lt=new S0(T,Ee,R,nt,p,s),ct=new n6(T,nt,we),ht=new p6(L,Te,we,R),dt=new w0(L,Ce,Te),ft=new bv(L,Ce,Te),Te.programs=rt.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=at,T.shadowMap=ct,T.state=R,T.info=Te}m!==1009&&(w=new Tv(m,t.width,t.height,o,r,i));let _t=new l6(T,L);this.xr=_t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(F,oe,!1))},this.getSize=function(e){return e.set(F,oe)},this.setSize=function(e,n,r=!0){_t.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,oe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*I,oe*I).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,oe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(te.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ne.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),lt.dispose(),at.dispose(),ot.dispose(),B.dispose(),z.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,rn),_t.removeEventListener(`sessionend`,an),on.stop()};function vt(e){e.preventDefault(),Ci(`WebGLRenderer: Context Lost.`),E=!0}function xt(){Ci(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),Te.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function St(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function V(e){let t=e.target;t.removeEventListener(`dispose`,V),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial&&rt.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=bn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gn(e,t,r),e.side=0,e.needsUpdate=!0,gn(e,t,r),e.side=2):gn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=st.init(this.clippingPlanes,he))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nn=null;function rn(){on.stop()}function an(){on.start()}let on=new h0;on.setAnimationLoop(function(e){nn&&nn(e)}),typeof self<`u`&&on.setContext(self),this.setAnimationLoop=function(e){nn=e,_t.setAnimationLoop(e),e===null?on.stop():on.start()},_t.addEventListener(`sessionstart`,rn),_t.addEventListener(`sessionend`,an),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,_i,t.reversedDepth),he=this.localClippingEnabled,me=st.init(this.clippingPlanes,he),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&sn(e,t,-1/0,T.sortObjects)}sn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(be=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),me===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ln(n,r,e,i[t]);be&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];cn(b,e,n,n.viewport)}}else r.length>0&&ln(n,r,e,t),be&&lt.render(e),cn(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)sn(i[e],t,n,r)}function cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&st.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&un(i,t,n),a.length>0&&un(a,t,n),o.length>0&&un(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ln(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new so(1,1,{generateMipmaps:!0,type:e?Tt:bt,minFilter:yt,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&st.setGlobalState(T.clippingPlanes,r),un(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,fn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function un(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&fn(o,t,n,s,l,c)}}function fn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function hn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gn(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,V),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return yn(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),yn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _n(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function vn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bn(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==P)){let t=e===P&&r.id===ee;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===hn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?_n(r,t,i,s,h):gn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=g6()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&xn(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,I,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}s4.upload(L,vn(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s4.upload(L,vn(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function xn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(I).floor(),ne.copy(ue).multiplyScalar(I).floor(),re=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function Sn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Sn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,pt.convert(l),pt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ei(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xa._getDrawingBufferColorSpace(e),t.unpackColorSpace=xa._getUnpackColorSpace()}};function v6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new pl;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=y6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=y6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function y6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ec(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function b6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var x6=[-17.86,.922,43.825];function S6(){let e=document.createElement(`canvas`);e.width=768,e.height=1024;let t=e.getContext(`2d`),n=t.createRadialGradient(372,496,50,408,512,660);n.addColorStop(0,`#f5e1b5`),n.addColorStop(.8,`#debc87`),n.addColorStop(1,`#986d46`),t.fillStyle=n,t.fillRect(0,0,768,1024);let r=501,i=()=>(r=Math.imul(r,16807)>>>0)/4294967296;for(let e=0;e<13e3;e++)t.fillStyle=e%2?`#69441a19`:`#fff9d442`,t.fillRect(i()*768,i()*1024,i()*8,i()*1.7);for(let e=0;e<32;e++){let e=i()*768,n=i()*1024,r=t.createRadialGradient(e,n,0,e,n,i()*93+4);r.addColorStop(0,`#71371025`),r.addColorStop(1,`#71371000`),t.fillStyle=r,t.fillRect(e-100,n-100,200,200)}t.strokeStyle=`#723619`;for(let e of[31,36,47])t.strokeRect(e,e,768-2*e,1024-2*e);for(let e=0;e<41;e++)t.save(),t.translate(64+e*16,70),t.rotate(Math.PI*.25),t.fillStyle=`#77301b`,t.fillRect(-3,-3,6,6),t.restore();t.textAlign=`center`,t.fillStyle=`#532114`,t.font=`bold 54px serif`,t.fillText(`STRASBOURG`,384,165),t.font=`italic 35px serif`,t.fillText(`Ordre du gouverneur`,384,230),t.font=`26px serif`,t.fillText(`✦     M D C C L X X X V I I I     ✦`,384,295),t.textAlign=`left`,t.font=`italic 35px serif`,[`Au premier coup de cloche,`,`ouvrez les deux vannes du canal.`,`Que nul ne quitte son poste`,`avant la fin de la manœuvre.`].forEach((e,n)=>t.fillText(e,94,418+n*62)),t.strokeStyle=`#835121`,t.beginPath(),t.moveTo(94,682),t.lineTo(672,682),t.stroke(),t.font=`italic 52px cursive`,t.fillText(`Luc`,105,813),t.beginPath(),t.moveTo(81,848),t.bezierCurveTo(278,820,375,817,157,861),t.stroke();let a=new ip(e);return a.colorSpace=ui,a.anisotropy=4,a}function C6(e){let t=new ds;e.add(t),t.position.set(...x6),t.rotation.x=-Math.PI*.5,t.rotateZ(-.125);let n=new Eh(.315,.42,32,28),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=.0016*Math.sin(t*55)*Math.cos(n*31)+.009*(t/.1575)**8*(n/.21)**4;r.setZ(e,i)}n.computeVertexNormals();let i=new Z(n,new Q({map:S6(),color:0xbdb6a9,roughness:.89,side:2}));i.position.set(-.062,.116,-.011),t.add(i);let a=[];function o(e,t){let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`);let r=n.attributes.position.count,i=new Float32Array(3*r),o=new Y(t);for(let e=0;e<r;e++)o.toArray(i,3*e);n.setAttribute(`color`,new Ec(i,3)),a.push(n)}let s=(e,t,n,r)=>o(new up(e,e,t,72).rotateX(Math.PI/2).translate(0,0,n),r),c=(e,t,n,r,i=.001)=>o(new tg(n,9,6).scale(1,1,.62).translate(e,t,i),r),l=0xaf1f14,u=6623249;for(let e=0;e<2;e++){let t=e?-.13:.18;o(new cp(.016,.145,.001).translate(0,-.013,-.009).rotateZ(t),u);for(let e of[-1,1])o(new cp(9e-4,.145,2e-4).translate(e*.006,-.013,-.0084).rotateZ(t),0xd89843)}let d=new tg(.041,96,24),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=Math.atan2(n,t),i=1+.039*Math.cos(r*7)+.033*Math.sin(r*5)+.011*Math.cos(r*19);f.setXYZ(e,t*i,n*i,.125*f.getZ(e)-.0056)}d.computeVertexNormals(),o(d,l),s(.033,.003,-9e-4,u);for(let[e,t,n]of[[.034,.0028,l],[.026,67e-5,0xd24222]])o(new ng(e,t,9,88).translate(0,0,.0012),n);for(let e=0;e<52;e++){let t=e*Math.PI/26;c(.029*Math.cos(t),.029*Math.sin(t),.00104,0xdf7744)}for(let[e,t,n]of[[-.037,-.021,.003],[.034,.025,.004],[-.046,.018,.0027],[.043,.011,.002]])c(e,t,n,l,-.008);for(let e of[[[-1,13],[4,16],[3,11],[5,7],[5,1],[2,-7],[13,-23],[0,-14],[-13,-23],[-2,-7],[-5,1],[-5,7]],[[0,2],[4,11],[12,16],[21,20],[34,22],[25,12],[17,10],[23,10],[17,5],[9,3],[14,2],[2,-4]]])o(new bh(new lm(e.map(([e,t])=>new K(e*57e-5,t*57e-5))),{depth:.0021,bevelSize:54e-5,bevelThickness:59e-5,bevelSegments:3}).translate(0,0,.0012),0xc9712c);let p=new Z(v6(a),new Q({vertexColors:!0,roughness:.38}));return p.castShadow=!0,t.add(p),e=>{t.visible=Math.abs(e.x+17)<6&&Math.abs(e.z-45)<6&&e.y<3}}var w6={pennant:[{id:`pennant`},I+ce,[-6.3,-1.7,-2.62],[-4.28,.47,.59],[i[0],i[1]+2.39,i[2]+1.32],44],signal:[O,5.48,[1.37,.14,1.62],[1.72,.09,.04],Se,39],answer:[O,2.62,[-3.4,1.32,5.86],[.71,.26,2.77],E,38],loftKey:[g,1.8,[.96,.14,1.11],[.42,.03,1.06],[-17.48,g.h+.9,g.z],34],proof:[m,2.4,[.48,.54,1.13],[.12,.57,.37],[m.x,m.h+.64,m.z-.74],36],verse:[d,2.2,[-.42,.68,.49],[.01,.71,.24],[d.x,d.h+.1,d.z],32]};for(let e of B){let t=e.id===`west`?1:-1;w6[e.id]=[e,2.56,[t*1.52,.62,1.86],[t*.54,-.22,1.41],[e.x,e.y-.04,e.z],42]}var T6=e=>w6[e]?.[1];function E6(e,t,n,r,i){if(e===`pennant`&&t>=3.12){let a=M(t-I,i+t),{x:o,y:s,z:c}=a,l=G.smoothstep(a.t,0,ce);n.position.set(o-3.54+1.79*l,s+1.52+.18*l,c+3.01-2.51*l);let u=s+1.36+.19*l;return n.fov=38*G.clamp(1.34/n.aspect,1,2.72),n.updateProjectionMatrix(),n.lookAt(o,u,c),n.updateMatrixWorld(),r.position.set(o,-60,c),{sceneId:e,clock:i+t,insert:t,ferry:a,x:o,y:u,z:c,landed:!0,focus:Math.hypot(n.position.x-o,n.position.y-u,n.position.z-c)}}let a=e===`signal`&&t>=2.86,[o,s,c,l,u,d]=w6[a?`answer`:e],f=G.smoothstep(a?t-D:t,0,e===`pennant`?I:e===`signal`&&!a?D:s),[p,m,h]=u;return n.position.set(p+c[0]+(l[0]-c[0])*f,m+c[1]+(l[1]-c[1])*f,h+c[2]+(l[2]-c[2])*f),n.fov=d*G.clamp(1.34/n.aspect,1,2.72),n.updateProjectionMatrix(),n.lookAt(p,m+(e===`proof`?f*.044:0),h),n.updateMatrixWorld(),r.position.set(p,-60,h),{x:p,y:m,z:h,landed:!0,sceneId:e,answer:a?G.smoothstep(t-D,.34,1.12):void 0,clock:i+t,insert:t,evidence:o,focus:Math.hypot(n.position.x-p,n.position.y-m,n.position.z-h)}}var eb=[{x:-3.4,z:61.78,facing:.44,name:`Fruit seller`,reply:`The printer? Go west through the court. Look for a swallow over his door. The press is just inside.`},{x:-5,z:74.4,facing:Math.PI,name:`Silk seller`,reply:`See the brass swallow on the red awning? Ask the woman with the apples. She was expecting you.`},{x:5,z:66.4,facing:Math.PI,name:`Ribbon seller`,reply:`Your brother came here for cord. I saw him tie a length to the pail at the orchard well, east of here.`},{x:112.7,z:33.8,facing:.5,name:`Salt merchant`,reply:`If you want passage, come alone. Ask for me by the east stalls.`}].map(e=>({...e,id:`merchant`,action:`Talk to the `+e.name.toLowerCase()}));function tb(e,t){let n=(t,n)=>Math.hypot(e.x-t.x,e.z-t.z)<n;if(t.id===`market`&&(n(eb[0],2.55)||n(t,2.7))||t.x===114&&t.z===34&&n(eb[3],2.55))return t;if(!(t.id===`loftKey`&&n(eb[0],2.26)))return eb.find(e=>n(e,2.26))}var nb=[1.93,12.95,-.84],rb=[[1.32,65.2,0,0,12.6,`freight`],[-1.26,72.6,0,0,8.8,`miller`],[0,50.8,0,8.2,0,`freight`],[-9.74,73,0,0,12,`miller`],[6.45,70.18,-2.73,0,0,`factor`],[3.63,74.04,2.77,0,0,`miller`],[-5.64,58.16,.18,0,0,`factor`],[-29,61.2,0,0,5,`freight`],[5.2,42,0,4.1,0,`miller`],[-34,24,0,5,0,`factor`],[74,63.8,0,7,0,`freight`],[0,119.4,0,10,0,`miller`],[-7,-25.18,0,4.8,0,`factor`]],ib=e=>e===`porter`?rb:e===`brother`?[[0,-21.45,0]]:e===`printer`?[[-16.58,42.64,-.25]]:e===`cantor`?[nb]:e===`seller`?[...eb.map(e=>[e.x,e.z,e.facing]),[23,72.4,Math.PI],[5.85,128.18,Math.PI],[-6.28,125.95,.36],[-24.36,122.25,.25],[83.32,115.86,-.27],[17.45,42.64,-.07],[32,46,-.2],[-29,30,-1.4],[2.5,24,Math.PI],[-12,-15,2]]:[[-4.8,70.6,.25],[-4.92,64.65,0,2.43,0,`orchard`],[4.85,65.1,0,2.52,0,`linen`],[1.32,83,0,0,4.12,`orchard`],[-1.26,57.42,0,0,5.08,`linen`],[9.58,65,0,0,10.1,`orchard`],[-6.62,74.1,.4,0,0,`linen`],[5.47,70.4,2.28,0,0,`orchard`],[-3.35,78,-2.95,0,0,`orchard`],[-5.59,66.14,.2,0,0,`linen`],[5,58.1,-.3,0,0,`orchard`],[-9.2,56,0,2.4],[0,39,0,7.8],[0,115,0,9],[50,125,0,11],[-92,122,0,12],[-34,37.82,0,4.2],[65,61,0,8],[-66,61,0,9],[93,-40,0,6],[5,78.5,Math.PI],[3.3,62,-1.5],[-5,82.48,Math.PI],[-23,63.4,Math.PI],[-31,30,1.8],[5,38,1.4],[16,-6,.8],[-15,-44,-1.5]],ab={open:`211111111111111111111111111011011110010000000000000000000000000000000000111111000000000000001111111010100000000000000285485013430027410333100400087532221000000000002035520343140011211110000000000008920004983088528212886321000023311563362003303553322000000000001334432212211111111225445795`,market:`989799898989677989665879799999997976988696889758845655483222112111111000000993999692179939999982008997137510000000000000039910999520971369402998027500000000000799055991000`,press:`110010000000000000000000021000000000000000009959922733419999997610000000000000000000000041249993006999996320999855510000000000000000000000005983109992117920499912784200000`,church:`000000000100000000000000000000000000000000000000000000099903259997899999631299986531000000000000009882099999999930432999817430000000000111221121111111111111111111111232100`,luc:`42111000111000016762200000000000001000000000004952002000000000000002210000000250396588313421000000000000455711403599300000000000000000005299135345622142097225542000054232454221000000000000000000000321100001382351001495132100000111100011100001110000000001101544973135854331125311110001000000001100000000000037764138118872984104753101101000`,sluices:`452233312322568685444433325323112212547994210100000099999719699999998995119999994999879300000111111499995679992239999999996299615999769752239999995159632998958100011231000`,rope:`39755698630000000000000000000000000001897859976966532440117545667520000000000000000000129976312789732000000000000000000000000000000000000000000000000000000000012222222221111112112222211122212111111111111111111111111111111111111122122233354210`,alarm:`111011011199999999999999989887655444554444333222222322221111111111111111059737999729499992995119999959718999997651000000000000000000000999999999399958946519991005553011000`,silence:`000000000000000000000002396229999819999999999731000000000000000000000000000000009999999620000000000000002996999999999996531000000000000389879994199999999854212100000000000`,dawn:`332399765332233198633221112199764222112299843311122999998887764999334211113221002999999999953999971111000000000000000002995998999942980375599973899411994100000000001344200`},ob=re(0,-20).h,sb=re(0,-70).h,cb=[-16.58,0,42.64],lb=x6.map((e,t)=>e-cb[t]),ub={open:{origin:[-4.8,0,70.6],lea:[.41,1.52,-2.88],voice:`-4.8,70.6`,shots:[[0,[7,6,9],[.7,1.54,1.2],[-2,-2.9,-4.7],48],[3.8,[-.68,1.59,1.58],[.067,1.563,0],[.37,.05,-.21],28],[6.71,[-.46,1.57,.18],[.345,1.49,1.49],[.18,-.07,.15],26],[9.33,[-.82,1.52,1.32],[.07,1.567,0],[.31,.02,-.09],27]]},market:{origin:[-3.4,0,61.78],lea:[1.08,1.02,-2.33],voice:`-3.4,61.78`,shots:[[0,[3.2,1.22,0],[.48,1.36,.41],[-.65,.27,-.8],42],[2.41,[.3,1.56,1.51],[.071,1.494,0],[.21,.028,-.34],27],[4.63,[.26,1.43,1.38],[.16,1.31,.3],[.24,.07,-.24],31],[6.12,[.13,1.56,.25],[1.01,1.49,1.02],[.09,-.038,-.06],25]]},press:{origin:cb,lea:[-.81,2.38,2.82],voice:`-16.58,42.64`,shots:[[0,[1.22,1.82,3.54],[-.65,1.1,.98],[-.99,-.42,-.8],41],[1.73,[-.42,1.54,1.54],[-.046,1.597,0],[.31,.04,-.31],27],[3.33,[lb[0]-.146,lb[1]+.355,lb[2]+.205],lb,[.151,-.086,-.071],28],[5.36,[-.21,1.48,.81],[-.752,1.49,2.34],[-.26,.08,.319],24]]},church:{origin:[nb[0],0,nb[1]],lea:[-1.34,1.12,2.28],voice:nb.slice(0,2).join(`,`),shots:[[0,[-3.4,3.1,6.7],[-.31,1.7,.8],[.74,-1.27,-1.95],54],[2.1,[-.49,1.56,1.65],[-.126,1.57,0],[-.21,.07,-.34],28],[5.15,[-.13,1.39,.17],[-1.34,1.51,1.12],[.21,.17,-.03],33]]},luc:{origin:[0,ob,-21.45],lea:[.09,1.97,-3.09],luc:[0,ob,-21.45,0],voice:`0,-21.45`,shots:[[0,[-4.96,2.21,2.96],[0,1.2,.92],[1.32,-.57,.82],39],[1.46,[-.64,1.52,.32],[.1,1.49,1.94],[.17,.07,.29],24],[3.43,[.88,1.57,1.92],[-.065,1.596,0],[-.4,.07,-.5],23],[8.14,[.7,1.72,.23],[.1,1.48,1.96],[-.14,-.17,.23],23],[9.77,[-.56,1.44,1.39],[.06,1.59,0],[.31,.2,-.18],25]]},sluices:{origin:[62,0,-30],lea:[0,0,0],shots:[[0,[3.65,4.84,4.53],[5.55,2.82,0],[1.74,-1.43,-.86],36],[1.73,[-1.88,1.38,8.48],[0,2.66,0],[3.58,2.99,.53],53],[4.1,[-60,15,-1],[-62,23,-40],[-2.25,4,-9],47]]},rope:{origin:[0,sb,-70],lea:[.94,-.69,2.98],luc:[-.8,sb-1.24,-74.26,0],voice:`0,-21.45`,shots:[[0,[-.48,1.31,2.34],[.38,1.36,-.91],[.71,.32,-.38],39],[.83,[-.69,.374,-3.065],[-1.003,.292,-3.75],[-.234,.053,-.109],39],[2.01,[-.48,1.54,-2.93],[-.8,.43,-4.26],[-.32,-.55,-.33],32],[4.92,[-.22,1.63,-1.96],[.92,1.48,-.75],[.24,-.12,.2],26],[7.28,[1.95,1.15,-1.92],[1.13,1.33,-1.07],[-.42,.26,.12],32],[9.18,[-1.28,1.39,1.16],[.27,2.83,-1.13],[.43,.28,-.38],48]]},alarm:{origin:[0,sb,-70],lea:[.82,-.51,2.84],shots:[[0,[-1.18,1.43,1.73],[.09,2.91,-1.23],[.67,.43,-.65],43]]},silence:{origin:[0,sb,-70],lea:[-.5,.72,2.58],luc:[.39,sb,-70.72,-.58],voice:`0,-21.45`,shots:[[0,[1.41,1.53,1.37],[.36,1.58,-.71],[-.75,.12,-.44],31],[3.02,[-1.1,1.86,-1.35],[-.52,1.45,.74],[.21,-.23,.52],31]]},dawn:{origin:[0,0,21],lea:[1.32,1.46,-2.63],luc:[0,0,21,.24],voice:`0,-21.45`,shots:[[0,[-4.5,2.2,6.7],[.25,1.69,0],[1.91,-.6,-2.11],48],[2.52,[-.7,1.48,2.23],[.09,1.52,0],[1.29,.12,-.91],29]]}},db={0:[[1.46,1.52,3.54],[.46,1.51,-1.45],[.22,.19,-.37],39],1:[[-1.23,.73,-2.87],[-1.019,.37,-3.78],[-.074,-.079,-.118],39],2:[[-.48,1.54,-2.93],[-.8,.34,-4.26],[-.32,-.55,-.33],29],4:[[1.836,1.16,-1.98],[1.153,1.35,-1.07],[-.341,.21,.111],34],5:[[-1.28,1.39,1.16],[0,2.83,-1.23],[.43,.28,-.38],48]};function fb(e,t,n,r,i){if(T6(e))return E6(e,t,n,r,i);let a=1-G.smoothstep(n.aspect,.45,.81);if(e===`alarm`&&t>=3){let o=G.smoothstep(t,3,7.125),s=G.smoothstep(t,3.54,5.51),c=-.13,l=ob,d=-18.83,f=-.39+(.614-.083*a)*G.smoothstep(t,3,6.51),p=1.48-.48*o+.36*a;r.position.set(c,l-.035,d),r.rotation.set(0,-2.14+.15*s,0),n.position.set(c+p*Math.sin(f),l+1.41+.035*o,d+p*Math.cos(f));let m=new q(-.16+.042*o-a*.017*s,l+1.522-a*.047,-18.849999999999998);return n.fov=25*Math.max(1,Math.min(1.7,1.3/n.aspect)),n.updateProjectionMatrix(),n.lookAt(m),n.updateMatrixWorld(),{sceneId:e,clock:i+t,elapsed:t,x:c,y:l,z:d,landed:!0,turn:s,talk:u(e,t,ab[e]),focus:n.position.distanceTo(m)}}let{origin:o,lea:s,luc:c,voice:l,shots:d}=ub[e],f=d.findLastIndex(e=>e[0]<=t),[p,...m]=d[f],[h,g,_,v]=e===`rope`&&n.aspect<.74&&db[f]||m,y=G.smoothstep(t,p,e===`alarm`?3:d[f+1]?.[0]??ab[e].length/24),[b,x,S]=o;n.fov=v*Math.max(1,Math.min(1.7,1.3/n.aspect)),n.updateProjectionMatrix(),n.position.set(...h).add(new q(b,x,S)).addScaledVector(new q(..._),y);let C=new q(b+g[0],x+g[1]+.006*Math.sin(t*2),S+g[2]);e===`alarm`&&(C.x-=.128*a),n.lookAt(C),n.updateMatrixWorld(),r.position.set(b+s[0],e===`sluices`?-50:x-.035,S+s[1]),r.rotation.set(0,s[2]+.045*Math.sin(t*1.52),0);let w=u(e,t,ab[e]);return{sceneId:e,focus:v<40?n.position.distanceTo(C):0,clock:i+t,x:e===`sluices`&&f===2?0:r.position.x,y:e===`sluices`&&f===2?13:x,z:r.position.z,landed:!0,reach:e===`rope`?G.smoothstep(t,6.91,8.48):0,luc:c,partner:l,elapsed:t,showApple:e===`market`&&f===2,talk:w}}var pb=e=>T6(e)??ab[e].length/24;function mb(e,t){if(!t.stamp)return;let n=G.smoothstep(t.elapsed,4.63,6.12),{x:r,y:i,z:a}=t.stamp;e.position.set(r+.42-n*.07,i+.274-n*.055,a+.26),e.lookAt(r,i-.014,a),e.updateMatrixWorld(),t.focus=e.position.distanceTo(t.stamp)}function hb(){let e=new q(1e4,0,1e4),t=new ma,n=new J,r=new of,i=new al,a;return{position:e,changed(i){return a===i.aspect&&e.distanceToSquared(i.position)<1.44&&Math.abs(t.dot(i.quaternion))>.99955?!1:(e.copy(i.position),t.copy(i.quaternion),a=i.aspect,r.setFromProjectionMatrix(n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),!0)},includes(e,t,n){if(e.castShadow&&n<900)return!0;let a=e.geometry;return a.boundingSphere||a.computeBoundingSphere(),i.copy(a.boundingSphere).applyMatrix4(t),i.radius+=2.3+.115*Math.sqrt(n),r.intersectsSphere(i)}}}function gb(e,t){let n=t.replace(`directionalLightShadow.shadowIntensity,`,`
 directionalLightShadow.shadowIntensity *
 (1.-smoothstep(.325,.498,max(abs(vDirectionalShadowCoord[i].x-.5),abs(vDirectionalShadowCoord[i].y-.5)))),`),r=new Set;e.traverse(e=>{if(!e.receiveShadow||!e.material?.isMeshStandardMaterial||r.has(e.material))return;let t=e.material;r.add(t);let i=t.onBeforeCompile,a=t.customProgramCacheKey()+`-soft-sun`;t.customProgramCacheKey=()=>a,t.onBeforeCompile=(e,r)=>{i.call(t,e,r),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,n)}})}var _b=.286,vb=4*_b;function yb(e,t,n){let r=e/vb+t,i=Math.floor(r)-t,a=r-Math.floor(r),o=G.smoothstep(a,.5,1);return{y:(i+o)*vb+n,lift:Math.sin(o*Math.PI)}}function bb(e){let t=()=>new q,n=t(),r=t(),i=t(),a=t(),o=t(),s=t(),c=t(),l=t(),u=new ma,d=new ma,f=new ma,p=t(),m=t(),h=[];function g(e,t,n,r){e.parent.getWorldQuaternion(d).invert(),e.getWorldQuaternion(f),p.copy(t).normalize(),m.copy(n).normalize(),u.setFromUnitVectors(p,m).multiply(f).premultiply(d),e.quaternion.slerp(u,r)}function _({root:e,joint:t,tip:u},d){e.getWorldPosition(n),t.getWorldPosition(r),u.getWorldPosition(i);let f=n.distanceTo(r),p=r.distanceTo(i);a.subVectors(c,n);let m=G.clamp(a.length(),Math.abs(f-p)+.001,f+p-5e-4);a.normalize(),o.copy(l).addScaledVector(a,-l.dot(a)).normalize();let h=(f*f-p*p+m*m)/(2*m);s.copy(a).multiplyScalar(h).addScaledVector(o,Math.sqrt(Math.max(0,f*f-h*h))),g(e,r.sub(n),s,d),t.getWorldPosition(r),u.getWorldPosition(i),g(t,i.sub(r),s.subVectors(c,r),d)}for(let t of[-1,1]){let n=t===1?`Left`:`Right`;for(let r of[!0,!1]){let[i,a,o]=(r?[`Arm`,`ForeArm`,`Hand`]:[`UpLeg`,`Leg`,`Foot`]).map(t=>e.getObjectByName(n+t));h.push({root:i,joint:a,tip:o,sign:t,arm:r,phase:t===1===r?0:.5,base:new ma,elbow:new ma})}}let v=!1;return{reset(){if(v){for(let e of h)e.root.quaternion.copy(e.base),e.joint.quaternion.copy(e.elbow);v=!1}},apply(t){let n=t.grip;if(n||t.ride||t.reach){v=!0;for(let r of h){let{sign:i,arm:a,phase:o}=r,s;if(r.base.copy(r.root.quaternion),r.elbow.copy(r.joint.quaternion),n||a){if(t.reach){if(i>0)continue;c.set(1.195,e.position.y+1.301+.015*Math.sin(t.elapsed*4),-71.106),l.set(.81,-.55,.61),_(r,t.reach)}else{if(t.ride)s=G.smoothstep(t.ride.t,0,.085),c.set(i*.185,1.803,.027);else{let r=t.mantle||0;if((s=G.smoothstep(n.t,.05,.22)*(1-G.smoothstep(r,a?.32:0,a?.56:.19)))<=0)continue;let l=t.y-n.start,u=yb(l,o,a?6*_b:2*_b),d=u.y-l,f=n.ladder||n.y===4.94,p=n.y-t.y,m=a?1-G.smoothstep(p,1.74,2.18):0,h=a?G.lerp(d-.028,p-.012,m):d+.131,g=a?f?.258:.421:f?.156:.266;if(n.wall){let r=i*(a?.221:.171),o=e.position.y+h,s=0;for(let e of n.bands)e.half!==void 0&&Math.abs(r-e.side)>e.half+.06||o>=e.low-.1&&o<=e.high+.1&&(s=Math.max(s,e.depth));let c=(n.x-t.x)*n.dx+(n.z-t.z)*n.dz;g=G.clamp(c-s-(a?.073:.195),.08,a?.526:.398)}g-=u.lift*(a?.106:.074)*(1-m),c.set(i*(a?.221:.171),h,g)}l.set(i*(a?.79:1.17),a?-.47:.16,a?-.81:1),l.applyQuaternion(e.quaternion),c.applyQuaternion(e.quaternion).add(e.position),_(r,s)}}}}}}}var xb=`
varying vec2 v;
void main(){
 v=uv;
 gl_Position=vec4(position.xy,0.,1.);
}`,Sb=`
varying vec2 v;
uniform sampler2D radiance, depthImage;
uniform vec2 pixel, halfPixel, plane, clipPair;
uniform float time;
float metres(vec2 p){
 float d=texture2D(depthImage,p).x;
 return clipPair.x/(clipPair.y-d);
}
vec3 viewPoint(vec2 p){
 return vec3(plane*(p*2.-1.),-1.)*metres(p);
}
float noise(vec2 p){
 return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
}
float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
`,Cb=Sb+`
vec3 slope(vec2 offset,vec3 p,vec2 at){
 vec3 l=p-viewPoint(at-offset),r=viewPoint(at+offset)-p;
 return abs(l.z)<abs(r.z)?l:r;
}
void main(){
 // A half-resolution texel sits between four nearest-filtered depth taps.
 // Use one complete pixel centre to avoid alternating zero/double slopes.
 vec2 at=(floor(v/pixel)+.5)*pixel;
 vec3 p=viewPoint(at);
 vec3 light=vec3(0.);
 float ao=0.;
 if(-p.z<48.){
  vec3 n=normalize(cross(slope(vec2(pixel.x,0.),p,at),slope(vec2(0.,pixel.y),p,at)));
  float a=noise(gl_FragCoord.xy)*6.283185;
  vec2 dir=vec2(cos(a),sin(a));
  float radius=clamp(-p.z*.074,.29,1.22);
  for(int i=0;i<SAMPLES;i++){
   float t=(float(i)+.69)/float(SAMPLES);
   vec2 offset=dir*radius*(.07+.93*t*t)/(-2.*p.z*plane);
   vec3 delta=viewPoint(at+offset)-p;
   float len=length(delta);
   ao+=max(dot(n,delta)/(len+.0001)-.087,0.)*(1.-smoothstep(.06,radius,len));
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  ao*=3.65/float(SAMPLES)*(1.-smoothstep(20.,48.,-p.z));
 }
 for(int i=0;i<4;i++){
  vec2 offset=vec2(mod(float(i),2.),floor(float(i)*.5))-.5;
  vec3 c=texture2D(radiance,v+offset*pixel).rgb;
  light+=c*smoothstep(.35,1.65,luma(c))*.25;
 }
 gl_FragColor=vec4(min(light,vec3(6.)),max(.27,1.-ao));
}`,wb=Sb+`
uniform sampler2D diffusePass;
uniform float exposure, focal;
uniform vec3 sunScreen;
vec3 curve(vec3 x){
 // Soft shoulder preserves colour in lanterns and bright clouds.
 return (x*(2.23*x+.095))/(x*(2.1*x+.79)+.229);
}
void main(){
 float z=metres(v);
 vec3 raw=texture2D(radiance,v).rgb;
 vec4 light=texture2D(diffusePass,v);
 float occlusion=light.a*2.;
 float weight=2.;
 vec3 nearGlow=vec3(0.);
 vec3 farGlow=vec3(0.);
 vec3 surround=vec3(0.);
 for(int i=0;i<8;i++){
   float a=(float(i)+.5)*.785398;
   vec2 d=vec2(cos(a),sin(a));
   vec4 tap=texture2D(diffusePass,v+halfPixel*d);
   float k=1./(1.+abs(metres(v+halfPixel*d)-z)*46./max(z,.001));
   occlusion+=tap.a*k;
   weight+=k;
   nearGlow+=tap.rgb;
   farGlow+=texture2D(diffusePass,v+halfPixel*d*(2.5+mod(float(i),3.)*1.65)).rgb;
   if(i%2==0)surround+=texture2D(radiance,v+pixel*vec2(sign(d.x),sign(d.y))*.75).rgb;
 }
 // Bilateral contact shading and a modest defocus beyond the playable block.
 float ambient=mix(occlusion/weight,1.,smoothstep(.24,1.8,luma(raw)));
 float blur=smoothstep(12.,60.,z)*.55+.18;
 raw=mix(raw,surround*.25,blur);
 // Keep the plane of the evidence crisp as the lens moves in. Only the
 // brief macro shots need the extra colour taps.
 if(focal>0.){
   float coc=smoothstep(.15,.83,abs(1.-focal/max(z,.02)));
   if(coc>.01){
    ambient=mix(ambient,1.,coc*.86);
    vec3 sum=raw;
    vec2 d=vec2(1.,0.);
    for(int i=1;i<=28;i++){
      float r=sqrt(float(i)/28.);
      vec2 uv=v+d*r*coc*pixel/pixel.y*.013;
      sum+=texture2D(radiance,uv).rgb;
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
    }
    raw=mix(raw,sum/29.,smoothstep(.0,.17,coc));
   }
 }
 vec3 c=raw*ambient+nearGlow*.022+farGlow*.018+light.rgb*.045;
 vec2 ray=(v-sunScreen.xy)*vec2(pixel.y/pixel.x,1.);
 float shaft=0.;
 if(sunScreen.z>.0&&dot(ray,ray)<1.5){
   float jitter=noise(gl_FragCoord.xy);
   for(int i=0;i<LIGHT_STEPS;i++){
    float s=(float(i)+jitter)/float(LIGHT_STEPS);
    vec2 sampleAt=mix(v,sunScreen.xy,s*.83);
    float openSky=smoothstep(35.,132.,metres(sampleAt));
    shaft+=openSky*(1.-s*.58);
   }
   shaft/=float(LIGHT_STEPS);
 }
 c+=vec3(1.,.52,.206)*sunScreen.z*exp(-dot(ray,ray)*4.5)*(shaft*.65+.016);
 c=curve(max(c*exposure,vec3(0.)));
 float y=luma(c);
 c=mix(vec3(y),c,.94);
 c*=mix(vec3(.872,.974,1.065),vec3(1.11,1.028,.92),smoothstep(.035,.65,y));
 c+=vec3(.005,.007,.009)*(1.-smoothstep(0.,.26,y));
 vec2 q=v-.5;
 c*=1.-.55*dot(q,q);
 c=clamp(c,0.,1.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(noise(gl_FragCoord.xy+floor(time*23.))-.5)*.013;
}`;function Tb(e,t,n,r){let i=e.extensions.has(`EXT_color_buffer_float`)?Tt:bt,a=new so(1,1,{depthTexture:new ap(1,1,H),type:i}),o=new so(1,1,{type:i,depthBuffer:!1}),s={};function c(e,t){return s[e]={value:t},t}let l=c(`plane`,new K),u=c(`pixel`,new K),d=c(`halfPixel`,new K),f=c(`sunScreen`,new q);c(`time`,0),c(`exposure`,1),c(`focal`,0),c(`radiance`,a.texture),c(`diffusePass`,o.texture),c(`depthImage`,a.depthTexture);let{near:p,far:m}=n;c(`clipPair`,new K(p*m/(m-p),m/(m-p)));let h=new pl;h.setAttribute(`position`,new X([-1,-1,0,3,-1,0,-1,3,0],3)),h.setAttribute(`uv`,new X([0,0,2,0,0,2],2));let g=new _1(-1,1,1,-1,0,1);function _(e){let t=new Z(h,new fg({vertexShader:xb,fragmentShader:e,uniforms:s,depthWrite:!1,depthTest:!1,defines:{SAMPLES:r?7:13,LIGHT_STEPS:r?6:11}}));return t.frustumCulled=!1,t}let v=_(Cb),y=_(wb),b=new K,x=new q(-19,21,-24).normalize();return e.info.autoReset=!1,function(i,c){if(e.info.reset(),e.getDrawingBufferSize(b),b.x!==a.width||b.y!==a.height){a.setSize(b.x,b.y);let e=r?.4:.5;o.setSize(Math.ceil(b.x*e),Math.ceil(b.y*e)),u.set(1/b.x,1/b.y),d.set(1/o.width,1/o.height)}l.set(1/n.projectionMatrix.elements[0],1/n.projectionMatrix.elements[5]),f.copy(n.position).addScaledVector(x,100).project(n);let p=f.z<1?1-G.smoothstep(Math.max(Math.abs(f.x),Math.abs(f.y)),.86,1.35):0;f.multiplyScalar(.5).addScalar(.5),f.z=p,s.time.value=i.clock,s.focal.value=i.focus||0;let m=i.y<9&&(Math.abs(i.x)<9&&i.z>8&&i.z<32||Math.abs(Math.abs(i.x)-17)<4&&Math.abs(i.z-45)<4||Math.abs(Math.abs(i.x)-35.26)<4&&Math.abs(i.z-10)<4);s.exposure.value=G.damp(s.exposure.value,m?1.43:i.y>7?1.06:1.19,3,c),e.setRenderTarget(a),e.render(t,n),e.setRenderTarget(o),e.render(v,g),e.setRenderTarget(null),e.render(y,g)}}function Eb({race:e,index:t},n,r){if(e.id===`run10`){if(t===e.gates.length-2)return r.ride?.x===n.x&&r.ride.z===n.z;if(t===e.gates.length-1)return r.landed&&ue(r,n)<1.9&&Math.abs(r.y-n.y)<.2;if(n.level===.16)return!!r.lift;if(n.level===3.48)return r.landed&&o(r.x,r.z)&&Math.abs(r.y-3.48)<.01}return n.deck?r.landed&&Math.abs(r.x-n.x)<3.54&&rt(r.x,r.z,r.clock)!==void 0:ue(r,n)<2.05&&Math.abs(n.y-r.y)<2.6}function e8(e,t,n){let r=new ds,i=new Z(new ng(1.37,.042,6,56),new vu({color:0xffdd8b})),a=new Z(new ng(1.37,.12,6,56),new vu({color:0xffb640,transparent:!0,opacity:.22}));r.add(i,a),r.visible=!1,e.add(r);let o=(e,n=0)=>({...e,y:e.deck?rt(e.x,e.z,n):e.level??(e.high?t.surface(e.x,e.z,16,!0):0)}),s=null;function c(){s=null,r.visible=!1}return{stop:c,get state(){return s},start(e,t){let n=o(e.gates[0]);t.spawn({...n,city:!0}),t.low=!1,s={race:e,index:1,elapsed:0,waiting:!0,falls:t.falls}},update(e,t,i){if(!s)return;let{race:l}=s;(e.grip||!e.landed||Math.hypot(e.vx,e.vz)>.25)&&(s.waiting=!1),s.waiting||(s.elapsed+=i),l.id===`run10`&&(s.index<=2&&(e.falls!==s.falls||s.index===2&&!e.lift&&e.landed&&e.z>-25.2)&&(e.spawn({...o(l.gates[0]),city:!0}),s.index=1),s.falls=e.falls);let u=o(l.gates[s.index],e.clock);if(Eb(s,u,e)){if(++s.index===l.gates.length){let e=s;c(),n(e);return}u=o(l.gates[s.index],e.clock)}return r.visible=!0,r.position.set(u.x,u.y+1.35,u.z),r.quaternion.copy(t.quaternion),a.scale.setScalar(1+Math.sin(e.clock*4)*.042),u}}}var t8=(...e)=>new q(...e);function n8(e,t,n){let r=new Q({map:n.wood,normalMap:n[`wood-n`],color:0xaf7852}),i=new Q({color:3420728,metalness:.4}),a=new Q({map:n.gilt,normalMap:n[`gilt-n`],color:0xf3bd75,metalness:.26,roughness:.36}),o=new ds;e.add(o);function s(e,t,n,r,i=o){let a=t.clone().sub(e),s=new Z(new up(n,n,a.length(),8),r);s.position.lerpVectors(e,t,.5),s.quaternion.setFromUnitVectors(t8(0,1,0),a.normalize()),s.castShadow=!0,i.add(s)}let l=new ds,u=new ds;u.position.y=.076,l.add(u);function d(e,t,n,r,i,a){let o=new Z(new up(r,r,i,24),a);o.rotation.z=Math.PI*.5,o.position.set(t,n,0),e.add(o)}d(u,0,0,.063,.123,i),d(l,0,-.139,.029,.584,r);for(let e of[-1,1]){d(u,e*.05,0,.105,.032,a),d(u,e*.068,0,.076,.008,i);for(let t=0;t<5;t++){let n=t*2*Math.PI/5,r=new Z(new tg(.012,6,5),a);r.position.set(e*.075,.06*Math.sin(n),.06*Math.cos(n)),u.add(r)}s(t8(e*.089,.075,0),t8(e*.092,-.141,0),.021,i,l),d(l,e*.096,.074,.032,.039,a);for(let t of[.109,.258,.28])d(l,e*t,-.139,.041,.018,a)}o.add(l),l.visible=!1;let f=[];for(let e of[-1,1])for(let[n,l,u,d]of[...e===1?[[c.x,c.z,de.x,de.z]]:[],[103,26,81,45],[62,-47,62,-16],[105,-48,101,-16],[7,10,10,2]]){n*=e,u*=e;let p=t.surface(n,l,16,!0),m=t.surface(u,d,16,!0);if(p<m+.32)continue;let h=t8(n,p+2.21,l),g=t8(u,m+2.04,d),_=n===c.x&&l===c.z,v=_?t8(.05,0,-.61):t8(.47,0,0);for(let e of[h,g])s(e.clone().add(v).add(t8(0,-3,0)),e.clone().add(v).add(t8(0,.37,0)),.11,r),s(e.clone().add(_?t8(0,.1,-.77):t8(-.7,.1,0)),e.clone().add(_?t8(0,.1,.23):t8(.7,.1,0)),.09,a);for(let e of[h,g]){for(let t of[-.08,-.18,-1.84,-2.05])s(e.clone().add(v).add(t8(0,t,0)),e.clone().add(v).add(t8(0,t+.079,0)),.134,i);s(e.clone().add(v).add(t8(0,-.72,0)),e.clone().add(t8(.12,.1,0)),.052,r)}let y=new im(h,h.clone().lerp(g,.5).add(t8(0,-.8,0)),g),b=new Z(new rg(y,22,.036,6,!1),i);o.add(b),f.push({id:`cable`,action:_?`Slide to the street`:`Ride the line`,curve:y,x:n,z:l,h:p,dx:u-n,dz:d-l,end:m})}return{near:e=>f.find(t=>Math.abs(e.y-t.h)<1.1&&ue(t,e)<1.85),mount(e,t){e.ride={...t,t:0},e.vx=e.vz=e.vy=0,e.landed=!1},step(e,t){if(l.visible=!!e.ride,!e.ride)return;e.clock+=t;let n=e.ride;n.t=Math.min(1,n.t+t*13/n.curve.getLength());let r=n.curve.getPoint(.36*n.t+.64*n.t**1.6);l.position.copy(r),u.rotation.x=-n.t*n.curve.getLength()/.063,l.rotation.y=Math.atan2(n.dx,n.dz),e.x=r.x,e.z=r.z,e.y=r.y-1.96,n.t>=1&&(e.ride=null,l.visible=!1,e.y=n.end,e.landed=!0,e.grace=.11,e.checkpoint={x:e.x,z:e.z,y:n.end,city:!0})}}}function r8(){let e=document.createElement(`canvas`);e.width=1024,e.height=576;let t=e.getContext(`2d`),n=new Path2D(`M0 0H1024L781 288L1024 576H0Z`);t.fillStyle=`#b72922`,t.fill(n),t.clip(n),t.lineJoin=`round`;for(let[e,r]of[[58,`#691620`],[38,`#f1bc64`],[30,`#911b1b`]])t.lineWidth=e,t.strokeStyle=r,t.stroke(n);t.strokeStyle=`#ffcb73`,t.lineWidth=4,t.stroke(new Path2D(`M52 48H921L721 288L921 528H52Z`));for(let e=0;e<16;e++){let n=87+e*52;for(let e of[65,511])t.save(),t.translate(n,e),t.rotate(Math.PI*.25),t.fillStyle=`#ffc66d`,t.fillRect(-6,-6,12,12),t.restore()}t.translate(411,254);for(let e=0;e<32;e++)t.save(),t.rotate(e*Math.PI/16),t.fillStyle=`#ffc361`,t.fill(new Path2D(`M0 -89L-6 -121L0 -156L6 -121Z`)),t.restore();t.lineWidth=5,t.beginPath(),t.arc(0,0,131,0,Math.PI*2),t.stroke();let r=new Path2D(`M-16 -57Q-132 -125 -284 -93L-222 -74L-242 -63L-180 -52L-198 -44L-112 -27L-126 -18L-29 12L-11 38L-93 129L0 77L93 129L11 38L29 12L126 -18L112 -27L198 -44L180 -52L242 -63L222 -74L284 -93Q132 -125 16 -57Q9 -96 0 -99Q-14 -91 -16 -57Z`);t.lineWidth=11,t.strokeStyle=`#65191c`,t.stroke(r),t.fillStyle=`#ffedbd`,t.fill(r),t.strokeStyle=`#ffcd75`,t.lineWidth=10;for(let e of[173,195,217]){t.beginPath(),t.moveTo(-256,e);for(let n=-256;n<255;n+=64)t.bezierCurveTo(n+20,e+23,n+41,e-23,n+64,e);t.stroke()}let i=new ip(e);return i.colorSpace=ui,i}function i8({root:e,box:t,maps:n,compact:r}){let[a,o,s]=i;t(`wood`,a,o+1.97,s,.096,4.24,.096,6832424),t(`wood`,a-.068,o+1.99,s+.071,.018,4.03,.018,0xdac597);for(let e of[.21,.43,3.8,4.02])t(`gilt`,a,o+e,s,.158,.092,.158,0xffdb82);t(`gilt`,a,o+4.18,s,.195,.195,.195,0xfacd71,0,.785,.785);let c=r?28:48,l=r?10:21,u=new Eh(1,1,c,l),d=new Q({map:r8(),alphaTest:.49,side:2,roughness:.82,normalMap:n[`damask-n`],normalScale:new K(.29,.29)});d.onBeforeCompile=e=>{e.uniforms.brocade={value:n.damask},e.fragmentShader=`uniform sampler2D brocade;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
   #include <map_fragment>
   diffuseColor.rgb*=.72+.57*texture2D(brocade,vMapUv*vec2(2.,1.)).r;`)};let f=new Z(u,d);f.position.set(a,o,s),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f);let p=u.attributes.position;return p.setUsage(gi),e=>{let t=e.sceneId===`pennant`?nt((e.insert-.08)/1.44):Number(!!e.warned);if(f.visible=t>0&&Math.hypot(e.x-a,e.z-s)<105,!f.visible)return;let n=e.clock;for(let e=0;e<=l;e++){let r=e/l,i=0,a=.045;for(let o=0;o<=c;o++){let s=o/c,l=9.6*s-4.77*n+.85*Math.sin(4*r+2*n),u=.54*Math.sin(l)+(.14+.34*s)*Math.sin(l*1.72+3*r)+.14*Math.sin(n*2.7);o&&(i+=3.14/c*Math.sin(u),a+=3.14/c*Math.cos(u)),p.setXYZ(e*(c+1)+o,i,1.97+1.74*t-r*1.78-.41*s+.09*s*Math.sin(l+r),a)}}p.needsUpdate=!0,u.computeVertexNormals()}}function a8(e,t){let n=new cp,{position:r,uv:i}=n.attributes;for(let n=0;n<r.count;n++){let a=r.getY(n);a>0&&r.setX(n,r.getX(n)*e/t),n>=16&&i.setXY(n,r.getX(n)*t/2.6,a)}return n.computeVertexNormals(),n}function o8(){let e=new up(.092,.122,1,12);return e.rotateX(Math.PI/2),e}function s8({box:e,detail:t,instance:n,materials:r,disc:i,stained:a,tops:o,lamps:s}){let c=5275768,l=0xce8c4c,u=0xffce81,d=0xcfad83,f=`old_sandstone_02`,p=new Q({color:6658198,emissive:1979702,roughness:.22,metalness:.24,map:r.gilt.map}),m=new cp,h=a8(.062,2.4),g=new ng(.895,.049,7,32),_=Math.PI;for(let v of[-1,1]){let y=62+v*4.04,b=-53.19;e(f,y,14.48,b,2.53,.71,6.7,d),e(`gilt`,y,14.77,b,2.62,.137,6.82,c),n(`millRoof`,h,r.wood,y,15.46,b,2.4,1.3,6.55,0,0,6832948);for(let o of[-1,1]){let s=y+o*.626,h=-o*.827;n(`roofLights`,m,p,s,15.46,b,1.845,.074,6.56,0,h);for(let t=-5;t<=5;t++)e(`gilt`,s,15.492,b+t*.65,1.93,.11,.057,c,0,h);for(let t of[-1,0,1])e(`gilt`,s+o*t*.328,15.526-t*.355,b,.045,.089,6.61,l,0,h);let v=b+o*3.324;n(`millglass`,i,a,y,14.956,v,.18,.18,.18,o===1?0:_),t(`VigilFiligree`,y,14.956,v+o*.025,o===1?0:_,.18),n(`millrim`,g,r.gilt,y,14.956,v+o*.03,.608,.608,.709,0,0,u),e(`gilt`,y,16.155,v,.227,.28,.217,l),t(`VigilPinnacle`,y,16.227,v,0,.307),e(`gilt`,y+o*1.23,14.372,b,.194,.497,6.701,c);for(let t=-3;t<=3;t++)e(f,y+o*1.29,14.398,b+t,.21,.53,.215,d)}e(`gilt`,y,16.141,b,.192,.172,6.8,l),o.push({x:y,z:b,w:1.324,d:3.413,base:14,top:e=>16.18-Math.abs(y-e)*1.074});for(let n of[-1,1]){let r=62+7.58*v,i=-53+5.44*n;for(let t of[14.32,15.75,16.16])e(f,r,t,i,3.54,.18,3.53,d),e(`gilt`,r,t+.122,i,3.534,.081,3.51,l);for(let a of[-1,1])t(`VigilPinnacle`,r+a*1.55,16.24,i-1.54*n,0,.473),e(f,r+a*1.47,15.09,i,.186,1.41,3.51,d);t(`VigilSconce`,r-1.84*v,14.64,i,-v*_/2,.84),s.add(r-1.984*v,15.37,i,1.61)}}let v=-47.89;for(let e of[.71,1.33,1.42])n(`millrim`,g,r.gilt,62,14.139,v,e,e,.32,0,0,u,null,_/2);for(let t=0;t<16;t++){let n=t*_/8,r=t%2?.918:.822;e(`gilt`,62+r*Math.sin(n),14.143,v+r*Math.cos(n),t%2?.072:.11,.026,t%2?.32:.61,l,n)}}function c8(e,t,n){let r={t:{value:0},openGate:{value:0},grain:{value:t.grain},ripple:{value:t.ripples}},i=new fg({uniforms:r,vertexShader:`
 uniform float t,openGate;
 varying vec2 st;

 void main(){
   float along=uv.y;
   float strip=uv.x*2.-1.;
   float fall=along*along;
   float speed=1.03+openGate*1.52;
   float r=strip*1.38;
   float chop=sin(21.*r+along*16.-t*15.)+sin(r*9.+along*27.-t*28.);
   float x=6.75-speed*along*.42-.51*along;
   float drain=max(0.,along-.316);
   float y=3.36+openGate*.32-8.5*drain*drain;
   y+=.043*chop*(along+.22)+.102*sin(4.*r+t)*along;
   vec3 p=vec3(x,y,r*(.36+openGate*.193+fall*.47));

   st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,fragmentShader:`
    varying vec2 st;
    uniform sampler2D grain,ripple;
    uniform float t,openGate;
    void main(){
      vec2 uv=vec2(st.x*.68,st.y*.24-t*.392);
      vec2 d=texture2D(ripple,uv).rg-.5;
      float n=texture2D(grain,uv+d*.069).r;
      float g=texture2D(grain,uv*vec2(2.4,.53)+vec2(.21,t*.118)).r;
      float v=.58*n+.42*g;
      float edge=abs(st.x*2.-1.);
      float fray=smoothstep(.72,.99,edge);
      float head=smoothstep(.02,.36,st.y);
      float white=smoothstep(.49,.81,v+.08*fray+.076*head+1.6*d.g);
      float alpha=(1.-smoothstep(.85,.99,st.y))*(.39+.53*white)*(1.-fray+fray*smoothstep(.36,.62,v))*(1.-smoothstep(.97,1.,edge));
      vec3 foam=mix(vec3(.012,.065,.092),vec3(.34,.44,.47),white*(.65+.35*head));
      foam+=vec3(1.,.84,.64)*smoothstep(.17,.34,d.r)*.27;
      gl_FragColor=vec4(foam,alpha);
    }`}),a=new Eh(1,1,n?14:28,n?12:24);for(let t of[-1,1]){let n=new Z(a,i);n.scale.x=t,n.frustumCulled=!1,e.add(n)}let o=new fg({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 local;
 void main(){
  local=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec2 local;
 uniform sampler2D grain,ripple;
 uniform float t,openGate;
 void main(){
  vec2 p=vec2(abs(local.x)-4.17,local.y);
  vec2 uv=p*vec2(.13,.21);
  float tt=t*(.158+.116*openGate);
  vec2 d=texture2D(ripple,uv+vec2(tt,-tt*.3)).rg-.5;
  float n=texture2D(grain,uv*.7+vec2(.55*tt,0.)+d*.1).r;
  float g=texture2D(grain,uv*1.91+vec2(tt,.15*tt)).r;
  float r=length((p+d*.66)*vec2(.37,.56))+.19*n;
  float f=(1.-smoothstep(.26,.99,r))*(.52+.48*openGate);
  float ring=sin(43.*r-t*5.+n*9.);
  float froth=smoothstep(.34,.66,n*.52+g*.48+.076*ring+.15*f);
  gl_FragColor=vec4(mix(vec3(.072,.24,.207),vec3(.84,.88,.79),froth),f*(.53+.47*froth));
 }`}),s=new Z(new Eh(14.2,4.95),o);s.rotation.x=-Math.PI*.5,s.position.y=-.396,e.add(s);let c=new pl,l=[],u=830,d=()=>(u=Math.imul(u,48271)>>>0)/4294967296;for(let e=0;e<(n?710:1900);e++)l.push(d(),d(),d());c.setAttribute(`position`,new X(l,3));let f=new tp(c,new fg({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
  uniform float t,openGate;
  varying float opacity;
  void main(){
    float side=sign(position.x-.5);
    float a=fract(position.x*46.35);
    float b=position.y*2.-1.;
    float life=fract(position.z+t*(1.02+a*.33));
    float sec=life*.88;
    float paddle=step(.49,position.z);
    float y=mix(-.43,3.01,paddle)+(2.39+openGate*1.59-1.6*paddle)*sec-4.905*sec*sec;
    float x=mix(4.39+(a-.5)*2.,6.22-openGate*.21,paddle)-(a-.16)*sec*2.7;
    vec3 pos=vec3(side*x,y,b*(.72+sec*1.44));
    vec4 p=modelViewMatrix*vec4(pos,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp((8.+a*19.)/max(-p.z,.1),1.,15.);
    opacity=(.11+.28*openGate)*smoothstep(.0,.13,life)*(1.-smoothstep(.57,1.,life));
  }`,fragmentShader:`
   varying float opacity;
   void main(){
    float d=distance(gl_PointCoord,vec2(.5));
    gl_FragColor=vec4(.98,1.,.97,opacity*(1.-smoothstep(.035,.5,d)));
   }`}));return f.frustumCulled=!1,e.add(f),(e,t)=>{r.t.value=e,r.openGate.value=t}}var l8=Math.PI,u8=0xe7ae65,d8=0xbd926d,f8=5256235,p8=8541756,m8=3883330,h8=3502709,g8=0xc68746;function _8(e){let t=new Q({map:e.wood,normalMap:e[`wood-n`],roughness:.56,vertexColors:!0}),n=new Q({map:e.gilt,normalMap:e[`gilt-n`],roughness:.32,metalness:.29,vertexColors:!0}),r=new Map,i=new cp;function a(e,t,n,a,o,s,c,l,u,d=0){let f=e.clone(),p=new Y(u),{uv:m,position:h}=f.attributes,g=[];for(let t=0;t<h.count;t++)g.push(p.r,p.g,p.b),e===i&&m.setXY(t,m.getX(t)*(t<8?l:s)*.84,m.getY(t)*(t>=8&&t<16?l:c)*.84);f.setAttribute(`color`,new X(g,3)),f.scale(s,c,l).rotateZ(d).translate(n,a,o),r.has(t)||r.set(t,[]),r.get(t).push(f)}function o(){let e=new ds;for(let[t,n]of r){let r=new Z(v6(n),t);r.receiveShadow=r.castShadow=!0,e.add(r)}return r.clear(),e}let s=(...e)=>a(i,t,...e),c=(...e)=>a(i,n,...e),l=new up(1,1,1,16).rotateX(l8/2),u=(e,t,r,i,o,s)=>a(l,n,e,t,r,i,i,o,s);for(let e=0;e<24;e++){let t=l8*e/12,n=-Math.sin(t),r=Math.cos(t);s(n*2.15,r*2.15,0,.063,.55,1.52,e%3?d8:p8,t-.22),c(n*2.405,r*2.405,0,.085,.047,1.61,m8,t-.22);for(let i of[-1,1]){let a=i*.694;s(n*2.059,r*2.059,a,.555,.244,.173,e%3?p8:f8,t),s(n*1.745,r*1.745,a,.471,.131,.163,d8,t),c(n*2.19,r*2.19,a,.581,.04,.205,g8,t),u(n*2.055,r*2.055,a+i*.112,.039,.084,u8),e%2||(s(n*1.08,r*1.08,a,.148,1.87,.14,e%4?d8:p8,t),c(n*.62,r*.62,a,.19,.079,.19,m8,t),c(n*1.903,r*1.903,a,.188,.31,.191,m8,t),u(n*1.87,r*1.87,a+i*.11,.047,.048,u8))}}u(0,0,0,.205,2.38,m8);for(let e of[-1,1])u(0,0,e*.69,.48,.21,h8),u(0,0,e*.78,.392,.113,u8),u(0,0,e*.88,.301,.145,m8),u(0,0,e*1.21,.244,.179,g8),u(0,0,e*1.314,.137,.054,m8);let d=o();for(let e=-6;e<=6;e++)s(0,-.106,e*.236,2.68,.212,.232,e%3?d8:p8);for(let e of[-1,1]){s(e*1.14,-.27,0,.209,.179,3.22,f8),c(e*1.11,.007,0,.077,.022,2.97,m8),c(0,.01,e*1.393,2.64,.025,.113,u8);for(let t of[-1,1])s(t*1.262,.18,e*1.32,.128,.86,.136,p8),c(t*1.262,.566,e*1.32,.17,.13,.17,g8);c(e*1.262,.43,0,.079,.086,2.66,m8)}let f=o();for(let e=0;e<8;e++)s(0,.131+e*.243,0,.21,.237,1.63,e%2?p8:f8);for(let e of[-1,1])c(0,.99,e*.657,.259,2,.092,m8);return c(0,.093,0,.27,.11,1.67,g8),{wheel:d,platform:f,gate:o()}}function v8({root:e,maps:t,compact:n,box:r,lamps:i,detail:a,instance:o,materials:s}){let c=_8(t),l=new ds;l.position.set(62,0,-30),e.add(l);let u=c.platform;l.add(u);let d=(e,t,n,i,a,o,s=p8,c=0,l=0)=>r(`wood`,62+e,t,n-30,i,a,o,s,0,c,l),f=(e,t,n,i,a,o,s=u8)=>r(`gilt`,62+e,t,n-30,i,a,o,s),p=(e,t,n,i,a,o,s=0xa98d72)=>r(`old_sandstone_02`,62+e,t,n-30,i,a,o,s),m=(e,t,n)=>{a(`VigilSconce`,62+e,t,n-30,0,.75),i.add(62+e,t+.686,n-29.87,1.51)},h=[],g=[],_=new Q({color:0xb28651,map:t.wood}),y=new up(.032,.032,1,8),b=new up(.23,.23,.27,20).rotateX(l8/2);for(let e of[-1,1]){let t=c.wheel.clone(),n=c.gate.clone();t.position.set(e*4.12,1.694,0),n.position.set(e*6.86,3.33,0),l.add(t,n),g.push({s:e,wheel:t,gate:n});for(let t of[-1,1]){let n=e*1.68,i=t*1.33;d(n,3.48,i,.25,8.36,.27,f8),p(n,.047,i,.496,1.84,.49);for(let e of[.94,1.14,4.55,7.37,7.89])f(n,e,i,.312,.13,.32,e===1.14?m8:g8);d(e*2.55,6.35,i,.197,2.98,.241,d8,-e*.64);let c=new Z(y,_);c.position.set(e*1.262,0,t*1.32),h.push(c),l.add(c),o(`millDrum`,b,s.gilt,62+e*1.262,7.75,i-30,1,1,1,0,0,u8);let u=e*4.12;d(u,1.56,t*1.07,4.97,.236,.22,f8);for(let e of[-1,1])d(u+e*.87,.516,t*1.06,.175,2.67,.192,p8,-e*.777);f(u,1.694,t*1.066,.603,.61,.163,m8),d(u,7.54,i,5.08,.32,.28,p8),d(u,6.91,i,4.83,.135,.18,d8);for(let e=-4;e<=4;e++)d(u+e*.51,7.18,i,.09,.52,.131,f8);let g=e*7.42;p(g,1.11,i,1.34,4.04,.74);for(let e of[.33,2.83,3.16,6.32,7.51])p(g,e,i,1.52,.184,.91,0xcdab84);d(g,5.29,i,.39,4.55,.39,p8);for(let e of[-1,1])d(g+e*.34,5.22,i,.151,4.49,.18,f8);d(g,7.67,i,2.54,.22,.52,d8),r(`slate`,62+g+t*.625,8.362,-30,2.18,.215,4.59,5599861,0,-t*.841),d(g+t*.64,8.33,2.305,2.166,.149,.124,d8,-t*.841),t===1&&(m(n,3.22,1.56),m(g,4.39,1.63),a(`VigilPinnacle`,62+n,7.93,-28.68,0,.51),a(`VigilPinnacle`,62+g,9.12,-27.86,0,.62))}let i=e*7.42;p(i,1,0,1.42,4.59,2.13),d(i,5.97,0,1.24,2.95,2.56,f8);for(let e=0;e<7;e++)d(i,7.86+e*.17,0,2.09-e*.276,.174,4.32,e%3?p8:f8);f(i,9.21,0,.224,.183,4.68),a(`Casement`,62+i,5.61,-28.66,0,.82);for(let t of[-1,1])d(e*6.63,3.4,t*.935,1.76,.46,.199,p8),f(e*6.63,3.613,t*.935,1.88,.063,.215);d(e*6.65,3.161,0,1.791,.18,1.99,f8),f(e*6.86,5.92,0,.14,2.61,.14,m8)}for(let e of[-1,1]){d(0,7.734,e*1.312,3.78,.344,.35,f8),f(0,7.571,e*1.312,3.78,.07,.38),d(e*1.675,7.718,0,.382,.293,3.42,p8);for(let t of[6.24,7.2])d(e*1.67,t,0,.21,.15,2.72,d8)}a(`SwallowSign`,62,7.084,-28.39,0,1.07);for(let e=0;e<5;e++)d(0,-.053,5.01+e*.22,3.26,.253,.215,e%2?p8:d8);for(let e of[5.82,5.68])r(`gold`,62,.089,e-30,3.11,.028,.085,0xffdbab);for(let e=0;e<20;e++)d(0,ct-.102,-4.274-e*.268,3.29,.204,.264,e%3?d8:p8);for(let e of[-1,1]){d(e*1.455,ct-.28,-6.82,.246,.197,5.47,f8),d(e*1.518,ct+.644,-6.82,.096,.137,5.26,d8);for(let t of[-4.47,-6.78,-9.22])d(e*1.518,ct+.312,t,.14,.963,.14),f(e*1.518,ct+.783,t,.174,.073,.174);d(e*1.476,1.194,-5.24,.249,4.17,.251,f8),d(e*1.476,2.04,-6.85,.22,4.02,.224,p8,0,.917),m(e*1.466,3.44,-4.326)}for(let e of[-4.21,-4.37])f(0,ct+.014,e,3.26,.026,.057);let{x,y:S,z:C}=it;for(let e of[-1,1]){r(`wood`,x+e*.405,S/2,C-.046,.114,S,.14,f8),r(`gilt`,x+e*.405,S/2,C+.028,.056,S,.026,u8);for(let t=0;t<7;t++){let n=.44+t*2.15;r(`wood`,x+e*.386,n,C-.578,.144,.158,1.176,p8),r(`gilt`,x+e*.408,n,C,.151,.21,.182,g8)}r(`wood`,x+e*.866,S-.72,C-.67,.18,1.68,.17,p8,0,0,.79)}for(let e=1;e*_b<S;e++)r(`gilt`,x,e*_b,C,.81,.052,.059,e%4?g8:u8);for(let e=0;e<8;e++)r(`wood`,x,S-.074,C-.106-e*.212,2.1,.146,.208,e%2?d8:p8);for(let e of[x-.97,x+.97])r(`gilt`,e,S+.01,C-.841,.048,.022,1.68,u8);let w=c8(l,t,n),T=0,E;return e=>{let t=e.clock,n=e.sceneId===`sluices`?nt((e.elapsed-.13)/1.44):+!!e.diverted;if(T+=Math.max(0,Math.min(.2,t-(E??t)))*(.23+.53*n),E=t,l.visible=Math.hypot(e.x-62,e.z+30)<115,!l.visible)return;for(let{wheel:e,s:t,gate:r}of g)r.position.y=3.33+n*1.14,e.rotation.z=-t*T;let r=v(e);u.position.y=r;for(let e of h)e.scale.y=7.653-r-.62,e.position.y=r+.62+e.scale.y*.5;w(t,n)}}var y8=`old_sandstone_02`,b8=0xe7a454,x8=0xffebc6,S8=8867889;function C8({box:e,detail:t,instance:n,materials:r,disc:i,stained:a,lamps:o}){let s=new tg(1,12,8),c=new ng(1,.052,6,40),l=(e,t,i,a,o,c=b8)=>n(`guild-knop`,s,r.gilt,e,t,i,a,o,a,0,0,c);for(let{x:s,z:u,h:d,pitch:f,i:p,j:m,beam:h}of F){if(h)continue;let g=d-f*(ee-.55),_=[8803640,8732984,5269344,8214594][Math.abs(p*3+m)%4];for(let h of[-1,1]){let v=u+h*4.02,y=h===1?0:Math.PI;if(f&&j(p,m,h)){let u=d-g,m=p===0?0xb45437:0xcda577,h=.87*f,_=d-.13;e(`plaster`,s,(g+_)*.5,v,2.1,_-g,.27,m);for(let n of[-1,1])for(let r=0;r<3;r++){let i=1.05+r*.92,a=_+.24-r*h,o=s+n*(i+.46);e(`plaster`,o,(g+a)/2,v,.921,a-g,.26,m),e(y8,o,a+.085,v,.986,.165,.44,x8),e(y8,o,a-.058,v,.935,.094,.36,0xd29865),e(y8,o+n*.32,(g+a)/2,v+.15,.132,a-g,.098,x8);let c=s+n*(r===0?se:i+.36);e(y8,c,a+.21,v,.33,.13,.39),r===0?t(`VigilPinnacle`,c,a+.28,v,y,.396):l(c,a+.464,v,.118,.218);let u=a-g-.6;if(u>.24){e(`dark`,o-.074*n,g+u/2+.24,v+.141,.335,u,.03,2235165);for(let t of[-1,1])e(`gilt`,o-.074*n+t*.104,g+u/2+.24,v+.164,.042,u,.036,b8);e(y8,o-.074*n,g+.186,v+.143,.51,.117,.18,x8)}}e(y8,s,d-.1,v,2.08,.191,.43,x8),e(`gilt`,s,d-.236,v+.151,2.08,.055,.086,b8);let b=g+u*.466,x=Math.min(.91,u*.326);n(`smallrose`,i,a,s,b,v+.17,x/2.89,x/2.89,x/2.89),t(`VigilFiligree`,s,b,v+.18,0,x/2.89),n(`guild-border`,c,r.gilt,s,b,v+.206,x*1.056,x*1.056,x,0,0,b8);for(let e=0;e<12;e++){let t=e*Math.PI/6;l(s+x*1.03*Math.sin(t),b+x*1.03*Math.cos(t),v+.247,.048,.048)}for(let t of[-.23,-.032])e(y8,s,g+t,v,7.99,.16,.51,x8);for(let e of[-1,1])t(`VigilSconce`,s+e*1.97,g-.87,v+.17,0,.81),o.add(s+e*1.97,g-.129,v+.32,1.53)}else if(f){for(let t of[-1,1]){let n=Math.atan(f),r=s+2.25*t;e(`wood`,r,(d+g)/2-.069,v,3.54/Math.cos(n),.108,.156,_,0,-t*n),e(`wood`,r,(d+g)/2-.179,v,3.53/Math.cos(n),.073,.148,0xb28b60,0,-t*n);for(let n=0;n<9;n++){let r=.72+.389*n;e(`wood`,s+t*r,d-(r-.55)*f-.247,v,.133,.125,.203,_,0,Math.PI*.25)}if(f>.4){let n=s+t*.69;e(`wood`,n,g+.42,v+.012*h,.106,1.066,.199,_),e(`gilt`,n,g+.39,v+.131*h,.052,.095,.044,b8)}}e(`wood`,s,g-.127,v,7.89,.145,.2,_),f>.35&&(e(`wood`,s,g-.085,v+h*.069,1.87,.136,.3,_),e(`wood`,s,g+.922,v+h*.004,1.63,.105,.25,_))}e(`wood`,s,g-2.484,v-h*.11,7.77,.14,.3,_);for(let t=-2;t<=2;t++){let n=s+t*1.5;e(`wood`,n,g-2.33,v,1.18,.115,.254,S8);for(let r of[-1,1])if(e(`wood`,n+r*.421,g-2.578,v,.11,.44,.216,_),e(`wood`,n+r*.421,g-2.426,v,.154,.087,.297,S8),(p+m+t+h)%3!=0){e(`wood`,n+r*.556,g-1.6,v,.291,1.41,.108,_);for(let t of[-.47,.47])e(`dark`,n+r*.556,g-1.6+t,v+.065*h,.303,.055,.042,3156774)}}}if(f)for(let t of[-1,1]){e(`wood`,s+t*3.94,g-.156,u,.103,.182,8.13,_);for(let n=-4;n<=4;n++)e(`wood`,s+t*3.93,g-.345,u+n*.935,.345,.216,.139,_),e(`gilt`,s+t*4.068,g-.107,u+n*.935,.144,.158,.056,0xa57649);e(`gilt`,s+t*4.043,g-.098,u,.146,.119,8.112,5862250)}}}var w8=`old_sandstone_02`,T8=0xffe6bf,E8=0xffb94f,ex=Math.PI;function tx(){let e=new lm;e.moveTo(0,12.42),e.bezierCurveTo(1.47,12.38,2.1,11.67,2.52,10.06),e.lineTo(2.84,10.06),e.lineTo(2.84,11.86),e.lineTo(0,13.85);for(let[t,n,r]of[[.42,12.95,.32],[1.16,12.53,.22],[1.73,12.07,.195],[2.25,11.57,.26]]){let i=new cm;i.absarc(t,n,r,0,2*ex,!0),e.holes.push(i)}return new bh(e,{depth:.38,bevelSegments:1,bevelThickness:.045,bevelSize:.038,curveSegments:9}).translate(0,0,-.19)}function nx({root:t,box:n,instance:r,materials:i,detail:a,lamps:o,solid:s,hang:c,tops:u,maps:d}){let p=tx();for(let e of[-1,1]){let t=e*11.88,o=e*ex/2;for(let l=8;l<=32;l+=6){r(`flying-arch`,p,i[w8],9.1*e,0,l,1,1,1,e<0?ex:0,0,T8),n(w8,e*10.51,12.93,l,3.54,.18,.62,T8,0,-e*.61),n(w8,t,6.03,l,.65,12.06,.8,0xc0a480),a(`VigilPier`,t,0,l,o,.54),s(t,l,.92,1.08,12),s(e*9.18,l,.96,.91,13);for(let e of[.19,3.7,6.53,7.03,10.12,11.88])n(w8,t,e,l,.91,.26,1.02,T8),n(w8,t,e+.19,l,.79,.115,.96,0xbe9c74);a(`VigilPinnacle`,t,12.1,l,o,1.16);for(let e of[-.36,.36])n(w8,t,7.12,l+e,.47,7.07,.26,T8),a(`VigilPinnacle`,t,10.61,l+e,0,.49);if(l!==32){for(let t of[-1,1])for(let[r,i]of[[0,.21],[1,.1]]){let a=e*(9.1+r*.077),o=2.06+r*.143;n(w8,a,8.35,l+3+t*o,.28,2.88,i,T8);let s=o,c=9.79;for(let e=1;e<=8;e++){let u=e/8,d=o*(1-u*u),f=9.79+2.84*u-.31*u*u+r*.16*u;n(w8,a,(c+f)/2,l+3+t*(s+d)/2,.28,Math.hypot(f-c,d-s)+.062,i,T8,0,0,Math.atan2(t*(d-s),f-c)),s=d,c=f}}a(`VigilPinnacle`,e*9.23,12.22,l+3,o,.51),(e>0||l===8||l===20)&&(n(`wood`,t+e*.43,6.54,l,.15,.12,1.94,5514777),c(t+e*.43,6.49,l,o,l===20?2245463:0x9f261d))}}}u.push(...l);for(let[t,[r,i]]of A.entries()){let o=(r+i)/2,c=r-i,l=f;n(w8,e,l-.37,o,3.05,.44,c,0xb59a7d),n(`monastery_stone_floor`,e,l-.09,o,3.14,.18,c,T8);for(let e of[i,r])for(let t=0;t<4;t++)n(w8,-9.8+t*.08,l-1.42+t*.23,e+(e===i?.3:-.3),1.44+t*.34,.238,.49,T8);let u=Math.round(c/.76);for(let e=0;e<u;e++)a(`VigilParapet`,-11.88,l,i+(e+.5)*c/u,-ex/2,c/u/.75);for(let e of[-.54,.03,.73])n(w8,-11.88,l+e,o,.32,.13,c,T8);if(t!==2){for(let t of[.16,1.02,1.26])n(`gold`,e,l+.012,i+t,2.09,.022,.061);for(let t of[-1,1]){n(`gilt`,e+.48*t,l+.013,i+1.16,.19,.023,.19,E8,ex/4),n(`wood`,e+.39*t,l/2,r,.11,l,.11,7814172);for(let i of[.36,1.87,3.66,5.48,6.94])n(`gilt`,e+.39*t,i,r,.14,.21,.15,E8)}for(let t=1;t<=24;t++)n(t%6?`wood`:`gilt`,e,t*.286,r,.78,.08,.115,0xdb9d5a);s(e,r,.84,.13,l,.18)}}for(let e of[8,14,20,26,32])a(`VigilSconce`,-11.48,8.48,e,ex/2,.83),o.add(-11.39,9.21,e,1.92);return rx(t,d)}function rx(e,t){let n=new ds;n.position.set(...Se),e.add(n);let r=new Q({map:t.gilt,roughness:.36,metalness:.34,color:0xffbb65,side:2});function i(e,t,r=n){let i=new Z(e,t);return r.add(i),i}let a=(e,t=32)=>new wh(e.map(([e,t])=>new K(e,t)),t),o=[a([[0,-1.16],[.27,-1.16],[.27,-1.09],[.21,-1.07],[.15,-.99],[.12,-.97],[.12,-.65],[.19,-.61],[.15,-.56],[.28,-.45],[.32,-.44],[.32,-.4],[.27,-.38],[.28,-.33],[0,-.33]]),a([[0,.32],[.29,.32],[.29,.37],[.34,.38],[.34,.41],[.26,.45],[.105,.62],[.128,.63],[.128,.66],[.056,.69],[.044,.74],[0,.91]],8)];for(let e=0;e<8;e++){let t=ex*e/4;o.push(new up(.015,.021,.72,8).translate(0,0,.245).rotateY(t)),o.push(new tg(.036,10,6).translate(0,.433,.296).rotateY(t))}let s=e=>v6(e.map(e=>e.index?e.toNonIndexed():e)),c=new lm;c.moveTo(0,.044);for(let[e,t]of[[-.018,.014],[-.072,.061],[-.153,.091],[-.118,.038],[-.071,.029],[-.1,.024],[-.066,.006],[-.026,-.012],[-.012,-.039],[-.055,-.118],[0,-.077],[.055,-.118],[.012,-.039],[.026,-.012],[.066,.006],[.1,.024],[.071,.029],[.118,.038],[.153,.091],[.072,.061],[.018,.014],[.017,.043],[.029,.064],[.003,.055]])c.lineTo(e,t);c.closePath(),o.push(new bh(c,{depth:.012,bevelThickness:.004,bevelSize:.003,bevelSegments:2}).rotateY(ex/2).translate(.257,0,0));for(let e of[.176,.196])o.push(new ng(e,.006,6,40).rotateY(ex/2).translate(.26,0,0));for(let e of[-1,1]){o.push(new up(.019,.019,.69,10).translate(.284,0,e*.217));for(let t of[-.32,-.17,.17,.32])o.push(new tg(.035,10,8).translate(.284,t,e*.217))}i(s(o),r);let l=[];for(let e of[-1,1]){let t=[];for(let e=0;e<6;e++){let n=new lm,r=.27-e*.026;n.moveTo(0,-.28),n.quadraticCurveTo(.12,-.16,r,.24),n.quadraticCurveTo(.16,.23,.076,.056),n.lineTo(0,-.09),n.closePath();let i=new bh(n,{depth:.014,bevelSize:.009,bevelThickness:.004,bevelSegments:2,curveSegments:9});i.translate(0,.28,0).rotateZ(-e*.171).translate(.012,-.29,e*.016),t.push(i)}let n=i(s(t),r);n.scale.x=-e*.69,n.position.set(.284,-.01,e*.217),l.push(n)}let u=i(new up(.237,.237,.67,8),new Q({color:7545360,emissive:0xffa425,roughness:.26})),d=document.createElement(`canvas`);d.width=d.height=128;let f=d.getContext(`2d`),p=f.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.22,.55],[.53,.12],[1,0]])p.addColorStop(e,`rgba(255,255,255,`+t+`)`);f.fillStyle=p,f.fillRect(0,0,128,128);let m=new du(new wl({map:new ip(d),color:0xff9827,blending:2,depthWrite:!1}));m.position.x=.39,m.scale.setScalar(1.88),n.add(m);let h=n.clone();h.position.set(...E),h.rotation.y=-ex/2,e.add(h);let[g,_,v,y,b]=h.children,x=i(a([[0,-2.8],[.23,-2.8],[.23,-2.42],[.174,-2.37],[.088,-2.31],[.091,-1.69],[.121,-1.66],[.12,-1.61],[.086,-1.57],[.089,-1.32],[.225,-1.24],[.24,-1.15]],12),r.clone(),h);x.material.color.setHex(6895385),y.material=u.material.clone(),y.material.emissive.setHex(0xff6a24),b.material=m.material.clone(),g.material=x.material;function S(e,t,n,r,i){let a=G.smoothstep(i,.26,1.89),o=G.smoothstep(i,.84,2.04)*(1+.08*Math.sin(13*r));return e.forEach((e,t)=>e.rotation.y=ex/2+(t?1:-1)*(2.97-2.79*a)),t.material.emissiveIntensity=.08+2.1*o,n.material.opacity=.036+.3*o,o}let C=[_,v];return e=>{h.visible=Math.abs(e.x-E[0])<76&&Math.abs(e.z-E[2])<76,n.visible=Math.abs(e.x-Se[0])<52&&Math.abs(e.z-Se[2])<52;let t=e.sceneId===`signal`?e.insert:e.signalLit?8:0;return h.visible&&S(C,y,b,e.clock,(t-D)*1.32),n.visible?S(l,u,m,e.clock,t):0}}function ix(e,t,n){let r=1823,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=new Q({map:t.orchard,alphaTest:.47,vertexColors:!0,side:2}),o=new Q({vertexColors:!0,side:2,roughness:.88});function s(e){let t=[],r=[],a=[],o=[],s=(e,n,i,o,s=0,c=0,l=1)=>{t.push(e,n,i),r.push(o.r*l,o.g*l,o.b*l),a.push(s,c)},c=e===`sprig`,l=e===`bloom`,u=e===`straw`,d=c?39:l?18:u?142:51;for(let e=0;e<d*(n?.63:1);e++){let n=i()*6.283,r=Math.sin(n),a=Math.cos(n);if(l){let n=.215*i(),c=r*n,l=a*n,u=.35-.62*n+i()*.096,d=new Y(e%5?0xeb3a37:0xffc282),f=new Y(5800504),p=t.length/3;s(c-.005,-.05,l,f),s(c+.005,-.05,l,f),s(c,u,l,f),o.push(p,p+1,p+2);for(let e=0;e<5;e++){let n=e*1.257+r,i=.037*Math.sin(n),a=.037*Math.cos(n),f=t.length/3;s(c,u,l,d,0,0,.52),s(c+i*.68-a*.57,u+.021,l+a*.68+i*.57,d),s(c+i,u+.025,l+a,d,0,0,1.66),s(c+i*.68+a*.57,u+.013,l+a*.68-i*.57,d),o.push(f,f+1,f+2,f,f+2,f+3)}continue}let d=c?.087*r:(i()-.5)*4.57,f=c?.087*a:i()**3*1.96,p=c?.1:u?.005:.039,m=c?.27+i()*.145:u?.095+i()*.18:.076+i()*.099,h=c?.18+i()*.197:.003+i()*.014,g=new Y(c?9616973:u?0xb58748:0xffab2e).multiplyScalar(.57+.59*i()),_=t.length/3;for(let[t,n]of[[-1,0],[1,0],[-1,.54],[1,.54],[-1,1],[1,1]]){let i=c?h*Math.sin(n*1.89)-n*n*(e%3?.245:.074):h+.011*n*n;s(d+r*n*m+a*p*t,i,f+a*n*m-r*p*t,g,.5*t+.5,n,.45+n*.63)}o.push(_,_+1,_+3,_,_+3,_+2,_+2,_+3,_+5,_+2,_+5,_+4)}let f=new pl;return f.setAttribute(`position`,new X(t,3)),f.setAttribute(`uv`,new X(a,2)),f.setAttribute(`color`,new X(r,3)),f.setIndex(o),f.computeVertexNormals(),f}let c=s(`sprig`),l=s(`bloom`),u=s(`fallen`),d=s(`straw`);return(t,n,r)=>{let s=.53,f=t-2.42,p=n+1.15,m=.95+.28*i();e(`goods_sprig`,c,a,f,s,p,1,m,1,n),e(`goods_bloom`,l,o,f,s,p,1,m,1,n,0,r%3==0?0xffeed9:r%3==1?0xffb7e7:0xffca6e);for(let r of[-1,1]){let s=r<0?Math.PI:0;e(`goods_straw`,d,o,t,.003,n+r*1.08,r===1?1:.95,1,.43+i(),s),e(`goods_fallen`,u,a,t,.005,n+r*1.11,.88+i()*.23,1,.48+i(),s)}}}var ax=[[[0,0,69.96],[0,0,54.45],6],[[-8.97,0,64.12],[-8.97,0,78.47],4],[[.75,0,46.6],[.75,0,35.42],5],[[-20,0,-25.15],[-7,0,-25.15],5],[[0,re(0,0).h,-1.7],[0,re(0,-10).h,-11.22],4],[[-17,10.76,56.59],[-17,10.76,50.4],3]],ox=G.smoothstep,sx=Math.PI;function cx(e,t){let n=[];function r(e,r,i,a,o,s,c,l=0,u=0){let d=new tg(1,t?5:8,t?4:5).scale(a,o,s).rotateX(l).rotateY(u).translate(e,r,i),f=new Y(c),p=[],{position:m}=d.attributes;for(let e=0;e<m.count;e++){let t=.63+.42*(m.getY(e)-r)/o;p.push(f.r*t,f.g*t,f.b*t)}d.setAttribute(`color`,new X(p,3)),n.push(d)}if(e===`head`){r(0,.039,.023,.042,.074,.044,4813676,-.33),r(0,.057,.032,.042,.026,.043,6895448,-.37),r(0,.091,.042,.043,.046,.048,5333361),r(0,.083,.101,.012,.011,.036,4799021,.17),r(0,.093,.092,.012,.01,.018,0xf3e7d2);for(let e of[-1,1])r(e*.039,.098,.057,.006,.009,.009,0xff963b),r(e*.044,.099,.057,.003,.006,.005,1116937)}else if(e===`body`){r(0,.002,0,.076,.082,.141,9674928,-.26),r(0,.017,.068,.071,.074,.089,6582661,-.12);for(let e=-2;e<=2;e++)r(e*.018,-.029,-.158,.021,.008,.093,e%2?4674661:4082011,.011,-e*.053);for(let e of[-1,1]){r(e*.03,-.076,.007,.008,.06,.008,0xb4523e,-.12);for(let t=-1;t<=1;t++)r(e*.03+t*.01,-.127,.017,.005,.006,.031,0xd3654b,0,t*.32)}}else{r(.087,0,-.03,.126,.024,.098,0xa7b0be,.06,.14);for(let e=0;e<9;e++){let t=e*.115;r(.205-.076*t,-.009,-.018-.118*t,.142-.034*t,.009,.023,e%2?3819356:4805744,0,.11+t*.5)}r(.119,.012,-.014,.125,.02,.081,9477554,0,.17);for(let e=0;e<2;e++)r(.12-e*.004,.029,-.022-e*.031,.096,.006,.011,3753045,0,.17)}return v6(n)}function lx(e,t){let n=[];for(let[e,r,i]of ax){let a=e[1]>11?.39:.89,o=e[0]===r[0];for(let s=0;s<(t?i-1:i);s++){let t=s*7.71+e[2],c=(s%2?1:-1)*a*(.32+.6*Math.abs(Math.sin(t))),l=(s-(i-1)*.5)*.49,u=([e,t,n])=>new q(e+(o?c:l),t+.138,n+(o?l:c));n.push({a:u(e),b:u(r),k:t,phase:2.55*s+e[2],start:null,landed:-10,reverse:!1,delay:s*.027,size:.87+.17*Math.sin(t*7.7)**2})}}let r=new Q({roughness:.72,vertexColors:!0,side:2}),i=new tf(cx(`body`,t),r,n.length),a=new tf(cx(`head`,t),r,n.length),o=cx(`wing`,t),s=o.clone().scale(-1,1,1),c=s.index.array;for(let e=0;e<c.length;e+=3){let t=c[e];c[e]=c[e+2],c[e+2]=t}let l=new tf(s,r,n.length),u=new tf(o,r,n.length),d=[i,a,l,u];for(let t of d)t.frustumCulled=!1,t.castShadow=!0,t.receiveShadow=!0,t.instanceMatrix.setUsage(gi),t.name=`Market pigeons`,e.add(t);let f=new us,p=new us,m=new J,h=new Y,g=(e,t)=>{p.updateMatrix(),e.setMatrixAt(t,m.multiplyMatrices(f.matrix,p.matrix)),e.setColorAt(t,h)};return e=>{let t=0,r=e.clock;for(let o of n){let{k:n,phase:s,size:c}=o;o.start!==null&&r<o.start-.25&&(o.start=null);let d=2.1+.63*Math.cos(n)**2;o.start!==null&&r-o.start>=d&&(o.reverse=!o.reverse,o.landed=r,o.start=null);let m=o.reverse?o.b:o.a,_=o.reverse?o.a:o.b;if(Math.min((m.x-e.x)**2+(m.z-e.z)**2,(_.x-e.x)**2+(_.z-e.z)**2)>900)continue;let v=Math.hypot(m.x-e.x,m.y-e.y,m.z-e.z);!e.sceneId&&o.start===null&&r-o.landed>.78&&v<2.73+.59*Math.sin(n)**2&&(o.start=r+o.delay,e.flush=r);let y=o.start===null?0:Math.max(0,(r-o.start)/d),b=Math.sin(sx*y),x=ox(b,0,.23),S=ox(b,0,.13),C=y-.48*Math.sin(y*2*sx)/(2*sx),w=Math.atan2(_.x-m.x,_.z-m.z),T=(1-S)*Math.max(0,Math.sin(4.5*r+s))**7,E=Math.sin(n*31),D=b*(Math.min(5.1,Math.abs(_.x-m.x)+Math.abs(_.z-m.z))*.73+.75*Math.cos(n*11));f.position.lerpVectors(m,_,C),f.position.x+=Math.cos(w)*E*b*1.12,f.position.z-=Math.sin(w)*E*b*1.12,f.position.y+=D+c*.131-.131+.013*S*Math.sin(s+r*42);let O=w+sx*(1-ox(r-o.landed,.15,.73))+(1-S)*(.67*Math.sin(s)+.23*Math.sin(r*.92+n));f.rotation.set(.47*T-.33*Math.cos(sx*y)*S,O,-.29*E*b,`YXZ`),f.scale.setScalar(c),f.updateMatrix(),h.setScalar(.85+.47*Math.sin(n*3)**2),i.setMatrixAt(t,f.matrix),i.setColorAt(t,h),p.position.set(0,.021,.072),p.rotation.set(T*.91-.18*x,.56*Math.sin(s+r*2.7)*(1-S),0),g(a,t);for(let e of[-1,1]){p.position.set(e*.058,.028,.045);let i=.21+1.02*Math.sin(r*(38+3*Math.sin(n))+s),a=ox(b,.74,.98);p.rotation.set((1-S)*1.32,e*(sx*.5-S*1.46),e*S*(i*(1-a)+.19*a),`YZX`),p.scale.set(.74+.26*S,1,.62+.38*S),g(e>0?u:l,t),p.scale.setScalar(1)}t++}for(let e of d)e.count=t,t&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}function ux(){let e=document.createElement(`canvas`);e.width=512,e.height=640;let t=e.getContext(`2d`);t.fillStyle=`black`,t.fillRect(0,0,512,640),t.fillStyle=t.strokeStyle=`white`;for(let[e,n]of[[11,3],[21,7],[32,2],[57,2],[64,3]])t.lineWidth=n,t.strokeRect(e,e,512-2*e,640-2*e);t.translate(256,304);for(let e of[-1,1]){t.save(),t.scale(e,1),t.lineWidth=4;for(let e=0;e<16;e++){let n=-240+34*e;t.beginPath(),t.moveTo(201,n),t.lineTo(211,n-14),t.lineTo(221,n),t.lineTo(211,n+14),t.closePath(),t.stroke()}for(let e=0;e<6;e++)for(let n of[-260,292])t.save(),t.translate(16+32*e,n),t.rotate(Math.PI/4),t.fillRect(-6,-6,12,12),t.restore();t.beginPath(),t.moveTo(0,-201),t.bezierCurveTo(23,-146,177,-145,157,31),t.quadraticCurveTo(143,123,0,207),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(0,229),t.quadraticCurveTo(147,171,168,59),t.stroke();for(let e=0;e<9;e++){t.save();let n=.15+e*.147;t.translate(170*Math.cos(n),41+189*Math.sin(n)),t.rotate(.8-n),t.beginPath(),t.ellipse(6,0,7,17,0,0,Math.PI*2),t.fill(),t.restore()}t.restore()}t.beginPath(),t.arc(0,-4,115,0,Math.PI*2),t.lineWidth=2,t.stroke(),t.fillStyle=`#ff0000`,t.save(),t.rotate(-.43),t.fill(new Path2D(`M-108 -65 Q-32 -62 -7 -28 Q-6 -64 11 -67 L20 -80 L20 -62 Q30 -52 22 -21 Q61 -44 122 -27 Q60 -17 22 17 L45 108 L-3 49 L-58 96 L-17 13 Q-37 -29 -108 -65`)),t.restore(),t.globalCompositeOperation=`lighter`,t.fillStyle=`#00ff00`,t.fill(new Path2D(`M0 -104 Q49 -47 12 28 Q33 -42 62 -42 C110 -42 101 26 56 26 Q75 -14 46 -1 Q21 8 20 34 L34 34 L34 46 L16 46 Q14 66 44 60 Q38 83 11 67 L0 98 L-11 67 Q-38 83 -44 60 Q-14 66 -16 46 L-34 46 L-34 34 L-20 34 Q-21 8 -46 -1 Q-75 -14 -56 26 C-101 26 -110 -42 -62 -42 Q-33 -42 -12 28 Q-49 -47 0 -104`)),t.fillStyle=`#0000ff`;for(let e=0;e<4;e++)for(let n=0;n<4-e;n++)t.beginPath(),t.arc((n-1.5+.5*e)*38,-25+e*34,16,0,Math.PI*2),t.fill();t.fill(new Path2D(`M-3 -41 Q-10 -69 27 -92 L37 -81 Q6 -60 7 -41 M0 -54 Q-22 -105 -75 -54 Q-35 -39 0 -54`));let n=new ip(e);return n.anisotropy=4,n}function dx(e,t){let n=new Eh(1,1,t?18:32,t?11:21),r=n.attributes.position;for(let t=0;t<r.count;t++){let n=r.getX(t),i=.5-r.getY(t),a=Math.sin(n*(e?18:43)+i*1.6)+.36*Math.cos(53*n-i*3),o=e?.182*i**5*(1-Math.abs(2*n)):.089*i*(1-(2*n)**2);r.setXYZ(t,n,-i+o,.02+(e?.045:.032)*a*(.53+.47*i))}return n.computeVertexNormals(),n}function fx({instance:e,maps:t,compact:n}){let r=ux(),i={value:0},a=dx(!0,n),o=dx(!1,n),s=new Q({map:t.damask,side:2,roughness:.73});return s.onBeforeCompile=e=>{e.uniforms.seconds=i,e.uniforms.crest={value:r},e.vertexShader=`uniform float seconds;varying float billow; varying vec3 heraldry;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   float phase=instanceMatrix[3].x*1.42+instanceMatrix[3].z*.18;
   float gust=sin(seconds*2.7+phase+position.y*4.+position.x*2.5);
   float lift=position.y*position.y;
   float loose=step(3.,instanceMatrix[3].y);
   float silkStall = 1.-step(.1,abs(instanceMatrix[3].x+5.)+abs(instanceMatrix[3].z-61.061));
   heraldry=silkStall>.5?vec3(1.,0.,0.):(loose>.5 || instanceMatrix[3].x<0.?vec3(0.,1.,0.):vec3(0.,0.,1.));
   billow=.19*gust*lift;
   transformed.z+=lift*((.202+.138*gust+.06*cos(5.2*seconds+phase+position.y*7.))*loose+.036+.024*gust);
   transformed.x+=.052*gust*lift*loose;
   transformed.y+=lift*(.032*gust+.057)*loose;
   `),e.fragmentShader=`uniform sampler2D crest; varying float billow; varying vec3 heraldry;
`+e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
    #include <color_fragment>
    float thread=dot(texture2D(crest,vMapUv).rgb,heraldry);
    float silk=texture2D(map,vMapUv).r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.533,.142),thread)*(.61+silk*.68+billow);
    `).replace(`#include <opaque_fragment>`,`
    outgoingLight+=diffuseColor.rgb*vec3(.222,.137,.064);
    #include <opaque_fragment>
    `)},{flag:(t,n,r,i,o,c)=>e(`flag`,a,s,t,n,r,.91,o*1.24,1,0,i,c),counter:(t,n,r,i)=>{for(let a of[-1,1])for(let c of r%2==0?[0]:[-1,1]){let l=c===0?i:[1389642,8527652,1463637,9841961][r%4];e(`goods_silk`,o,s,t+c*1.3,.926,n+a*1.061,.772,c?.738:.87,1,a>0?0:Math.PI,0,l)}},update:e=>i.value=e}}function px(e,t){let n=new Eh(1,1,18,14);n.translate(0,-.5,0);let r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=-r.getY(e);r.setZ(e,.069*Math.sin(26*t+n)*(.68+.32*n)),r.setY(e,-n+.16*n**6*(.5-Math.abs(t)))}n.computeVertexNormals();let i={value:0},a=new Q({map:t.damask,roughness:.88,side:2});return a.onBeforeCompile=e=>{e.uniforms.seconds=i,e.vertexShader=`uniform float seconds;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    float phase=instanceMatrix[3].z*2.5+position.y*4.+position.x;
    float freeEdge=position.y*position.y;
    transformed.z+=freeEdge*(.37+.24*sin(seconds*2.7+phase)+.132*sin(seconds*3.8+3.*phase));
    transformed.x+=freeEdge*.04*cos(phase+2.*seconds);
    transformed.y+=freeEdge*(.052+.05*sin(phase+2.7*seconds));`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
    #include <color_fragment>
    vec2 h=min(vMapUv,1.-vMapUv);
    float hem=min(h.x,h.y*1.54);
    float stripe=min(abs(hem-.042),abs(hem-.073));
    vec2 flower=vec2((fract(vMapUv.x*7.)-.5)*.123,(vMapUv.y-.117)*1.58);
    float stitch=min(stripe,abs(abs(flower.x)+abs(flower.y)-.029));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.53,.114),1.-smoothstep(.004,.01,stitch));
    diffuseColor.rgb*=.57+texture2D(map,vMapUv*1.4).r*.86;`)},{hang:(t,r,i,o,s)=>e(`linen`,n,a,t,r,i,1.64,2.28,1,o,0,s),update:e=>i.value=e}}function mx({root:e,box:t,tops:n,detail:r,lamps:i,maps:a}){let o=0xe0ae56,s=8868146,c=4794139,l=4341304,u=0x9d1c24,f=m.h;for(let[e,r,i]of[[x,58.34,56.98],[y,47.98,48.85]]){let a=Math.sign(e.z-r),d=Math.abs(e.z-r),p=(e.z+r)/2,m=a>0?3.12:2.56;n.push({x:e.x,z:p,w:m/2,d:d/2,base:f,top:()=>f,stage:!0});for(let n=0;n<12;n++){let i=r+a*(n+.5)*d/12;t(`wood`,e.x,f-.053,i,m,.106,d/12-.009,[0xc08d60,0xa87a56,0xb9855a,0xd3a370][n%4]);for(let n of[-1,1])t(`dark`,e.x+n*(m/2-.23),f+.002,i,.034,.009,.034,l)}for(let n of[-1,1]){let r=e.x+n*(m/2-.23);t(`wood`,r,f-.235,p,.2,.26,d+.21,c);let h=Math.abs(i-e.z);t(`wood`,r,f-1.42,(i+e.z)/2,.17,.19,Math.hypot(h,2.14),s,0,0,-a*Math.atan2(2.14,h));for(let n of[i,e.z-a*.1])t(`dark`,r,f-.255,n,.246,.32,.115,l),t(`gilt`,r,f-.25,n,.254,.09,.079,o);t(`damask`,e.x+n*(m/2-.079),f+.004,p,.142,.014,d,u),t(`gilt`,e.x+n*(m/2-.162),f+.009,p,.032,.015,d,o)}for(let n of[.1,.34])t(`gilt`,e.x,f+.014,e.z-a*n,m,.018,.095,o),t(`gold`,e.x,f+.025,e.z-a*n,m,.01,.024);if(a<0)for(let n of[-1,1])t(`gold`,e.x+n*.2,f+.016,e.z+.83,.56,.018,.057,0xffd789,-n*.7);t(`wood`,e.x,f-.23,e.z,m,.25,.12,s);for(let n=-3;n<=3;n++)t(`gilt`,e.x+n*.32,f-.23,e.z+a*.073,.061,.061,.033,o,0,.785)}t(`wood`,-18.22,g.h+.49,g.z,.115,1.56,.116,c),t(`wood`,-17.86,g.h+1.24,g.z,1.04,.119,.124,s),t(`wood`,-18.04,g.h+1.05,g.z,.51,.069,.083,s,0,.79);for(let e of[-18.22,-17.48])t(`gilt`,e,g.h+1.24,g.z,.081,.152,.159,o);t(`damask`,-18.24,g.h+.52,g.z,.18,1.025,.16,u);for(let e of[.07,.96])t(`gilt`,-18.24,g.h+e,g.z,.183,.034,.165,o);r(`Rushlight`,-18.14,f,50.84,0,1.1),i.add(-18.14,f+.72,50.84,1.3);let p=m.x,h=m.z-.74;for(let e of[-1,1])t(`wood`,p+.37*e,f-.12,h,.13,.61,.51,s),t(`dark`,p+.37*e,f-.04,h,.148,.117,.54,l);t(`wood`,p,f+.351,h,1.08,.46,.58,s),t(`damask`,p,f+.587,h,1.01,.024,.52,u);for(let e of[-1,1]){t(`dark`,p+.389*e,f+.35,h,.09,.49,.604,l);for(let n of[.19,.33,.47])t(`gilt`,p+.389*e,f+n,h+.314,.04,.04,.041,o,0,.785);t(`gilt`,p,f+.36+.208*e,h,1.11,.039,.614,o)}t(`gilt`,p,f+.44,h+.323,.21,.21,.038,o,0,.785),t(`dark`,p,f+.44,h+.35,.043,.082,.022,l);let _=new ds,v=new ds;v.position.set(p,f+.598,h-.297),e.add(v);let b=new ds,S=new ds;e.add(_,b,S);let C=new Q({map:a.gilt,color:0xffc270,metalness:.28,roughness:.35,emissive:6500618}),w=new Q({map:a.damask,color:u}),T=new Q({map:a.plaster,color:0xffedbe});function E(e,t,n,r,i,a){let o=new Z(t,n);return o.position.set(r,i,a),e.add(o),o}let D=new Q({map:a.wood,normalMap:a[`wood-n`],color:0x9b5432}),O=(e,t,n)=>new cp(e,t,n);E(v,O(1.1,.103,.599),D,0,.053,.297);for(let e of[-1,1]){E(v,O(.083,.12,.609),C,e*.389,.052,.297),E(v,O(1.103,.039,.036),C,0,.07,.297+e*.29);for(let t=0;t<5;t++)E(v,new tg(.014,8,6),D,e*.389,.113,.065+t*.12)}E(v,O(.102,.102,.016),C,0,.113,.297).rotation.x=-Math.PI*.5,_.position.set(-17.48,g.h+1.185,g.z);let k=(e,t)=>new ng(e,t,8,32);E(_,O(.04,.18,.018),w,0,-.08,0),E(_,k(.091,.018),C,0,-.225,0),E(_,k(.064,.006),C,0,-.225,0);let A=new Q({color:738123,roughness:.27,metalness:.3}),j=E(_,new tg(.037,16,12),A,0,-.225,0);j.scale.z=.45;for(let e=0;e<8;e++){let t=e*Math.PI/4;E(_,k(.017,.005),C,.048*Math.cos(t),-.225+.048*Math.sin(t),0)}for(let e of[-1,1])E(_,k(.04,.011),C,e*.102,-.222,0);E(_,new up(.02,.015,.248,12),C,0,-.43,0);for(let e of[-.32,-.35,-.443,-.53,-.557])E(_,new up(.026,.026,.014,14),C,0,e,0);for(let e of[-.47,-.54])E(_,O(.086,.042,.034),C,.042,e,0);E(_,O(.028,.086,.034),C,.042,-.508,0),b.position.set(p,f+.63,h),S.position.set(d.x,d.h+.078,d.z);let M=hx(),N=new Eh(.516,.309,40,4);N.rotateX(-Math.PI/2);let ee=E(S,N,M,0,-.041,0);ee.material.side=2;let P=N.attributes.position,te=P.array.slice(),ne=E(S,new up(.036,.036,.321,22),T,-.235,-.011,0);ne.rotation.x=Math.PI/2;for(let e of[-.161,.161]){let t=E(S,k(.023,.002),C,-.235,-.011,e);t.rotation.z=.4}{let e=b,t=.433;E(e,O(t,.04,.283),T,0,0,0);for(let n of[-1,1])E(e,new up(.04,.04,.309,22),T,n*t*.5,.014,0).rotation.x=Math.PI/2;E(e,O(.046,.063,.29),w,0,0,0),E(e,new up(.068,.073,.028,32),w,0,.043,.028),E(e,k(.057,.004),C,0,.058,.028).rotation.x=Math.PI/2,E(e,new Eh(t,.28),hx(!0),0,.021,0).rotation.x=-Math.PI/2;let n=new lm;n.moveTo(-2,6),n.quadraticCurveTo(-5,12,3,14),n.lineTo(3,8),n.quadraticCurveTo(13,23,34,22);for(let[e,t]of[[23,12],[17,10],[23,10],[17,5],[9,3],[14,2],[2,-4],[13,-23],[0,-14],[-13,-23],[-2,-7]])n.lineTo(e,t);n.closePath();let r=E(e,new bh(n,{depth:2,bevelSize:.8,bevelThickness:.5,bevelSegments:2}),C,0,.059,.028);r.rotation.x=-Math.PI/2,r.scale.setScalar(.00126)}return e=>{let t=e.evidence;_.visible=t===g,_.rotation.z=.115*Math.sin(e.clock*2.7),_.rotation.y=.72+.35*Math.cos(e.clock*1.9);let n=t===m&&e.focus?G.smoothstep(e.insert,.12,1.02):0;if(v.rotation.x=1.94*n,b.visible=!!n,S.visible=t===d,S.visible){S.rotation.y=.055;let t=.8+.23*Math.cos(e.clock*3.9);for(let e=0;e<P.count;e++){let n=te[3*e]+.258,r=Math.max(0,n-.38),i=r*t*11;P.setX(e,te[3*e]-r+Math.sin(i)/(t*11)),P.setY(e,.003*Math.sin(37*n+te[3*e+2]*7)+(1-Math.cos(i))/(t*11))}P.needsUpdate=!0,N.computeVertexNormals()}}}function hx(e=!1){let t=document.createElement(`canvas`);t.width=768,t.height=448;let n=t.getContext(`2d`);if(n.strokeStyle=`#784626`,n.lineWidth=3,n.strokeRect(16,16,736,416),n.strokeStyle=`#994424`,n.lineWidth=5,n.strokeRect(25,25,718,398),n.fillStyle=`#422015`,e)n.font=`bold 34px Georgia`,n.fillText(`ORDRE`,93,87),n.fillText(`DU ROI`,505,87),n.font=`italic 24px Georgia`,[`Par ordre du gouverneur, les écluses seront levées`,`au point du jour. Nul ne pourra arrêter les eaux`,`du moulin. Le capitaine du guet maintiendra les`,`portes fermées jusqu’au passage de la crue.`].forEach((e,t)=>n.fillText(e,91,136+t*41,586)),n.fillStyle=`#84351d`,n.font=`italic 38px Georgia`,n.fillText(`Strasbourg`,91,382),n.fillText(`1788`,531,382);else{n.font=`italic 49px Georgia`,n.fillText(`Sainte`,80,91),n.fillText(`Odile`,516,91);for(let e of[134,258]){for(let t=0;t<5;t++)n.fillRect(56,e+t*13,656,2);for(let t=0;t<22;t++){let r=76+t*29,i=e+13*(t*7%5);n.beginPath(),n.ellipse(r,i,9,5,-.4,0,Math.PI*2),n.fill(),n.fillRect(r+6,i-38,3,38)}}n.font=`italic 38px Georgia`,n.fillText(`12 juin 1787`,72,392),n.fillText(`Luc`,548,392);let e=n.createLinearGradient(0,0,t.width,0);e.addColorStop(0,`#7c4c28`),e.addColorStop(.21,`#f8deb4`),e.addColorStop(.8,`#efd3a1`),e.addColorStop(1,`#c69052`),n.globalCompositeOperation=`destination-over`,n.fillStyle=e,n.fillRect(0,0,t.width,t.height),n.globalCompositeOperation=`source-over`;let r=92,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;n.fillStyle=`#431f0b20`;for(let e=0;e<12e3;e++)n.fillRect(i()*768,i()*448,1+i()*2,1.3)}let r=new ip(t);return r.colorSpace=ui,new Q({map:r,transparent:e,depthWrite:!e})}function gx(e,t){let n=594,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function i(e){let n=[],i=[],a=[],o=(e,t,r,a)=>(n.push(e,t,r),i.push(a.r,a.g,a.b),n.length/3-1);for(let n=0;n<(t?16:27);n++){let t=r()*6.28,i=r()*.21,s=Math.cos(t)*i,c=Math.sin(t)*i,l=new Y([4415783,0xa8aa48,7637033,7574855][n%4]),u=e&&n<6,d=u?.19+.13*r():.075+.16*r(),f=u?.004:.008+r()*.009,p=s+Math.sin(t)*d*(u?.14:.43),m=c+Math.cos(t)*d*.22,h=Math.cos(t)*f,g=Math.sin(t)*f,_=o(s-h,-.013,c-g,l.clone().multiplyScalar(.21));if(o(s+h,-.013,c+g,l.clone().multiplyScalar(.21)),o(s+.3*(p-s)+h,d*.64,c+.3*(m-c)+g,l),o(s+.3*(p-s)-h,d*.64,c+.3*(m-c)-g,l),o(p,d,m,l),a.push(_,_+1,_+2,_,_+2,_+3,_+2,_+4,_+3),!u)continue;let v=new Y([0xf54c40,0xfff9c2,0xdf9acc][n%3]);for(let e=0;e<5;e++){let t=e*1.257,n=Math.cos(t)*.034,r=Math.sin(t)*.034,i=o(p,d-.003,m,new Y(0xeab142));o(p+n*.71-r*.48,d+.012,m+r*.71+n*.48,v),o(p+n,d+.019,m+r,v),o(p+n*.71+r*.48,d+.012,m+r*.71-n*.48,v),a.push(i,i+1,i+2,i,i+2,i+3)}}let s=new pl;return s.setAttribute(`position`,new X(n,3)),s.setAttribute(`color`,new X(i,3)),s.setIndex(a),s.computeVertexNormals(),s}let a={value:0},o=new Q({side:2,vertexColors:!0});o.onBeforeCompile=e=>{e.uniforms.season=a,e.vertexShader=`uniform float season;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
  #include <begin_vertex>
  float u=instanceMatrix[3].x*1.36+instanceMatrix[3].z*.57;
  transformed.x+=position.y*position.y*(.21+.24*sin(u+season*2.52));
  `)};let s=i(!1),c=i(!0);function l(t,n,i=0,a=1,l=!1){e(l?`poppies`:`grass`,l?c:s,o,t,i,n,a,a*(.71+.5*r()),a,r()*6.28)}return{patch:function(e,t,n,i=.015){for(let a=0;a<17;a++){let o=r()*6.28,s=n*(.25+.75*r());l(e+Math.cos(o)*s,t+Math.sin(o)*s,i,1.08+r()*.61,a%3==0)}},scatter:l,update:e=>a.value=e}}function _x({x:e,z:t,box:n,detail:r,lamps:i,solid:a}){let o=e<0,s=t<20&&!o,c=o?6829339:s?4731943:7679778,l=(r,i,a,o,s,c,l,u)=>n(r,e+i,a,t+o,s,c,l,u),u=(...e)=>l(`wood`,...e);for(let n of[-1,1]){u(n*2.7,3.35,0,.24,.31,7.6,c),u(n*3.53,1.58,-3.39,.19,3.16,.27,c),r(`VigilSconce`,e+n*2.37,1.52,t-3.46),i.add(e+n*2.37,2,t-3.18,1.26),r(`FeastChair`,e+n*1.76,.051,t-2.65);for(let e of[-2,0,2])u(n*3.67,1.5,e,.18,2.96,.14,c);for(let e of[.3,1.08,1.86,2.64]){u(n*3.49,e,0,.52,.082,5.6,c);for(let t=0;t<11;t++){let r=n*3.44,i=t*.49-2.45,a=[2315606,0xc2833f,6761516,4417093][(t+(n+1)+Math.floor(e*2))%4],o=.26+.19*Math.sin(t+e)**2;s?(l(`plaster`,r,e+.13,i,.39,.18,.28,0xffdfa1),l(`gilt`,r,e+.13,i,.05,.19,.3,a)):(l(`gilt`,r,e+.04+o*.5,i,.24,o,.23,a),l(`wood`,r,e+.09+o,i,.17,.1,.17,0xe3aa6b))}}a(e+n*3.49,t,.55,5.6,3)}l(`damask`,0,.085,1.38,4.52,.012,3.25,o?5474399:3299199);for(let e of[-2.46,0,2.46])u(0,3.27,e,7.52,.21,.23,c);for(let e of[-1.4,1.4])u(e,.5,-1.47,.24,.91,1,c);l(`plaster`,0,.941,-1.47,2.44,.032,.87,0xffefb8),r(`ArchiveInkstand`,e-1.24,.92,t-1.26),o?r(`WellPail`,e+1.4,.92,t-1.49):r(`ArchiveLedger`,e-.46,.95,t-1.46);for(let n of[-1,1])r(`Cask`,e+n*2.66,.08,t+2.56),a(e+n*2.66,t+2.56,.62,.62,1)}function vx(e){let t=new ds;e.add(t);let n=new Q({color:0xf9bd57,metalness:.48,roughness:.27,emissive:8206600}),r=(e,r,i,a,o)=>{let s=new Z(e,o??n);return s.position.set(r,i,a),t.add(s),s},i=()=>new ng(.098,.014,7,24),a=r(new up(.087,.087,.026,24),0,0,0,new Q({color:1197645}));a.rotation.x=Math.PI/2;let o=r(i(),0,0,0),s=r(new Th(.086),0,0,.023);s.scale.set(.32,1,.23);let c=r(new cp(.032,.27,.029),0,-.19,0),l=r(new cp(.065,.045,.03),.033,-.296,0),u=r(new tg(.084,16,10),0,0,0,new Q({color:1286059,roughness:.18})),d=r(new up(.036,.024,.072,12),0,.1,0),f=r(new cp(.118,.15,.117),0,0,0),p=new g1(0xffbc53,0,1.23);return t.add(p),e=>{if(t.visible=!!e.pickup,p.intensity=e.pickup?1.5:0,!e.pickup)return;let[n,r,i,m]=e.pickup;t.position.set(n,r+.039*Math.sin(3*e.clock)+(m===4?.27:0),i),t.rotation.y=e.clock*1.6,a.visible=s.visible=m===3,o.visible=m===3||m===4,u.visible=d.visible=m===1||m===2,u.material.color.setHex(m===1?2378950:0xb53f69),c.visible=l.visible=m===4,f.visible=m===0||m===5}}function yx({box:e,detail:t,tops:n,solid:r,house:i,lamps:a,trees:o,stall:s}){let c=7815473,l=0xe5c393,u=Math.PI,d=(...t)=>e(`old_sandstone_02`,...t),f=(...t)=>e(`wood`,...t),p=(e,t,r,i,a,o={})=>n.push({x:e,z:t,w:r*.5,d:i*.5,top:()=>a,...o});function m(e,n,i){d(e,i/2,n,5.7,i,5.7,0xc17e5a),r(e,n,5.7,5.7,i),p(e,n,6,6,i,{facade:{w:2.85,d:2.85}});for(let[t,r]of[[.35,6.12],[4.3,5.89],[i-1.6,6.07],[i-.14,6.24]])d(e,t,n,r,.3,r,l);for(let r=0;r<4;r++){let a=u*.5*r,o=(r,i,o,s)=>t(r,e+Math.sin(a)*2.92+Math.cos(a)*i,o,n+Math.cos(a)*2.92-Math.sin(a)*i,a,s);o(`Oakdoor`,0,.015,1.14);for(let e of[5.14,8.35,11.56])if(e<i-2)for(let t of[-1.17,1.17])o(`FanlightFar`,t,e,.86);for(let t=-2;t<=2;t++){let r=e+Math.sin(a)*2.82+Math.cos(a)*t*1.14,o=n+Math.cos(a)*2.82-Math.sin(a)*t*1.14;d(r,i+.4,o,.61,.8,.61,0xbc8065),d(r,i+.83,o,.7,.13,.7,l),d(r,i-.91,o,.42,1.1,.42,l)}}for(let r of[-1,1])t(`VigilPinnacle`,e+r*2.83,i,n-2.83,0,.7)}for(let e of[-1,1])m(e*6.37,98,15.2),m(e*54,98,12.38),t(`SwallowSign`,e*4.68,3.98,94.93,u,.96),t(`Streetlamp`,e*3.18,0,94.9,u),a.add(e*3.18,2.4,94.9,2.25);f(0,5.1,98,7.2,.36,4.6,c),p(0,98,7.15,4.6,8.28,{base:4.92});for(let e=-3;e<=3;e++)for(let t of[-1,1]){let n=98+t*2.1;f(e*1.08,6.53,n,.18,2.82,.2,c),f(e*1.08,5.9,n,.12,1.73,.125,c,0,e%2?.68:-.68)}for(let t of[-1,1])f(0,6.49,98+t*2.1,7.2,.18,.21,c),e(`slate`,0,8.09,98+t*1.22,7.28,.28,2.56,6912893,0,0,t*.14);t(`SwallowSign`,0,6.67,95.56,u,1.6),e(`monastery_stone_floor`,0,.01,122,37,.04,35,0xc7ad89);for(let n of[-1,1]){for(let e=-4;e<=4;e++){let i=e*2.64,o=127+n*4.62;t(`ArcadeColumn`,i,0,o,0,1.15),r(i,o,.58,.58,4.5),e<4&&t(`ArcadeArch`,i+1.32,0,o,n>0?0:u),e%2==0&&(t(`ArcadeLamp`,i,3.79,o+n*.47),a.add(i,3.56,o+n*.47,2)),Math.abs(e)<4&&t(`Casement`,i,5.48,o+n*.24,n>0?0:u,1.22),f(i,6.98,o+n*.21,.19,5.29,.21,c),e<4&&f(i+1.31,8.69,o+n*.22,.14,3.05,.17,c,0,e%2?.98:-.98)}for(let e of[-3,0,3])t(`FanlightFar`,n*10.91,5.59,127+e,n*u/2,1.3);d(n*10.44,2.14,127,.88,4.32,9.52,0xc78766),r(n*10.44,127,.88,9.52,10),t(`ArchiveLancets`,n*10.98,0,127,n*u/2,.67);for(let e of[4.1,4.71,7.89,9.56])f(0,e,127+n*4.86,22.43,.21,.31,c);e(`slate`,0,12.06,127+n*2.59,22.91,.236,7.67,5275768,0,0,n*.802);for(let r of[-7.92,-2.64,2.64,7.92]){d(r,10.64,127+n*4.62,1.96,2.34,1.69,l),t(`FanlightFar`,r,10.06,127+n*5.49,n>0?0:u,1.03);for(let t of[-1,1])e(`slate`,r+t*.558,12.15,127+n*4.45,1.64,.15,2.49,9521458,0,-t*.73)}for(let e=-5;e<=5;e++){let t=5.94-Math.abs(e)*.975;d(n*11,9.45+t*.5,127+e*.97,.61,t,.99,0xcc6c4a),d(n*11,9.45+t,127+e*.97,.8,.21,1.09,l)}t(`VigilPinnacle`,11*n,15.42,127,0,.88),t(`SwallowSign`,n*11.41,11.41,127,n*u*.5,1.1)}e(`plaster`,0,6.84,127,21.8,5.5,9.54,0xffcb8b),d(0,3.95,127,22.4,.42,10,0xcf8862),f(0,14.88,127,22.94,.27,.39,0xcd8841),p(0,127,22.8,10.64,14.97,{base:3.74,top:(e,t)=>14.97-1.03*Math.abs(t-127)});for(let e=-3;e<=3;e++)f(e*2.56,3.59,127,.25,.38,10.41,c);for(let n of[-1,1]){for(let e=0;e<5;e++){let a=n*(25+e*10.04);i(a,111+Math.sin(e*1.67)*1.48,0),i(a,139-e%2*1.35,u),e%2==0?s(a,120.4,e+1):(o.plant(a,129,.4,1.11,0xe79650),r(a,129,.63,.63,3)),t(`Cask`,a+2.42,0,116.96,0,.92)}for(let a=0;a<3;a++){let o=n*(83+10.2*a);i(o,138,u);for(let t=-3;t<=3;t++)f(o+t*1.24,2.58,132.14,.14,5.12,.14,c),r(o+t*1.24,132.14,.15,.15,5),t<3&&(f(o+t*1.24+.62,4.13,132.15,.087,2.31,.1,c,0,t%2?.59:-.59),e(`damask`,o+t*1.24+.62,3.66,131.94,.96,1.8+Math.sin(t)*.29,.055,[0xa15d3b,0xceb272,0x9a4935][(t+3)%3]));f(o,4.95,132.14,8.15,.22,.21,c),e(`slate`,o,5.32,133.02,8.24,.15,2.31,4339002,0,0,-.26),p(o,133.02,8.24,2.3,5.41,{base:5}),i(o,110-a*.85,0);for(let e of[-1,1])t(`Cask`,o+e*2.1,0,129.63,0,1.13)}for(let e of[106,116,126,136])i(n*133,e,-n*u/2),o.plant(n*117,e+.83,.41,1.33,0xe7a152),r(n*117,e+.83,.68,.68,4);m(122*n,139,14.35);for(let e of[110,121,136])t(`Streetlamp`,n*16,0,e),a.add(n*16,2.41,e,2.06);for(let e of[70,109])s(n*e,122,2);t(`ArchiveLedger`,n*6,1,127),f(n*6,.52,127,3.2,.95,1.5,c),r(n*6,127,3.2,1.5,1),t(`ArchiveInkstand`,n*6+.85,1,127)}}function bx({x:e,z:t,box:n,lamps:r,solid:i,detail:a}){let o=0xa96037,s=6698021,c=0xd69045,l=0xffe6b1,u=(r,i,a,o,...s)=>n(r,e+i,a,t+o,...s),d=(...e)=>u(`wood`,...e);for(let n of[-1,1]){for(let e of[1.32,3.54])d(e*n,3.31,0,.24,.31,7.63,s),d(e*n,1.66,-3.43,.22,3.3,.25,o),d(e*n-n*.46,2.77,-3.4,.15,1.54,.18,o,0,n*.735);for(let e of[.23,1.02,3.1])d(0,e,-3.42,7.62,.11,.14,s),d(3.72*n,e,0,.17,.13,7.42,s);for(let e=0;e<12;e++)d(-3.52+e*.64,.61,-3.49,.602,.74,.083,e%2?o:s);for(let e of[.14,.78,.88])d(0,e,-1.47,3.76,.054,1.24,o);for(let e of[.31,.9,1.49])for(let t of[.32,.61])d(e*n,t,-.893,.55,.238,.063,o),u(`gilt`,e*n,t,-.852,.144,.069,.033,c),u(`dark`,e*n,t,-.823,.04,.039,.037,s);let i=n*1.53;u(`gilt`,i,.94,-1.26,.19,.07,.19,c),u(`gilt`,i,1.06,-1.26,.065,.23,.065,c),u(`gilt`,i,1.19,-1.26,.158,.046,.158,c),u(`plaster`,i,1.32,-1.26,.078,.26,.078,l),u(`gold`,i,1.49,-1.26,.032,.093,.032,0xffe2a1),r.add(e+i,1.49,t-1.26,1.36)}for(let e=-1;e<2;e++)d(0,3.24,e*2.78,7.66,.26,.25,o);for(let e of[.14,.94,1.59,2.24,2.94]){if(d(3.42,e,-.49,.72,.093,5.4,o),e===2.94)break;for(let t=0;t<28;t++){let n=-3.03+t*.184,r=.26+.26*Math.abs(Math.sin(t*51+e*46)),i=[0xa74329,4482397,0xbc8546,6108723,3687257][(t+Math.floor(e*13))%5];u(`damask`,3.37,e+.048+r*.5,n,.42,r,.158,i);for(let t of[.12,.8])u(`gilt`,3.155,e+.048+r*t,n,.014,.028,.159,c)}}i(e+3.46,t-.49,.78,5.44,3.25);let f=-2.83;i(e+f,t-.32,1.56,2,2.98);for(let e of[-1,1]){d(f+e*.59,1.42,-.45,.21,2.82,.33,o),d(f+e*.59,.16,-.45,.29,.2,1.87,s);for(let t of[.61,1.87,2.53])u(`gilt`,f+e*.59,t,-.45,.23,.087,.355,c)}for(let e of[.87,1.31,2.19,2.67])d(f,e,-.45,1.51,.19,e<1?1.88:.77,s);u(`plaster`,f,.987,.14,.95,.046,.57,l);for(let e=0;e<11;e++)u(`dark`,f,1.012,.025+e*.031,.67-.11*Math.sin(e),.003,.009,4273446);for(let e=0;e<24;e++)u(`dark`,f,1.42+e*.065,-.45,.253,.066,.235,6309431,e*.62);d(-2.6,1.77,.12,.064,.082,1.42,o,.36),u(`gilt`,-2.35,1.77,.76,.116,.14,.12,c),d(0,2.92,-3.08,6.6,.02,.02,o);for(let e=-4;e<=4;e++){let t=e*.68,n=-3.07+.022*Math.cos(e),r=2.92-.075*Math.cos(e);u(`plaster`,t,r-.38,n,.55,.79,.015,l,0,.03*e),d(t,2.92,n+.012,.05,.15,.035,o);for(let i=0;i<8;i++)u(`dark`,t,r-.24-i*.045,n+.012,.34+.06*Math.sin(e+i),.012,.007,6309431);u(`dark`,t,r-.13,n+.014,.16,.054,.01,8594218)}a(`ArchiveInkstand`,e+f,.99,t-.84)}function xx(e){let t=[];for(let e=0;e<100;e++){let n=Sx*e/21,r=.082+e*.00282;t.push(new q(r*Math.cos(n),.044+.005*Math.cos(n*2),r*Math.sin(n)))}return t.push(new q(-.26,.049,-.34),new q(.025,.05,-.46),new q(.42,.043,-.402)),wx(t,66,e)}var Sx=2*Math.PI;function Cx(){let e=[new q(0,4.29,0),new q(0,1.3,0),new q(0,.84,0)];for(let t=0;t<=18;t++){let n=t/18*Sx;e.push(new q(.137*Math.sin(n),.505+.188*Math.cos(n),.037*Math.sin(.5*n)))}return e.push(new q(-.028,.867,0)),wx(e,26,!1)}function wx(e,t,n){let r=new Sp(e),i=t*(n?6:11),a=n?5:7,{normals:o,binormals:s}=r.computeFrenetFrames(i,!1),c=r.getSpacedPoints(i),l=[],u=[],d=[],f=new q;for(let e=0;e<3;e++)for(let n=0;n<=i;n++){let r=Sx*(e/3+n*t/i);for(let t=0;t<a;t++){let p=r+Sx*t/a;f.copy(c[n]).addScaledVector(o[n],.016*Math.cos(r)+.016*Math.cos(p)).addScaledVector(s[n],.016*Math.sin(r)+.016*Math.sin(p));let m=l.length/3,h=t===a-1?m-t:m+1;l.push(f.x,f.y,f.z);let g=(.77+.22*Math.cos(p-r))*(.88+.06*e);u.push(g,g,g),n<i&&d.push(m,h,m+a,h,h+a,m+a)}}let p=new pl;p.setAttribute(`position`,new X(l,3)),p.setAttribute(`color`,new X(u,3)),p.setIndex(d),p.computeVertexNormals();let m=new Z(p,new Q({color:0xe9bf83,vertexColors:!0,roughness:.92}));return m.receiveShadow=m.castShadow=!0,m}function Tx(e){if(e.sceneId!==`alarm`&&e.sceneId!==`dawn`)return{angle:.046*Math.sin(e.clock*2.42),lag:-.043*Math.cos(e.clock*2.42)};let t=e.elapsed-.21,n=2.42*t+.73,r=.76*Math.exp(-.154*Math.max(0,t))*Math.sin(n),i=t<0?1+2.18*t:Math.cos(t*3.86)-.2*Math.sin(t*3.86);return{angle:r,lag:-.334*Math.max(-1,Math.min(1,i))*Math.exp(-.62*Math.max(0,t))}}function Ex(){let e=document.createElement(`canvas`);e.width=1024,e.height=74;let t=e.getContext(`2d`);t.fillStyle=`black`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`white`,t.textBaseline=`middle`,t.textAlign=`center`,t.font=`600 55px Cinzel, serif`,t.fillText(`VIGILA   ◆   ARGENTORATVM   ◆   1788`,512,39,898);let n=new Path2D(`M0 0Q15 -16 49 -20L30 -6L38 -7L9 7L17 23L0 14L-17 23L-9 7L-38 -7L-30 -6L-49 -20Q-15 -16 0 0Z`);for(let e of[0,1024])t.save(),t.translate(e,36),t.fill(n),t.restore();let r=new ip(e);return r.wrapS=dt,r.anisotropy=4,r}function e5(e,t,n){let r=e.clone(),i=Ex();return r.metalness=.45,r.roughness=.34,r.onBeforeCompile=e=>{e.uniforms.castSpace={value:t},e.uniforms.legend={value:i},e.uniforms.citySky={value:n.city},e.uniforms.weathering={value:n.grain},e.vertexShader=`varying vec3 casting;uniform mat4 castSpace;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    casting=(castSpace*vec4(position,1.)).xyz;
   `),e.fragmentShader=`varying vec3 casting;uniform sampler2D legend,citySky,weathering;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    float r=length(casting.xz);
    float h=-casting.y;
    float arc=atan(casting.x,casting.z)*.477465+.498;
    vec2 printUV=vec2(arc,1.-(h-1.397)/.188);
    float letter=texture2D(legend,printUV).r*smoothstep(.842,.88,r);
    float exposed=smoothstep(.37,.84,texture2D(weathering,vMapUv*2.14).r);
    float tarnish=texture2D(weathering,vMapUv*8.6).r;
    float bronzeWash=.53+.82*tarnish;
    diffuseColor.rgb*=bronzeWash;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.114,.091),exposed*.32);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.97,.64,.22),letter);
   `).replace(`#include <opaque_fragment>`,`
    vec3 incoming=normalize(vViewPosition);
    vec3 shaft=inverseTransformDirection(reflect(-incoming,normal),viewMatrix);
    vec3 sky=texture2D(citySky,vec2(.55+shaft.x*.6,.52+shaft.y*.44),2.6).rgb;
    float grazing=pow(1.-clamp(dot(normal,incoming),0.,1.),2.);
    outgoingLight+=sky*(.19+grazing*.36)*vec3(1.,.72,.44)*(.61+diffuseColor.r);
    outgoingLight+=letter*vec3(.48,.246,.059);
    #include <opaque_fragment>
   `)},r}var t5=-1.14,n5=-3.659;function r5(){let e=[[.166,-.05],[.166,.021],[.144,.032],[.122,.034],[.122,.048],[.088,.054],[.068,.086],[.068,.102],[.042,.114],[.032,.161],[.032,.338],[.044,.346],[.046,.36],[.042,.365],[.037,.37],[.039,.376],[.048,.382],[.055,.392],[.058,.4],[.056,.415],[.051,.424],[.045,.43],[.03,.44],[.022,.443],[.022,.45],[.012,.454],[0,.454]],t=new wh(e.map(([e,t])=>new K(e,t)),24),n=[];for(let r=0;r<t.attributes.position.count;r++){let t=r%e.length,i=new Y([2,3,7,8,11,12,14,15,20,21,23,24,25].includes(t)?0xc68a49:4798008);n.push(i.r,i.g,i.b)}t.setAttribute(`color`,new X(n,3));let r=new Z(t,new Q({vertexColors:!0,metalness:.25,roughness:.43}));return r.position.set(t5,0,n5),r.castShadow=r.receiveShadow=!0,r}function i5(e,t,n){let r=new ds;r.name=`The swallow clock`,r.position.set(0,re(0,-70).h,-70),e.add(r),r.add(r5());let i=t.scene;i.updateMatrixWorld(!0);let a=new Map;function o(e){if(a.has(e))return a.get(e);let t={stone:`old_sandstone_02`,oak:`wood`,metal:`gilt`,slate:`slate`}[e],r={vertexColors:!0,roughness:.72};t&&(r.map=n[t],r.normalMap=n[t+`-n`],r.normalScale=new K(.46,.46),r.color=new Y().setScalar(e===`stone`?3.32:e===`oak`?4.14:2.86)),e===`iron`&&(r.color=new Y().setScalar(1.31),r.metalness=.45,r.roughness=.38),e===`metal`&&(r.roughness=.39,r.metalness=.29,r.emissive=new Y(2692873)),e===`blue`&&(r.color=new Y(9479610));let i=e===`fire`?new vu({vertexColors:!0,color:new Y(2.6,1.22,.55)}):new Q(r);return a.set(e,i),i}let s=new J;function c(e,t=1,a=null){let c=new ds,l=a||new q;return c.position.copy(l),r.add(c),i.getObjectByName(e).traverse(r=>{if(!r.isMesh)return;let i=r.userData.tileSpan;if(i){let e=r.geometry.attributes.uv,t=new Float32Array(e.count*2);for(let n=0;n<e.count;n++)t[n*2]=(e.getX(n)-.5)*i,t[n*2+1]=(e.getY(n)-.5)*i;r.geometry.setAttribute(`uv`,new Ec(t,2)),delete r.userData.tileSpan}let a=o(r.material.name),u=new J().makeTranslation(-l.x,-l.y,-l.z).multiply(r.matrixWorld),d;if(e===`Bourdon`&&r.material.name===`metal`&&(a=e5(a,u,n)),t===1)(d=new Z(r.geometry,a)).applyMatrix4(u);else{d=new tf(r.geometry,a,t);for(let e=0;e<t;e++)d.setMatrixAt(e,s.makeRotationY(e*Math.PI/2).multiply(u))}d.castShadow=!a.isMeshBasicMaterial,d.receiveShadow=d.castShadow,c.add(d)}),c}c(`BelfryFace`,4),c(`Crossing`),c(`Headstock`),c(`Walk`);let l=new q(0,4.29,-1.23),u=c(`Bourdon`,1,l),d=c(`Clapper`,1,l),f=o(`blue`),p=o(`metal`);f.emissive.setRGB(.86,.327,.055);let m=[],h=[];for(let e=0;e<4;e++){let t=new ds;t.rotation.y=e*Math.PI/2,r.add(t);for(let[e,n,r]of[[`Minute`,m,3.69],[`Hour`,h,3.59]]){let i=c(e,1,new q(0,10.36,r));t.add(i),n.push(i)}}let g=new ds;g.position.set(1.22,0,-1.23),r.add(g),g.add(Cx());for(let e of[.72,.88,1.08,1.18]){let t=new Z(new up(.049,.05,.077,10),o(`metal`).clone());t.material.vertexColors=!1,t.position.y=e,g.add(t)}return e=>{let t=e.clock,n=Math.hypot(e.x,e.z+70);if(r.visible=n<154,!r.visible)return;let i=e.turn!==void 0;f.emissiveIntensity=+!!i,p.emissiveIntensity=i?4:1;for(let e of m)e.rotation.z=-t*Math.PI/180;for(let e of h)e.rotation.z=-t*Math.PI/2160;let{angle:a,lag:o}=Tx(e);u.rotation.x=a,d.rotation.x=a+o,g.position.y=.185*a}}var a5=[[-320,-36],[-24,320]];function o5(e,t){let n=new Q({map:t.mossy_cobblestone,normalMap:t[`mossy_cobblestone-n`],color:9999755,roughness:.54});t.wet?.(n);for(let[t,r]of a5){let i=new Eh(660,r-t);i.rotateX(-Math.PI/2),i.translate(0,0,(t+r)*.5);let{position:a,uv:o}=i.attributes;for(let e=0;e<a.count;e++)o.setXY(e,a.getX(e)/4.2,-a.getZ(e)/4.2);let s=new Z(i,n);s.name=t===-24?`South paving`:`North paving`,s.receiveShadow=!0,s.frustumCulled=!1,e.add(s)}}function s5(e,t){for(let[n,r,i,a]of[[0,-83.9,0,36],[0,150.1,Math.PI,36],[-146,33,Math.PI/2,29],[146,33,-Math.PI/2,29]]){let o=Math.cos(i),s=Math.sin(i);for(let c=0;c<a;c++){let l=(c-(a-1)*.5)*8.15,u=n+l*o,d=r-l*s;if(n&&Math.abs(d+30)<5)continue;let f=(t,n,r,a,c,l,f=0xa2856a)=>e(`old_sandstone_02`,u+t*o+r*s,n,d-t*s+r*o,a,c,l,f,i);f(0,2.73,0,8.17,6.22,1.36),f(0,.34,.66,8.16,.68,.34,7755849),f(0,5.75,0,8.23,.38,1.8,0xc0a37c),f(0,5.4,.74,8.16,.14,.27,6965309),f(-4.05,3,.56,.81,6.11,1.31,0xb99878);for(let e=0;e<6;e++){let t=(e-2.5)*1.36;f(t,6.35,0,.81,.94,1.04),f(t,6.81,0,.94,.13,1.17,0xc6ac8b)}if(c%3==0)t(`Oakdoor`,u+s*.78,0,d+o*.78,i,1.58),t(`VigilSconce`,u-2*o+.85*s,2.1,d+2*s+.85*o,i);else for(let e of[-1,1])t(`FanlightFar`,u+e*1.98*o+.73*s,2.1,d-e*1.98*s+.73*o,i,1.29)}}}var c5=new Set([`Oakdoor`,`SwallowPortal`,`QuillPortal`,`FanlightFar`,`Casement`,`Gallery`,`InnOriel`,`ArchiveColumn`,`ArchiveFrontispiece`,`ArcadeArch`,`ArchiveLancets`,`Parapet`,`trim_flowers`,`trim_frame`,`Timber`,`trim_shutter`]);function l5(e){let t=new Map,n=(e,t)=>Math.floor(e/10)*100+Math.floor(t/10),r=new cc;return{register:function(n,i,a){if(!c5.has(n))return;i.boundingBox||i.computeBoundingBox(),r.copy(i.boundingBox).applyMatrix4(a);let{min:o,max:s}=r,c={x:(o.x+s.x)*.5,z:(o.z+s.z)*.5,w:(s.x-o.x)*.5,d:(s.z-o.z)*.5,low:o.y,high:s.y};n!==`Timber`&&n!==`trim_shutter`&&o.y<1.78&&s.y>.2&&e(c.x,c.z,2*c.w,2*c.d,s.y,.4);for(let e=Math.floor((o.x-2)/10);e<=Math.floor((s.x+2)/10);e++)for(let n=Math.floor((o.z-2)/10);n<=Math.floor((s.z+2)/10);n++){let r=e*100+n;t.has(r)||t.set(r,[]),t.get(r).push(c)}},section:function(e,r,i,a){let o=[];for(let s of t.get(n(e,r))||[]){let t=(e-s.x)*i+(r-s.z)*a,n=i?s.w:s.d,c=(s.x-e)*a-(s.z-r)*i,l=i?s.d:s.w;Math.abs(c)>l+.3||t+n<=0||t-n>.94||t+n>1.8||o.push({depth:t+n,low:s.low,high:s.high,side:c,half:l})}return o}}}function u5(e,t){e.onBeforeCompile=e=>{e.uniforms.patina={value:t.plaster},e.vertexShader=`varying vec3 worldPoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
   worldPoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
   #include <project_vertex>`),e.fragmentShader=`varying vec3 worldPoint;uniform sampler2D patina;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
   #include <map_fragment>
   vec2 local=vec2(worldPoint.x+worldPoint.z,worldPoint.y);
   vec3 stain=texture2D(patina,local*vec2(.21,.117)).rgb;
   float chip=texture2D(patina,local*vec2(.618,.725)).r;
   float seep=1.-smoothstep(.064,.63+stain.r*1.25,worldPoint.y);
   float dark=1.-smoothstep(.086,.38,stain.r+.18*chip);
   vec3 wash=mix(vec3(.85,.76,.61),vec3(1.34,1.29,1.24),smoothstep(.085,.56,stain.r));
   diffuseColor.rgb*=wash*(.91+chip*.32);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.46,.39),clamp(.65*dark+.86*seep,0.,1.));
   `)}}function d5(e){let t=[];return e(function(e,n,r,i,a,o,s,c=0,l=0){let u=new cp(i,a,o),d=new Y(s),f=u.attributes.uv,p=[];for(let e=0;e<f.count;e++)p.push(d.r,d.g,d.b),f.setXY(e,f.getX(e)*i*.51,f.getY(e)*a*.72);u.setAttribute(`color`,new X(p,3)),u.rotateZ(l),u.rotateY(c),u.translate(e,n,r),t.push(u)}),v6(t)}function f5({maps:e,instance:t,compact:n}){let r=new Q({map:e.wood,normalMap:e[`wood-n`],vertexColors:!0,roughness:.71}),i=[3768452,9847095,6387028,4219e3,8675652],a=d5(e=>{for(let t of[-1,1]){for(let n=0;n<4;n++)e(t*(.718+n*.119),.76,.127+.028*n,.117,1.48,.06,0xfffcf6,-t*.23);for(let n of[.22,1.29])e(.895*t,n,.21,.53,.094,.084,0xd4b499,-t*.23),e(.788*t,n,.245,.31,.053,.04,3683381,-t*.23);e(.89*t,.76,.213,.051,1.14,.049,0xbfb6ab,-t*.23,t*.348)}}),o=d5(e=>{e(0,-.013,.21,1.61,.12,.43,0xc0ad8e),e(0,.091,.39,1.47,.224,.117,0x996547);for(let t of[-1,1])e(.68*t,.064,.216,.12,.261,.4,9593423),e(.46*t,-.17,.142,.135,.26,.23,0xa89073),e(.46*t,.057,.456,.063,.272,.05,4472636)}),s=d5(e=>{for(let t of[-1,1])e(3.84*t,1.53,0,.197,3.06,.22,9336161),e(3.21*t,1.64,.01,.154,3.01,.176,9532775,0,-t*.373),e(.49*t,1.57,.01,.13,3.02,.16,9532775,0,t*.276);e(0,2.77,.029,7.85,.115,.196,0xa28366)}),c=d5(e=>{for(let t=0;t<7;t++)e((t-3)*1.114,.213,0,1.102,.425,.24,t%2?0xa89884:0xcdbaa0);e(0,.477,.03,7.87,.112,.311,0xc7b99f)}),l=new Q({map:e.stone,normalMap:e[`stone-n`],vertexColors:!0}),u=new Ch(1,0),d=new Q({roughness:.81}),f=new Eh(1,1),p=f.attributes.uv;for(let e=0;e<4;e++)p.setXY(e,.469+.24*p.getX(e),.632+.34*p.getY(e));let m=new Q({map:e.orchard,alphaTest:.47,side:2});function h(e,i,a,s,c,l){t(`trim_sill`,o,r,e,i,a,c,c,c,s);let p=Math.cos(s),h=Math.sin(s);for(let r=0;r<(n?11:21);r++){let n=(r*7%23/23-.5)*1.36*c,o=(.34+.1*Math.cos(r))*c,g=e+n*p+o*h,_=a-n*h+o*p,v=Math.cos(r*13.423+e)*.1;t(`trim_leaf`,f,m,g,i+.21+v,_,.22*c,.41*c,1,s+r*2.39,r*2.1,0x9abb73),r%2==0&&t(`trim_flowers`,u,d,g,i+.38+v,_,.069*c,.055*c,.062*c,s,r,l)}}return function({at:e,yaw:n,v:o,h:u}){let d=i[Math.floor(o*5)],f=o>.57?0xbc203b:o>.29?0xfda65c:0xedb6c8;for(let i of[-1,1]){let[p,m]=e(i*4.186,0),g=n+i*Math.PI/2;t(`trim_plinth`,c,l,p,0,m,1,1,1,g);for(let n=0;n<u-1;n+=3.1){(n||o>.24)&&t(`trim_frame`,s,r,p,n,m,1,1,1,g,0,8742996);for(let o of[-1,1]){let[s,c]=e(i*4.225,o*1.98),l=Math.sin(p*.77+n+o*7+m);l<.51&&t(`trim_shutter`,a,r,s,n+.83,c,.897,.914,.88,g,0,d),l<-.61&&h(s,n+.83,c,g,.91,f)}}let[_,v]=e(2.4*i,-3.993);if(o>.28)for(let e=0;e<u-1;e+=3.1)t(`trim_shutter`,a,r,_,.84+e,v,1,1,1,n+Math.PI,0,d);let[y,b]=e(i*2.8,4.016);o<.7&&h(y,.92,b,n,.94,f)}}}function p5(e,t,n){let r=[],i=[],a=[],o=[],s={value:0};for(let[e,t,s,c,l]of[[.566,4.07,.27,2.939,8],[1.046,2.955,.32,1.81,12],[1.52,1.815,.58,.576,18]]){let u=new lp(e-.06,48);u.rotateX(-Math.PI/2),u.translate(0,t-.017,0),o.push(u);for(let o=0;o<l;o++){let u=2*Math.PI*o/l+t,d=Math.cos(u),f=Math.sin(u),p=[];for(let n=0;n<=12;n++){let r=n/12,i=e+(s+.045*Math.cos(23*u))*r;p.push(new q(d*i,t+.126*r-(t-c+.126)*r*r,f*i))}let m=.022+.011*Math.sin(u*7.38),h=new rg(new Sp(p),12,m,5);r.push(h);let g=p.at(-1);for(let e=0;e<(n?7:15);e++)i.push(g.x,g.y,g.z),a.push(e*.344+u,u*19.41+e*2.761,.063+.127*Math.sin(u+e)**2)}}o.push(new lp(2.39,72).rotateX(-Math.PI/2).translate(0,.554,0));let c={time:s,ripple:{value:t.ripples}},l=new fg({uniforms:c,transparent:!0,side:2,depthWrite:!1,vertexShader:`
    varying vec3 p;
    varying vec3 n;
    varying vec3 viewDir;
    void main(){
      p=position;
      n=normal;
      viewDir=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 p;
    varying vec3 n;
    varying vec3 viewDir;
    uniform float time;
    uniform sampler2D ripple;
    void main(){
      vec2 uv=vec2(length(p.xz)*.38,p.y*.46+time*.89);
      vec3 micro=texture2D(ripple,uv).rgb-.5;
      vec3 axis=normalize(n+micro*.86);
      vec3 eye=normalize(viewDir);
      vec3 r=reflect(-eye,axis);
      float sparkle=pow(max(0.,dot(r,normalize(vec3(-.6,.59,-.53)))),26.);
      float rim=1.-abs(dot(axis,eye));
      vec3 c=mix(vec3(.073,.159,.189),vec3(.91,.97,.94),.25+rim*.45+micro.y*.6);
      gl_FragColor=vec4(c+vec3(2.,1.63,.98)*sparkle,.28+.26*rim+micro.x*.28);
    }`}),u=new Z(v6(r),l),d=new Z(v6(o),new fg({uniforms:c,vertexShader:`
    varying vec2 basin;
    void main(){
      basin=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 basin;
    uniform float time;
    uniform sampler2D ripple;
    void main(){
      float r=length(basin);
      float noise=texture2D(ripple,.48*basin+vec2(time*.061,0.)).g;
      float ring=.5+.5*sin(r*57.-time*9.5+noise*4.);
      float splash=exp(-abs(r-2.1)*9.);
      vec3 c=vec3(.023,.096,.106)+vec3(.29,.44,.49)*pow(noise,3.);
      c+=vec3(.7,.82,.86)*splash*ring*noise;
      gl_FragColor=vec4(c,1.);
    }`})),f=new pl;f.setAttribute(`position`,new X(i,3)),f.setAttribute(`phase`,new X(a,3));let p=new tp(f,new fg({uniforms:c,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    attribute vec3 phase;
    uniform float time;
    varying float alpha;
    void main(){
      float t=fract(time*(1.9+phase.z*6.)+phase.x);
      float a=phase.y;
      vec3 p=position+vec3(cos(a)*t*.25,phase.z*4.*t*(1.-t),sin(a)*t*.25);
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp(18./-v.z,1.,4.);
      alpha=.54*(1.-t);
    }`,fragmentShader:`
    varying float alpha;
    void main(){
      gl_FragColor=vec4(.74,.93,1.,alpha*(1.-smoothstep(.2,.5,length(gl_PointCoord-.5))));
    }`})),m=new ds;m.add(d,u,p),m.position.set(-34,.068,27),m.scale.setScalar(1.04);let h=m.clone();return h.position.set(-105,.068,47),e.add(m,h),e=>{s.value=e.clock;for(let t of[m,h])t.visible=Math.hypot(e.x-t.position.x,e.z-t.position.z)<(n?65:91)}}function m5(e,t,n){let r=[],i=new Q({map:e.wood,normalMap:e[`wood-n`],vertexColors:!0}),a=new cp,o=new up(.098,.105,1,9);function s(e,t,n,i,a,o,s,c,l=0){let u=e.clone();u.scale(a,o,s);let d=u.attributes.uv,f=[],p=new Y(c);for(let e=0;e<d.count;e++)f.push(p.r,p.g,p.b),d.setXY(e,d.getX(e)*Math.max(.18,a*.53),d.getY(e)*Math.max(.22,o*.6));u.setAttribute(`color`,new X(f,3)),u.rotateY(l),u.translate(t,n,i),r.push(u)}for(let e=-16;e<=16;e++){let t=e*.215;s(a,t,-.116,0,.213,.23,(1.65-.46*Math.max(0,Math.abs(t)-2.15))*2,e%4?0xb98558:0x9e6843)}s(a,0,-.52,0,6.83,.72,2.1,5387050);for(let e of[-1,1]){for(let t=0;t<5;t++){let n=.025-t*.167,r=1.59-.093*t,i=[0xc19561,8204579,3166555,4796967,2761760][t];s(a,0,n,e*r,4.35,.17,.184,i);for(let t of[-1,1])s(a,t*2.88,n,e*(r-.32),1.67,.17,.19,i,t*e*.427);s(a,3.55*e,n,0,.14,.17,2*r-1.22,i)}for(let t of[-.79,.79]){s(o,e*3.35,.14,t,1,.62,1,5322023);for(let n of[.27,.333])s(o,e*3.35,n,t,1.22,.043,1.22,0xe2bf87)}for(let t of[-1.4,1.4])s(a,e*1.17,.014,t,1.16,.031,.067,0xf5c265)}let c=new ds,l=new Z(v6(r),i);l.castShadow=l.receiveShadow=!0,c.add(l);for(let e of[-2.57,2.57]){let r=t.scene.getObjectByName(`Cask`),i=new Z(r.geometry,n);i.applyMatrix4(r.matrixWorld),i.position.x+=e,i.castShadow=!0,c.add(i)}return c}function h5({root:e,maps:t,kit:n,carved:r,instance:i,detail:o,box:c,solid:l,lamps:u,trees:d,compact:f,loader:p}){let m=8937793,h=new up(.142,.153,1,10),g=new Q({map:t.wood,normalMap:t[`wood-n`]}),_=new up(.167,.18,1,10),v=new ng(.14,.024,5,16),y=new Q({color:0xb69b77,metalness:.3,roughness:.5});function b(e,t,n){i(`quay_post`,h,g,e,n*.5-.46,t,1,n+.92,1,0,0,m);for(let r of[n-.08,n-.35])i(`quay_cap`,_,y,e,r,t,1,.08,1);i(`quay_ring`,v,y,e,n-.33,t+Math.sign(t+30)*.158,1,1,1)}for(let e of[-1,1]){let t=-30+e*6;for(let n=-74;n<74;n++){let r=n*.5+.25;Math.abs(Math.abs(r)-10)<1.5||Math.abs(Math.abs(r)-30)<1.5||(c(`wood`,r,-.117,t-e*xe*.5,.493,.224,xe,n%3==0?0x9a714c:8807492),n%5==0&&c(`wood`,r,-.47,t-e*(xe-.14),.21,1.08,.21,6834484))}for(let n=-36;n<37;n+=2)c(`wood`,n,-.23,t-e*(xe-.09),2.01,.36,.19,6308653);for(let n=-14;n<=14;n++){let r=n*10;c(`old_sandstone_02`,r,-.65,t+e*.24,10.01,1.3,.68,9008992);for(let i=-2;i<=2;i++)c(`stone`,r+i*2,.016,t+e*.109,1.989,.145,.522,(n+i)%3?0xb4a38b:0xc2b39e);Math.abs(n)!==12&&b(r+3.75,t-e*.22,.68+.13*Math.cos(n))}for(let t of[30,51,91,123]){let n=t*e;for(let e of[-1,1]){for(let r=-1;r<=1;r++){let i=n+e*(t===30?1.73:2.03);b(i,-30+r*5.38,1.21),r&&(o(`Streetlamp`,i,.02,-30+r*5.38,0,1.09),u.add(i,2.7,-30+r*5.38,2.13))}c(`wood`,n+e*1.59,-.34,-30,.31,.53,12.41,m),t===30&&c(`wood`,n+e*1.73,.91,-30,.112,.14,7.05,m);for(let r=t===30?-3:-5;r<=(t===30?3:5);r++)c(`wood`,n+e*(t===30?1.73:2.03),.45,-30+r,.073,.92,.085,m)}}for(let n of[-115,-85,-56,56,85,115]){let r=n+e*.32;l(r,t+e*.69,.87,.87,2.1),d.plant(r,t+e*.69,.14,1.39+.34*Math.cos(r),n*e>0?0xffb565:0xcbdb92),o(`Planter`,r,.015,t+e*.69,0,1.39)}for(let n of s){for(let r of[-1,1]){let i=n+r*1.53;b(i,t-e*.21,1.04),c(`gilt`,i,.091,t,.21,.036,.4,0xffd286),r===e&&(o(`Cask`,i+r,.04,t+e*1.15),o(`Cask`,i+r*1.58,.04,t+e*1.65,0,.87))}c(`gilt`,n,.094,t,2.87,.031,.105,0xffd286)}}let x=m5(t,n,r),S=x.clone();S.scale.setScalar(.83),S.visible=!1,e.add(S);let C=g5(t);e.add(C);let T=s.map(t=>{let n=x.clone();return n.position.set(t,0,-30),e.add(n),n}),E=!1,D=0,O=[];function k(){E=!0,p.loadAsync(`./quays.glb`).then(({scene:t})=>{t.updateMatrixWorld(!0);function n(n,i,a,o,s,c){let l=new ds,u=t.getObjectByName(n),d=new Z(u.geometry,r);d.applyMatrix4(u.matrixWorld),d.receiveShadow=!0,l.add(d),l.position.set(i,a,o),l.rotation.y=s,l.scale.setScalar(c),e.add(l),O.push({prop:l,x:i,y:a,boat:n===`Ferryboat`})}for(let e of[-1,1])n(`Watergate`,e*139,-.29,-30,-e*Math.PI/2,.83),e<0&&n(`Ferryboat`,e*61,-.373,-26.18,e*1.54,1.12),n(`Ferryboat`,e*81,-.386,-33.95,-e*1.62,.92),n(`Ferryboat`,e*100,-.36,-26.21,-e*1.55,1.08),n(`Ferryboat`,e*21,-.37,-32.95,e*1.55,1.13);for(let[e,t]of[[-62,-45],[105,-46]])n(`FoundrySign`,e+3.8,3.12,t,0,1.22)}).catch(e=>{D=performance.now()+15e3,E=!1,console.warn(`Quays`,e.message)})}return e=>{let t=e.clock;if(!E&&Math.abs(e.z+30)<90&&performance.now()>=D&&k(),C.visible=S.visible=!!e.ferry,e.ferry){let{x:n,y:r,z:i,roll:a}=e.ferry;S.position.set(n,r,i),S.rotation.set(a,-.17,0),C.position.set(n,-.399,i),C.rotation.y=-.17,C.material.uniforms.t.value=t}for(let n of T){let r=n.position.x;n.visible=Math.abs(e.x-r)<92&&Math.abs(e.z+30)<89,n.position.y=w(r,t),n.rotation.x=a(r,t)}for(let{prop:n,x:r,y:i,boat:a}of O)n.visible=Math.hypot(e.x-r,e.z-n.position.z)<(a?f?62:76:132),a&&(n.position.y=i+.046*Math.sin(1.47*t+r),n.rotation.z=.021*Math.sin(t*1.9-r))}}function g5(e){return new Z(new Eh(10,6).rotateX(-Math.PI/2).translate(1.7,0,0),new fg({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},noise:{value:e.grain},ripples:{value:e.ripples}},vertexShader:`
    varying vec2 deck;
    void main(){
      deck=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform sampler2D noise,ripples;
    uniform float t;
    varying vec2 deck;
    void main(){
      vec2 uv=deck*.28-vec2(.36*t,.02*t);
      vec2 q=texture2D(ripples,uv).rg-.5;
      float n=texture2D(noise,uv*.63+q*.17).r;
      float x=deck.x+3.06;
      float flank=.59+.59*smoothstep(-.4,1.3,x)+.145*x;
      float wave=abs(abs(deck.y+q.y*.61)-flank+.28*(n-.5));
      float a=smoothstep(-.13,.25,x)*(1.-smoothstep(.75,9.3,x));
      a*=1.-smoothstep(.035,.18+.06*x,wave);
      gl_FragColor=vec4(.74,.88,.84,a*smoothstep(.23,.71,n+q.x*.95));
    }`}))}function _5(e){let t=9034,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=(...e)=>new q(...e),i={pos:[],uv:[],idx:[]},a={pos:[],uv:[],idx:[],color:[]},o=r(0,1,0),s=r(1,0,0);function c(e,t,n){let a=i.pos.length/3,o=0;for(let[c,l]of e.entries()){let u=r().subVectors(e[Math.min(c+1,e.length-1)],e[Math.max(0,c-1)]).normalize(),d=r().crossVectors(s,u).normalize(),f=r().crossVectors(u,d);c&&(o+=l.distanceTo(e[c-1]));for(let e=0;e<=n;e++){let r=2*Math.PI*e/n,s=t[c]*(1+.075*Math.cos(r*3)),u=l.clone().addScaledVector(f,s*Math.cos(r)).addScaledVector(d,s*Math.sin(r));if(i.pos.push(...u.toArray()),i.uv.push(e/n,o*.72),e&&c){let t=a+c*(n+1)+e;i.idx.push(t-n-2,t-1,t,t-n-2,t,t-n-1)}}}}function l(t,i){let s=e?9:17,c=new Y;for(let l=0;l<s;l++){let s=n()*6.283,l=.5*Math.sqrt(n()),u=t.clone().addScaledVector(i,n()*.45);u.x+=l*Math.cos(s),u.z+=l*Math.sin(s),u.y+=.57*(n()-.5);let d=(.26+.26*n())*(e?1.26:1),f=r(Math.cos(s),n()*1.9-.76,Math.sin(s)).normalize().multiplyScalar(d),p=r().crossVectors(f,o).normalize().applyAxisAngle(f.clone().normalize(),n()*2.9).multiplyScalar(d*.43),m=a.pos.length/3;c.setHex([0xffdd97,0xb7d79c,0xedc584,0xffffae,0xadc283][Math.floor(n()*5)]).multiplyScalar(.69+.7*n());for(let[e,t]of[[-1,0],[1,0],[1,1],[-1,1]]){let n=u.clone().addScaledVector(f,t).addScaledVector(p,e);a.pos.push(...n.toArray()),a.uv.push(.588+e*.122,.632+.34*t),a.color.push(c.r,c.g,c.b)}a.idx.push(m,m+1,m+2,m,m+2,m+3)}}let u=[r(0,-.18,0),r(.045,.31,0),r(.09,1,.08),r(.04,1.58,.13),r(-.12,2.1,.03),r(-.04,2.9,-.15),r(.11,3.8,0),r(.18,4.4,.09)];c(u,[.33,.23,.188,.169,.145,.115,.072,.018],10);for(let e=0;e<14;e++){let t=u[3+Math.floor(e/3)],i=e*2.39,a=1.77-.055*e+.52*n(),s=r(Math.sin(i),0,Math.cos(i)),d=t.clone().addScaledVector(s,a*.39);d.y+=.59+n()*.42;let f=d.clone().addScaledVector(s,a*.32);f.y+=.23+n()*.32;let p=f.clone().addScaledVector(s,a*.28);p.y+=.6*n(),c([t,d,f,p],[.086,.059,.038,.012],6);for(let e=-2;e<=2;e++){let t=s.clone().applyAxisAngle(o,e*.77);t.y=n()*.97+.08;let r=Math.abs(e)===2?d:f,i=r.clone().addScaledVector(t,.72+n()*.52);c([r,i],[.031,.003],4),l(i,t),l(r.clone().lerp(i,.45),t)}}function d(e){let t=new pl;return t.setAttribute(`position`,new X(e.pos,3)),t.setAttribute(`uv`,new X(e.uv,2)),e.color&&t.setAttribute(`color`,new X(e.color,3)),t.setIndex(e.idx),t.computeVertexNormals(),t}return{foliage:d(a),trunk:d(i)}}function v5({instance:e,maps:t,compact:n}){let{foliage:r,trunk:i}=_5(n),a={value:0},o=new Q({map:t.bark,side:2,color:0x9b816d}),s=new Q({map:t.orchard,vertexColors:!0,side:2,roughness:.84,alphaTest:.47});return s.onBeforeCompile=e=>{e.uniforms.seconds=a,e.vertexShader=`uniform float seconds;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   float phase=instanceMatrix[3].x*.47+position.x*1.6+position.z+seconds*1.82;
   transformed.x+=.052*sin(phase)+.015*sin(phase*3.72);
   transformed.y+=.023*sin(phase*2.27)*uv.y;
   `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
    outgoingLight+=diffuseColor.rgb*vec3(.27,.204,.062);
    #include <opaque_fragment>`)},{plant:function(t,n,a,c,l=0xffffff){let u=t*11.01+n,d=c*(.87+.09*Math.sin(t*5));e(`grove_bark`,i,o,t,a,n,d,c,d,u),e(`grove_leaf`,r,s,t,a,n,d,c,d,u,0,l)},update(e){a.value=e}}}function y5(e,t){let n=document.createElement(`canvas`),r=t?512:1024;n.width=n.height=r;let i=n.getContext(`2d`);i.scale(r/1024,r/1024),i.translate(512,512),i.lineJoin=`round`;let a=`#110e20`,o=`#ffb757`,s=`#fff3c9`,c=`#2252b0`,l=`#3ad7cc`,u=`#b91e33`;function d(e,t,n=a,r=5){i.fillStyle=t,i.fill(e),i.strokeStyle=n,i.lineWidth=r,i.stroke(e)}function f(e,t,n,r,i,a){let o=new Path2D;o.arc(e,t,n,0,Math.PI*2),d(o,r,i,a)}function p(e,t){i.save();for(let n=0;n<e;n++)t(n),i.rotate(Math.PI*2/e);i.restore()}f(0,0,511,`#112950`,a,12);for(let[e,t,n]of[[492,u,6],[460,c,9],[444,`#141d47`,3],[240,o,5],[224,`#11214a`,6]])f(0,0,e,t,a,n);p(96,e=>{d(new Path2D(`M0 -492 L15 -478 L0 -460 L-15 -478Z`),e%3?o:l),f(0,-451,5,s,a,2)}),p(16,e=>{d(new Path2D(`M0 -444 Q143 -385 0 -231 Q-143 -385 0 -444Z`),e%2?u:c,a,10),d(new Path2D(`M0 -425 Q104 -375 0 -251 Q-104 -375 0 -425Z`),e%2?c:l,o,4),f(0,-369,44,a,o,3),i.save(),i.translate(0,-369),p(6,e=>{d(new Path2D(`M0 -39 Q22 -24 0 0 Q-22 -24 0 -39Z`),e%2?s:o,a,3)}),f(0,0,10,u,a,3),i.restore(),d(new Path2D(`M0 -327 L18 -311 L0 -274 L-18 -311Z`),u),i.rotate(Math.PI/16),f(0,-407,32,u,a,8),f(0,-407,22,l,o,3),d(new Path2D(`M0 -430 L8 -407 L0 -384 L-8 -407Z`),s),d(new Path2D(`M0 -365 L15 -328 L0 -254 L-15 -328Z`),o),d(new Path2D(`M0 -219 Q85 -190 0 -80 Q-85 -190 0 -219Z`),e%2?u:l,a,7),f(0,-177,22,c,o,4),f(0,-177,12,s),d(new Path2D(`M0 -150 L15 -134 L0 -93 L-15 -134Z`),o)}),f(0,0,94,u,a,7),f(0,0,80,`#142d60`,o,6),d(new Path2D(`M-65 -43 Q-38 -42 -10 -17 L0 -29 L11 -17 Q36 -42 65 -43 Q45 -5 13 4 L33 53 L0 28 L-33 53 L-13 4 Q-45 -5 -65 -43Z`),s),i.globalCompositeOperation=`overlay`,i.globalAlpha=.72,i.drawImage(e.image,-512,-512,1024,1024);let m=new ip(n);return m.colorSpace=ui,m}function b5(e){let t=[];return{add:function(e,n,r,i=.84){t.push([e,n,r,i])},build:function(){let n={value:0},r=new tf(new Eh,new fg({transparent:!0,blending:2,depthWrite:!1,uniforms:{time:n},vertexShader:`
    varying vec2 offset;
    varying float pulse;
    uniform float time;
    void main(){
     float phase=instanceMatrix[3].x*4.+instanceMatrix[3].z*2.;
     pulse=.9+.07*sin(time*12.1+phase)+.045*sin(time*23.2-phase);
     offset=position.xy;
     vec4 origin=modelViewMatrix*instanceMatrix[3];
     origin.z+=.175;
     origin.xy+=offset*instanceMatrix[0].x;
     gl_Position=projectionMatrix*origin;
    }`,fragmentShader:`
    varying vec2 offset;varying float pulse;
    void main(){
     float d=length(offset);
     float halo=exp(-d*11.)*(1.-smoothstep(.3,.5,d));
     float core=exp(-length(offset*vec2(1.,.51))*102.);
     gl_FragColor=vec4((vec3(1.,.34,.056)*halo*.75+vec3(9.,6.,2.8)*core)*pulse,1.);
    }`}),t.length);return t.forEach(([e,t,n,i],a)=>r.setMatrixAt(a,new J().makeScale(i,i,1).setPosition(e,t,n))),r.frustumCulled=!1,e.add(r),e=>{n.value=e}}}}function x5({maps:e,box:t,instance:n,detail:r,lamps:i,compact:a}){let o=y5(e.old_sandstone_02,a),s=new vu({map:o,side:2,color:new Y().setScalar(2.4)}),c=new vu({map:o,transparent:!0,opacity:.32,blending:2,depthWrite:!1}),l=new lp(1,48),u=new wh([[.079,0],[.09,.042],[.045,.073],[.032,.13],[.066,.15],[.079,.194],[.064,.23],[.016,.26],[0,.31]].map(e=>new K(...e)),10),d=new Q({color:0xc78740,roughness:.39,metalness:.26}),f=0x9b6b4c;t(`monastery_stone_floor`,0,.015,20,18,.06,24,0xb7aaa0),t(`damask`,0,.049,21.7,2.38,.014,18.75,9907506);for(let e of[-1,1]){for(let n of[.96,1.12])t(`gilt`,n*e,.055,21.7,.038,.009,18.74,0xffd791);for(let n=0;n<37;n++)t(`gilt`,1.04*e,.057,12.58+n*.5,.087,.009,.087,0xfbd284,Math.PI*.25);for(let t of[8,32])r(`VigilPier`,e*2.83,0,t+(t===8?.55:-.55),0,.69),r(`VigilChantry`,e*5.87,.55,t+(t===8?.46:-.46),t===8?0:Math.PI,.64);for(let r=17;r<28;r+=2){t(`wood`,e*3.55,1.1,r+.28,3.69,.085,.155,f),t(`wood`,e*3.55,.65,r+.34,3.58,.073,.06,f),t(`gilt`,e*3.55,1.03,r+.338,3.58,.019,.018,0xf5c071);for(let n=-3;n<=3;n++)t(`wood`,e*3.55+n*.53,.85,r+.34,.063,.37,.075,f);for(let i of[1.81,5.29])t(`wood`,e*i,.62,r+.27,.14,1.16,.19,f),t(`wood`,e*i,.41,r,.13,.69,.61,f),n(`finial`,u,d,e*i,1.15,r+.27,1,1,1)}for(let n of[14,20,26]){for(let r of[5.81,6.11,6.32])t(`old_sandstone_02`,e*6.05,r,n,1.22,.22,1.18,0xc0ad8e);i.add(e*5.37,2.84,n,1.55)}i.add(e*.96,1.84,11.67,1.39);for(let n of[14.2,28.95]){let a=e*2.1;r(`Rushlight`,a,.04,n,1,1.97),i.add(a,1.53,n,1.95);for(let e of[-1,1])t(`gilt`,a+e*.126,1.02,n,.28,.044,.045,0xbd834a,0,e*.46),r(`Rushlight`,a+e*.24,1.08,n,0,.6),i.add(a+e*.24,1.54,n,1.06)}}for(let e of[11,17,23])n(`refraction`,l,c,.6,.068,e+5.4,3.54,1.77,1,-.51,0,0xffddbe,null,-Math.PI/2);return s}function S5(e){let t=new pl,n=[],r=[],i=[],a=[],o=e?72:120,s=e?5:9;for(let e=0;e<=s+4;e++)for(let t=0;t<=o;t++){let c=t/o,l=Math.min(e/s,1),u=Math.max(0,(e-s)/4),d=1-(2*c-1)**2,f=Math.sin(Math.PI*12*c),p=(.27+.166*f*f)*u,m=.034*Math.sin(76*c+.5*l)+.014*Math.cos(c*150+l);if(n.push((c-.5)*4.87,3.35-.618*l-.161*d-.132*Math.sin(l*Math.PI)+m*l*(1-u)-p,1.395*l+u*(m+.056)),r.push(c,l*.81+u*.19),a.push(u),e&&t){let n=e*(o+1)+t;i.push(n-o-2,n-1,n,n-o-2,n,n-o-1)}}for(let[e,i,o]of[[`position`,n,3],[`uv`,r,2],[`loose`,a,1]])t.setAttribute(e,new X(i,o));return t.setIndex(i),t.computeVertexNormals(),t}function C5({instance:e,box:t,materials:n,maps:r,compact:i}){let a=S5(i),o={value:0},s=new Q({roughness:.88,side:2,map:r.damask,normalMap:r[`damask-n`]});s.onBeforeCompile=e=>{e.uniforms.seconds=o,e.vertexShader=`attribute float loose;uniform float seconds;varying vec2 bolt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
    bolt=uv;
    float phase=instanceMatrix[3].x*.24+instanceMatrix[3].z*.56+position.x*2.9;
    transformed.z+=loose*loose*(.07*sin(2.86*seconds+phase)+.036*sin(5.3*seconds+phase*1.67));
    transformed.y+=loose*.016*cos(seconds*3.1+phase);`),e.fragmentShader=`varying vec2 bolt;
`+e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec3 cloth=texture2D(map,bolt*vec2(4.,1.4)).rgb;
   float stripe=step(.51,fract(bolt.x*6.));
   float seam=smoothstep(.011,.026,abs(fract(bolt.x*12.+.5)-.5));
   vec3 dye=mix(diffuseColor.rgb,vec3(.82,.584,.324),stripe*.66);
   float cord=1.-smoothstep(.006,.011,min(abs(bolt.y-.852),abs(bolt.y-.952)));
   float motif=1.-smoothstep(.044,.067,length(vec2((fract(bolt.x*12.)-.5)*.49,(bolt.y-.902)*1.6)));
   diffuseColor.rgb=mix(dye*(.37+cloth.r*.9)*(.78+seam*.22),vec3(.98,.56,.11),max(cord,motif));
   `).replace(`#include <opaque_fragment>`,`
   outgoingLight+=diffuseColor.rgb*vec3(.35,.176,.062)*(.5+bolt.y);
   #include <opaque_fragment>`)};let c=new Q({roughness:.43,metalness:.37}),l=new Ch(1,1),u=l.getAttribute(`position`);for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getZ(e),r=u.getY(e),i=1+.049*Math.sin(5*Math.atan2(t,n));u.setXYZ(e,t*i,r*.925-.146*Math.max(0,r)**8,n*i)}l.computeVertexNormals();let d=new wh([[0,0],[.088,0],[.09,.025],[.086,.208],[.071,.258],[.038,.284],[.032,.388],[.04,.398],[.04,.414],[.026,.414],[.025,.333]].map(([e,t])=>new K(e,t)),10),f=new wh([[0,0],[.15,0],[.157,.041],[.189,.071],[.22,.172],[.201,.261],[.15,.307],[.132,.327],[.13,.37],[.15,.39],[.15,.414],[.124,.414],[.113,.354],[.107,.306],[0,.277]].map(([e,t])=>new K(e,t)),18),p=new up(.114,.114,1.12,12),m=new tg(1,5,4),h=341,g=()=>(h=Math.imul(h,1664525)+0x3c6ef35f>>>0)/4294967296;return{furnish:function(r,i,o,u){let h=6369819;for(let n of[-1,1]){e(`canopy`,a,s,r,0,i,1,1,1,n<0?Math.PI:0,0,u);for(let e of[-1,1])t(`wood`,r+e*2.08,2.52,i+n*.91,.115,.173,1.43,h,0,0,n*.398),t(`wood`,r+e*1.81,2.35,i+n*.91,.832,.084,.093,h,0,-e*.71)}t(`wood`,r,3.1,i,4.82,.094,.12,h);let _=[0xd53614,0xa7ac31,0xec7a16,6822696,0xc79927],v=[3166556,9784619,4220255,0x9b6828,0xdaa058];for(let a=-1;a<=1;a++){let s=r+1.32*a,u=(o*2+a+1)%5;if((o===0||o===2)&&(u=0),u<=1){for(let e of[-1,1])t(`wood`,s,.981,i+e*.83,1.285,.143,.05,0xb07645),t(`wood`,s+e*.617,1,i,.05,.162,1.72,0xaf7743);for(let t=0;t<51;t++){let r=s+(t%6-2.5)*.194+g()*.028,c=i+(Math.floor(t/6)-3.5)*.206+g()*.016,u=1.066+.122*Math.exp(-((r-s)**2+(c-i)**2)*4)+.034*g(),d=.092+.018*g(),f=new Y(_[(a+o+1)%5]).multiplyScalar(.62+g()*.57);e(`goods_fruit`,l,n.dark,r,u,c,d,d,d,g()*4,g()-.5,f.getHex()),t%3==0&&e(`goods_leaf`,m,n.dark,r+.025,u+.091,c,.072,.013,.028,g()*6,.39,6782513)}}else if(u===2)for(let r=0;r<7;r++){let a=1.05+Math.floor(r/4)*.23;e(`goods_roll`,p,n.damask,s,a,i+(r%4-1.6)*.347,1,1,1,0,Math.PI/2,[0xcc2e21,3565184,0xf2bc73,8985643][r%4]);for(let e of[-1,1])t(`gilt`,s+e*.38,a+.118,i+(r%4-1.6)*.347,.052,.025,.166,0xfbc673)}else if(u===3)for(let n=0;n<18;n++){let r=s+(n%5-2)*.24,a=i+(Math.floor(n/5)-2)*.37,o=g()*.61+.74;e(`goods_flask`,d,c,r,.937,a,1,o,1,0,0,v[n%4]),t(`wood`,r,.942+.412*o,a,.045,.054,.045,0xbd7c53)}else for(let t=0;t<6;t++){let n=s+(t%2-.5)*.595,r=i+(Math.floor(t/2)-1)*.52,a=g()*.54+.78;e(`goods_jar`,f,c,n,.942,r,a,a,a,0,0,v[t%5])}}for(let a=0;a<7;a++){let o=r+(a>3?1.58:-1.6)+.19*(a%4-1.51),s=i+1.03;t(`wood`,o,2.14,s,.016,.69,.016,0xe3b56c);let c=3+Math.floor(g()*5);for(let t=0;t<c;t++)e(`goods_pod`,l,n.dark,o+.052*Math.sin(3*t),2.27-t*.091,s+.035*Math.cos(3*t),.05,.073,.046,t,.44*Math.sin(t),a<4?0xd89843:0x9f341e)}},animate:e=>o.value=e}}function w5(e){let t=e.getObjectByName(`LeftArm`),n=e.getObjectByName(`LeftForeArm`),r=t.quaternion.clone(),i=n.quaternion.clone(),a=new ds;a.position.set(.392,.717,.058),n.attach(a);let o=(e,t,n,r,i)=>{let o=new Z(e,t);return o.position.set(n,r,i),a.add(o),o},s=new tg(1,56,40),c=s.attributes.position,l=[],u=new Y(9963800),d=new Y(0xf19d38);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=Math.atan2(t,r),a=.052*(1+.022*Math.sin(5*i)*n*n+.11*n);c.setXYZ(e,t*a,.049*(n-.295*Math.max(0,n)**16+.16*Math.max(0,-n)**12),r*a);let o=.5+.5*Math.sin(43*i+3*t+2*n),s=G.clamp((n+.41)*.15+o*.112+.18*Math.cos(3*i)+.08*Math.sin(17*i),0,1);l.push(...u.clone().lerp(d,s**2).toArray())}s.computeVertexNormals(),s.setAttribute(`color`,new X(l,3));let f=new Q({vertexColors:!0,roughness:.34});f.onBeforeCompile=e=>{e.vertexShader=`varying vec3 rind;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rind=position;`),e.fragmentShader=`varying vec3 rind;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
     #include <color_fragment>
     vec3 cell=rind*292.;
     vec3 seed=fract(floor(cell)*vec3(.1031,.103,.0973));
     seed+=dot(seed,seed.yzx+33.33);
     float n=fract((seed.x+seed.y)*seed.z);
     float spot=smoothstep(.86,1.,n)*(1.-smoothstep(.02,.19,length(fract(cell)-.5)));
     diffuseColor.rgb+=vec3(.74,.52,.24)*spot;
     diffuseColor.rgb*=.94+.08*n;
   `).replace(`#include <opaque_fragment>`,`
     outgoingLight+=diffuseColor.rgb*.44;
     float shine=max(dot(normal,normalize(vec3(-.35,.54,1.))),0.);
     outgoingLight+=vec3(.55,.35,.23)*pow(shine,65.);
     #include <opaque_fragment>`)},o(s,f,0,0,0);let p=e=>new Q({color:e,roughness:.75,side:2});o(new up(.002,.003,.035,9),p(6308135),-.004,.049,0).rotation.z=.34;let m=new tg(1,16,10);m.scale(.027,.0015,.01),m.rotateX(.58),m.rotateZ(.27),o(m,p(6583330),.019,.063,0);let h=new Q({color:0xd19a48,metalness:.49,roughness:.29,emissive:7553043}),g=o(new cp(.032,.024,.021),h,0,.026,.037);g.rotation.x=-.59;let _=new Z(new cp(.029,.021,.001),p(3613212));_.position.z=.0105,g.add(_);let v=new lm;v.moveTo(-.013,.008);for(let[e,t]of[[-.002,.002],[0,.006],[.002,.002],[.013,.008],[.005,-.001],[.002,-.002],[.005,-.009],[0,-.004],[-.005,-.009],[-.002,-.002],[-.005,-.001]])v.lineTo(e,t);v.closePath();let y=new Z(new bh(v,{depth:.002,bevelSize:3e-4,bevelThickness:3e-4,bevelSegments:2}),h);y.position.z=.011,g.add(y);let b=new q,x=new ma,S=new ma,C=new ma().setFromRotationMatrix(new J().makeBasis(new q(.17,.05,.984).normalize(),new q(-.94,-.295,.178).normalize(),new q(.3,-.95,.002).normalize())).invert(),w=a.quaternion.clone().multiply(C.clone().invert());return e=>{if(a.visible=e.sceneId===`market`,!a.visible)return;let o=e.elapsed,s=G.smoothstep(o,3.98,5.32);x.setFromEuler(new bo(-.43-.78*s,0,-.46)),t.quaternion.copy(r).premultiply(x),S.setFromEuler(new bo(-.26+.23*s,-.51+.16*s,.09));let c=S.multiply(C);n.quaternion.copy(t.quaternion).invert().multiply(c).multiply(r).multiply(i),a.quaternion.copy(w),a.rotateY(.24+.09*s),e.showApple&&(g.getWorldPosition(b),e.stamp=b)}}var T5=`
float flesh=0.,lipFilm=0.,pores=0.;
if(portrait.y > -30. && portrait.y<390. && portrait.z>84.){
 vec2 p=portrait.xy;
 vec2 offset=socket(p);
 float red=diffuseColor.r;
 float exposed=smoothstep(.12,.39,red)*smoothstep(.012,.065,diffuseColor.g);
 float radius=length((p-vec2(300.,175.))/vec2(176.,220.));
 flesh=exposed*(1.-smoothstep(.81,1.07,radius))*smoothstep(85.,119.,portrait.z);
 vec3 fleck=texture2D(complexion,(p+vec2(-44.,0.))/512.).rgb;
 float pigment=clamp(fleck.r/.78,.13,1.28);
 float blood=clamp((fleck.g-.22)/.67,-.23,1.);
 pores=(fleck.b-.52)*flesh;
 vec3 undertone=vec3(.69,.665,.72)*pigment;
 undertone*=vec3(1.+blood*.11,1.-blood*.22,1.-blood*.142);
 // Diffuse daylight returns from the cheek under the lid.
 float orbitShadow=(1.-smoothstep(.48,1.,length((offset-vec2(0.,6.))/vec2(65.,44.))))*smoothstep(.015,.1,red);
 float skinZone=1.-smoothstep(.79,1.05,radius);
 diffuseColor.rgb*=mix(vec3(1.),undertone,flesh);
 diffuseColor.rgb+=vec3(.072,.037,.026)*orbitShadow*skinZone;
 float brow=1.-smoothstep(.67,1.,length((offset+vec2(0.,46.))/vec2(69.,22.)));
 diffuseColor.rgb+=brow*vec3(.04,.023,.013)*pigment*.55;
 diffuseColor.rgb*=1.-brow*.68*(1.-pigment);
 vec2 m=(p-lips.xy)/vec2(60.,23.);
 float lipShape=length(m-vec2(0.,.11-.18*m.x*m.x+.055*cos(m.x*9.)));
 lipFilm=(1.-smoothstep(.69,1.,lipShape))*smoothstep(.08,.2,red);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.83,.64,.78)*pigment,lipFilm);
 float seam=(1.-smoothstep(.02,.159,abs(m.y+.082*m.x*m.x)))*(1.-smoothstep(.57,1.12,abs(m.x)));
 diffuseColor.rgb*=1.-.53*seam;
}
// Reduce the chalky sheen on the scanned cap of hair.
float lock=smoothstep(385.,442.,-portrait.y+460.)*(1.-smoothstep(.075,.27,diffuseColor.r));
diffuseColor.rgb*=mix(vec3(1.),vec3(.49,.53,.58),lock);
`,E5=`
if(flesh>0. || lipFilm>0.){
 vec3 viewDir=normalize(vViewPosition);
 float peach=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
 float damp=1.-smoothstep(.2,1.,length((portrait.xy-vec2(300.,218.))/vec2(43.,98.)));
 float glimmer=max(0.,dot(normal,normalize(viewDir+vec3(-.69,.55,.44))));
 vec3 glintTone=vec3(1.,.86,.72);
 outgoingLight+=flesh*(vec3(.039,.012,.007)*peach+glintTone*(.019+.061*damp)*pow(glimmer,22.)*max(.15,1.+pores*3.));
 outgoingLight+=lipFilm*glintTone*.084*pow(glimmer,29.)*smoothstep(296.,307.,portrait.y);
}
outgoingLight*=1.-lock*.24;
`,e7={lea:[[226,156,378,156],[30,12,91,1800],[303,294,57,3]],dyer:[[217,154,387,154],[36,15,99,1820],[303,309,62,1]],seller:[[195,208,391,203],[42,15,97,1820],[292,394,106,24]],printer:[[243,163,395,161],[30,10,124,1820],[322,348,58,1]],cantor:[[218,156,371,155],[30,11,60,1820],[298,315,60,-2]],brother:[[210,177,364,177],[32,12,68,1820],[292,332,68,-2]]},t7=`
uniform vec4 eyeMarks, orbit, lips, muscles, glance;
varying vec3 portrait;
vec2 socket(vec2 p) {return p-(p.x<300.?eyeMarks.xy:eyeMarks.zw);}
`,n7=`
portrait=vec3(300.+position.x*2000.,orbit.w-position.y*2000.,position.z*1000.);
if(portrait.z>orbit.z && portrait.y>35. && portrait.y<lips.y+143.){
 vec2 p=portrait.xy;
 float skin=smoothstep(orbit.z,orbit.z+19.,portrait.z);
 vec2 lid=socket(p);
 float brow=1.-smoothstep(.15,1.,length((lid+vec2(0.,49.))/vec2(85.,52.)));
 float lash=1.-smoothstep(.06,1.,length((lid+vec2(0.,10.))/vec2(orbit.x*1.35,27.)));
 transformed.y+=skin*(.0054*muscles.w*brow-.003*muscles.x*lash);
 vec2 lip=p-lips.xy;
 float chin=(1.-smoothstep(42.,lips.z+56.,abs(lip.x)))*smoothstep(-11.,22.,lip.y)*(1.-smoothstep(83.,142.,lip.y));
 float purse=1.-smoothstep(.24,1.,length(lip/vec2(lips.z*1.49,65.)));
 float upper=purse*(1.-smoothstep(3.,29.,abs(lip.y+11.)));
 transformed.x-=skin*purse*lip.x*.000094*muscles.z;
 transformed.y+=skin*(.0017*upper-.0098*chin)*muscles.y;
 transformed.z+=skin*(.0056*purse*max(muscles.z,0.)-.0018*chin*muscles.y);
}
`,r7=`
float glint=0.,faceLight=0.;
if(portrait.z>orbit.z && portrait.y>35. && portrait.y<lips.y+125.){
 vec2 p=portrait.xy;
 vec2 eye=socket(p);
 float skin=smoothstep(orbit.z,orbit.z+18.,portrait.z);
 faceLight=skin*(1.-smoothstep(.46,1.,length((p-vec2(300.,lips.y-65.))/vec2(217.,244.))));
 vec2 e=eye/orbit.xy;
 if(abs(e.x)<1.36 && abs(e.y)<1.8){
   float blink=muscles.x;
   float arch=max(0.,1.-e.x*e.x);
   float lower=.81*arch+.07;
   float upper=mix(-.92*arch-.13,lower,blink);
   float mask=skin*(1.-smoothstep(.8,1.14,abs(e.x)));
   float visible=mask*smoothstep(upper-.14,upper+.2,e.y)*(1.-smoothstep(lower-.14,lower+.18,e.y))*(1.-blink);
   vec2 iris=(eye-glance.xy*orbit.x)/orbit.x;
   float r=length(iris);
   vec3 color=mix(vec3(.029,.012,.007),vec3(.135,.074,.035),smoothstep(-.28,.34,iris.y));
   color*=.67+.33*smoothstep(.15,.43,r);
   color*=.23+.77*smoothstep(.12,.22,r);
   color*=1.-.77*smoothstep(.32,.44,r);
   vec3 sclera=vec3(.34,.284,.26)*(.57+.36*arch);
   vec3 cornea=mix(color,sclera,smoothstep(.4,.49,r));
   cornea*=.5+.5*smoothstep(upper,lower+.1,e.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,cornea,visible*.8);
   float lid=mask*smoothstep(-1.73,-.84,e.y)*(1.-smoothstep(upper-.1,upper+.22,e.y));
   vec3 lidTone=mix(vec3(.37,.158,.092),vec3(.19,.065,.037),smoothstep(-1.1,1.,e.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,lidTone,lid*blink);
   float lash=1.-smoothstep(.06,.32,abs(e.y-upper));
   diffuseColor.rgb*=1.-.76*mask*lash;
   vec2 spot=iris-vec2(-.12,-.115);
   glint=visible*(.4*(1.-smoothstep(.02,.139,length(spot)))+
     .041*(1.-smoothstep(.03,.25,length(spot)))+
     .033*(1.-smoothstep(.0,.13,length(iris-vec2(.17,.18)))));
 }
 float jaw=muscles.y;
 if(jaw>.001){
   vec2 lip=p-lips.xy;
   float x=lip.x/lips.z;
   float smile=lips.w;
   float bend=smile*x*x+(smile>10.?lip.x*.067:0.);
   float radius=max(0.,1.-pow(abs(x)/(.75-.23*muscles.z),2.));
   float edge=sqrt(radius);
   float y=lip.y+bend;
   float top=-(2.+(smile>10.?6.:1.))*edge;
   float bottom=(2.+jaw*10.)*edge;
   float gap=skin*smoothstep(0.,.15,jaw)*smoothstep(.0,.17,radius)*smoothstep(top-3.,top+1.,y)*(1.-smoothstep(bottom-2.,bottom+3.,y));
   vec3 inner=mix(vec3(.024,.003,.004),vec3(.104,.015,.013),smoothstep(.52,1.,y/max(.1,bottom)));
   float teeth=(1.-smoothstep(top+1.,top+5.5,y))*smoothstep(.16,.71,edge)*smoothstep(.06,.36,jaw);
   inner=mix(inner,vec3(.29,.215,.169),teeth);
   diffuseColor.rgb=mix(diffuseColor.rgb,inner,gap);
 }
}
`,i7=`
if(faceLight>0.){
 vec3 v=normalize(vViewPosition);
 float key=max(0.,dot(normal,vec3(-.57,.47,.66)));
 float rim=pow(1.-clamp(dot(normal,v),0.,1.),3.);
 outgoingLight+=faceLight*glance.w*(diffuseColor.rgb*vec3(.28,.28,.26)*(.29+key)+vec3(.11,.072,.054)*rim);
 outgoingLight+=vec3(1.,.89,.74)*glint;
}
`,a7=G.smoothstep,o7=(e,t,n,r)=>a7(e,t-n,t)*(1-a7(e,t,t+r)),s7={open:[[6.92,8.07,10.64],[4.48,6.61,9.34]],market:[[1.68,4.59,6.34],[.51,2.77,4.72,6.38]],press:[[1.45,5.48],[.94,3.21,5.37]],church:[[1.66,5.5],[1.14,3.81,5.36]],luc:[[1.12,2.36,5.61,8.02,9.46,12.25],[.69,3.35,4.92,8.27,10.08,12.1]],rope:[[1.05,4.89,6.26],[1.16,3.21,5.55]],dawn:[[.84,3.56,6.5],[1.85,4.44,6.6]],silence:[[.92,3.27,5.78],[.71,2.63,4.03,6.99]],alarm:[[1.16,3.05,5.16],[]]};function c7(e,t){let n=e.elapsed??e.clock,r=s7[e.sceneId]?.[+!t],i=0;if(r)for(let e of r)i=Math.max(i,o7(n,e,.084,.144));else i=o7((n+ +!t)%3.89,2.65,.084,.155);let a=e.talk?.speaker===(t?`lea`:`other`),o=a?e.talk.open:0,s=a?e.talk.round:0,c=t&&e.sceneId===`luc`?o7(n,1.83,.57,1.65):0,l=t?{open:7.15,market:6.37,press:5.72,church:5.93,luc:2.46,rope:5.72,silence:4.29}[e.sceneId]:{church:3.76,market:4.93,press:2.96,luc:4.98,silence:2.78}[e.sceneId],u=l?o7(n,l,.37,.78):0,d=c-u*.59+o*.41+.14*Math.sin(n*2.7),f=(t?-1:1)*(.037*Math.tanh(5*Math.sin(n*2.89))+.018*Math.sin(n*1.72));return{blink:i,open:o,round:s,brow:d,gaze:f,dip:u,shock:c}}function l7(e,t,n){let r=t===`lea`,[i,a,o]=e7[t],s=new ao,c=new ao,l=e.onBeforeCompile,u=e.customProgramCacheKey();return e.customProgramCacheKey=()=>u+` portrait`,e.onBeforeCompile=function(e,t){l.call(this,e,t),Object.assign(e.uniforms,{eyeMarks:{value:new ao(...i)},orbit:{value:new ao(...a)},lips:{value:new ao(...o)},muscles:{value:s},glance:{value:c}}),r&&(e.uniforms.complexion={value:n}),e.vertexShader=t7+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+n7),e.fragmentShader=t7+(r?`uniform sampler2D complexion;
`:``)+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
`+(r?T5:``)+r7).replace(`#include <opaque_fragment>`,i7+(r?E5:``)+`
#include <opaque_fragment>`)},e=>{let t=c7(e,r);return s.set(t.blink,t.open,t.round,t.brow),c.set(t.gaze+(r&&e.turn!==void 0?.143*e.turn:0),.12*t.dip-.05*t.shock,0,e.sceneId?r?.38:1:.16),t}}var u7=[[-444,869,-6,-166,-40,22],[-486,694,15,-192,-37,29],[-485,440,44,-242,-33,35],[-450,140,73,-295,-28,40],[-495,45,88,-322,-23,42],[-544,33,85,-302,-18,42],[-545,32,64,-238,-14,39],[-529,71,40,-164,-9,34],[-535,166,29,-122,-4,30],[-496,186,31,-134,0,27],[-491,288,26,-187,5,25],[-457,342,8,-250,10,22],[-404,358,-14,-289,14,16],[-337,341,-44,-291,16,7],[-265,305,-87,-268,16,-1],[-195,267,-139,-242,15,-8],[-133,240,-189,-233,14,-14],[-82,234,-228,-249,12,-20],[-49,270,-254,-289,10,-25],[-25,336,-275,-344,8,-28],[12,388,-296,-400,6,-30],[66,411,-314,-442,2,-31],[139,382,-321,-464,-2,-31],[204,355,-319,-463,-5,-31],[234,388,-309,-441,-8,-32],[260,425,-281,-405,-12,-32],[277,471,-239,-354,-18,-32],[277,531,-201,-289,-23,-34],[230,682,-181,-216,-27,-35],[137,880,-164,-151,-31,-34],[19,1047,-137,-107,-36,-29],[-104,1142,-103,-91,-39,-19],[-220,1167,-74,-100,-41,-7],[-318,1126,-51,-124,-42,3],[-392,1022,-28,-149,-43,13]],d7=Math.PI,f7=G.smoothstep;function p7(e,t,n,r,i,a,o,s,c){let l=n||r,u=.39,d=2*l/s+u,f=1.86+.44*Math.sin(a),p=(i+a+512)%(2*(d+f)),m=p>d+f?-1:1,h=p%(d+f),g=Math.max(0,d-h),_=h<u?s*h*h/(2*u):g<u?2*l-s*g*g/(2*u):s*(h-u*.5),v=(n?d7/2:0)+(m>0?0:d7),y=e+(n?m*(_-l):0),b=t+(r?m*(_-l):0),x=(n?o.x-y:o.z-b)*m,S=n?o.z-b:o.x-y,C=o.y<1.6&&!o.sceneId?(1-f7(Math.abs(x-.28),.75,2.85))*(1-f7(Math.abs(S),.03,.86)):0;(!c.side||C<.01)&&(c.side=S>0?-1:1);let w=c.side*C*.83,T=Math.max(0,i-(c.t??i));return c.offset=T>0&&T<.3?G.damp(c.offset||0,w,13,T):w,c.t=i,c.x=y+(r?c.offset:0),c.z=b+(n?c.offset:0),c.yaw=v+d7*f7(h-d,.24,f-.31),c.motion=Math.min(1,h/u,g/u),c.distance=_,c}function m7(e){let{legs:t,o:n,y:r,pace:i,gait:a,bodyHeight:o,chest:s,head:c,kind:l}=e,u=l===`porter`?.91:.74,d=1.76*u*o/1.82,f=a.distance/d%1*u7.length,p=1,m=(e,t,n,r)=>(e[r]+n*(t[r]-e[r]))*.001*a.motion;for(let{thigh:n,calf:r,arm:i,elbow:o,sign:l}of t){let t=(f+(l>0?u7.length*.5:0))%u7.length,d=Math.floor(t),h=t-d,g=u7[d],_=u7[(d+1)%u7.length],v=u*m(g,_,h,0),y=u*m(g,_,h,1);n.rotation.x+=v,r.rotation.x+=y;let b=v+y;p=Math.min(p,.248*(1-Math.cos(v))+.275*(1-Math.cos(b))-(b<0?.045:.067)*Math.abs(Math.sin(b)));let x=e.basket&&l===1;i.rotation.x+=(m(g,_,h,2)+.108*a.motion)*(x?.22:1.04),o.rotation.x+=(m(g,_,h,3)+.19*a.motion)*(x?.13:.8),l<0&&(s.rotation.y+=m(g,_,h,5)*1.75,c.rotation.y-=m(g,_,h,5)*1.24,s.rotation.z+=(m(g,_,h,4)+.011*a.motion)*.86)}n.position.y=r-p*o}function h7(e){let t=new Map,n=new Q({vertexColors:!0,roughness:.82,side:2});function r(n){if(t.has(n))return t.get(n);let r=[];function i(e,t,n=0,i=0,a=0,o=1,s=1,c=1,l=0){let u=e.index?e.toNonIndexed():e;u.deleteAttribute(`uv`),u.scale(o,s,c).rotateZ(l).translate(n,i,a);let d=u.attributes.position,f=new Float32Array(d.count*3),p=new Y(t);for(let e=0;e<d.count;e++){let t=.96+.048*Math.sin(352*d.getY(e)+38*d.getX(e));f.set([p.r*t,p.g*t,p.b*t],e*3)}u.setAttribute(`color`,new Ec(f,3)),r.push(u)}let a=(...e)=>i(new tg(1,10,7),...e),o=(e,t,n,r,a,o=0,s=1)=>i(new up(n,t,r,22),a,0,e,o,1,1,s),s=(t,n,r,a=12)=>i(new rg(new Sp(t.map(e=>new q(...e))),a,n,e?4:6),r),c=(e,t,n,r,a=.007)=>i(new ng(e,a,5,24).rotateX(Math.PI/2),r,0,t,n),l=0xe0a14d,u=8528409;if(n===`basket`){s([[0,-.157,-.139],[0,-.041,-.104],[0,0,0],[0,-.041,.104],[0,-.157,.139]],.011,9985577,20),o(-.223,.116,.153,.151,7750176);for(let e=0;e<=10;e++)c(.117+e*.0037,-.297+e*.015,0,e%3?0xb67936:0xd09546,e%10?.005:.011);for(let e=0;e<12;e++){let t=e*Math.PI/6;s([.115,.128,.156].map((e,n)=>[e*Math.cos(t),-.296+n*.074,e*Math.sin(t)]),.006,0xd99756,3)}for(let e=0;e<8;e++){let t=e===7?0:.098;a([0xb82e13,9871405,0xda7811][e%3],t*Math.cos(e*.9),-.146+.019*Math.cos(e*4),t*Math.sin(e*.9),.043,.044,.043)}}else if(n===`pack`){let e=5648417;for(let t of[-1,1])s([[t*.127,-.11,-.185],[t*.14,.12,-.155],[t*.136,.13,.014],[t*.137,.017,.127],[t*.116,-.252,.145],[t*.125,-.368,-.182]],.02,e),i(new cp(.046,.052,.016),l,t*.132,-.068,.14);for(let t=0;t<3;t++){let n=-.356+t*.157;i(new up(.091,.091,.439,16).rotateZ(Math.PI/2),[0xcb9359,1916998,u][t],0,n,-.234);for(let t of[-1,1])i(new up(.094,.094,.036,16).rotateZ(Math.PI/2),e,t*.124,n,-.234),i(new up(.032,.032,.016,12).rotateZ(Math.PI/2),6966051,t*.222,n,-.234)}}else{let e=n===`orchard`||n===`miller`,t=n===`linen`,r=e?0xcd9956:t?8464419:n===`factor`?3351327:2241594,s=e?u:6436384,c=t?.16:e?.266:.239,d=new wh([[.104,0],[c*.83,-.008],[c,-.015],[c,.002],[.11,.015]].map(e=>new K(...e)),36),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),r=f.getZ(e),i=Math.atan2(t,r),a=n===`factor`?.099*(.54-.46*Math.cos(3*i)):.019*Math.cos(2*i+.6);f.setY(e,f.getY(e)+a*(Math.hypot(t,r)/c)**3)}d.computeVertexNormals(),i(d,r,0,0,0,1,1,1.025),t?a(r,.014,.056,0,.165,.087,.164,.14):(o(.055,.144,.123,.114,r,0,1.06),o(.113,.125,.103,.015,r,0,1.05)),o(.028,.152,.146,.039,s,0,1.05);for(let e of[.01,.047])o(e,.153,.153,.0045,l,0,1.05);if(a(l,.117,.035,.1,.022,.021,.017),e)for(let e=0;e<6;e++)o(.055+e*.009,.146-e*.0018,.145-e*.0018,.0032,0xeab965,0,1.06)}let d=v6(r);return t.set(n,d),d}return(e,t,i)=>{let a=(t,i,a,o,s)=>{let c=new Z(r(t),n),l=e.getObjectByName(i);return c.name=t,c.castShadow=!0,c.position.set(a,o,s),l.attach(c),c};if(a(t,`Head`,0,i?1.69:1.591,i?0:.008).rotateZ(t===`factor`?-.084:.045),t===`freight`&&a(`pack`,`Spine2`,0,1.326,0),t===`orchard`)return a(`basket`,`RightForeArm`,-.266,.81,.046)}}function g7(e,t,n,r){let i=new Y([4683654,0xc45c28,7938605,2452059,4670064,0xaf7224,6041890][Math.abs(Math.floor(r*11))%7]);e.customProgramCacheKey=()=>n?`marketCoat`:`marketSkirt`,e.onBeforeCompile=e=>{e.uniforms.bolt={value:i},e.vertexShader=`varying vec3 cut;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   cut=position;
   ${n?`float face=smoothstep(.66,.735,position.y);
    transformed.x*=1.+face*.12-smoothstep(.845,.914,position.y)*.26;
    transformed.y-=face*.014+smoothstep(.84,.96,position.y)*.042;
    transformed.z+=.019*face*smoothstep(.04,.12,position.z);
   `:``}
   `),e.fragmentShader=`varying vec3 cut;uniform vec3 bolt;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
   #include <map_fragment>
   vec3 base=diffuseColor.rgb;
   float lightness=dot(base,vec3(.27,.58,.15));
   float sleeve=1.-smoothstep(.16,.211,abs(cut.x));
   float tunic=smoothstep(.0,.022,base.b-base.r*.81)*(1.-smoothstep(.59,.71,cut.y))*sleeve;
   diffuseColor.rgb=mix(base,bolt*lightness*2.85,tunic);
   ${n?`
   float beard=smoothstep(.68,.716,cut.y)*(1.-smoothstep(.745,.797,cut.y-abs(cut.x)*.48))*smoothstep(-.02,.067,cut.z);
   diffuseColor.rgb*=1.-beard*.57;
   `:`
   float skirt=smoothstep(-.735,-.671,cut.y)*(1.-smoothstep(.048,.12,cut.y))*(1.-smoothstep(.225,.285,abs(cut.x)+cut.y*.17));
   diffuseColor.rgb=mix(diffuseColor.rgb,lightness*bolt*1.72,skirt*.85);
   float thread=abs(abs(cut.y+.57)-.018);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.32,.067),skirt*(1.-smoothstep(.003,.007,thread)));
   `}
   `)}}function _7(e){let t=new Map,n=new Map,r=e.clone();return v7(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function v7(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)v7(e.children[r],t.children[r],n)}async function y7(e,t,n){let r=[],i=h7(n);await Promise.all([`seller`,`dyer`,`printer`,`brother`,`cantor`].map(a=>{let o=[`printer`,`cantor`].includes(a),s=`./`+a+(n?`-small`:``);return Promise.all([t.loadAsync(s+`.glb`),o?null:fetch(s+`.idx`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]).then(([{scene:t},n])=>{let s=a,c=t.getObjectByName(s).geometry,l=n?new pl:c;if(n){for(let[e,t]of Object.entries(c.attributes))l.setAttribute(e,t);l.setIndex(new Ec(new Uint16Array(n),1))}let u=new cc().setFromObject(t,!0),d=(a===`seller`?1.68:1.8)/(u.max.y-u.min.y);for(let n of a===`brother`?[`brother`,`porter`]:[a])for(let[f,p,m,h=0,g=0,_]of n===`porter`?[...ib(n),[85,-28,0,0,0,`ferry`]]:ib(n)){let v=n===`porter`,y=_7(t),b=_&&i(y,_,v),x=n===`seller`&&f===-3.4&&p===61.78?w5(y):null;y.position.set(f,-u.min.y*d,p),y.rotation.y=m;let S=o||n===`brother`||f===-3.4||f===-4.8?1:1+.051*Math.sin(f*19.6+p);y.scale.set(d*S*(v?1.13:1),d*S,d*S*(v?1.1:1)),y.position.y*=S,y.traverse(e=>{if(e.isSkinnedMesh){if(e.castShadow=!0,e.material=e.material.clone(),e.material.color.setHex([0xffe6da,0xe2f8ff,0xe6d6c1,0xfad4b3][Math.abs(Math.floor(p))%4]),_)g7(e.material,_,v,f+p);else if(e.material.map&&!o&&n!==`brother`){let t=new Y([9809842,0xdf946a,0xc0ad99,6861971,0xd86073,9799869][Math.abs(Math.round(p+f*3))%6]);e.material.onBeforeCompile=e=>{e.uniforms.dye={value:t},e.fragmentShader=`uniform vec3 dye;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
                  #include <map_fragment>
                  vec3 dyeBase=diffuseColor.rgb;
                  float yarn=smoothstep(.0,.04,dyeBase.b-dyeBase.r*.87);
                  diffuseColor.rgb=mix(dyeBase,dye*dot(dyeBase,vec3(.39,.94,.8)),yarn);
                  `)}}}}),e.add(y);let C=e=>y.getObjectByName(e),w=[`Left`,`Right`].map((e,t)=>({thigh:C(e+`Thigh`),calf:C(e+`Shin`),arm:C(e+`Arm`),elbow:C(e+`ForeArm`),sign:t?1:-1})),T=[];y.traverse(e=>{e.isBone&&T.push([e,e.quaternion.clone()])});let E=y.getObjectByName(s),D=o||n===`brother`||f===-3.4&&p===61.78||f===-4.8&&p===70.6;r.push({apple:x,perform:D?l7(E.material,a):null,mark:f+`,`+p,rest:T,chest:C(`Spine2`),fore:C(`RightForeArm`),kind:n,trade:_,basket:b,along:g,gait:{},bodyHeight:(u.max.y-u.min.y)*d*S,pace:(v?1.31:1.04)+.092*Math.cos(f*7.7+p),body:E,near:c,far:l,o:y,r:m,walk:h,x:f,z:p,y:y.position.y,legs:w,head:C(`Head`),phase:f+p*2.15,look:0})}}).catch(e=>console.warn(`Market crowd`,e.message))}));let a=new Eh(1,1).rotateX(-Math.PI/2),o=new vu({transparent:!0,opacity:.57,color:1444872,depthWrite:!1});o.onBeforeCompile=e=>{e.vertexShader=`varying vec2 soles;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
soles=uv-.5;`),e.fragmentShader=`varying vec2 soles;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a*=pow(max(0.,1.-4.*dot(soles,soles)),3.);
#include <opaque_fragment>`)};let s=new q,c=new tf(a,o,r.length);c.frustumCulled=!1,c.instanceMatrix.setUsage(gi);let l=new J,u=new q(1.34,1,1.05);return e.add(c),(e,t)=>{c.count=0;for(let i of r){if(i.trade===`ferry`){ge(i,e.ferry);continue}let{o:r,r:a,walk:o,x:d,z:f,y:p,legs:m,phase:h,head:g}=i,_=e.clock,v=i.kind===`brother`,y=v&&e.luc;if(v){if(r.visible=!!y||!e.sceneId&&!e.metLuc&&Math.abs(e.z+20)<32&&e.y>6,!r.visible)continue;r.position.set(y?.[0]??0,p+(y?.[1]??e.lampHeight),y?.[2]??f)}let b=y?.[3]??a+.085*Math.sin(_+h),{along:x,trade:S,gait:C}=i,w=o||x;w&&(p7(d,f,o,x,_,h,e,i.pace,C),b=C.yaw,r.position.x=C.x,r.position.z=C.z,C.offset&&t(C.x,C.z)&&(x?r.position.x=d:r.position.z=f));let T=e.x-r.position.x,E=e.z-r.position.z,D=Math.hypot(T,E);if(r.visible=D<(n?31:48),w&&(e.sceneId===`market`&&D<2.8||e.sceneId===`open`&&D<3.12)&&(r.visible=!1),!r.visible)continue;!v&&D<27&&(l.makeRotationY(b).scale(u).setPosition(r.position.x,.018,r.position.z),c.setMatrixAt(c.count++,l)),i.body.geometry=D>(n?10:15)?i.far:i.near,i.body.castShadow=D<19;for(let[e,t]of i.rest)e.quaternion.copy(t);i.chest.rotateX(.013*Math.sin(_*2.7+h));let O=i.kind===`porter`;for(let{thigh:e,arm:t,elbow:n,sign:r}of m)if(t.rotation.x+=.042*Math.sin(h+_*1.7+r),S){if(t.rotation.z+=r*(O?-.214:i.basket&&r===1?.18:.01),O&&(e.rotation.z-=r*.085),i.basket&&r===1)t.rotation.x-=.113,n.rotation.x-=.39;else if(n.rotation.x-=.13,!w){let e=.5+.5*Math.sin(h+_*1.6);n.rotation.x-=e*(r>0?.67:.25),t.rotation.x-=.17*e}}if(w&&m7(i),i.basket){let e=i.basket.parent;i.basket.quaternion.copy(e.quaternion).premultiply(e.parent.quaternion).premultiply(i.chest.quaternion).invert(),i.basket.rotateX(.075*Math.sin(4*_+h))}if(S&&!w&&g.rotateX(.21+.125*Math.sin(_*.9+h)),r.rotation.y=b,v&&e.sceneId===`rope`){let t=e.elapsed,n=G.smoothstep(t,1.08,1.54)-.84*G.smoothstep(t,1.73,2.95),a=.014*Math.sin(13*t)+.033*Math.sin(3*t),o=new q(1,0,0);m[0].arm.quaternion.premultiply(new ma().setFromAxisAngle(o,-.5+.72*n+a)),m[1].arm.quaternion.premultiply(new ma().setFromAxisAngle(o,-1.54-.168*n+a)),g.rotateX(-.52+.22*n),s.set(.02761,.17586,-.0097),i.fore.localToWorld(s),r.position.x+=t5-s.x,r.position.y+=e.y+.26-s.y,r.position.z+=n5-70-s.z}let k=Math.atan2(T,E)-b,A=Math.atan2(Math.sin(k),Math.cos(k)),j=(1-G.smoothstep(D,2.1,5.6))*(1-G.smoothstep(Math.abs(A),1.2,2.3));if(i.look+=.116*((e.y<2||y?G.clamp(A,-.84,.84)*j:0)-i.look),g.rotation.y+=i.look,i.apple?.(e),i.perform){let t=i.mark===e.partner,n=i.perform(t?e:{clock:_+h});if(t){let t=e.elapsed;if(g.rotateX(.166*n.dip+.047*n.open+.024*Math.sin(t*3.1)),g.rotateZ(-.056*n.brow+.025*Math.sin(t*1.8)),e.sceneId!==`rope`){let e=.5+.5*Math.sin(t*3.2);i.fore.rotation.x-=.33+.36*e,i.chest.rotateY(.064*Math.sin(t*1.81))}}}}c.instanceMatrix.needsUpdate=!0}}var b7=Math.PI,x7=[`mossy_cobblestone`,`marble_mosaic_tiles`,`monastery_stone_floor`,`old_sandstone_02`,`damask`,`gilt`];async function S7(e,t,n,r){let i=new T_,a=new ds,o=vx(a);e.add(a);let[s,c,l,u]=await Promise.all([t.loadAsync(r?`./carvings-small.glb`:`./carvings.glb`),t.loadAsync(`./distant.glb`),y7(a,t,r),t.loadAsync(`./horloge.glb`),...x7.flatMap(e=>[e,e+`-n`]).concat(`orchard`,`bark`).map(async e=>{let t=n[e]=await i.loadAsync(`./`+e+`.webp`);t.wrapS=t.wrapT=dt,e.endsWith(`-n`)||(t.colorSpace=ui),t.anisotropy=r?2:6})]),d=(e,t)=>Math.floor(e/10)*100+Math.floor(t/10),f=new Map,p=[...n.fittings],m={},h=new Map,g=new us,_=e=>new vu({color:e});for(let e of[...x7,`wood`,`stone`,`plaster`,`slate`])m[e]=new Q({map:n[e],normalMap:n[e+`-n`],roughness:e===`mossy_cobblestone`?.53:.76});u5(m.plaster,n),n.wet(m.slate,!0);let v=f5({maps:n,instance:D,compact:r});m.gold=_(0xffcc79),m.dark=new Q({roughness:.7});let y=new Q({vertexColors:!0,map:n.old_sandstone_02,color:new Y().setScalar(2.45),roughness:.69,side:2,normalMap:n[`old_sandstone_02-n`],normalScale:new K(.45,.45)});s.scene.updateMatrixWorld(!0),c.scene.updateMatrixWorld(!0);let x={},S=new cp;new Ch(1,0);let C=1913,w=()=>(C=Math.imul(C,1664525)+0x3c6ef35f>>>0)/4294967296,E=l5(j);function D(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0xffffff,f=null,p=0){g.rotation.set(p,l,u,`YXZ`),g.position.set(r,i,a),g.scale.set(o,s,c),g.updateMatrix(),h.has(e)||h.set(e,{geometry:t,mat:n,list:[]});let m=g.matrix.clone();f&&m.multiply(f),E.register(e,t,m);let _=/^(FanlightFar|Casement|Oakdoor|SwallowPortal|QuillPortal|Gallery|InnOriel|ArchiveLancets|ArchiveFrontispiece)$/.test(e.replace(`distant:`,``));h.get(e).list.push({m,tint:d,x:r,z:a,nx:_?Math.sin(l):0,nz:_?Math.cos(l):0})}function O(e,t,n,r,i=0,a=1,o=0xffffff){let l=s.scene.getObjectByName(e),u=c.scene.getObjectByName(e);D(`distant:`+e,u.geometry,y,t,n,r,a,a,a,i,0,o,u.matrixWorld),D(e,l.geometry,y,t,n,r,a,a,a,i,0,o,l.matrixWorld)}function A(e,t,n,r,i,a,o,s=0xffffff,c=0,l=0,u=0){let d=e;if(![`gold`,`dark`].includes(e)){let t=e===`mossy_cobblestone`?4.2:e===`marble_mosaic_tiles`?4:2.8;if(d+=[i,a,o].map(e=>Math.max(1,Math.round(e/t))).join(`:`),!x[d]){let e=(x[d]=S.clone()).attributes.uv;for(let n=0;n<24;n++){let r=n<8?o:i,s=n>=8&&n<16?o:a;e.setXY(n,e.getX(n)*Math.max(.4,r/t),e.getY(n)*Math.max(.4,s/t))}}}D(d,x[d]||S,m[e],t,n,r,i,a,o,c,l,s,null,u)}function j(e,t,n,r,i=7,a=.29){let o=[e,t,n*.5+a,r*.5+a,i];for(let n=Math.floor((e-o[2])/10);n<=Math.floor((e+o[2])/10);n++)for(let e=Math.floor((t-o[3])/10);e<=Math.floor((t+o[3])/10);e++){let t=n*100+e;f.has(t)||f.set(t,[]),f.get(t).push(o)}}function M(e,t,n=0,r=0){if(Math.abs(e)>137||t<-75||t>146)return!0;for(let[i,a,o,s,c]of f.get(d(e,t))||[])if(Math.abs(e-i)<o-r&&Math.abs(t-a)<s-r&&n<c)return!0;return!1}let N=`old_sandstone_02`,P=6700585,te=0xd2c3ad,re=0xdb9a42,ie=gx(D,r);o5(a,n),s5(A,O);for(let e of[-10.8,10.8])A(`monastery_stone_floor`,e,.006,60,2.4,.03,67,9864567);let ae=fx({instance:D,maps:n,compact:r});for(let e of[57,72,87])for(let t=-14;t<=14;t++){let n=t*.88,r=5.5+n*n*.012;if(A(`dark`,n,r,e,.91,.032,.032,5649189,0,n*.024),Math.abs(t)<3||t%2)continue;let i=[9843498,2379873,9921826][(t+16)%3],a=.82+w()*.45;ae.flag(n,r,e,n*.024,a,i)}let I=b5(a),se=ix(D,n,r),ce=C5({instance:D,box:A,materials:m,maps:n,compact:r});function le(e,t,n){let r=[0xb7553a,1995645,0xda882c,9838904][n%4];j(e,t,4.42,2.17,2.9),p.push({x:e,z:t,w:2.33,d:1.39,top:(e,n)=>3.27-Math.abs(n-t)*.44});for(let n of[-1,1])for(let r of[-1,1])A(`wood`,e+n*2.08,1.28,t+r*.91,.105,2.56,.105,P),A(`gilt`,e+n*2.08,2.465,t+r*.91,.145,.13,.16,re);for(let n of[-1,1])A(`wood`,e,2.49,t+n*.94,4.33,.105,.1,P);ce.furnish(e,t,n,r),ae.counter(e,t,n,r),A(`wood`,e,.44,t,4.07,.88,1.86,9922902);for(let n of[-1,1]){for(let r=-2;r<=2;r++)A(`wood`,e+r*.95,.43,t+n*.94,.078,.86,.075,7620653);for(let r of[.14,.71])A(`wood`,e,r,t+n*.97,4.09,.092,.063,0x995739)}I.add(e-1.69,2.08,t+1.09,2.47),O(`ArcadeLamp`,e-1.69,2.38,t+1.09),A(`gold`,e-1.69,2.08,t+1.09,.13,.19,.13,0xffd18e),A(`damask`,e,.895,t,4.2,.07,2.04,r);for(let e=0;e<276;e++)w();O(`Cask`,e+2.55,0,t+.75,0,.81),O(`Planter`,e-2.42,0,t+1.15),se(e,t,n),j(e-2.42,t+1.15,.54,.48,.65,.14),j(e+2.55,t+.75,.55,.55,.74,.15),n===0&&O(`SwallowSign`,e,2.36,t+1.47,0,.82)}for(let e=0;e<4;e++)le(-5,60+e*8,e),le(5,60+e*8,e+1);for(let e of[-23,23])for(let t of[65,74,83])le(e,t,Math.round(t/4));let ue=[0xf1c39f,0xc4d1c5,0xd18d78,0xc7b298,0xe7dcb2,0x9ca9b3],de=a8(.055,8.35),fe=o8();function pe(e,t,r=0,i=!1){let a=Math.abs(Math.round(e*2.71+t*1.87))%7,o=w(),s=i?7.3:e===-16.85&&t===61.1?9.5:Math.abs(e)===49&&t>36?[9.5,6.4,12.58,9.5,6.4,9.5][Math.round((t-8)/9.15)-4]:o>.52?9.5:6.4,c=o>.5?4993061:6305831,l=ue[Math.floor(w()*6)],u=Math.cos(r),d=Math.sin(r);p.push({x:e,z:t,w:4.39,d:4.39,top:(n,r)=>s+3.46-Math.abs((n-e)*u-(r-t)*d)*.776,facade:{w:Math.abs(u)>.5?4.175:3.9,d:Math.abs(u)>.5?3.9:4.175},interior:i});let f=(n,r)=>[e+u*n+d*r,t-d*n+u*r];function h(e,t,n,i,a,o,s,c=0xffffff,l=0){let[u,d]=f(t,i);A(e,u,n,d,a,o,s,c,r,l),e===`wood`&&(Math.abs(i)>3.8||Math.abs(t)>4)&&E.register(`Timber`,S,g.matrix)}function _(e,t,n,i,a=1){let[o,s]=f(t,i);O(e,o,n,s,r,a)}if(v({at:f,yaw:r,v:o,h:s}),!i)h(`plaster`,0,s*.5,0,8.35,s,7.8,l),j(e,t,Math.abs(u)>.5?8.35:7.8,Math.abs(u)>.5?7.8:8.35,s),_(o>.55?`Oakdoor`:`QuillPortal`,0,.025,3.98,1.18);else{h(`plaster`,0,(s+3.45)/2,0,8.34,s-3.45,7.8,l),h(N,0,1.72,-3.78,8.35,3.46,.27),j(e,t-3.78,8.35,.27),h(`wood`,0,.038,0,8.3,.07,7.8),h(`wood`,0,3.5,0,8.2,.16,7.84,P);for(let n of[-1,1])h(`plaster`,4*n,1.73,0,.35,3.46,7.84,te),j(e+4*n,t,.35,7.84),h(`plaster`,2.76*n,1.73,3.76,2.85,3.46,.3,l),j(e+2.76*n,t+3.76,2.85,.3),_(`VigilSconce`,n*1.62,1.55,-3.55);_(`ArcadeArch`,0,0,4),h(`wood`,0,.45,-1.47,3.62,.88,1.12,P),j(e,t-1.47,3.62,1.12,1),e===-17?(bx({x:e,z:t,box:A,lamps:I,solid:j,detail:O}),_(`ArchiveLedger`,0,.91,-1.44),_(`ArchiveInkstand`,1,.9,-1.4),_(`FeastChair`,-1.42,.04,-2.62)):_x({x:e,z:t,box:A,lamps:I,solid:j,detail:O}),_(`SwallowSign`,1.73,2.64,4.16,.65)}for(let e of[-1,1]){for(let t=0;t<s-1;t+=3.1){for(let n of[-1,1]){let[i,a]=f(e*4.2,n*1.98);O(`FanlightFar`,i,t+.83,a,r+e*b7/2,.87)}h(`wood`,e*4.19,t,-.03,.22,.21,7.87,c),h(`wood`,e*4.19,t+1.53,0,.2,3.12,.17,c),e===1&&h(`wood`,0,t,-3.94,8.35,.2,.17,c);let[n,i]=f(e*2.4,-3.97);O(`FanlightFar`,n,t+.84,i,r+b7)}h(`wood`,e*2.03,1.56,3.92,.17,3.15,.22,c),_(`Casement`,e*2.79,.9,3.96,.79),h(`wood`,e*4.06,s/2,3.92,.22,s,.26,c),h(`wood`,e*2.05,s+1.55,3.92,5.51,.27,.25,c,-e*.66),h(`slate`,e*2.25,s+1.65,0,5.87,.22,8.75,[7440539,0xb47c6d,9340546,6255494][Math.floor(o*4)],-e*.66),h(`wood`,e*2.26,s+1.63,4.41,5.98,.25,.24,c,-e*.66)}for(let e=3;e<s-2;e+=3.1){h(`wood`,0,e,4,8.65,.27,.44,c);for(let t=-2;t<=2;t++)h(`wood`,t*1.94,e+1.55,3.94,.155,3.15,.22,c);for(let t of[-1,1])h(`wood`,t*2.9,e+1.59,3.97,.145,3.56,.16,c,t*.55),_(`Casement`,t,e+.54,4,.86);e===3&&o>=.46&&_(`Gallery`,0,3.26,4.11,1.11)}D(`plasterGable`,de,m.plaster,e,s+1.62,t,8.35,3.32,7.8,r,0,l);for(let e=-8;e<=8;e++){let[t,n]=f(0,e*.52);D(`goods_tile`,fe,m.stone,t,s+3.41,n,1.45,.535,1.1,r,0,9726030)}h(`wood`,0,s+3.31,0,.25,.23,8.91,c);for(let e of[-1,1]){h(`wood`,e*2.08,s+1.55,-3.96,5.48,.22,.21,c,-e*.66);for(let t of[-1,1])h(`wood`,e*1.43,s+1.05,t*3.97,.18,2.08,.18,c),h(`wood`,e*2.31,s+.67,t*3.98,.14,2.04,.17,c,e*.88)}if(h(`wood`,0,s,-3.94,8.64,.32,.28,c),h(`wood`,0,s,4,8.6,.33,.32,c),h(`wood`,0,s+1.52,4,.19,3.4,.22,c),_(`Casement`,0,s+.51,4,.7),o<.46&&_(`InnOriel`,0,3.83,4.02,.65),a===1||a===4)for(let e of[-1,1])for(let t=0;t<5;t++){let n=(t+.5)*.849*e,r=s+3.68-t*.66;h(N,n,r-.61,4.14,.86,1.18,.32,a===1?0xae7559:0xeacdac),h(N,n,r,4.14,.926,.115,.42,0xf5ddb7)}else if(a===3||a===6){for(let e of[-1,1])h(`wood`,e*1.63,s+.96,4.035,.13,1.74,.19,c),h(`wood`,e*2.75,s+.5,4.044,.12,1.32,.19,c,e*1.08),_(`FanlightFar`,e*1.15,s+.27,4.02,.52);h(`wood`,0,s+1.94,4.04,3.26,.14,.21,c)}let y=[.18,.36,.91,.14,.48,.21,.64][a],b=s+3.28+y;h(`stone`,2.53,s+1,1.3,.69,4.11,.7,0x997861),h(`wood`,2.53,s+3.14,1.3,.91,.23,.91,c);for(let e of[-1,1])h(`stone`,2.53+e*.191,s+3.21+y/2,1.3,.29,y,.4,0xad7153),h(`stone`,2.53+e*.191,b-.05,1.3,.356,.124,.461,0x99624a),h(`dark`,2.53+e*.191,b+.014,1.3,.242,.014,.286,2498602);_(`Streetlamp`,-3.85,0,4.45);for(let e of[-1,1])for(let t=0;t<8;t++){let[n,r]=f(e*(1.72+t*.328),4.09+.042*Math.sin(t*2.35));ie.scatter(n,r,.004,.52+.29*Math.sin(t+o*5),t===4&&o>.51)}if(o>.46){let[e,t]=f(2.53,1.3);n.stacks.push([e,b,t])}let[x,C]=f(-3.85,4.45);I.add(x,2.41,C,1.67)}for(let e of[-1,1]){for(let t=0;t<10;t++)t!==3&&t!==7&&pe(e*49,8+t*9.15,-e*b7/2);for(let t=0;t<4;t++)pe(e*16.85,61.1+t*9.16,-e*b7/2);for(let t=0;t<3;t++)pe(e*(16.9+9.18*t),10,0,t===2);for(let t=1;t<4;t++)pe(e*(4.62+t*9.18),98,b7)}pe(-17,45,0,!0),pe(17,45,0,!0);for(let e of[-1,1])pe(e*17,23,-e*b7/2);let me=p5(a,n,r),ge=v5({instance:D,maps:n,compact:r});function _e(e,t,n){A(`monastery_stone_floor`,e,.01,t,20,.035,19,0xc7b9a2),A(`marble_mosaic_tiles`,e,.04,t,9,.03,9),O(n?`Wellhead`:`Basin`,e,.068,t,0,n?1:1.04),j(e,t,n?2:4.7,n?2:4.7,3),n&&O(`WellPail`,e,.58,t+1.38);for(let r of[-1,1]){for(let n=-3;n<=3;n++)O(`ArcadeColumn`,e+n*2.64,.04,t+r*9),j(e+n*2.64,t+r*9,.4,.4,4),n<3&&O(`ArcadeArch`,e+n*2.64+1.32,.04,t+r*9);A(N,e,3.63,t+r*9,17,.74,.72,te),p.push({x:e,z:t+r*9,w:8.5,d:.5,top:()=>4,interior:!0});for(let n=-2;n<=2;n++)O(`Parapet`,e+n*3.14,3.99,t+r*9);for(let i of[-1,1]){O(`Planter`,e+i*6,.05,t+r*6,0,1.75),O(`Streetlamp`,e+i*7.7,.08,t+r*7),I.add(e+i*7.7,2.58,t+r*7,1.5);let a=e+i*6,o=t+r*6;if(ge.plant(a,o,.47,n?1.28:1.04,r*i===1?0xffc66c:0xb8db87),j(a,o,.75,.75,2),ie.patch(a,o,1.4,.031),n)for(let e=0;e<10;e++)w()}}}_e(-34,27,!1),_e(34,44,!0),lt({box:A,detail:O,lamps:I});let ve=x5({maps:n,box:A,instance:D,detail:O,lamps:I,compact:r}),ye=new lp(2.89,64);C8({box:A,detail:O,instance:D,materials:m,disc:ye,stained:ve,lamps:I});for(let e of[-1,1]){let t=20+e*12,n=e>0?0:b7;A(N,0,9.1,t,18,8.1,.64,te),e===1&&A(N,0,13.09,20,18,.55,24,te);for(let n=0;n<2;n++){let r=n===0?e:-e;D(`rose`,ye,ve,0,9.15,t+r*.34,1,1,1,r===1?0:b7),O(`VigilFiligree`,0,9.15,t+r*.39,r===1?0:b7)}O(`VigilSoundArch`,0,3.2,t+e*.34,n),O(`VigilSoundArch`,0,3.2,t-e*.43,n+b7);for(let r of[-1,1]){for(let n of[3.2,5.32,12.68,13.2])A(N,r*5.92,n,t+e*.48,6.45,.22,.46);for(let i of[3.5,8.46]){A(N,r*i,6.49,t+e*.46,.74,13.12,.91,0xceb894);for(let n of[.34,3.6,5.28,11.44,12.94])A(N,r*i,n,t+e*.46,1.05,.34,1.15);O(`VigilPinnacle`,r*i,13.1,t+e*.54,n,1.12)}for(let n of[1,6.15]){A(`dark`,r*5.9,n+1.53,t+e*.377,1.71,3.38,.09,1319474);for(let i of[-1,0,1])A(`gold`,r*5.9+i*.47,n+1.52,t+e*.444,.32,2.77-Math.abs(i)*.78,.045,0xca8960)}A(N,r*5.81,2.59,t,6.42,5.2,.72,te),j(r*5.81,t,6.42,.72,13),O(`VigilPier`,r*2.84,.01,t+e*.34,n,.63),O(`VigilChantry`,r*5.9,.28,t+e*.53,n,.61),O(`VigilChantry`,r*5.9,5.65,t+e*.53,n,.66),O(`VigilPinnacle`,r*3.03,12.95,t,0,1.14)}A(N,e*8.74,6.5,20,.61,13,24,te),j(e*8.74,20,.61,24,13.45);for(let t=0;t<=4;t++){let n=8+t*6;if(A(N,e*9.18,7,n,.96,14,.91,0x9f8464),O(`VigilPinnacle`,e*9.18,14,n),O(`VigilPier`,e*6.05,0,n,0,.88),j(e*6.05,n,1,1,7),O(`VigilSconce`,e*5.46,1.9,n,-e*b7/2),e===1&&O(`VigilVault`,0,4.85,n,0,.655),t!==4)for(let t of[-1,1])O(`VigilChantry`,e*(8.74+t*.43),2.52,n+3,t*e*b7/2,.72),D(`smallrose`,ye,ve,e*(8.74+t*.39),9.42,n+3,.62,.62,.62,t*e*b7/2),O(`VigilFiligree`,e*(8.74+t*.42),9.42,n+3,t*e*b7/2,.62)}for(let t=17;t<28;t+=2){A(`wood`,e*3.55,.47,t,3.6,.15,.65,P),A(`wood`,e*3.55,.69,t+.28,3.6,.82,.1,P);for(let n of[-1,1])A(`wood`,e*3.55+n*1.57,.28,t,.17,.57,.6,P);j(e*3.55,t,3.6,.7,.98)}let r=e*7.1;A(N,r,16.75,30,4.03,7.25,4.56,0xbe9d79),O(`Spire`,r,25.6,30,0,.92);for(let e of[-1,1]){O(`VigilChantry`,r,14,30+e*2.37,e>0?0:b7,.53),O(`VigilChantry`,r+e*2.1,14,30,e*b7/2,.53);for(let t of[-1,1])O(`VigilPinnacle`,r+e*1.94,20.23,30+2.06*t)}for(let e of[13,14,19.5,20.36])A(N,r,e,30,4.74,.35,4.99);p.push({x:r,z:30,w:2.05,d:2.25,top:()=>20.5,base:13})}p.push({x:0,z:20,w:9.25,d:12.33,top:()=>13.37,nave:!0,interior:!0});for(let e of[8,32])for(let t=-4;t<=4;t++)O(`VigilParapet`,t*.75,13.35,e);A(`wood`,0,.53,11.67,2.6,.99,1.14,P),j(0,11.67,2.6,1.14,1.1),O(`ArchiveLedger`,0,1.05,11.67);for(let e of[-1,1])A(`gold`,e*.96,1.81,11.67,.041,.14,.041);for(let e of[-1,1])O(`Rushlight`,e*.96,1.05,11.67);for(let e of[-30,-10,10,30])for(let t=0;t<32;t++)A(`wood`,e,-.06,-24.19-t*.375,3.42,.14,.367,9592119);for(let e of F){if(e.beam)continue;let{x:t,z:n,h:r,pitch:i}=e,a=r-i*(ee-.55);j(t,n,7.66,7.66,a);for(let o of[-1,1]){(t!==0||n!==0||o<0)&&O(`Oakdoor`,t,0,n+o*3.96,o>0?0:b7,1.14);for(let e=0;e<a-2;e+=2.95){A(`wood`,t+o*3.84,e+.15,n,.2,.23,7.97,P);for(let r of[-1,1])O(`FanlightFar`,t+o*3.91,e+.77,n+r*2,o*b7/2),e<a-4.9&&O(`FanlightFar`,t+r*2.55,e+.79,n+o*3.94,o>0?0:b7),A(`wood`,t+o*3.86,e+1.49,n+r*3.51,.19,2.98,.2,P)}if(!i)for(let e of[-1,1])O(`VigilPinnacle`,t+o*3.66,r,n+e*3.66,0,.51);(e.i+e.j)%3==0&&O(`Gallery`,t+o*3.9,a-3,n,o*b7/2)}}let be=k.z;for(let e of[-1,1]){A(`wood`,e*.39,6,be,.118,12,.122,9851953),A(`wood`,e*1.04,5.6,4.18,.18,11.2,.27,P);for(let t of[.31,2.88,5.74,8.6,11.46])A(`wood`,e*.77,t,4.13,.91,.16,.53,P),A(`gilt`,e*.39,t,be,.135,.21,.139,re),A(`dark`,e*1.03,t,4.31,.11,.09,.18,6112555);for(let t of[1.73,5.59,9.45])O(`VigilSconce`,e*1.08,t,4.45,0,.81),I.add(e*1.08,t+.76,4.57,1.63)}for(let e=1;e<=41;e++)A(e%7?`wood`:`gilt`,0,e*.286,be,.78,.073,.12,0xd99047);A(`wood`,0,11.925,4.16,1.36,.15,.57,9194797),j(0,4.21,2.22,.47,12,.2);function xe(e,t,n){let r=n===1?10:14,i=[0xccaf86,0xb07d62,0xdecfab][n],a=n===0?18:22;A(N,e,r*.5,t,a,r,14,i),j(e,t,a,14,r),A(`slate`,e,r,t,a+.5,.25,14.4,9012873),p.push({x:e,z:t,w:a/2+.24,d:7.15,facade:{w:a/2,d:7},top:()=>r+.12});for(let o of[-1,1]){for(let s of[-1,1]){let c=e+o*(a/2-1.42),l=t+s*5.44;A(N,c,r+.91,l,3.32,1.98,3.31,i),O(n===0?`Spire`:`Steeple`,c,r+(n===0?6.28:1.9),l,0,n===0?.73:.51);for(let n=0;n<r-1;n+=3.21)O(`Casement`,e+o*(a/2+.13),n+.86,t+s*3,o*b7/2,1.28)}for(let n of[0,4.27,r-.79,r-.15])A(N,e,n,t+o*7.1,a+.7,.33,.77),A(N,e+o*a*.5,n,t,.77,.33,14.47);let s=t+o*7.17,c=o===1?0:b7;O(n===0?`SwallowPortal`:`Oakdoor`,e,.04,s,c,1.75);for(let t=-3;t<=3;t++){let i=e+t*2.64;if(t&&O(`FanlightFar`,i,1.06,s,c,1.23),O(`ArchiveColumn`,i-1.32,.08,s+o*.29,c),O(`ArcadeArch`,i,.97,s+o*.33,c),e===62&&o===1&&t>=-2&&t<=0||O(`Parapet`,i,r+.13,s,c,.82),n!==0)for(let e=5;e<r-2;e+=3.76)O(`Casement`,i,e,s,c,1.29),n===2&&O(`Gallery`,i,e,s,c,.61)}O(`ArchiveColumn`,e+9.24,.08,s+o*.29,c),n===0&&(O(`ArchiveLancets`,e,0,s+o*.48,c,.93),O(`ArchiveFrontispiece`,e,.13,s+o*.61,c,.91),D(`abbeyglass`,ye,ve,e,9.03,s+o*.14,.96,.96,.96,c))}n===1&&O(`MillWheel`,e,6.5,t+7.82,.02,1.17)}for(let e of[-1,1]){for(let t of[51,91,123]){A(`wood`,e*t,-.23,-30,4.25,.48,12.12,8606004);for(let n of[-1,1]){for(let r=-2;r<=2;r++)A(`wood`,e*t+n*2.01,.36,-30+r*2.85,.21,1.23,.21,P);A(`wood`,e*t+n*2.01,.92,-30,.17,.12,12,P)}}for(let t=0;t<18;t++)t!==4&&pe(e*140,-70+t*9.39,-e*b7/2);for(let t=0;t<14;t++)t>3&&![5,9,12].includes(t)&&pe(e*(5+t*9.42),98,b7),t>1&&pe(e*(5+t*9.42),-78);for(let t of[45,62,81,101,119])for(let n of[-65,-55,-45,-16,-6,9,19,45,55,78,88])t===45&&n>0||t>81&&n>0&&n<56||t===62&&n<-40||t===101&&n<-40||pe(t*e,n,(t%3==0?-1:1)*e*b7/2);xe(e*103,20,e<0?0:2),xe(e*105,-54,e<0?2:1),xe(e*62,-53,+(e<0)),_e(e*105,47,e===1);for(let t=0;t<5;t++)le(e*(62+t*13),66,t+1);for(let t=0;t<4;t++)t!==2&&le(e*(70+t*15),32,t+1);for(let t of[-14,3,18,44,59,80])for(let n of[54,89,127])O(`Streetlamp`,e*n,0,t),O(`Planter`,e*n,0,t+1,0,1.25)}for(let e of[-1,1]){for(let t=0;t<7;t++){let n=e*(93.54+t*4.4),r=58.8+1.25*Math.sin(t*2.1);M(n,r)||(ge.plant(n,r,0,1.26+.2*Math.sin(t*5+e),t%3?0xcbd78f:0xf9bd69),j(n,r,.49,.49,2.1),ie.patch(n,r,1.65))}for(let t=0;t<9;t++){let n=e*(91+Math.sin(t*2.1)),r=4+t*5.7;!M(n,r)&&Math.abs(r-32)>3&&(ge.plant(n,r,.02,1.14+.27*Math.cos(t*1.5),0xd6e997),j(n,r,.45,.45,2),ie.patch(n,r,1.21))}for(let t=0;t<6;t++)ie.patch(e*7.28,56+t*6.28,.78)}p.push({x:it.x,z:-45.48,w:1.04,d:.91,base:13.9,top:()=>it.y}),s8({box:A,detail:O,instance:D,materials:m,disc:ye,stained:ve,tops:p,lamps:I});let L=i8({root:a,box:A,maps:n,compact:r}),Ce=v8({root:a,maps:n,compact:r,box:A,lamps:I,detail:O,instance:D,materials:m}),we=h5({root:a,maps:n,kit:s,carved:y,instance:D,detail:O,box:A,solid:j,lamps:I,trees:ge,compact:r,loader:t});yx({box:A,detail:O,tops:p,solid:j,house:pe,lamps:I,trees:ge,stall:le});for(let[e,t]of[[-2.52,28.86],[8.25,126]])A(`wood`,e,.46,t,.76,.93,.68,P),A(`gilt`,e,.914,t,.81,.053,.73,re),j(e,t,.76,.68,1);let R=new g1(0xff9c53,21,6);a.add(R);let Te=[];for(let e of[-1,1]){let e=new g1(0xff9a47,6.3,4.8);a.add(e),Te.push(e)}let z=hb(),B=z.position,Ee=new Y,et=px(D,n);at({tops:p,box:A,detail:O,solid:j,lamps:I,trees:ge,flowers:ie,hang:et.hang});let tt=nx({root:a,box:A,instance:D,materials:m,detail:O,lamps:I,solid:j,hang:et.hang,tops:p,maps:n}),nt=mx({root:a,box:A,tops:p,detail:O,lamps:I,maps:n}),rt=function(e){let t=e.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 placement; varying vec2 level;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     float reach=distance(cameraPosition.xz,placement.xy);
     level=vec2(smoothstep(placement.z,placement.z+abs(placement.w),reach),placement.w);
     #include <begin_vertex>
   `),e.fragmentShader=`varying vec2 level;
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
     #include <clipping_planes_fragment>
     float threshold=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     if ((threshold<level.x)!=(level.y>0.)) discard;
   `)},t}(y);for(let[e,t]of h){let n=t.mesh=new tf(t.geometry,t.mat,t.list.length);n.frustumCulled=!1,n.receiveShadow=!t.mat.isMeshBasicMaterial&&e!==`finial`,n.castShadow=n.receiveShadow&&t.mat!==y&&e!==`produce`,t.cells=new Map;for(let e of t.list){let n=Math.floor(e.x/24)*100+Math.floor(e.z/24);t.cells.has(n)||t.cells.set(n,{x:Math.floor(e.x/24)*24+12,z:Math.floor(e.z/24)*24+12,items:[]}),t.cells.get(n).items.push(e)}let i=e.startsWith(`distant:`),o=i?e.slice(8):e;if(t.mat===y){let e=o===`FanlightFar`?r?38:51:[`VigilChantry`,`VigilFiligree`].includes(o)?r?36:47:o.startsWith(`Vigil`)||o.startsWith(`Archive`)||o===`Spire`||o===`Steeple`?r?42:62:r?41:54,a=[`Streetlamp`,`Planter`,`Cask`,`Rushlight`,`FeastChair`,`ArchiveInkstand`].includes(o)?79:137,s=r?10:14;t.near=i?e-2:0,t.range=i?a:e+s+2,t.start=e,t.width=i?s:-s,n.material=rt,t.placement=new bd(new Float32Array(t.list.length*4),4),t.placement.setUsage(gi),n.geometry.setAttribute(`placement`,t.placement)}else t.range=153,(e.startsWith(`monastery`)||e.startsWith(`mossy`))&&(t.range=230),e.startsWith(`quay_`)&&(t.range=82),e.startsWith(`trim_`)&&(t.range=e===`trim_leaf`||e===`trim_flowers`?r?44:57:e===`trim_frame`?100:r?73:94,n.castShadow=!1),(e.startsWith(`goods_`)||e===`produce`)&&(t.range=e===`goods_tile`?113:r?40:54,n.castShadow=!1),e.startsWith(`grove_`)&&(t.range=r?75:99),(e===`grass`||e===`poppies`)&&(t.range=r?33:47,n.castShadow=!1),e===`canopy`&&(t.range=112);a.add(n)}let ot=i5(a,u,n),st=lx(a,r),ct=I.build(),ut=C6(a);return{...he(p,M,E.section),cameraWall:(e,t,n)=>T(e,t,n)||oe(e,t,n)||b(e,t,n)||ne(e,t,n)||n<3.32&&M(e,t,n,.25),update:function(e,t){let n=tt(t);ut(t),et.update(t.clock),nt(t),o(t),ot(t),me(t),we(t),Ce(t),L(t),ie.update(t.clock),ge.update(t.clock),ct(t.clock),st(t),l(t,M),ae.update(t.clock),ce.animate(t.clock);let r=t.y>3&&t.y<9&&Math.abs(t.x)<8.6&&t.z>8&&t.z<32;R.position.set(t.x+1,t.y+2.12,t.z+1);let i=(Math.abs(Math.abs(t.x)-17)<6&&Math.abs(t.z-45)<6||Math.abs(Math.abs(t.x)-35.26)<5&&Math.abs(t.z-10)<6)&&t.y<3;for(let[e,a]of Te.entries()){let o=2*e-1,s=t.z<32;if(Math.abs(t.x-62)<12&&Math.abs(t.z+30)<10){a.position.set(62+o*4.68,3.98,-27.67),a.intensity=(1-G.smoothstep(Math.hypot(t.x-62,t.z+30),7,10))*32;continue}if(t.y>9&&Math.abs(t.z+20)<5&&Math.abs(t.x)<5){a.position.set(.9,14.88,-20.56),a.intensity=e?0:(1-G.smoothstep(Math.hypot(t.x,t.z+20),3,5))*(6.4+.22*Math.sin(13*t.clock));continue}if(Math.abs(t.x)<4&&Math.abs(t.z+5)<9&&t.y>9){a.position.set(o*1.95,10.48,-5.24),a.intensity=(1-G.smoothstep(Math.abs(t.z+5),5,9))*10;continue}if(Math.abs(t.x)<3&&t.z>3.9&&t.z<7){let n=2.49+3.86*Math.max(0,Math.min(2,Math.floor((t.y-1.42)/3.86)+e));a.position.set(o*1.08,n,4.93),a.intensity=8.5+.35*Math.sin(13*t.clock);continue}if(t.x<-8.8&&t.x>-12.5&&t.z>6&&t.z<36&&t.y>3){if(e===0&&t.z<13)a.position.set(Se[0]+.68,Se[1]+.23,Se[2]+.16),a.intensity=2.3+n*4.3;else{let n=Math.max(8,Math.min(32,8+6*(Math.floor((t.z-8)/6)+e)));a.position.set(-11.1,9.07,n),a.intensity=8.2+.49*Math.sin(t.clock*11+e)}continue}if(i){a.position.set(Math.sign(t.x)*(t.z<20?35.26:17)+o*1.53,1.56,t.z<20?9.12:43.74),a.intensity=8.3+.58*Math.sin(t.clock*11+e);continue}if(r){let n=[13,17,23,27].reduce((e,n)=>Math.abs(e-t.z)<Math.abs(n-t.z)?e:n);a.position.set(o*4.92,5.75,n),a.intensity=8.8+.65*Math.sin(t.clock*11+e);continue}let c=s?11.67:Math.round((t.z-61)/8)*8+61;a.position.set(s?o*.96:o*5-1.69,1.92,c),a.intensity=t.y>5||Math.abs(t.x)>14||!s&&(c<61||c>85)?0:7.8+.49*Math.sin(t.clock*11+e)}if(R.intensity=r?15:t.y>4?1:Math.abs(t.x)<9&&t.z>7&&t.z<33?19:5,t.sceneId&&(R.position.copy(e.position),R.position.y+=.39,R.intensity=t.ferry?3.7:t.insert===void 0?2.04:.72),z.changed(e))for(let{mesh:e,cells:t,range:n,near:r=0,placement:i,start:a,width:o}of h.values()){let s=0;for(let c of t.values())if(!((c.x-B.x)**2+(c.z-B.z)**2>(n+17)**2))for(let{m:t,tint:l,x:u,z:d,nx:f,nz:p}of c.items){let c=(u-B.x)**2+(d-B.z)**2;c>2025&&(B.x-u)*f+(B.z-d)*p<-4||c>n**2||c<r**2||!z.includes(e,t,c)||(i?.setXYZW(s,u,d,a,o),e.setMatrixAt(s,t),e.setColorAt(s++,Ee.setHex(l)))}i&&s&&(i.needsUpdate=!0),e.visible=!!s,e.count=s,e.instanceMatrix.needsUpdate=!0,s&&(e.instanceColor.needsUpdate=!0)}}}}var C7=class extends y_{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new r9(e)}),this.register(function(e){return new i9(e)}),this.register(function(e){return new a9(e)}),this.register(function(e){return new m9(e)}),this.register(function(e){return new h9(e)}),this.register(function(e){return new g9(e)}),this.register(function(e){return new s9(e)}),this.register(function(e){return new c9(e)}),this.register(function(e){return new l9(e)}),this.register(function(e){return new u9(e)}),this.register(function(e){return new n9(e)}),this.register(function(e){return new d9(e)}),this.register(function(e){return new o9(e)}),this.register(function(e){return new p9(e)}),this.register(function(e){return new f9(e)}),this.register(function(e){return new e9(e)}),this.register(function(e){return new _9(e,E7.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new _9(e,E7.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new v9(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=b1.extractUrlBase(e);a=b1.resolveURL(t,this.path)}else a=b1.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new S_(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===y9){try{a[E7.KHR_BINARY_GLTF]=new S9(e)}catch(e){r&&r(e);return}i=JSON.parse(a[E7.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new xS(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case E7.KHR_MATERIALS_UNLIT:a[t]=new t9;break;case E7.KHR_DRACO_MESH_COMPRESSION:a[t]=new C9(i,this.dracoLoader);break;case E7.KHR_TEXTURE_TRANSFORM:a[t]=new w9;break;case E7.KHR_MESH_QUANTIZATION:a[t]=new T9;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function w7(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function T7(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var E7={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},e9=class{constructor(e){this.parser=e,this.name=E7.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],di);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new y1(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new g1(s),o.distance=c;break;case`spot`:o=new m1(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),pS(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},t9=class{constructor(){this.name=E7.KHR_MATERIALS_UNLIT}getMaterialType(){return vu}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],di),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ui))}return Promise.all(r)}},n9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},r9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},i9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},a9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_DISPERSION}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},o9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},s9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_SHEEN}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],di)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ui)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},c9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},l9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_VOLUME}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],di),Promise.all(r)}},u9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_IOR}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},d9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_SPECULAR}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],di),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ui)),Promise.all(r)}},f9=class{constructor(e){this.parser=e,this.name=E7.EXT_MATERIALS_BUMP}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},p9=class{constructor(e){this.parser=e,this.name=E7.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return T7(this.parser,e,this.name)===null?null:mg}extendMaterialParams(e,t){let n=T7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},m9=class{constructor(e){this.parser=e,this.name=E7.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},h9=class{constructor(e){this.parser=e,this.name=E7.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},g9=class{constructor(e){this.parser=e,this.name=E7.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},_9=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},v9=class{constructor(e){this.name=E7.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==nS.TRIANGLES&&e.mode!==nS.TRIANGLE_STRIP&&e.mode!==nS.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new q,a=new ma,s=new q(1,1,1),c=new tf(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new bd(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new pl,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new bd(t.array,t.itemSize,t.normalized))}us.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},y9=`glTF`,b9=12,x9={JSON:0x4e4f534a,BIN:5130562},S9=class{constructor(e){this.name=E7.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,b9),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==y9)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-b9,i=new DataView(e,b9),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===x9.JSON){let r=new Uint8Array(e,b9+a,t);this.content=n.decode(r)}else if(r===x9.BIN){let n=b9+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},C9=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=E7.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=sS[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=sS[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=rS[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,di,n)})})}},w9=class{constructor(){this.name=E7.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},T9=class{constructor(){this.name=E7.KHR_MESH_QUANTIZATION}},E9=class extends Sg{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},eS=new ma,tS=class extends E9{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return eS.fromArray(i).normalize().toArray(i),i}},nS={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},rS={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},iS={9728:mt,9729:_t,9984:ht,9985:vt,9986:gt,9987:yt},aS={33071:ft,33648:pt,10497:dt},oS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sS={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},cS={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},lS={CUBICSPLINE:void 0,LINEAR:ti,STEP:ei},uS={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function dS(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Q({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function fS(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function pS(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function mS(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function hS(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function gS(e){let t,n=e.extensions&&e.extensions[E7.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+_S(n.attributes):e.indices+`:`+_S(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+_S(e.targets[n]);return t}function _S(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function vS(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function yS(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var bS=new J,xS=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new w7,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new T_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new S1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new S_(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return fS(i,a,r),pS(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[E7.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(b1.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=oS[r.type],t=rS[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ec(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=oS[r.type],o=rS[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ml(f,u/s),t.cache.add(n,c)),p=new _l(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ec(f,a,d);if(r.sparse!==void 0){let t=oS.SCALAR,n=rS[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ec(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=iS[n.magFilter]||1006,t.minFilter=iS[n.minFilter]||1008,t.wrapS=aS[n.wrapS]||1e3,t.wrapT=aS[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new io(e);t.needsUpdate=!0,n(t)}),t.load(b1.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),pS(e,a),e.userData.mimeType=a.mimeType||yS(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[E7.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[E7.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[E7.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cf,Cl.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new lf,Cl.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Q}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[E7.KHR_MATERIALS_UNLIT]){let e=r[E7.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],di),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ui)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||uS.OPAQUE;if(l===uS.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===uS.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==vu&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==vu&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==vu){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],di)}return i.emissiveTexture!==void 0&&a!==vu&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ui)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),pS(n,i),t.associations.set(n,{materials:e}),i.extensions&&fS(r,n,i),n})}createUniqueName(e){let t=l0.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[E7.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return CS(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=gS(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[E7.KHR_DRACO_MESH_COMPRESSION]?i(o):CS(new pl,o,t),o.mode===nS.TRIANGLE_STRIP?e=e.then(e=>b6(e,1)):o.mode===nS.TRIANGLE_FAN&&(e=e.then(e=>b6(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?dS(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===nS.TRIANGLES||u.mode===nS.TRIANGLE_STRIP||u.mode===nS.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new md(l,f):new Z(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===nS.LINES)d=new xf(l,f);else if(u.mode===nS.LINE_STRIP)d=new _f(l,f);else if(u.mode===nS.LINE_LOOP)d=new Sf(l,f);else if(u.mode===nS.POINTS)d=new tp(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&hS(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),pS(d,i),u.extensions&&fS(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&fS(r,c[0],i),c[0];let l=new ds;i.extensions&&fS(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new f1(G.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _1(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pS(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new J;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new yd(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new p_(i,void 0,l);return pS(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,bS)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new hd:t.length>1?new ds:t.length===1?t[0]:new us)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),pS(o,i),i.extensions&&fS(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ds;n.name&&(i.name=r.createUniqueName(n.name)),pS(i,n),n.extensions&&fS(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(_7(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Cl||e instanceof io)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(cS[i.path]===cS.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),cS[i.path]){case cS.weights:c=c_;break;case cS.rotation:c=u_;break;case cS.translation:case cS.scale:c=f_;break;default:c=n.itemSize===1?c_:f_}let u=r.interpolation===void 0?ti:lS[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+cS[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=vS(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof u_?tS:E9)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function SS(e,t,n){let r=t.attributes,i=new cc;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=vS(rS[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=vS(rS[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new al;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function CS(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=sS[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return xa.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xa.workingColorSpace}" not supported.`),pS(e,t),SS(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:mS(e,t.targets,n)})}var wS=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})();function TS(e){let t=[];function n(e,n,r,i,a){let o=new Y(n),s=[];for(let t=0;t<e.attributes.position.count;t++)s.push(o.r,o.g,o.b);e.setAttribute(`color`,new X(s,3)),t.push((e.index?e.toNonIndexed():e).translate(r,i,a))}let r=0xffc15c;n(new tg(2.6,10,7),r,0,0,0),n(new tg(1.7,9,7),0xfff1af,.86,.06,1.66),n(new ng(4.44,.68,5,21),r,0,-6,0),n(new ng(2.18,.59,5,14).rotateY(1.57),r,0,-11,0),n(new Th(3.43).scale(1,1.87,1),0xbc0d26,0,-18.3,0),n(new up(3.36,3.36,1.01,8),r,0,-18.3,0),n(new tg(1.34,8,6),r,0,-24.3,0);let i=v6(t).scale(.001,.001,.001),a=new Q({roughness:.27,metalness:.39,vertexColors:!0});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
    float gleam=pow(max(0.,dot(normal,normalize(vec3(-.44,.54,.8)))),13.);
    outgoingLight+=diffuseColor.rgb*(.43+1.5*gleam)+vec3(1.,.9,.61)*gleam;
    #include <opaque_fragment>
  `)};let o=new Z(i,a);o.position.set(.073788,1.5394,.00872),e.attach(o);let s=o.quaternion.clone();return(e,t)=>{let n=e.elapsed??e.clock,r=e.turn===void 0?0:Math.sin(10*(n-4.64))*Math.exp(-2.2*Math.abs(n-5.06));o.quaternion.copy(s),o.rotateY(-1.07),o.rotateZ(-.083+.072*Math.sin(6.7*n)+r*.41+.033*t*Math.sin(n*11.3)),o.rotateX(.15+.083*Math.sin(n*5.2))}}var ES=[[[-15,928,99],[-27,921,158],[-55,904,164],[-78,877,147],[-85,832,151],[-78,789,152],[-91,747,114]],[[-24,922,106],[-65,903,152],[-93,873,130],[-131,839,97],[-144,791,96],[-116,755,113],[-122,724,100]],[[-27,926,106],[-50,890,164],[-58,853,165],[-72,828,162],[-67,795,168]],[[18,929,106],[40,901,162],[61,860,155],[91,821,135],[88,792,123],[99,771,107],[88,735,96]],[[13,901,130],[56,916,145],[87,881,124],[104,855,86],[98,815,75],[101,766,94],[89,726,114]],[[14,923,107],[33,903,155],[44,876,158],[56,850,153]],[[-1,911,115],[-22,939,128],[-39,975,92],[-35,987,17],[-49,955,-46],[-70,901,-39]],[[-12,924,106],[-44,957,110],[-80,945,59],[-89,907,-17],[-81,865,-75],[-44,799,-79]],[[9,920,98],[22,950,125],[48,967,56],[64,943,-53],[36,849,-99]],[[15,915,110],[55,938,115],[83,942,58],[92,917,29],[90,856,-52],[59,798,-64]],[[4,926,94],[49,921,134],[96,906,86],[118,866,16],[101,835,-58],[41,811,-110]],[[-16,923,106],[-65,910,133],[-98,884,89],[-111,877,7],[-96,828,-61],[-40,799,-103]],[[-70,851,44],[-115,844,-9],[-91,796,-75],[-49,784,-116],[-25,744,-93]],[[70,840,56],[106,833,-6],[103,812,-40],[48,789,-112],[10,752,-102]],[[-17,941,77],[-80,962,34],[-62,953,-56],[-44,922,-97],[-32,863,-124],[0,796,-88]],[[40,934,51],[83,945,-2],[67,913,-79],[32,854,-121],[-1,807,-99]]];function eC(e,t){let n=new pl,r=[],i=[],a=[],o=[],s=[],c=e.matrixWorld.clone().invert(),l=new q,u=new q,d=1057,f=()=>(d=Math.imul(d,48271)>>>0)/4294967296,p=t?7:13,m=t?18:26;for(let[e,t]of ES.entries()){let n=e<6;for(let e=0;e<p;e++){let d=e<2?7+9*f():-4+f()*10,p=(f()-.5)*(n?13:18),h=f()*Math.PI*2,g=new Sp(t.map(([e,r,i],a)=>{let o=a/(t.length-1),s=Math.sin(o*Math.PI),l=n?o:s,u=h+o*5;return e+=l*(p+d*Math.sin(u)),r+=s*d+l*p*.5,i+=l*(d*Math.cos(u)+p*.5),new q(e*86e-5,.86+r*86e-5,i*86e-5-.0145).applyMatrix4(c)})),_=f(),v=e<2?.4:.37+.58*f();for(let e=0;e<=m;e++){let t=e/m;g.getPoint(t,l),g.getTangent(t,u);let c=r.length/3;e<m&&s.push(c,c+1,c+2,c+1,c+3,c+2);for(let e of[-1,1])r.push(l.x,l.y,l.z),i.push(u.x,u.y,u.z),a.push(t,e*v,n?t*t:.21*Math.sin(Math.PI*t),h),o.push(_)}}}for(let[e,t,s]of[[`position`,r,3],[`axis`,i,3],[`section`,a,4],[`tint`,o,1]])n.setAttribute(e,new X(t,s));n.setIndex(s);let h={wind:{value:new K}},g=new Z(n,new fg({uniforms:h,transparent:!0,side:2,forceSinglePass:!0,depthWrite:!1,vertexShader:`
    attribute vec3 axis;
    attribute vec4 section;
    attribute float tint;
    uniform vec2 wind;
    varying float edge,alpha;
    varying vec3 pigment;
    void main(){
      float t=wind.x;
      float u=section.x;
      float a=section.w;
      float gust=sin(t*3.97-4.1*u)+.33*sin(t*7.9-6.*u+.39*a);
      vec3 pos=position+section.z*vec3(.62*gust+.45*wind.y*sin(t*10.4-4.*u),.37*wind.y,.34*gust-1.6*wind.y);
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      vec3 tangent=normalize(mat3(modelViewMatrix)*axis);
      vec3 eye=normalize(-mv.xyz);
      vec3 across=normalize(cross(tangent,eye));
      float taper=.17+.83*(1.-smoothstep(.42,1.,u));
      float radius=abs(section.y)*.00079*taper;
      float span=max(.00085*-mv.z/projectionMatrix[1][1]*3.,radius);
      edge=sign(section.y);
      mv.xyz+=across*edge*span;
      alpha=min(1.,radius/span)*.82;
      // Directional highlight follows each fibre, including as the head turns.
      float angle=dot(tangent,normalize(eye+vec3(-.57,.82,-.26)));
      float gleam=pow(max(0.,1.-angle*angle),22.);
      pigment=mix(vec3(.016,.006,.003),vec3(.088,.033,.016),tint*tint)+gleam*vec3(.12,.068,.035)*(.19+.81*tint);
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying float edge,alpha;
    varying vec3 pigment;
    void main(){
      float coverage=alpha*(1.-smoothstep(.26,1.,abs(edge)));
      if(coverage<.035) discard;
      gl_FragColor=vec4(pigment,coverage);
    }`}));return g.name=`Loose locks`,e.add(g),(e,t)=>{h.wind.value.set(e.clock,Math.min(t/7.6,1))}}function tC(e,t){let n=t.getObjectByName(`Head`),r=t.getObjectByName(`Spine`),i=n.worldToLocal(new q(-.007,1.535,-.101)),a=r.worldToLocal(new q(-.01,1.346,-.216)),o=new q,s=new q,c=new q,l=new q,u=new q,d=new q,f=new q,p=new q,m=new q,h=new pl,g=new Ec(new Float32Array(3087),3),_=[],v=[],y=new Y;for(let e=0;e<3;e++)for(let t=0;t<=48;t++)for(let n=0;n<7;n++){let r=e*49*7+t*7+n,i=r-n+(n+1)%7;t<48&&v.push(r,i,r+7,i,i+7,r+7);let a=t===5||t===6||t===40||t===41;y.setHex(a?0xe5a951:[5252888,6961442,4596250][e]).multiplyScalar(n%2?.78:1.18),_.push(y.r,y.g,y.b)}h.setIndex(v),h.setAttribute(`position`,g.setUsage(gi)),h.setAttribute(`color`,new X(_,3));let b=new Z(h,new Q({roughness:.48,vertexColors:!0,side:2}));b.frustumCulled=!1,b.castShadow=!0,e.add(b);let x=!1;return function(e,_,v){let y=_.clock;n.localToWorld(o.copy(i)),r.localToWorld(c.copy(a)),u.set(1,0,0).applyQuaternion(t.quaternion),d.set(0,0,-1).applyQuaternion(t.quaternion),l.lerpVectors(o,c,.46).addScaledVector(d,.047),s.copy(c),s.y-=.151,s.addScaledVector(u,.014*Math.sin(y*3)+.008*v*Math.sin(y*10)),s.addScaledVector(d,.01+.008*v),(!x||f.distanceToSquared(s)>.19)&&(x=!0,f.copy(s)),f.lerp(s,1-Math.exp(-e*21));let b=m.subVectors(f,c).dot(d);b<-.012&&f.addScaledVector(d,-.012-b);for(let e=0;e<=48;e++){let t=e/48,n=1-t;p.copy(o).multiplyScalar(n*n*n).addScaledVector(l,3*n*n*t).addScaledVector(c,3*n*t*t).addScaledVector(f,t*t*t);for(let n=0;n<3;n++){let r=t*16+n*2*Math.PI/3,i=(1-t*.58)*(1-G.smoothstep(t,.92,1));m.copy(p).addScaledVector(u,Math.cos(r)*.026*i).addScaledVector(d,Math.sin(r*2)*.012*i);for(let r=0;r<7;r++){let a=2*Math.PI*r/7,o=.021*i,s=Math.cos(a)*o,c=Math.sin(a)*o;g.setXYZ((n*49+e)*7+r,m.x+s*u.x+c*d.x,m.y+c*.35*(1-t),m.z+s*u.z+c*d.z)}}}g.needsUpdate=!0,h.computeVertexNormals()}}function nC(e,t,n,r){let i=tC(e,t),a=t.getObjectByName(`Lea`).material,o=t.getObjectByName(`neck`);for(let e of[`velvet`,`leather`,`velvet-n`,`leather-n`]){let t=n[e];t.wrapS=t.wrapT=dt,t.colorSpace=``}a.onBeforeCompile=e=>{Object.assign(e.uniforms,{grain:{value:n.leather},cloth:{value:n.velvet},grainN:{value:n[`leather-n`]},clothN:{value:n[`velvet-n`]}}),e.vertexShader=`varying float cut;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        cut=position.y;
`),e.fragmentShader=`uniform sampler2D grain,cloth,grainN,clothN; varying float cut;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 float coat=1.-smoothstep(.59,.71,cut);
 float hide=1.-smoothstep(-.55,-.4,cut);
 hide=max(hide,step(diffuseColor.g*1.22,diffuseColor.r)*.68);
 vec2 weave=vMapUv*5.;
 float thread=mix(texture2D(cloth,weave).r,texture2D(grain,weave).r,hide);
 diffuseColor.rgb*=mix(1.,.79+.56*thread,coat);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
 vec3 fibre=mix(texture2D(clothN,weave).xyz,texture2D(grainN,weave).xyz,hide)*2.-1.;
 normal=normalize(normal+coat*.38*(tbn*vec3(fibre.xy,0.)));`).replace(`#include <opaque_fragment>`,`
  float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
  outgoingLight+=edge*vec3(.11,.081,.053)+diffuseColor.rgb*.14;
  #include <opaque_fragment>`)};let s=l7(a,`lea`,n.complexion),c=t.getObjectByName(`Head`),l=t.getObjectByName(`Spine`),u=t.getObjectByName(`Spine01`),d=eC(c,r),f=TS(c),p=new Eh(1,1,4,18),m=p.attributes.position,h=n.velvet.clone();h.repeat.set(.42,2);let g=new Z(p,new Q({map:h,color:0xb11b27,normalMap:n[`velvet-n`],roughness:.72,side:2}));g.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
       #include <map_fragment>
       float hem=min(vMapUv.x,.42-vMapUv.x);
       float seam=1.-smoothstep(.002,.006,abs(hem-.025));
       float braid=1.-smoothstep(.002,.006,abs(hem-.05-.009*cos(vMapUv.y*52.)));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.376,.098),.82*max(seam,braid));
     `)},g.frustumCulled=!1,g.castShadow=!0,e.add(g);let _=Array.from({length:19},()=>new q),v=_.map(e=>e.clone()),y=new q,b=new q,x=new q,S=new q,C=new q,w=new q,T=new q,E=new q,D=new q,O=.043,k=!1,A=-1,j=(e,t)=>t.set(-.034*Math.sin(e*2.7),-.738*e,.134*(1-Math.exp(-7*e))+.085*e);return function(e,n,r){let a=s(n);if(n.sceneId&&n.elapsed!==void 0&&(c.rotateX(.107*a.dip-.046*a.shock+.013*a.open-.035),c.rotateY(.081*a.dip+.041*Math.sin(n.elapsed*1.4)),c.rotateZ(.047*a.brow)),n.reach&&(c.rotateX(.16*n.reach),c.rotateY(-.32*n.reach)),n.turn!==void 0){let e=n.turn;u.rotateY(.14*e),l.rotateY(.26*e),o.rotateY(.34*e),c.rotateY(.83*e),c.rotateX(.18-.21*e+.065*G.smoothstep(n.elapsed,6.42,7.1)),c.rotateZ(-.083*e)}i(e,n,r),d(n,r),f(n,r),o.getWorldPosition(y),b.set(1,0,0).applyQuaternion(t.quaternion),x.set(0,0,-1).applyQuaternion(t.quaternion),y.addScaledVector(b,-.102).addScaledVector(x,.123);let h=n.clock;(!k||h<A||Math.abs(A-h)>.28)&&(k=!0,_.forEach((e,t)=>v[t].copy(j(t/18,e)))),A=h;let g=Math.max(1,Math.ceil(e*120)),M=Math.min(.01,e/g),N=G.smoothstep(r,.4,7.6),ee=n.sceneId?.25:n.y>6?1:.56,P=Math.min(1,1-N+.14);for(let e=0;e<g;e++){for(let e=1;e<=18;e++){let t=e/18,n=_[e];T.subVectors(n,v[e]).multiplyScalar(Math.exp(-M*(6+P*3))),v[e].copy(n),j(t,E).sub(n).multiplyScalar(15*P+32*(1-t)**5),E.x+=ee*(b.x*1.1+Math.sin(3*h-6*t)*1.13)+N*3*Math.sin(7*h-8*t),E.y+=-9.81+N*(6+2.6*Math.sin(9*h-6*t)),E.z+=N*23+ee*.93*Math.sin(2*h-4*t),n.add(T).addScaledVector(E,M*M)}for(let e=0;e<7;e++)for(let e=1;e<=18;e++){let t=_[e-1],n=_[e];T.subVectors(n,t),T.multiplyScalar(1-O/Math.max(1e-5,T.length())),n.addScaledVector(T,e===1?-1:-.5),e>1&&t.addScaledVector(T,.5);let r=Math.max(0,-n.y),i=.128*(1-Math.exp(-r*9))+.095*r;n.z=Math.max(Math.min(i,e*O*.85),n.z)}}for(let e=0;e<=18;e++){let t=e/18;S.subVectors(_[Math.min(e+1,18)],_[Math.max(0,e-1)]).normalize(),C.set(1,0,0).addScaledVector(S,-S.x).normalize(),C.applyAxisAngle(S,.18+t*.44*Math.sin(2.4*h-t*5)),w.crossVectors(C,S);for(let n=0;n<5;n++){let r=(n-2)*.5;E.copy(_[e]).addScaledVector(C,r*(.053+.008*t)).addScaledVector(w,.009*Math.cos(r*4.2+t*3)+.004*r*r),D.copy(y).addScaledVector(b,E.x).addScaledVector(x,E.z),m.setXYZ(5*e+n,D.x,D.y+E.y,D.z)}}m.needsUpdate=!0,p.computeVertexNormals()}}function rC(e){let t=document.createElement(`canvas`);t.width=512,t.height=192;let n=t.getContext(`2d`);n.translate(256,96);let r=n.createLinearGradient(-245,0,245,0);for(let[e,t]of[[0,`#ff912a`],[.47,`#fff6b8`],[1,`#ffaf3d`]])r.addColorStop(e,t);let i=new Path2D(`M-252 0L-222 -36H-65L0 -89L65 -36H222L252 0L222 36H65L0 89L-65 36H-222Z`);n.fillStyle=`#2e1b14`,n.fill(i),n.lineJoin=`round`,n.strokeStyle=r,n.lineWidth=7,n.stroke(i),n.fillStyle=r;for(let e of[-1,1]){n.save(),n.scale(e,1);for(let e of[-20,14])n.fillRect(72,e,143,6);n.fill(new Path2D(`M0 -21 Q26 -38 63 -33 L38 -10 L28 -11 L36 -6 L10 8 L0 5Z`));for(let e of[98,131,164,197])n.save(),n.translate(e,0),n.rotate(Math.PI/4),n.fillRect(-6,-6,12,12),n.restore();n.restore()}n.fill(new Path2D(`M0 -54 Q18 -33 6 7 L24 44 L0 26 L-24 44 L-6 7 Q-18 -33 0 -54`));let a=new ip(t);a.colorSpace=ui,a.anisotropy=4;let o=new Z(new Eh(1.46,.55),new vu({map:a,transparent:!0,depthWrite:!1}));return o.visible=!1,e.add(o),e=>{o.visible=!!e,e&&(o.position.set(e.x,e.h+.051,e.z),o.rotation.set(-Math.PI/2+e.slope,Math.atan2(-e.dx,-e.dz),0,`YXZ`),o.material.color.setScalar(e.now?2.2:1.26))}}var iC=Math.PI,aC=0xffc674,oC=0xb77b45,sC=3423040,cC=9328434,lC=1267035;function uC(e){let t=new Q({map:e.wood,normalMap:e[`wood-n`],roughness:.71,vertexColors:!0}),n=new Q({roughness:.33,metalness:.45,vertexColors:!0,normalMap:e[`stone-n`],normalScale:new K(.072,.072)}),r=new Map;function i(e,t,i,a,o,s=0,c=n){e.rotateZ(s).translate(i,a,o);let l=new Ec(new Float32Array(e.attributes.position.count*3),3),u=new Y(t);for(let e=0;e<l.count;e++)l.setXYZ(e,u.r,u.g,u.b);e.setAttribute(`color`,l),r.has(c)||r.set(c,[]),r.get(c).push(e.index?e.toNonIndexed():e)}function a(){let e=new ds;for(let[t,n]of r){let r=new Z(v6(n),t);r.castShadow=r.receiveShadow=!0,e.add(r)}return r.clear(),e}let o=(e,t,n,r,a,o,s,c,l)=>i(new cp(r,a,o),s,e,t,n,c,l),s=(e,t,n,r,a=0,o=0,s=36)=>i(new up(e,e,n,s).rotateX(iC/2),r,a,o,t),c=(e,t,n,r)=>i(new ng(e,n,8,56),r,0,0,t),l=(e,t)=>{for(let n=0;n<e;n++){let r=n*2*iC/e;t(r,-Math.sin(r),Math.cos(r),n)}};function u(e,t,n){let r=new lm;for(let n=0;n<e;n++)for(let[i,a]of[[-.5,-.016],[-.26,-.016],[-.17,.014],[.17,.014],[.26,-.016]]){let o=2*iC*(n+i)/e;r[n===0&&i===-.5?`moveTo`:`lineTo`](-Math.sin(o)*(t+a),Math.cos(o)*(t+a))}let a=new cm;a.absarc(0,0,t*.76,0,2*iC,!0),r.holes.push(a),i(new bh(r,{depth:.054,bevelSegments:1,bevelThickness:.003,bevelSize:.002}),n,0,0,-.165),l(6,(e,r,i)=>o(r*t*.4,i*t*.4,-.14,.043,t*.83,.044,n,e)),c(t*.8,-.109,.008,aC)}o(0,-1.23,-.27,1.15,.88,.77,9791813,0,t),o(0,-.81,-.27,1.21,.074,.83,sC),o(0,-.768,-.27,1.18,.025,.79,oC);for(let e of[-1,1])o(e*.245,-.34,-.481,.144,1.09,.19,0xc18962,e*.52,t),o(e*.439,-.727,-.481,.24,.091,.26,oC),o(e*.397,-1.074,.133,.066,.519,.03,sC),s(.023,.16,.026,aC,e*.397,-.913,8);o(0,-.38,-.488,.23,1.05,.24,sC),s(.192,-.45,.24,cC),s(.152,-.325,.024,aC),o(-.118,-.63,-.257,.036,.71,.036,cC),o(-.118,-.724,-.257,.13,.048,.12,oC);let d=a();u(14,.14,sC),s(.119,-.258,.134,cC);for(let e=0;e<6;e++)c(.115,-.311+e*.021,.011,oC);s(.07,-.114,.112,oC),s(.045,-.05,.04,sC,0,0,6);let f=a();u(32,.32,oC),s(.093,-.126,.529,sC),c(.456,.026,.057,cC);for(let e of[.427,.481])c(e,.071,.011,aC);return l(8,(e,n,r,i)=>{o(n*.291,r*.291,.022,.061,.42,.069,0xc28053,e,t);for(let t of[.182,.397,.525])o(n*t,r*t,.024,.081,.027,.084,oC,e);o(n*.573,r*.573,.024,.057,.128,.056,i===0?lC:cC,e),s(.039,.024,.079,i===0?aC:oC,n*.635,r*.635,8),s(.034,.083,.026,aC,n*.455,r*.455,8),s(.017,.103,.02,sC,n*.455,r*.455,6)}),l(32,(e,t,n)=>s(.009,.083,.007,aC,t*.454,n*.454,6)),s(.168,.04,.119,oC),s(.145,.104,.024,lC),c(.14,.123,.009,aC),l(8,(e,t,n,r)=>o(t*.088,n*.088,.123,.016,r%2?.048:.082,.017,aC,e)),s(.056,.136,.052,aC,0,0,8),s(.035,.164,.015,sC,0,0,6),o(0,.456,.101,.118,.118,.027,oC,iC/4),o(0,.456,.118,.091,.091,.015,lC,iC/4),s(.031,.135,.026,aC,0,.456,8),{frame:d,pinion:f,wheel:a()}}function dC(e,t){let n=uC(t),r=B.map(({id:r,x:i,y:a,z:o})=>{let s=n.frame.clone(),c=n.wheel.clone(),l=n.pinion.clone();return s.position.set(i,a,o),l.position.y=-.462,s.add(c,l),e.add(s),t.fittings.push({x:i,z:o-.23,w:.81,d:.63,base:a-1.54,fixture:!0,top:()=>a+.66}),{id:r,wheel:c,pinion:l}});return(e,t)=>{for(let{id:n,wheel:i,pinion:a}of r){let r=(e.sceneId===n?ie(e.insert):Number(t.includes(n)))*12*2*iC/32;i.rotation.z=n===`west`?r:-r,a.rotation.z=iC/14-i.rotation.z*32/14}}}function fC(e){let t=[],n=[],r=[],i=[],a=327,o=()=>(a=Math.imul(a,48271)>>>0)/4294967296,s=e?15:43;function c(e,i,a,o,s,c){return r.push(c,c,c),n.push(o,s),t.push(e-.5,a,i-.5)/3-1}for(let e=0;e<14;e++){let t=e/14,n=(e+1)/14,r=1-(e+2)/25,a=0;for(let l=0;l<s;l++){let u=a;a=l===s-1?1:(l+1+e%2*.39+.18*(o()-.5))/s;let d=.91+o()*.32,f=.017+o()*.012,p=n+(o()-.5)*.003,m=c(t,u,-.008,u*1.18,r,.67*d);c(t,a,-.008,a*1.18,r,.67*d),c(p,a,f-.003,a*1.18,r-.04,d),c(p,u,f,u*1.18,r-.04,d),c(p,a,-.017,a*1.18,r-.042,.31*d),c(p,u,-.017,u*1.18,r-.042,.31*d),i.push(m,m+1,m+2,m,m+2,m+3,m+3,m+2,m+4,m+3,m+4,m+5)}}let l=new pl;return l.setAttribute(`position`,new X(t,3)),l.setAttribute(`uv`,new X(n,2)),l.setAttribute(`color`,new X(r,3)),l.setIndex(i),l.computeVertexNormals(),l}var pC=G.smoothstep;function mC(e,t){return(1-pC(Math.abs(t+31),13,37))*(1-pC(e,-47,36))}function hC(){let e=558,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=new Uint8Array(65536);for(let e=4;e<=128;e*=2){let r=Float32Array.from({length:e*e},t),i=(t,n)=>r[t%e+n%e*e];for(let t=0;t<65536;t++){let r=t%256*e/256,a=(t>>8)*e/256,o=Math.floor(r),s=Math.floor(a),c=pC(r-o,0,1),l=pC(a-s,0,1),u=e=>i(o,e)*(1-c)+i(o+1,e)*c;n[t]+=((1-l)*u(s)+l*u(s+1))*105*(4/e)**.66}}let r=new gd(n,256,256,un);return r.generateMipmaps=!0,r.minFilter=yt,r.magFilter=_t,r.wrapS=r.wrapT=dt,r.needsUpdate=!0,r}function gC(e,t,n,r){let i=hC(),a={value:0},o={value:0};n.grain=i;let s={weatherTime:a,grainMap:{value:i},mirrorSky:{value:n.city}},c=[];for(let e=0;e<(r?1200:3400);e++){let e=Math.random()*20,t=Math.random()*16,n=Math.random()*20;c.push(e,t,n,e,t,n)}let l=new pl;l.setAttribute(`position`,new X(c,3));let u=new xf(l,new fg({uniforms:{weatherTime:a,density:o},depthWrite:!1,transparent:!0,vertexShader:`
    uniform float weatherTime,density;
    varying float alpha;
    void main(){
      vec3 size=vec3(20.,16.,20.);
      float speed=10.+5.*fract(position.x*19.);
      vec3 fall=vec3(1.74,-speed,.43);
      vec3 p=cameraPosition+mod(position+weatherTime*fall-cameraPosition,size)-size*.5;
      float end=mod(float(gl_VertexID),2.);
      alpha=density*(.07+.21*end)*smoothstep(.38,2.,distance(cameraPosition,p))*(1.-smoothstep(6.7,10.,distance(cameraPosition,p)));
      gl_Position=projectionMatrix*viewMatrix*vec4(p+end*fall*.016,1.);
    }`,fragmentShader:`varying float alpha; void main(){gl_FragColor=vec4(.71,.81,.82,alpha);}`}));u.frustumCulled=!1,e.add(u),n.wet=(e,t=!1)=>{e.customProgramCacheKey=()=>t?`wet-tile`:`wet-street`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=`varying vec3 stonePoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
    #include <project_vertex>
    vec4 raw=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      raw=instanceMatrix*raw;
    #endif
    stonePoint=(modelMatrix*raw).xyz;
   `),e.fragmentShader=`varying vec3 stonePoint; uniform sampler2D grainMap,mirrorSky; uniform float weatherTime;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
     #include <roughnessmap_fragment>
     vec2 st=stonePoint.xz;
     float rain=(1.-smoothstep(13.,37.,abs(st.y+31.)))*(1.-smoothstep(-47.,36.,st.x));
     float valley=texture2D(grainMap,st*vec2(.093,.147)).r;
     float lichen=texture2D(grainMap,st*.83).r;
     float damp=smoothstep(.48,.71,valley+.25*(lichen-.5)+rain*.11);
     float water=damp*(.24+rain*.76);
     float moss=smoothstep(.57,.74,valley*.55+lichen*.45);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.39,.75,.19),moss*.87);
     diffuseColor.rgb*=1.-water*.32;
     roughnessFactor=mix(roughnessFactor,.15,water);
    `).replace(`#include <opaque_fragment>`,`
     if(water>.03){
       vec3 N=inverseTransformDirection(normal,viewMatrix);
       vec3 I=normalize(stonePoint-cameraPosition);
       ${t?``:`N=normalize(mix(N,vec3(0.,1.,0.),water*.89));`}
       vec2 grid=st*1.77;
       vec2 seed=floor(grid);
       float tick=fract(weatherTime*1.86+fract(dot(seed,vec2(.75,.38))));
       vec2 point=fract(grid)-.5;
       float radius=length(point);
       float ring=1.-smoothstep(.0,.034,abs(radius-tick*.43));
       N.xz+=point*ring*(1.-tick)*rain;
       vec3 ray=reflect(I,N);
       vec2 skyUV=vec2(atan(ray.x,-ray.z)*.41+.5,.43+clamp(ray.y,0.,1.)*.65);
       vec3 glint=texture2D(mirrorSky,skyUV).rgb;
       float fresnel=pow(1.-clamp(dot(N,-I),0.,1.),3.);
       outgoingLight+=water*(glint*(.125+.58*fresnel)+vec3(.12)*rain*ring*(1.-tick));
     }
     #include <opaque_fragment>
    `)}};let d=n.stacks=[],f;function p(){let t=new tf(new Eh(1,1),new fg({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
    varying vec2 coord;varying float opacity;uniform float weatherTime;
    void main(){
     float phase=instanceMatrix[0][0];
     vec3 p=instanceMatrix[3].xyz;
     float q=fract(weatherTime*.142+phase);
     float d=distance(cameraPosition,p);
     opacity=.31*(1.-smoothstep(.35,1.,q))*(1.-smoothstep(63.,114.,d))*smoothstep(1.1,3.,d);
     p+=vec3(q*q*4.+q*.37*sin(q*8.+phase),q*6.4,q*.52);
     vec4 mv=viewMatrix*vec4(p,1.);
     mv.xy+=position.xy*(.61+q*4.);
     coord=uv-.5;
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec2 coord;varying float opacity;uniform float weatherTime;uniform sampler2D grainMap;
    void main(){
     float n=texture2D(grainMap,coord*.56-vec2(.014,.081)*weatherTime).r;
     float a=1.-smoothstep(.04,.48,length(coord)+.51*(n-.46));
     gl_FragColor=vec4(.32,.288,.25,a*opacity);
    }`}),d.length*7),n=new J;return d.forEach(([e,r,i],a)=>{for(let o=0;o<7;o++)t.setMatrixAt(a*7+o,n.makeScale(a*.411+o/7,1,1).setPosition(e,r,i))}),t.frustumCulled=!1,e.add(t),t}return e=>(f??=p(),a.value=e.clock,o.value=e.rain=mC(e.x,e.z),u.visible=o.value>.005,function(e,t){return Math.max(.94*mC(e,t),.58*(1-pC(Math.hypot(e-105,t-47),14,65)))}(e.x,e.z))}function _C(){let e=[],t=(t,n,r)=>e.push(...t,...n,...r);for(let e of[-1,1]){let n=[0,0,.24],r=[0,.052,.045],i=[0,-.061,.05],a=[e*.056,0,.08],o=[0,0,-.23];for(let[e,s]of[[n,r],[r,o],[o,i],[i,n]])t(a,e,s);t([0,0,-.13],[e*.105,.013,-.317],o);let s=[e*.26,.045,.138],c=[e*.21,.035,-.072];t(a,s,c),t(a,c,[0,0,-.162]),t(c,s,[e*.445,.019,.016]),t(c,[e*.445,.019,.016],[e*.573,.001,-.177])}let n=new pl;return n.setAttribute(`position`,new X(e,3)),n}function vC(e,t){let n=[];for(let[e,r,i,a,o,s,c]of[[0,19,26,34,8.4,2.1,10],[-28,-12,24,28,9.3,.4,8],[17,-42,29,33,-7.2,3.8,14],[1,-70,38,19,8.1,.2,6],[89,-4,30,51,9.5,2,12],[-91,8,31,49,-8.6,4,11],[10,72,24,39,-8,.1,9]])for(let l=0;l<(t?Math.ceil(c*.7):c);l++){let t=l*19.1+e;n.push({cx:e,cz:r,h:i+Math.sin(t*7.6)*2.7,r:a+Math.sin(t*2)*5,rate:o/a,start:s-l*2.15/a+Math.cos(t*11)*.057,phase:t})}let r={value:0},i=new vu({side:2,color:2498075});i.onBeforeCompile=e=>{e.uniforms.flightTime=r,e.vertexShader=`uniform float flightTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     float id=float(gl_InstanceID);
     float phase=id*2.41;
     float span=abs(position.x);
     float beating=smoothstep(-.35,.49,sin(flightTime*2.23+phase));
     float beat=flightTime*(22.+2.*sin(phase))+phase-span*1.72;
     float flap=.13+beating*(.81*sin(beat)+.14);
     float reach=max(0.,span-.057);
     vec3 transformed=position;
     transformed.x+=sign(position.x)*reach*(cos(flap)-1.);
     transformed.y+=reach*sin(flap);
   `)};let a=new tf(_C(),i,n.length);a.name=`Swifts`,a.frustumCulled=!1,a.instanceMatrix.setUsage(gi),e.add(a);let o=new us;return e=>{r.value=e;for(let[t,r]of n.entries()){let n=r.start+r.rate*e+.047*Math.sin(e*.81+r.phase),i=Math.sin(n),s=Math.cos(n),c=e*.86+r.phase;o.position.set(r.cx+r.r*i,r.h+1.6*Math.sin(n*2)+.55*Math.cos(c),r.cz+r.r*.84*s),o.rotation.set(-.057*Math.sin(c),Math.atan2(s*r.rate,-.84*i*r.rate),-.26*Math.sign(r.rate)+.22*Math.cos(c),`YXZ`),o.scale.setScalar(.78+.14*Math.sin(r.phase)),o.updateMatrix(),a.setMatrixAt(t,o.matrix)}a.instanceMatrix.needsUpdate=!0}}var yC=class e extends Z{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new Y(8355711):new Y(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new xl,d=new q,f=new q,p=new q,m=new J,h=new q(0,0,-1),g=new ao,_=new q,v=new q,y=new ao,b=new J,x=new so(a,o,{samples:l,type:Tt}),S=new fg({name:c.name===void 0?`unspecified`:c.name,uniforms:lg.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};yC.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var bC={uniforms:{textureMatrix:{value:null},tDiffuse:{value:null},color:{value:null},ripple:{value:null},time:{value:0},mirror:{value:!1},city:{value:null}},vertexShader:`
 uniform mat4 textureMatrix;
 varying vec3 place;
 varying vec4 projected;
 void main(){
   place=(modelMatrix*vec4(position,1.)).xyz;
   projected=textureMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*viewMatrix*vec4(place,1.);
 }`,fragmentShader:`
 uniform sampler2D tDiffuse, ripple,city;
 uniform float time;
 uniform bool mirror;
 varying vec3 place;
 varying vec4 projected;
 void main(){
    vec2 p=place.xz;
    float t=time;
    float bank=6.-abs(p.y+30.);
    float d=distance(cameraPosition,place);
    vec3 eye=(cameraPosition-place)/d;
    vec2 s=texture2D(ripple,p*vec2(.092,.14)+vec2(-.021,.014)*t).xy-.5;
    s*=.46; s+=.23*(texture2D(ripple,mat2(.17,.18,-.21,.31)*p+vec2(.047,-.034)*t).xy-.5);
    float a=dot(p,vec2(1.63,8.78))+t*2.08+sin(p.x*.8-t*.8);
    float b=dot(p,vec2(5.43,-3.39))-t*1.83;
    s+=vec2(.034*cos(b)+.01*sin(a),.058*cos(a)+.013*sin(b));
    float wave=sin(p.x*3.1+t*2.5+bank*7.4);
    s.y+=wave*.15*exp(-bank*2.);
    vec3 n=normalize(vec3(s.x*.73,1.,s.y*.94));
    vec3 r=reflect(-eye,n);
    float fresnel=.14+.74*pow(clamp(1.-dot(eye,n),0.,1.),3.);
    vec2 env=vec2(atan(r.x,-r.z)*.43+.5,.50+clamp(r.y,0.,1.)*.44);
    vec3 reflected=texture2D(city,env).rgb;
    if(mirror){
      vec2 uv=projected.xy/projected.w;
      vec2 offset=s*vec2(.118,.182)*clamp(11./d,.2,1.35);
      reflected=texture2D(tDiffuse,clamp(uv+offset,.002,.998)).rgb;
    }
    vec3 sun=normalize(vec3(-19.,21.,-24.));
    float gold=pow(max(0.,dot(r,sun)),175.);
    vec3 base=vec3(.014,.062,.066)*(1.+s.x)*(.42+.58*smoothstep(.03,1.6,bank));
    vec3 c=mix(base,reflected*vec3(.82,.92,1.),fresnel)+gold*vec3(3.7,2.52,1.3);
    c+=vec3(.23,.27,.25)*(1.-smoothstep(.0,.24+.19*wave,bank))*(.48+s.y);
    gl_FragColor=vec4(mix(c,vec3(.287,.238,.202),smoothstep(26.,135.,d)),1.);
 }`};function xC(e,t,n,r){let i=new yC(new Eh(305,12.04),{shader:bC,textureWidth:r?320:640,textureHeight:r?200:384,multisample:0});i.position.set(0,-.43,-30),i.rotation.x=-Math.PI*.5,i.renderOrder=2;let a=i.material.uniforms;a.ripple.value=n.ripples,n.ripples.wrapS=n.ripples.wrapT=dt,a.city.value=n.city,i.getRenderTarget().texture.type=bt;let o=i.onBeforeRender,s=new cc,c=new of,l=new J;return i.onBeforeRender=function(e,n,u){if(u!==t)return;let{x:d,z:f}=u.position,p=r?19:30;s.min.set(d-p,-.52,-36),s.max.set(d+p,-.33,-24),c.setFromProjectionMatrix(l.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),a.mirror.value=Math.abs(f+30)<p&&c.intersectsBox(s),a.mirror.value&&o.call(i,e,n,u)},e.add(i),e=>{a.time.value=e}}function SC(e,t){t.clouds.wrapS=dt,t.city.wrapS=pt;let n=new fg({uniforms:{clouds:{value:t.clouds},cover:{value:0},dusk:{value:!1},city:{value:t.city},time:{value:0}},side:1,depthWrite:!1,vertexShader:`
    varying vec3 direction;
    void main(){
      direction=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 direction;
    uniform sampler2D clouds,city;
    uniform float time,cover;
    uniform bool dusk;
    void main(){
      vec3 ray=normalize(direction);
      float az=atan(ray.x,-ray.z)/6.2831853;
      float elevation=asin(ray.y);
      float u=.49+az*3.+.5*sign(az)*smoothstep(.26,.5,abs(az));
      float v=.58+elevation*1.22;
      float plate=.177+.793*abs(mod(u+1.,2.)-1.);
      vec3 horizon=texture2D(city,vec2(plate,v)).rgb;
      float seam=1.-smoothstep(.015,.19,abs(fract(u*.5+.5)-.5)*2.);
      vec3 haze=vec3(.287,.238,.202);
      float fog=1.-smoothstep(.49,.69,v);
      horizon=mix(horizon,haze,clamp(.06+fog*.88+seam*.55,0.,1.));
      horizon=mix(haze,horizon,smoothstep(-.095,.015,elevation));
      vec2 at=vec2(az*2.+1.47+time*.00048,.07+elevation*.60);
      vec3 c=texture2D(clouds,at).rgb;
      float warmth=pow(max(dot(ray,normalize(vec3(-19.,10.,-24.))),0.),4.);
      c=c*vec3(.91,.98,1.05)+vec3(.045,.07,.092)+warmth*vec3(.28,.126,.041);
      c=mix(c,vec3(.064,.112,.166),smoothstep(.66,1.54,elevation));
      // Two patches of the skyline plate contain painted flocks. Blend
      // cloud detail into the low-frequency light there, below live birds.
      float east=smoothstep(.714,.741,plate)*smoothstep(.62,.648,v);
      float west=(1.-smoothstep(.035,.064,abs(plate-.35)))*smoothstep(.66,.685,v);
      float mask=max(east,west);
      if(mask>0.){
        vec3 light=textureLod(city,vec2(plate,v),5.65).rgb;
        horizon=mix(horizon,mix(light,c,.24),mask);
      }
      float upper=smoothstep(.74,.999,v);
      vec3 sky=mix(horizon,c,upper);
      vec3 bank=texture2D(clouds,vec2(az*2.+time*.0016,.28+elevation*.41)).rgb;
      vec3 storm=vec3(.075,.087,.095)+.24*bank+.32*vec3(dot(sky,vec3(.3,.55,.15)));
      vec3 colour=mix(sky,storm,cover*smoothstep(-.02,.37,elevation));
      if(dusk){
        float cloudLight=dot(.40*sky+.6*bank,vec3(.22,.65,.13));
        colour=vec3(.014,.032,.039)+cloudLight*vec3(.083,.24,.247);
      }
      gl_FragColor=vec4(colour,1.);
    }`}),r=new Z(new tg(172,48,32),n);return r.renderOrder=-5,e.add(r),(e,t,i,a)=>{n.uniforms.dusk.value=a,n.uniforms.cover.value=i,r.position.copy(e.position),n.uniforms.time.value=t}}var CC=Math.PI,wC=(...e)=>new q(...e),TC=(e,t={})=>new vu({color:e,...t});function EC(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.12,.62],[.32,.26],[.65,.068],[1,0]])n.addColorStop(e,`rgba(255,255,255,`+t+`)`);return t.fillStyle=n,t.fillRect(0,0,128,128),new ip(e)}function ew(e,t,n,r,i){let a=2178,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=9602684;e.fog=new ys(s,20,148);let c=gC(e,t,r,i),l=SC(e,r);e.background=new Y(6912388);let u=new e1(9551334,0xb18167,1.22),d=new y1(0xffce97,4.12);d.castShadow=!0,d.shadow.mapSize.setScalar(i?1024:2048),Object.assign(d.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:74}),d.shadow.normalBias=.023,d.shadow.bias=-2e-4;let f=new y1(0xb6d5f9,.66);f.position.set(-5,5,4),e.add(u,d,d.target,f);let p=EC(),m=new Z(new Eh(1.58,1.28),TC(264208,{map:p,transparent:!0,opacity:.94,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-2}));e.add(m);let h=new Map,g=new us,_=new Y;function v(e,t,n,r,i=0xffffff){h.has(e)||h.set(e,{geometry:t,mat:n,items:[]}),h.get(e).items.push([r.clone(),i])}let y=new cp,b={};for(let e of[`wood`,`stone`,`slate`,`plaster`]){for(let t of[r[e],r[e+`-n`]])t.wrapS=t.wrapT=dt,t.anisotropy=i?2:6;b[e]=new Q({map:r[e],normalMap:r[e+`-n`],roughness:e===`slate`?.53:.87,normalScale:new K(.8,.8)})}u5(b.plaster,r),r.wet(b.slate,!0);let x=new Q,S=new Q({metalness:.28,roughness:.48}),C=TC(0xffc478),w=function(e){let t=new vu;return t.onBeforeCompile=t=>{t.uniforms.city={value:e.city},t.vertexShader=`varying vec2 pane;varying vec3 sight;varying float room;
`+t.vertexShader.replace(`#include <project_vertex>`,`
   #include <project_vertex>
   pane=uv;
   vec3 eye=cameraPosition-(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
   sight=vec3(dot(eye,normalize(instanceMatrix[0].xyz)),eye.y,dot(eye,normalize(instanceMatrix[2].xyz)));
   room=fract(dot(instanceMatrix[3].xyz,vec3(.317,.437,.561)));
   `),t.fragmentShader=`varying vec2 pane;varying vec3 sight;varying float room;uniform sampler2D city;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec3 eye=normalize(sight);
   vec2 shift=eye.xy/max(.4,abs(eye.z));
   vec2 p=pane-.5;
   vec2 inner=p-shift*.15;
   float light=smoothstep(.04,.31,diffuseColor.r);
   vec2 cut=vec2(p.x+p.y*1.35,p.x-p.y*1.35)*5.5;
   vec2 line=abs(fract(cut)-.5);
   vec2 width=max(fwidth(cut),vec2(.008));
   float lead=min(smoothstep(.008,.025+width.x,line.x),smoothstep(.008,.025+width.y,line.y));
   float ripple=fract(dot(floor(cut),vec2(.316,.217))+room);
   float fabric=.24+.08*sin(inner.y*4.+room*5.);
   float shade=smoothstep(fabric,fabric+.035,abs(inner.x));
   vec3 curtain=mix(vec3(1.),vec3(.47,.32,.28)*(.67+.28*cos(inner.x*66.)),shade);
   float glow=1.-smoothstep(.01,.78,length(inner-vec2(room*.52-.26,-.32)));
   vec3 sky=texture2D(city,vec2(.45+eye.x*.29,.52+eye.y*.31)+(ripple-.5)*.024).rgb;
   diffuseColor.rgb=diffuseColor.rgb*curtain*(.34+glow*.94)+sky*mix(.24,.047,light);
   float frame=smoothstep(0.,.134,.5-max(abs(p.x),abs(p.y)));
   diffuseColor.rgb*=(.73+.37*ripple)*(.25+.75*frame)*mix(.19,1.,mix(lead,1.,smoothstep(.23,.76,width.x)));
   `)},t}(r),T=fC(i),E=b.slate.clone();E.vertexColors=!0,r.wet(E,!0);function D(e,t,n,r=1,i=1,a=1,o=0,s=0,c=0){return g.position.set(e,t,n),g.scale.set(r,i,a),g.rotation.set(o,s,c,`YXZ`),g.updateMatrix(),g.matrix}let O={};function k(e,t,n,r,i,a,o,s=0xffffff,c=0,l=0,u=0){let d=b[e]||{window:w,metal:S,matte:x,gold:C}[e],f=e,p=y;if(b[e]){let t=e===`slate`?o:e===`wood`?Math.max(i,o):i,n=e===`slate`?i:a;if(f=e+Math.round(t*2)+`/`+Math.round(n*2),!O[f]){p=y.clone();let r=p.attributes.uv;for(let a=0;a<r.count;a++){let s=r.getX(a),c=r.getY(a);e===`slate`?r.setXY(a,c*o/4.5,s*i/4.5):r.setXY(a,s*t/3,c*n/3)}O[f]=p}p=O[f]}v(f,p,d,D(t,n,r,i,a,o,u,l,c),s)}n.updateMatrixWorld(!0),n.traverse(e=>{if(!e.isMesh)return;let t=e.material.name;if(t===`light`)e.material=C;else if(e.material.side=0,[`brick`,`ash`,`slate`,`cream`,`copper`].includes(t)){let n=b[{brick:`stone`,ash:`wood`,slate:`slate`,cream:`plaster`,copper:`wood`}[t]];e.material.map=n.map,e.material.normalMap=n.normalMap,e.material.roughness=.74,e.material.color.multiplyScalar(1.7)}}),r.fittings=[];function A(e,t,i,a,o=0,s=1){if(e===`Stack`||e===`Dormer`){let n=e===`Stack`;r.fittings.push({x:t,z:a,w:(n?.39:.85)*s+.17,d:(n?.3:.61)*s+.17,base:i-.35,fixture:!0,top:(e,t)=>i+s*(n?2.42:2.91)-(n?0:.89*Math.abs(t-a))})}let c=n.getObjectByName(e),l=D(t,i,a,s,s,s,0,o).clone();c.traverse(e=>{e.isMesh&&v(e.uuid,e.geometry,e.material,new J().multiplyMatrices(l,e.matrixWorld))})}let M=new wl({map:p,color:0xff9a41,transparent:!0,opacity:.6,depthWrite:!1,blending:2}),N=r.stacks,P=[0xc9a386,0xa87a61,0xe5cbb0,0xd1c1a8,9599334,0xada091],ne=[a8(1.1,7.67),a8(.2,7.67)],ie=o8();function ae({x:e,z:t,h:n,pitch:r,i,j:a},s=!1){let c=n-r*(ee-.55),l=P[Math.floor(o()*P.length)],u=s?.1:.55,d=ee-u,f=Math.hypot(d,d*r),p=[7902124,9789530,5667726,0xb37555][Math.floor(o()*4)],m=n-r*d;if(k(`plaster`,e,m/2,t,7.67,m,7.66,s?7826274:l),r){let n=r*d;v(s?`plasterGableFar`:`plasterGable`,ne[+s],b.plaster,D(e,m+n/2-.06,t,7.67,n,7.66),s?7826274:l)}for(let l of[-1,1]){let h=Math.atan(r);if(r&&k(`slate`,e+l*(u+d/2),n-r*d/2-(s?.075:.112),t,f+.055,.16,8,p,-l*h),!s){r&&v(`lapped`,T,E,D(e+l*(u+d/2),n-r*d/2,t,f+.065,1,8.05,0,l<0?CC:0,-h),p),k(`wood`,e+l*3.86,c-.15,t,.17,.26,8.05,5849654);for(let n=0;n<3;n++)k(`wood`,e,c-.24-n*2.85,t+l*3.87,7.86,.19,.16,5521976);for(let n=-3;n<=3;n+=1.5)k(`matte`,e+n,c-4.25,t+l*3.87,.14,8.5,.15,4470834);for(let n=-2;n<=2;n++){let r=c-1.6;k(`wood`,e+n*1.5,r,t+l*3.9,.95,1.6,.15,6310200),k(`window`,e+n*1.5,r,t+l*3.99,.74,1.32,.036,o()<.42?0xeeab64:1646376),k(`matte`,e+n*1.5,r,t+l*4.02,.04,1.36,.06,3286564),k(`matte`,e+n*1.5,r+.2,t+l*4.02,.77,.065,.06,3286564)}if(r){k(`wood`,e,m-.005,t+l*3.86,7.68,.17,.19,5388073);for(let n of[-1,1]){for(let i of[1,2.1]){let a=(ee-i)*r-.21;k(`wood`,e+n*i,m+a/2,t+l*3.86,.13,a,.17,5322535)}if(r>.39){k(`wood`,e+n*1.55,m+.44,t+l*3.87,.1,1.31,.15,5322535,n*.79),k(`wood`,e+n*.79,m+.48,t+l*3.948,.29,1.03,.15,8739127);for(let r=0;r<2;r++)k(`metal`,e+n*.79,m+.18+r*.55,t+l*4.025,.34,.06,.044,3617329)}}}if(r>.35&&!j(i,a,l)){k(`wood`,e,c+.42,t+l*3.96,1.24,1.04,.18,5652017),k(`window`,e,c+.42,t+l*4.063,1.021,.84,.05,Math.cos(i+a)>0?0xffba70:2042157);for(let n of[-1,0,1])k(`matte`,e+n*.28,c+.42,t+l*4.105,.045,.93,.055,2760731);k(`matte`,e,c+.42,t+l*4.105,1.14,.058,.06,2760731)}for(let i of[-1,1])k(`wood`,e+i*(u+d/2),n-r*d/2-.16,t+l*3.94,f,.22,.21,6638398,-i*h)}}if(k(r?`slate`:`stone`,e,n-.092,t,r?u*2+.05:7.94,.18,8,r?p:0x998475),s){k(`matte`,e+2,n-.6,t+1,.75,2.7,.67,3354155);for(let n of[-2,0,2])k(`window`,e+n,m-1.6,t+3.86,.86,1.36,.04,o()<.6?0xffbe72:2762539);return}if(!r){if(i!==0)for(let r of[-1,1])for(let i of[-1,1]){k(`stone`,e+r*3.58,n+.46,t+i*3.58,.65,1.19,.65,0xa29181),k(`stone`,e+r*3.58,n+1.12,t+i*3.58,.84,.16,.84,0xe3ceaf);for(let a=0;a<4;a++)k(`stone`,e+r*(1.71+.46*a),n+.32,t+i*3.58,.22,.71,.22,0x99867c),k(`stone`,e+r*3.58,n+.32,t+i*(1.71+.46*a),.22,.71,.22,0x99867c);k(`stone`,e+r*2.52,n+.68,t+i*3.58,2,.17,.4,0xb4a193),k(`stone`,e+r*3.58,n+.68,t+i*2.52,.4,.17,2,0xb4a193)}return}let h=o()>.48?1:-1,g=.7+o()*.57;A(`Stack`,e+h*2.83,be({x:e,h:n,pitch:r},e+h*2.83),t-2.46,0,g),o()<.55&&N.push([e+h*2.83,be({x:e,h:n,pitch:r},e+h*2.83)+g*2.396,t-2.46]);let _=e-h*3.48;o()<.72&&A(`Dormer`,_,m-.68,t+1.36,-h*CC/2,.77+o()*.17),o()<.28&&A(`Stack`,e+h*2.84,m+.1,t+2.25,0,.58),o()<.32&&A(`Lamp`,e-h*2.86,m+.18,t-2.96,0,.87),o()<.4&&A(`Dormer`,_,m-.66,t-1.3,-h*CC/2,.83);for(let r of[-1,1]){for(let a=0;a<16;a++)v(`caps`,ie,b.stone,D(e+r*.484,n-.045,t-3.75+a*.5,1,.83,.535),[0xad836c,8610388,0x9d7763][(a+Math.abs(i))%3]);for(let i=0;i<3;i++)k(`metal`,e+r*.46,n+.074,t+i*2.4-2.4,.13,.02,.08,0xa88b5d);for(let i of[-1,1])k(`metal`,e+r*.46,n+.074,t+i*3.73,.14,.026,.13,0xbb8642)}}for(let e of F){if(!e.beam){ae(e);continue}let t=re(e.x,-20).h,n=re(e.x,-40).h,r=Math.atan2(n-t,12);for(let i of[-1,0,1])k(`wood`,e.x+i*.405,(t+n)/2-.092,-30,.397,.2,Math.hypot(12,n-t),0xb48e67,0,0,r);for(let i=-5;i<=5;i+=2)k(`metal`,e.x,(t+n)/2-.01+i*(n-t)/12,-30-i,1.3,.063,.14,0xb89062,0,0,r)}let oe=xC(e,t,r,i);for(let e of[-10,10])for(let t of[-50,-30]){for(let n of[-1,1])k(`wood`,e+n*3,3,t,.16,4.35,.17,8543296),k(`wood`,e+n*3,4.6,t,.3,.2,.3,0xb68959);k(`wood`,e,3.18,t,7,.28,1.2,9793882)}for(let{x:e,z:t,a:n,b:r}of we){let i=Math.atan2(r-n,2.1);for(let a=-2;a<=2;a++)k(`wood`,e,(n+r)/2-.02,t+a*.345,Math.hypot(2.1,r-n)+.38,.13,.33,0xbd9671,i);for(let a of[-1,1])k(`wood`,e,(n+r)/2-.16,t+a*.57,Math.hypot(2.1,r-n)+.22,.17,.18,7557952,i)}for(let e=9;e<=10;e++)for(let t=-16;t<=16;t++)ae({x:t*9.8+o(),z:-e*10+o(),h:8+o()*6,pitch:.6+o()*.65},!0);for(let[e,t,n]of[[-42,-88,1.13],[39,-88,1.21],[26,-87,.92],[-19,-87,.69],[-142,44,1.05],[142,8,.93]])A(`Crown`,e,8,t,0,n);for(let[e,t,n]of[[-38,-22,.84],[39,-37,.91],[-39,-57,.87],[39,-24,.9],[-39,-2,.82],[25,-74,.88],[-18,-74,.77]])k(`stone`,e,6.7,t,2.85*n,13.4,2.85*n,0xa99681),A(`Crown`,e,13.4,t,0,n);let I=dC(e,r),se=xx(i),ce=[];for(let t of et){let n,r=t.x+1,i=t.z-.54,a=be(t,r);if(t.id===`lamp`)a+=2.5;else if([`east`,`west`].includes(t.id)){let e=B.find(e=>e.id===t.id);r=e.x,i=e.z,a=e.y+.64}else if(t.id===`tower`)continue;else n=se.clone(),n.position.set(r,a+.037,i),n.rotation.z=-Math.atan(t.pitch),e.add(n),a+=.4;let o=new du(M);o.position.set(r,a,i),e.add(o);let s=new Z(new Th(.13),C);s.position.set(r,a+.28,i),e.add(s),ce.push({p:t,light:o,star:s,pickup:n})}let le=[];for(let[t,{geometry:n,mat:r,items:i}]of h){let a=new tf(n,r,i.length);i.forEach(([e,t],n)=>{a.setMatrixAt(n,e),a.setColorAt(n,_.setHex(t))}),a.receiveShadow=!r.isMeshBasicMaterial,a.castShadow=t!==`window`&&t!==`gold`&&t!==`matte`,e.add(a),i.length>=6&&i.length!==8&&(a.frustumCulled=!1,le.push({mesh:a,items:i,max:t===`caps`?62:t===`metal`||t===`gold`?88:151}))}let ue=hb(),de=ue.position;function fe(){if(ue.changed(t))for(let{mesh:e,items:t,max:n}of le){let r=0;for(let[i,a]of t){let t=i.elements,o=(t[12]-de.x)**2+(t[14]-de.z)**2;o>n*n||!ue.includes(e,i,o)||(e.setMatrixAt(r,i),e.setColorAt(r,_.setHex(a)),r++)}e.count=r,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}let pe=vC(e,i),he=new dp(2.1,10,24,1,!0),ge=new fg({transparent:!0,blending:2,depthWrite:!1,side:2,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(1.,.34,.12,.064*pow(1.-v.y,2.));}`}),_e=TC(0xff653b,{blending:2,transparent:!0,opacity:.68,map:p,depthWrite:!1,side:2}),ve=me.map(()=>{let t=new ds,n=new Z(new Eh(7.6,7.6),_e);n.rotation.x=-CC/2;let r=new Z(new eg(2.04,2.11,40),TC(0xff7048,{transparent:!0,opacity:.64,side:2}));r.rotation.x=-CC/2;let i=new Z(he,ge);return i.position.y=5,t.add(n,r,i),e.add(t),t}),ye=new g1(0xff993f,9,6);e.add(ye);let xe=new q,L=new q(0,0,1);return(n,r,i)=>{fe(),I(n,r);let a=n.clock,o=re(n.x,n.z);if(m.visible=!!o||n.y<1.6,m.rotation.set(-CC/2,0,0),m.position.set(n.x,.084,n.z),m.material.opacity=.86,o){let e=be(o,n.x);m.position.set(n.x,e+.035,n.z),m.rotation.set(-CC/2,0,Math.abs(n.x-o.x)>.55?-Math.sign(n.x-o.x)*Math.atan(o.pitch):0,`ZXY`),m.material.opacity=.95*Math.max(.12,1-(n.y-e))}if(i&&!o&&n.landed&&n.y>1.5){let{x:e,y:t,z:r}=n,a=(e,n)=>{let r=i.surface(e,n,t);return Math.abs(r-t)>.18?t:r};xe.set(a(e-.16,r)-a(e+.16,r),.32,a(e,r-.16)-a(e,r+.16)).normalize(),m.visible=!0,m.position.set(e,t+.037,r),m.quaternion.setFromUnitVectors(L,xe)}let p=c(n);d.intensity=4.12-3.54*p,f.intensity=.66-.34*p,u.intensity=1.22+.26*p,e.fog.far=148-42*p;let h=n.turn!==void 0;e.fog.color.setHex(h?3295317:s),h&&(d.intensity=1.36,f.intensity=.59,u.intensity=.69,e.fog.far=128),l(t,a,p,h),oe(a),d.target.position.set(n.x,n.y,n.z),d.position.copy(d.target.position).add(wC(-19,21,-24)),pe(a);for(let{light:e,star:t,p:i,pickup:o}of ce)o&&(o.visible=!r.includes(i.id)),t.visible=e.visible=!n.sceneId&&!r.includes(i.id),e.scale.setScalar((o?1.38:3)+.26*Math.sin(a*3)),n.answer!==void 0&&i.id===`lamp`&&(e.visible=!0,e.scale.setScalar(.24+n.answer*(1.55+.18*Math.sin(a*7)))),t.rotation.y=a*2,t.position.y=e.position.y+.3+.15*Math.sin(a*2);let g=ce.filter(e=>e.light.visible).sort((e,n)=>e.star.position.distanceTo(t.position)-n.star.position.distanceTo(t.position))[0];g&&ye.position.copy(g.star.position),ye.intensity=g?(10+Math.sin(a*9))*(n.answer??1):0,g?.pickup&&(ye.intensity*=.17),(n.sceneId===`west`||n.sceneId===`east`)&&(ye.position.set(n.x-.86,n.y+.85,n.z+1),ye.intensity=5.4),h&&(ye.position.set(n.x-1.42,n.y+1.79,n.z+1.02),ye.intensity=1.04+.086*Math.sin(a*7.7)),ve.forEach((e,t)=>{let{x:r,z:i}=te(me[t],a),o=re(r,i);e.visible=!!o&&!n.sceneId,o&&(e.position.set(r,be(o,r)+.175,i),e.rotation.z=Math.abs(r-o.x)<.55?0:-Math.sign(r-o.x)*Math.atan(o.pitch))})}}var tw=e=>document.querySelector(e),nw=G.clamp;async function rw({finish:e,interact:i,pause:a,step:o,soundscape:l,splash:u}){let f=tw(`canvas`),v=new bs,y=new f1(54,1,.08,230),b=matchMedia(`(pointer:coarse)`).matches,x=b||innerWidth<800||navigator.deviceMemory<=4,w=new _6({canvas:f,antialias:!1,powerPreference:`high-performance`,alpha:!1});w.shadowMap.enabled=!0,w.shadowMap.type=1;let T=new C7().setMeshoptDecoder(wS),E=new T_,D={},[A,j]=await Promise.all([T.loadAsync(`./atelier.glb`),T.loadAsync(x?`./lea-small.glb`:`./lea.glb`),...[`complexion`,`velvet`,`leather`,`velvet-n`,`leather-n`,`city`,`clouds`,`ripples`,`wood`,`slate`,`stone`,`plaster`,`wood-n`,`slate-n`,`stone-n`,`plaster-n`].map(async e=>{let t=D[e]=await E.loadAsync(`./`+e+`.webp`);e===`complexion`&&(t.flipY=!1),!e.endsWith(`-n`)&&e!==`ripples`&&e!==`complexion`&&(t.colorSpace=ui)})]),M=1,ee=0,te=0;function ne(){let e=innerWidth/innerHeight;y.aspect=e,y.fov=e<1?68:54,y.updateProjectionMatrix(),w.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((x?1e6:22e5)/(innerWidth*innerHeight)),x?1.55:1.75)*M),w.setSize(innerWidth,innerHeight,!1)}ne(),addEventListener(`resize`,ne);let re=Tb(w,v,y,x),ie=ew(v,y,A.scene,D,x),F=await S7(v,T,D,x);gb(v,_0.lights_fragment_begin);let oe=n8(v,F,D),I=e8(v,F,e),se,ce={};function de(e){if(!e.roof)return e;if(e.trail)return h({x:0,z:74,y:0},e.trail).to;for(let t=4;t<=13;t+=.5)for(let[n,r]of[[0,t],[0,-t],[t,0],[-t,0]])if(!F.blocked(e.x+n,e.z+r)&&F.surface(e.x+n,e.z+r,0)<1)return{x:e.x+n,z:e.z+r};return e}let me=j.scene;v.add(me),me.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1)});let he=nC(v,me,D,x),ge=bb(me),be=new f0(me),xe=Object.fromEntries(j.animations.map(e=>[e.name,be.clipAction(e)]));for(let e of[xe.Leap,xe.Land])e.setLoop(wr,1),e.clampWhenFinished=!0;let Se=0,we,B,nt=0,rt=0,at,ct=!1,lt=[],ut,dt,ft,pt,mt=0,ht=.34,gt=new Set,_t,vt,yt=0,bt=0,xt=!1,St=!1,Ct=[],V,H,wt=0,Tt,Et=0,en=0,tn=Math.PI,nn=tw(`#stick`),rn=tw(`#hint`),an=tw(`#act`),on=tw(`#marker`),sn=(e,t=4)=>{rn.textContent=e,wt=V.clock+t};function cn(){gt.clear(),vt=_t=null,yt=bt=0,xt=!1,nn.firstElementChild.style.transform=``}let ln,un=0,dn=!1;function fn(){St&&(H?(dn=!0,H.kind===`low`&&!V.low&&hn(),H.id===`climb`?(V.low=!1,tw(`#hide`).textContent=`Crouch`,V.grip=H.grip,V.landed=!1,V.mantle=0,V.vx=V.vz=V.vy=0,mt=Math.atan2(-V.grip.dx,-V.grip.dz),ht=.16,H=null):H.id===`cable`?(oe.mount(V,H),mt=Math.atan2(-H.dx,-H.dz)+.47,ht=I.state?.race.id===`run10`?.62:.34,H=null):i(H)):!V.grip&&!V.ride&&sn(tw(`#course`).textContent,2))}an.onclick=fn;function pn(){if(H?.id===`rise`)return fn();xt=!0}tw(`#jump`).onpointerdown=e=>{e.preventDefault(),pn()},tw(`#pause`).onclick=a;function mn(){mt=Se,ht=V.y<3?.12:.34}tw(`#focus`).onclick=mn;function hn(){V.grip||V.ride||V.lift||(V.low=!V.low,tw(`#hide`).textContent=V.low?`Stand`:`Crouch`,sn(V.low?`The watch cannot spot you while crouched.`:`Standing`,2))}tw(`#hide`).onclick=hn,addEventListener(`keydown`,e=>{St&&(!e.shiftKey&&!e.code.startsWith(`Shift`)&&(gt.delete(`ShiftLeft`),gt.delete(`ShiftRight`)),gt.add(e.code),e.repeat||(e.code===`Space`&&(e.preventDefault(),pn()),e.code===`KeyC`&&hn(),e.code===`KeyE`&&fn(),(e.code===`KeyM`||e.code===`Escape`)&&a(),e.code===`KeyG`&&mn(),e.code===`KeyR`&&(mt=0,ht=.34)))}),addEventListener(`keyup`,e=>gt.delete(e.code)),addEventListener(`blur`,()=>{cn(),St&&a()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&St&&a()}),f.onpointerdown=e=>{St&&(f.setPointerCapture(e.pointerId),_t=e)},f.onpointermove=e=>{_t?.pointerId===e.pointerId&&(mt-=(e.clientX-_t.clientX)*.006,ht=nw(ht+(e.clientY-_t.clientY)*.004,-.6,1.04),_t=e)},f.onpointercancel=f.onpointerup=e=>{_t?.pointerId===e.pointerId&&(_t=null)},nn.onpointerdown=e=>{nn.setPointerCapture(e.pointerId),vt=e.pointerId,nn.onpointermove(e)},nn.onpointermove=e=>{if(vt!==e.pointerId)return;let t=nn.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,i=Math.max(37,Math.hypot(n,r));yt=n/i,bt=r/i,nn.firstElementChild.style.transform=`translate(`+yt*34+`px,`+bt*34+`px)`},nn.onpointercancel=nn.onpointerup=e=>{vt===e.pointerId&&(yt=bt=0,vt=null,nn.firstElementChild.style.transform=``)};let gn=new q,_n=new q,vn=new tf(new Th(.071),new vu({color:0xffcb71,transparent:!0,opacity:.83}),7);vn.frustumCulled=!1,v.add(vn);let yn=rC(v),bn=new us;function xn(e){if(!St)return;let a=Math.max(0,(e-Tt)*.001),f=Math.min(a,.2);if(Tt=e,a>0&&a<.5&&(ee++,te+=a),ee>=60||te>.52&&ee/te<36){let e=ee/te,t=M;e<36?M=Math.max(.6,M*(e<23?.76:.88)):e>52&&(M=Math.min(1,M+.05)),t!==M&&ne(),ee=te=0}let p=(e,t)=>Number(gt.has(e)||gt.has(t));mt+=f*1.95*(p(`KeyQ`)-p(`KeyF`));let g=p(`KeyD`,`ArrowRight`)-p(`KeyA`,`ArrowLeft`)+yt,v=p(`KeyS`,`ArrowDown`)-p(`KeyW`,`ArrowUp`)+bt,x=Math.max(1,Math.hypot(g,v))*(p(`ShiftLeft`,`ShiftRight`)?2.8:1),w=Math.sin(mt),T=Math.cos(mt),E=Math.max(1,Math.ceil(f*120)),D=V.landed,O=V.grip;if(V.ride)oe.step(V,f),xt=!1;else for(let e=0;e<E;e++){let e=ae(V,F,f/E,(g*T+v*w)/x,(v*T-g*w)/x,xt);xt=!1,e&&(tw(`#hide`).textContent=`Crouch`,sn(e,2.4),e.startsWith(`Back on`)&&u())}let k=r(V.x,V.z)!==void 0&&V.y<.4;l(V);let A=Math.hypot(V.vx,V.vz);if(A>.4){let e=Math.atan2(V.vx,V.vz)-tn;tn+=Math.atan2(Math.sin(e),Math.cos(e))*(1-Math.exp(-f*17))}V.ride&&(tn=Math.atan2(V.ride.dx,V.ride.dz)),V.grip&&(tn=Math.atan2(V.grip.dx,V.grip.dz)),me.position.set(V.x,V.y-.035,V.z),me.rotation.y=tn,me.rotation.x=-Math.cos(tn)*V.climb*1.4,me.rotation.z=Math.sin(tn)*V.climb*1.4,V.landed?(O?((O.y===7.06||O.scaffold||O.mill)&&(ht=.34),nt=0,ct=!1,ut=null):!D&&rt>.16&&(nt=.235),rt=0):(rt+=f,nt=0);let j=V.ride?xe.Cable:V.grip?V.mantle?xe.Mantle:V.grip.y-V.y>1.8?xe.Climb:xe.Hang:V.low&&V.landed?A>.4?xe.Sneak:xe.Low:rt>0?xe.Leap:nt>0?xe.Land:A>3.6?xe.Run:A>.55?xe.Walk:xe.Idle;if(j!==pt){let e=j===xe.Land?.064:j===xe.Leap?.095:.13;pt?.fadeOut(e),pt=j,pt.reset().fadeIn(e).play(),pt===xe.Run&&(pt.time=.29)}if(nt-=f,pt===xe.Mantle&&(pt.paused=!0,pt.time=V.mantle*pt.getClip().duration),pt===xe.Leap&&(pt.paused=!0,pt.time=Math.min(1,Math.max(0,(8.35-V.vy)/16.7))*pt.getClip().duration),pt===xe.Climb&&(pt.paused=!0,pt.time=(V.y-V.grip.start)/vb%1*pt.getClip().duration),ge.reset(),be.update(f),ge.apply(V),he(f,V,A),V.landed&&(A>.7||!D)&&((Et+=f*A)>2.26||!D)){Et=0;let e=k||Math.abs(V.y-m.h)<.1&&Math.abs(V.x+17)<1.61&&V.z>=48&&V.z<=58.34||V.y<1&&Math.abs(V.z+30)<6.01||Math.abs(V.y-4.94)<.1&&Math.abs(V.x)<6&&V.z>10&&V.z<30;o(!D,e)}let se=V.grip?.scaffold?2.45+1.47*G.smoothstep(V.mantle,.65,1):3.92,ce=se*Math.cos(ht);_n.set(V.x,V.y+1.12,V.z);let ve=I.state?.race.id===`run10`&&V.z>-28&&V.y<3||Ct.includes(`rise`)&&V.y>8&&!V.grip&&!V.ride&&Math.abs(V.x)<34&&V.z<4&&V.z>-74;en=G.damp(en,ve?.82:0,7,f);let _t=V.grip?.mill?.87*Math.sin(Math.PI*Math.min(1,V.y/it.y)):0,vt=Math.sin(mt+_t)*ce+T*en,nn=Math.cos(mt+_t)*ce-w*en;gn.set(V.x+vt,V.y+1.27+se*Math.sin(ht),V.z+nn);for(let e=.13;e<=1.02;e+=.045){let t=_n.x+vt*e,n=_n.z+nn*e,r=_n.y+(gn.y-_n.y)*e;if(F.cameraWall(t,n,r)||F.surface(t,n,r)>r||r>3.1&&V.y<2&&Math.abs(Math.abs(t)-17)<4.2&&Math.abs(n-45)<4){gn.lerp(_n,1-Math.max(.14,e-.06));break}}gn.distanceTo(_n)<1.02&&(gn.y+=.57),y.position.x=gn.x,y.position.z=gn.z,y.position.y=G.damp(y.position.y,gn.y,11,f),_n.y=y.position.y-(gn.y-_n.y)*.76,_n.x+=T*en*.48,_n.z-=w*en*.48,y.lookAt(_n),y.updateMatrixWorld(),ie(V,Ct,F),V.lampHeight=et[0].h,V.metLuc=Ct.includes(`lamp`);let cn=_(Ct,at),pn=cn||st(Ct,at);V.pickup=cn?.object,V.evidence=!I.state&&!pn&&!Ct.includes(`rise`)?P(Ct,at):null,V.signalLit=Ct.includes(`signal`)||Ct.includes(`rise`),V.warned=Ct.includes(`ferrymen`),V.diverted=Ct.includes(`east`)&&Ct.includes(`west`)||I.state?.race.id===`run10`,F.update(y,V),V.clock>wt&&(rn.textContent=``);let mn=I.update(V,y,f);if(!St)return;let hn=pn||!Ct.includes(`rise`)||at===`garden`&&!Ct.includes(`line3`),Sn=L(Ct),Cn=pn||(hn?P(Ct,at):N(Ct,at)),wn=le(V),Tn=hn||V.y<7||V.z>4||Math.abs(V.x)>34||V.z<-74,En=!mn&&hn&&(!pn||pn.trail)&&h(V,Cn.trail||Cn),er,tr,nr;if(Tn){let e=En?En.to:pn?de(pn):hn?Cn:de({...Cn,roof:!0});(!we||dt!==Cn||ue(V,we)>1.35||ue(V,B)<.85&&ue(B,e)>.1||we.high!==V.y>3||we.tag!==e.tag)&&(we={x:V.x,z:V.z,high:V.y>3,tag:e.tag},B=V.y>3?e:R(F.blocked,V,e)[0]),dt=Cn,ut=null,lt=[];let n=(!hn||pn?.roof)&&(ue(V,e)<2.1||V.y>3);if(er=n?{...Cn,h:F.surface(Cn.x,Cn.z,15,!0)}:{...B,h:0},tr=pn?.roof&&V.y>3?`Cross the roof`:n&&V.y>3?`Return to the old town`:n?`Face wall · Leap to climb`:V.y>3?`Descend to street`:ue(B,e)<.3?`Approach the marker`:`Next turn`,H=pn?V.landed&&(pn.roof?V.y>3:V.y<2)&&ue(pn,V)<(pn.object?1.36:2.35)?pn:null:V.landed&&V.y<2?[...hn&&!Cn.roof?[Cn]:[],...Ct.includes(`line3`)?[]:[pe[5]]].find(e=>ue(e,V)<2.13):null,En&&((V.y>3||ue(B,En.to)<.25||En.grip)&&(er=En.to,tr=er.label,nr=er.tag),Cn.roof&&(H=t(V,Cn)?Cn:null),En.grip&&V.landed)){let e=F.edge(V,En.grip.x-V.x,En.grip.z-V.z);e&&((Cn.trail||Cn)!==d||e.y===4.94)&&(H={id:`climb`,action:En.action,grip:e},tr=`Climb here`)}}else(wn!==ut&&V.landed||!ut||Cn!==dt)&&(ut=wn,dt=Cn,lt=ye(wn,dt,ct)),er=lt[1]||dt,tr=lt[1]?z(ut,er):`Approach the marker`,H=V.landed?[...Sn,...et.slice(4).filter(e=>!Ct.includes(e.id))].find(e=>ue(e,V)<2.65):null;if(mn){if(H=null,er={...mn,h:mn.y},I.state.race.id===`run10`){if(mn.level===.16)tr=V.landed?V.z<-23.33?b?`Leap now`:`Space to leap`:`Run to the gold strip`:`Land on the lift`;else if(mn.level===3.48)tr=`Leap to the gallery`;else if(!mn.high)tr=`Drop to the quay`;else if(mn.x===it.x){er={x:it.x,z:it.z+1,h:.28},tr=`Find the brass ladder`;let e=ot(V)&&F.edge(V,0,-1);V.landed&&e?.mill&&(H={id:`climb`,action:`Climb the mill`,grip:e})}else tr=V.ride?`Cross the mill`:`Reach the cable`,H=V.landed&&oe.near(V)}else if(mn.deck)tr=`Land on the barge`;else if(k)tr=`Leap to the quay`;else if(mn.level===4.12){let e=S.find(e=>e.south>mn.z&&e.north<mn.z);if(V.y<3){let t=V.z>(e.south+e.north)*.5;er={x:-34,z:t?e.south:e.north,h:0},tr=`Climb the ladder`;let n=F.edge(V,0,t?-1:1);n?.ladder&&Math.abs(er.z-n.z)<.1&&V.landed&&(H={id:`climb`,action:`Climb the ladder`,grip:n})}else tr=V.z>e.south?`Leap at the gold strip`:`Run the arcade`}else if(mn.level&&V.y<3){let[e,t,r]=n[+(mn.x>1)];er={x:e,z:t+r*.086,h:0},tr=`Leap at the ladder`}else tr=mn.high&&V.y<3?`Climb to ring`:mn.high?`High ring`:`Street ring`}if(!H&&!mn&&Tn&&(!hn||pn?.roof)&&V.landed&&V.y<1&&er.h>3){let e=F.edge(V,Cn.x-V.x,Cn.z-V.z);e&&Math.hypot(e.x-Cn.x,e.z-Cn.z)<6&&(H={id:`climb`,action:`Climb to the roof`,grip:e},tr=`Climb here`)}if(!mn&&V.landed&&V.y<1&&!H&&(H=tb(V,dt)),!H&&V.landed&&(H=oe.near(V)),En&&H?.id===`cable`&&En.to===c&&(tr=`Slide to the street`),!mn&&H?.journey&&!H.object){if(i(H),!St)return;H=null}if(ln!==H&&(ln=H,dn=!1,un=0),!mn&&!dn&&H===dt&&(!pn?.journey&&pn||[`market`,`press`,`court`,`church`].includes(dt.id))&&(dt.kind!==`low`||V.low)&&(un=A<.35?un+f:0)>.46&&(fn(),!St))return;H?.id===`climb`&&En?.grip&&(er={...En.grip,h:1.75});let rr=!mn&&!hn&&!Tn&&H!==dt&&Ce(V,lt);yn(rr),rr&&(tr=rr.align?`Return to roof centre`:rr.now?b?`Leap now`:`Space to leap`:`Run to the gold band`);let ir=!mn&&!Tn&&!V.landed;ir&&(tr=er.beam?`Land on the beam`:`Land on the roof`);let ar=rr?.align?ut:er,or=ar.x-V.x,sr=ar.z-V.z,cr=En?.grip||En?.look||rr?.aim||(En?.jump?(dt.trail||dt)===m?m:{x:-4.25,z:15.5}:er);Se=Math.atan2(V.x-cr.x,V.z-cr.z);let lr=Math.atan2(or*T-sr*w,-or*w-sr*T),ur=tw(`#heading`);ur.style.transform=`rotate(`+lr+`rad)`;let dr=mn?.level===C;tw(`#course`).textContent=rr?.now||ir||dr&&V.z<-23.33?tr:tr+`  ·  `+Math.max(0,Math.round(rr?rr.metres:dr?V.z+24.18:ue(er,V)))+` m`,an.hidden=!H,H&&(an.textContent=(b?``:`E  ·  `)+(H.kind===`low`&&!V.low?`Crouch to read`:H.action)),tw(`#task`).textContent=dt.title+`  ·  `+Math.round(ue(dt,V))+` m`;let fr=pn?.journey&&fe.find(e=>e.id===pn.journey);tw(`#chapter`).textContent=fr?fr.name+` · `+(pn.index+1)+` / `+fr.steps.length:pn?tt[pn.folio].name+`  ·  `+(pn.index+1)+` / `+tt[pn.folio].steps.length:hn?`Prologue   /   The seal`:dt.id===`lamp`?`I   /   The dead man`:dt.id===`tower`?`III   /   One rope`:`II   /   The sluices`,tw(`#thread`).textContent=(V.z>4||Math.abs(V.x)>35?Ee(V):_e(wn))+`  ·  `+(Ct.includes(`lamp`)?`Wheels `+Ct.filter(e=>[`west`,`east`].includes(e)).length+` / 2   ·   `:``)+`Cord `+Te(Ct)+` / 3`;let pr=!!(V.grip||V.ride||V.lift||H&&I.state?.race.id===`run10`);if(tw(`#compass`).hidden=H===dt||pr||!!(En&&H),tw(`#focus`).hidden=H===dt||pr,mn){let{race:e,elapsed:t,index:n}=I.state;tw(`#chapter`).textContent=e.title,tw(`#task`).textContent=t.toFixed(1)+` s   ·   Ring `+n+` / `+(e.gates.length-1);let r=b&&e.id===`run10`&&!pr&&mn.high&&V.landed&&Math.abs(lr)>.57&&(mn.x===it.x||V.y>12);tw(`#thread`).textContent=r?`Tap Face goal to turn`:`Gold seal · `+e.par+` s`}let mr=gn.set(ar.x,ar.h+(nr&&nr!==`Climb`?1.32:lt[1]?1.45:2.6),ar.z).project(y);(mr.z>1||Math.abs(lr)>1.38)&&(mr.x=lr>0?2:-2,mr.y=0),on.style.left=nw(50+mr.x*50,7,93)+`%`,on.style.top=nw(50-mr.y*50,22,82)+`%`,on.style.opacity=H===dt||pr||nr&&H?0:1,on.classList.toggle(`turn`,!mn&&Tn&&tr===`Next turn`),on.lastElementChild.textContent=nr||(mn||lt[1]?``:tr===`Next turn`?`Turn`:tr===`Descend to street`?`Street`:H?.id===`climb`?`Climb`:dt.id===`market`?`Fruit seller`:`Goal`);let hr=V.landed&&!V.low&&F.edge(V,Math.sin(tn),Math.cos(tn));tw(`#jump`).textContent=V.lift?V.lift.time<2.28?`Rising`:`Leap`:hr?`Climb`:`Leap`,hr&&!H&&(wt=V.clock+.09,rn.textContent=hr.ladder||hr.y===4.94?b?`Move toward the ladder · Tap Climb`:`Move toward the ladder · Space to climb`:b?`Move into the wall · Tap Climb`:`Move into the wall  ·  Space to climb`),mn?.level===4.94&&I.state.index===3&&V.y>=4.94-.1&&V.z>21.6&&(rn.textContent=b?`Leap just before the gold strip`:`Run and press Space just before the gold strip`,wt=V.clock+.09),(En?.jump&&V.landed&&ue(er,V)<5.5||mn?.level===4.12&&tr===`Leap at the gold strip`&&V.landed)&&(rn.textContent=b?`Run · Tap Leap on the gold strip`:`Run · Press Space on the gold strip`,wt=V.clock+.09),rr&&!rr.align&&rr.metres<6&&!V.low&&!H&&(A>.4||V.clock>=wt)&&(rn.textContent=b?`Keep running · Tap Leap on the gold band`:`Keep running · Space on the gold band`,wt=V.clock+.09),mn&&I.state.race.id===`run10`&&!H&&!pr&&mn.high&&V.landed&&(mn.x===it.x||V.y>12)&&(rn.textContent=b?`Tap Face goal, then run forward`:`G to turn · W to run`,wt=V.clock+.09),rn.classList.toggle(`aboard`,!!V.lift),V.lift&&(rn.textContent=V.lift.time<2.28?`Riding the freight lift`:b?`Tap Leap to cross to the gallery`:`Space · Leap to the gallery`,wt=V.clock+.09);let gr=Math.abs(V.z+30);if(V.y<.4&&V.landed&&!H&&(k||gr>6&&gr<10&&s.some(e=>Math.abs(V.x-e)<1.9))&&(rn.textContent=k?`Run to the gold strip · Leap to the far bank`:`Run and jump at the gold strip to board the barge`,wt=V.clock+.09),tw(`#risk`).hidden=V.risk<.01,tw(`meter`).value=V.risk,vn.count=0,V.y<.3&&!H&&!mn&&er.h<1&&Math.abs(lr)<1.57){let e=Math.hypot(or,sr);for(let t=0;t<7;t++){let n=1.44+t*1.44+V.clock*1.35%1.44;if(n>=e)break;bn.position.set(V.x+or*n/e,.16+.043*Math.sin(t+V.clock*4),V.z+sr*n/e),bn.rotation.y=V.clock,bn.scale.setScalar(1.02-t*.088),bn.updateMatrix(),vn.setMatrixAt(vn.count++,bn.matrix)}vn.instanceMatrix.needsUpdate=!0}re(V,f),ft=requestAnimationFrame(xn)}return{duration:pb,direct(e){let t=y.position.clone();yn(null),vn.visible=!1,ge.reset(),be.stopAllAction(),pt=xe.Idle,pt.reset().play();let n=0;return{draw(t){let r=nw(t-n,.001,.05);n=t;let i=fb(e,t,y,me,V.clock);i.diverted=Ct.includes(`east`)&&Ct.includes(`west`),i.warned=Ct.includes(`ferrymen`),i.signalLit=Ct.includes(`signal`)||Ct.includes(`rise`),i.vx=i.vz=0,ge.reset(),be.update(r),he(r,i,0),ge.apply(i),ie(i,Ct),F.update(y,i),mb(y,i),re(i,r)},close(){vn.visible=!0,y.position.copy(t),ne()}}},get race(){return I.state},startRace(e){se??=V.checkpoint,oe.step({},0),I.start(e,V),H=null,mt=Math.atan2(e.gates[0].x-e.gates[1].x,e.gates[0].z-e.gates[1].z),tn=mt+Math.PI,ht=V.y<3?.12:.34,y.position.y=V.y+2.7,tw(`#hide`).textContent=`Crouch`},leaveRace(){I.stop(),oe.step({},0),V.spawn(se),se=null,mt=0,y.position.y=V.y+2.7,ht=V.y<3?.12:.34,ut=we=H=null},begin(e){ln=null,ce=e?.best||{},se=null,I.stop(),oe.step({},0),rt=nt=0,V=new ve(e?.position||{x:0,z:74,y:0,city:!0}),F.recover(V),we=null,tn=Math.PI,mt=0,ht=V.y<3?.12:.34,tw(`#hide`).textContent=`Crouch`,y.position.y=V.y+2.7,V.jumps=e?.jumps||0,V.falls=e?.falls||0,at=e?.selected,ct=e?.safe||!1,ut=null,Ct=e?.done||[],H=null,e&&!e.position.city&&!Ct.includes(`rise`)&&Ct.push(`rise`),sn(e?.position?.y>9&&Ct.includes(`rise`)?b?`Run forward · Tap Leap at the gold band`:`Hold W · Press Space at each gold band · G to face the next roof`:b?`Move with the stick · Drag to look · Leap at the edge`:`G to face the diamond  ·  Space to leap or climb  ·  M for cases and routes`,8)},stop(){St=!1,cancelAnimationFrame(ft),cn()},resume(e){e&&sn(e,5),St||(St=!0,Tt=performance.now(),xn(Tt))},town:F,rig:oe,approach:de,go(e,t,n=0){ln=null,oe.step({},0),V.spawn({x:e,z:t,y:n,city:!0}),tw(`#hide`).textContent=`Crouch`,mt=0,ht=n<3?.12:.34,y.position.y=n+2.3,ut=we=null,H=null,at=null},quay(e){let t=F.streetPoint(V,e,15);if(!t)return!1;let n=de({...e,roof:!0}),r=R(F.blocked,t,n)[0];return this.go(t.x,t.z),V.low=!1,tw(`#hide`).textContent=`Crouch`,mt=Math.atan2(t.x-r.x,t.z-r.z),tn=mt+Math.PI,this.track(e.id,!0),!0},ascend(){mt=0,ht=.14,V.grip={...k,start:0,t:0,px:V.x,pz:V.z},V.landed=!1,V.vx=V.vz=0,V.mantle=0,at=null},collected(e){H=null,we=null;let t=e===O?p:e===g?m:e===m?c:{x:0,z:13};Se=Math.atan2(V.x-t.x,V.z-t.z),mn(),e===O&&(ht=.48),e===d&&(ht=.64),sn(e.reply,5)},track(e,t){at=e,ct=t,ut=we=null},get save(){return{best:ce,jumps:V.jumps,falls:V.falls,done:Ct,position:se||V.checkpoint,selected:at,safe:ct}},get player(){return V},stats(){return{...w.info.render,scale:M,compact:x,motion:pt?.getClip().name}}}}export{rw as createWorld};