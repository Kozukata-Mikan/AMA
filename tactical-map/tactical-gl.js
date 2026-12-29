/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uu=0,Nc=1,Fu=2;var is=1,Ou=2,Ws=3,Ni=0,ln=1,Ee=2,ss=0,Xs=1,Hr=2,Uc=3,Fc=4,Ra=5;var rs=100,Bu=101,ku=102,zu=103,Vu=104,Gu=200,Pa=201,Hu=202,Wu=203,Oc=204,Wr=205,Xu=206,qu=207,Yu=208,Zu=209,Ju=210,ju=211,Ku=212,$u=213,Qu=214,Xo=0,qo=1,Yo=2,Ls=3,Zo=4,Jo=5,jo=6,Ko=7,Ia=0,tf=1,ef=2,Qn=0,Bc=1,kc=2,zc=3,Vc=4,Gc=5,Hc=6,Wc=7;var Xc=300,os=301,qs=302,La=303,Da=304,Ei=1e3,Jn=1001,$o=1002,Ze=1003,nf=1004;var Xr=1005;var ke=1006,Na=1007;var wn=1008;var dn=1009,qc=1010,Yc=1011,Ys=1012,Ua=1013,Xn=1014,Pn=1015,qn=1016,Fa=1017,Oa=1018,as=1020,Zc=35902,Jc=35899,jc=1021,Kc=1022,Yn=1023,ui=1026,mi=1027,Ui=1028,Ba=1029,Fi=1030,ka=1031;var za=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,Va=35840,Ga=35841,Ha=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,Za=37488,Ja=37489,jr=37490,ja=37491,Ka=37808,$a=37809,Qa=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,Kr=36285,gl=36286;var hr=2300,Qo=2301,Ho=2302,Sc=2303,wc=2400,Tc=2401,Ac=2402;var sf=3200;var $r=0,rf=1,gi="",yn="srgb",ur="srgb-linear",fr="linear",Me="srgb";var Wo=7680;var of=519,af=512,lf=513,cf=514,$c=515,hf=516,uf=517,Qc=518,th=519,ff=35044,In=35048;var eh="300 es",Rn=2e3,Ds=2001;function Dp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Np(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function df(){let n=dr("canvas");return n.style.display="block",n}var Qh={},Ns=null;function nh(...n){let t="THREE."+n.shift();Ns?Ns("log",t,...n):console.log(t,...n)}function pf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=pf(n);let t="THREE."+n.shift();if(Ns)Ns("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=pf(n);let t="THREE."+n.shift();if(Ns)Ns("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function rr(...n){let t=n.join(" ");t in Qh||(Qh[t]=!0,ne(...n))}function mf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gf={[Xo]:Xo,[Yo]:jo,[Zo]:Zo,[Ls]:Jo,[qo]:qo,[jo]:Yo,[Ko]:Ko,[Jo]:Ls},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,or=Math.PI/180,Us=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function ih(n,t){return(n%t+t)%t}function Up(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fp(n,t,e){return n!==t?(e-n)/(t-n):0}function ar(n,t,e){return(1-e)*n+e*t}function Op(n,t,e,i){return ar(n,t,1-Math.exp(-e*i))}function Bp(n,t=1){return t-Math.abs(ih(n,t*2)-t)}function kp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gp(n,t){return n+Math.random()*(t-n)}function Hp(n){return n*(.5-Math.random())}function Wp(n){n!==void 0&&(tu=n);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xp(n){return n*or}function qp(n){return n*Us}function Yp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(n,t){if(t.constructor===Float32Array)return n;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _f(n,t){if(t.constructor===Float32Array)return n;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var xi={DEG2RAD:or,RAD2DEG:Us,generateUUID:ls,clamp:ce,euclideanModulo:ih,mapLinear:Up,inverseLerp:Fp,lerp:ar,damp:Op,pingpong:Bp,smoothstep:kp,smootherstep:zp,randInt:Vp,randFloat:Gp,randFloatSpread:Hp,seededRandom:Wp,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:Zp,floorPowerOfTwo:sh,setQuaternionFromProperEuler:Jp,normalize:_f,denormalize:xf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*y;m<0&&(f=-f,d=-d,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);p=Math.sin(p*M)/S,a=Math.sin(a*M)/S,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+y*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new V,eu=new $e,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],M=s[1],S=s[4],x=s[7],v=s[2],w=s[5],_=s[8];return r[0]=o*y+a*M+l*v,r[3]=o*m+a*S+l*w,r[6]=o*p+a*x+l*_,r[1]=c*y+h*M+u*v,r[4]=c*m+h*S+u*w,r[7]=c*p+h*x+u*_,r[2]=f*y+d*M+g*v,r[5]=f*m+d*S+g*w,r[8]=f*p+d*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tc=new ae,nu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var pe=jp();function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=dr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hi(e[i]/255)*255):e[i]=hi(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var $p=0,nc=new V,un=class n extends Vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=ke,o=wn,a=Yn,l=dn,c=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ls(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Xc;un.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(d+1)/2,v=(p+1)/2,w=(h+f)/4,_=(u+y)/4,b=(g+m)/4;return S>x&&S>v?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=_/i):x>v?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=b/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=_/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends Vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,y,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qp,t,tm)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Mi.crossVectors(i,xn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Mi.crossVectors(i,xn)),Mi.normalize(),_o.crossVectors(xn,Mi),s[0]=Mi.x,s[4]=_o.x,s[8]=xn.x,s[1]=Mi.y,s[5]=_o.y,s[9]=xn.y,s[2]=Mi.z,s[6]=_o.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],M=i[3],S=i[7],x=i[11],v=i[15],w=s[0],_=s[4],b=s[8],E=s[12],T=s[1],C=s[5],L=s[9],P=s[13],A=s[2],R=s[6],U=s[10],D=s[14],G=s[3],F=s[7],k=s[11],B=s[15];return r[0]=o*w+a*T+l*A+c*G,r[4]=o*_+a*C+l*R+c*F,r[8]=o*b+a*L+l*U+c*k,r[12]=o*E+a*P+l*D+c*B,r[1]=h*w+u*T+f*A+d*G,r[5]=h*_+u*C+f*R+d*F,r[9]=h*b+u*L+f*U+d*k,r[13]=h*E+u*P+f*D+d*B,r[2]=g*w+y*T+m*A+p*G,r[6]=g*_+y*C+m*R+p*F,r[10]=g*b+y*L+m*U+p*k,r[14]=g*E+y*P+m*D+p*B,r[3]=M*w+S*T+x*A+v*G,r[7]=M*_+S*C+x*R+v*F,r[11]=M*b+S*L+x*U+v*k,r[15]=M*E+S*P+x*D+v*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],M=l*d-c*f,S=a*d-c*u,x=a*f-l*u,v=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return e*(y*M-m*S+p*x)-i*(g*M-m*v+p*w)+s*(g*S-y*v+p*_)-r*(g*x-y*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],M=e*a-i*o,S=e*l-s*o,x=e*c-r*o,v=i*l-s*a,w=i*c-r*a,_=s*c-r*l,b=h*y-u*g,E=h*m-f*g,T=h*p-d*g,C=u*m-f*y,L=u*p-d*y,P=f*p-d*m,A=M*P-S*L+x*C+v*T-w*E+_*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=(a*P-l*L+c*C)*R,t[1]=(s*L-i*P-r*C)*R,t[2]=(y*_-m*w+p*v)*R,t[3]=(f*w-u*_-d*v)*R,t[4]=(l*T-o*P-c*E)*R,t[5]=(e*P-s*T+r*E)*R,t[6]=(m*x-g*_-p*S)*R,t[7]=(h*_-f*x+d*S)*R,t[8]=(o*L-a*T+c*b)*R,t[9]=(i*T-e*L-r*b)*R,t[10]=(g*w-y*x+p*M)*R,t[11]=(u*x-h*w-d*M)*R,t[12]=(a*E-o*C-l*b)*R,t[13]=(e*C-i*E+s*b)*R,t[14]=(y*S-g*v-m*M)*R,t[15]=(h*v-u*S+f*M)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,M=l*c,S=l*h,x=l*u,v=i.x,w=i.y,_=i.z;return s[0]=(1-(y+p))*v,s[1]=(d+x)*v,s[2]=(g-S)*v,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+S)*_,s[9]=(m-M)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,h=1/a,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Rn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Rn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ds)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Rn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Rn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ds)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_s=new V,On=new oe,Qp=new V(0,0,0),tm=new V(1,1,1),Mi=new V,_o=new V,xn=new V,su=new oe,ru=new $e,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},em=0,ou=new V,ys=new $e,ri=new oe,yo=new V,Ks=new V,nm=new V,im=new $e,au=new V(1,0,0),lu=new V(0,1,0),cu=new V(0,0,1),hu={type:"added"},sm={type:"removed"},vs={type:"childadded",child:null},ic={type:"childremoved",child:null},ze=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new jn,i=new $e,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ae}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yo.copy(t):yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ks,yo,this.up):ri.lookAt(yo,Ks,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ri),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),vs.child=t,this.dispatchEvent(vs),vs.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new V(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function sc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=ih(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return pe.workingToColorSpace(nn.copy(this),t),Math.round(ce(nn.r*255,0,255))*65536+Math.round(ce(nn.g*255,0,255))*256+Math.round(ce(nn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=yn){pe.workingToColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(vo);let i=ar(bi.h,vo.h,e),s=ar(bi.s,vo.s,e),r=ar(bi.l,vo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ot;Ot.NAMES=yf;var gr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new V,oi=new V,rc=new V,ai=new V,Ms=new V,bs=new V,uu=new V,oc=new V,ac=new V,lc=new V,cc=new Te,hc=new Te,uc=new Te,Ai=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),oi.subVectors(i,e),rc.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(oi),l=Bn.dot(rc),c=oi.dot(oi),h=oi.dot(rc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),oi.subVectors(t,e),Bn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ms.subVectors(s,i),bs.subVectors(r,i),oc.subVectors(t,i);let l=Ms.dot(oc),c=bs.dot(oc);if(l<=0&&c<=0)return e.copy(i);ac.subVectors(t,s);let h=Ms.dot(ac),u=bs.dot(ac);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ms,o);lc.subVectors(t,r);let d=Ms.dot(lc),g=bs.dot(lc);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(bs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return uu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(uu,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},an=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),bo.subVectors(this.max,$s),Ss.subVectors(t.a,$s),ws.subVectors(t.b,$s),Ts.subVectors(t.c,$s),Si.subVectors(ws,Ss),wi.subVectors(Ts,ws),Xi.subVectors(Ss,Ts);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return!fc(e,Ss,ws,Ts,bo)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,Ss,ws,Ts,bo))?!1:(So.crossVectors(Si,wi),e=[So.x,So.y,So.z],fc(e,Ss,ws,Ts,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new V,new V,new V,new V,new V,new V,new V,new V],kn=new V,Mo=new an,Ss=new V,ws=new V,Ts=new V,Si=new V,wi=new V,Xi=new V,$s=new V,bo=new V,So=new V,qi=new V;function fc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qi.fromArray(n,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ue=new V,wo=new Pt,om=0,Fe=class extends Vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ff,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var xr=class extends Fe{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var _r=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yr=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},am=new an,Qs=new V,dc=new V,Je=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):am.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(dc)),this.expandByPoint(Qs.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lm=0,Cn=new oe,pc=new ze,As=new V,_n=new an,tr=new an,qe=new V,ue=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(_n.min,tr.min),_n.expandByPoint(qe),qe.addVectors(_n.max,tr.max),_n.expandByPoint(qe)):(_n.expandByPoint(tr.min),_n.expandByPoint(tr.max))}_n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(t,c),qe.add(As)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new V,l[E]=new V;let h=new V,u=new V,f=new V,d=new Pt,g=new Pt,y=new Pt,m=new V,p=new V;function M(E,T,C){c[E]=c[T]=c[C]=1,h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),y.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),y.sub(d);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(L),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(L),a[E].add(m),a[T].add(m),a[C].add(m),l[E].add(p),l[T].add(p),l[C].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,T=S.length;E<T;++E){let C=S[E],L=C.start,P=C.count;for(let A=L,R=L+P;A<R;A+=3)M(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new V,v=new V,w=new V,_=new V;function b(E){w.fromBufferAttribute(s,E),_.copy(w);let T=a[E];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(_,T);let L=v.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,L)}for(let E=0,T=i.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Fe(f,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new V,cm=new V,hm=new ae,vn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mc.subVectors(i,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hm.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},um=0,Kn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Xs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Wr,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new V,gc=new V,To=new V,Ao=new V,Ki=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gc.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=Ao.dot(this.direction),l=-Ao.dot(To),c=Ao.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gc).addScaledVector(To,f),d}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,p=i.x-o.x,M=i.y-o.y,S=i.z-o.z,x=Math.abs(l),v=Math.abs(c),w=Math.abs(h),_,b,E,T,C,L,P,A,R,U,D,G;if(x>=v&&x>=w?(E=l,L=u,R=g,G=p,l>=0?(_=c,b=h,T=f,C=d,P=y,A=m,U=M,D=S):(_=h,b=c,T=d,C=f,P=m,A=y,U=S,D=M)):v>=w?(E=c,L=f,R=y,G=M,c>=0?(_=h,b=l,T=d,C=u,P=m,A=g,U=S,D=p):(_=l,b=h,T=u,C=d,P=g,A=m,U=p,D=S)):(E=h,L=d,R=m,G=S,h>=0?(_=l,b=c,T=u,C=f,P=g,A=y,U=p,D=M):(_=c,b=l,T=f,C=u,P=y,A=g,U=M,D=p)),E===0)return null;let F=_/E,k=b/E,B=1/E,H=T-F*L,q=C-k*L,z=P-F*R,K=A-k*R,et=U-F*G,pt=D-k*G,Z=et*K-pt*z,tt=H*pt-q*et,Q=z*q-K*H;if(s){if(Z<0||tt<0||Q<0)return null}else if((Z<0||tt<0||Q<0)&&(Z>0||tt>0||Q>0))return null;let nt=Z+tt+Q;if(nt===0)return null;let ot=B*(Z*L+tt*R+Q*G);return(nt>0?ot<0:ot>0)?null:this.at(ot/nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new oe,Yi=new Ki,Eo=new Je,du=new V,Co=new V,Ro=new V,Po=new V,xc=new V,Io=new V,pu=new V,Lo=new V,Re=class extends ze{constructor(t=new ue,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xc.fromBufferAttribute(u,t),o?Io.addScaledVector(xc,h):Io.addScaledVector(xc.sub(e),h))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Eo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Eo,du)===null||Yi.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,v=S;x<v;x+=3){let w=a.getX(x),_=a.getX(x+1),b=a.getX(x+2);s=Do(this,p,t,i,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Do(this,o,t,i,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,v=S;x<v;x+=3){let w=x,_=x+1,b=x+2;s=Do(this,p,t,i,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,S=m+1,x=m+2;s=Do(this,o,t,i,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function fm(n,t,e,i,s,r,o,a){let l;if(t.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Co),n.getVertexPosition(l,Ro),n.getVertexPosition(c,Po);let h=fm(n,t,e,i,Co,Ro,Po,pu);if(h){let u=new V;Ai.getBarycoord(pu,Co,Ro,Po,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,u,new Pt)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,u,new Pt)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Ai.getNormal(Co,Ro,Po,f.normal),h.face=f,h.barycoord=u}return h}var fi=class extends un{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ze,h=Ze,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends Fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new oe,mu=new oe,No=[],gu=new an,dm=new oe,er=new Re,nr=new Je,di=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Es),gu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Es),nr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),mu.multiplyMatrices(i,Es),er.matrixWorld=mu,er.raycast(t,No);for(let o=0,a=No.length;o<a;o++){let l=No[o];l.instanceId=r,l.object=this,e.push(l)}No.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(s*this.count),s,this.count,Ui,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zi=new Je,pm=new Pt(.5,.5),Uo=new V,fn=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],M=r[12],S=r[13],x=r[14],v=r[15];if(s[0].setComponents(c-o,d-h,p-g,v-M).normalize(),s[1].setComponents(c+o,d+h,p+g,v+M).normalize(),s[2].setComponents(c+a,d+u,p+y,v+S).normalize(),s[3].setComponents(c-a,d-u,p-y,v-S).normalize(),i)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,p-m,v-x).normalize();else if(s[4].setComponents(c-l,d-f,p-m,v-x).normalize(),e===Rn)s[5].setComponents(c+l,d+f,p+m,v+x).normalize();else if(e===Ds)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=pm.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new oe,ia=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fn),i[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Hn=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new V,ra=new V,_u=new oe,ir=new Ki,Fo=new Je,_c=new V,yu=new V,oa=class extends ze{constructor(t=new ue,e=new Hn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new ee(i,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;_u.copy(s).invert(),ir.copy(t.ray).applyMatrix4(_u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),M=h.getX(y+1),S=Oo(this,t,ir,l,p,M,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=Oo(this,t,ir,l,y,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=Oo(this,t,ir,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Oo(this,t,ir,l,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,_c,yu)>i)return;_c.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:yu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var vu=new V,Mu=new V,$n=class extends oa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)vu.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vu.distanceTo(Mu);t.setAttribute("lineDistance",new ee(i,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vr=class extends un{constructor(t=[],e=os,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var pi=class extends un{constructor(t,e,i=Xn,s,r,o,a=Ze,l=Ze,c,h=ui,u=1){if(h!==ui&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends pi{constructor(t,e=Xn,i=os,s,r,o=Ze,a=Ze,l,c=ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},br=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bs=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(y,m,p,M,S,x,v,w,_,b,E){let T=x/_,C=v/b,L=x/2,P=v/2,A=w/2,R=_+1,U=b+1,D=0,G=0,F=new V;for(let k=0;k<U;k++){let B=k*C-P;for(let H=0;H<R;H++){let q=H*T-L;F[y]=q*M,F[m]=B*S,F[p]=A,c.push(F.x,F.y,F.z),F[y]=0,F[m]=0,F[p]=w>0?1:-1,h.push(F.x,F.y,F.z),u.push(H/_),u.push(1-k/b),D+=1}}for(let k=0;k<b;k++)for(let B=0;B<_;B++){let H=f+B+R*k,q=f+B+R*(k+1),z=f+(B+1)+R*(k+1),K=f+(B+1)+R*k;l.push(H,q,K),l.push(q,z,K),G+=6}a.addGroup(d,G,E),d+=G,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class n extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var aa=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new V,x=new V,v=new V;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],x),d(e[w+2],v),l(S,x,v,M)}function l(M,S,x,v){let w=v+1,_=[];for(let b=0;b<=w;b++){_[b]=[];let E=M.clone().lerp(x,b/w),T=S.clone().lerp(x,b/w),C=w-b;for(let L=0;L<=C;L++)L===0&&b===w?_[b][L]=E:_[b][L]=E.clone().lerp(T,L/C)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let T=Math.floor(E/2);E%2===0?(f(_[b][T+1]),f(_[b+1][T]),f(_[b][T])):(f(_[b][T+1]),f(_[b+1][T+1]),f(_[b+1][T]))}}function c(M){let S=new V;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(M),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let M=new V;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let x=m(M)/2/Math.PI+.5,v=p(M)/Math.PI+.5;o.push(x,1-v)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let S=o[M+0],x=o[M+2],v=o[M+4],w=Math.max(S,x,v),_=Math.min(S,x,v);w>.9&&_<.1&&(S<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),v<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){let x=M*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){let M=new V,S=new V,x=new V,v=new V,w=new Pt,_=new Pt,b=new Pt;for(let E=0,T=0;E<r.length;E+=9,T+=6){M.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),v.copy(M).add(S).add(x).divideScalar(3);let C=m(v);y(w,T+0,M,C),y(_,T+2,S,C),y(b,T+4,x,C)}}function y(M,S,x,v){v<0&&M.x===1&&(o[S]=M.x-1),x.x===0&&x.z===0&&(o[S]=v/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new oe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},la=class extends ks{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var bu=new V,Su=new V,yc=new oh,vc=new oh,Mc=new oh,ca=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),c=Su);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),yc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),vc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),Mc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),vc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Mc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(yc.calc(l),vc.calc(l),Mc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function mm(n,t){let e=1-n;return e*e*t}function gm(n,t){return 2*(1-n)*n*t}function xm(n,t){return n*n*t}function lr(n,t,e,i){return mm(n,t)+gm(n,e)+xm(n,i)}function _m(n,t){let e=1-n;return e*e*e*t}function ym(n,t){let e=1-n;return 3*e*e*n*t}function vm(n,t){return 3*(1-n)*n*n*t}function Mm(n,t){return n*n*n*t}function cr(n,t,e,i,s){return _m(n,t)+ym(n,e)+vm(n,i)+Mm(n,s)}var wr=class extends bn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(t,s.x,r.x,o.x,a.x),cr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends bn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(t,s.x,r.x,o.x,a.x),cr(t,s.y,r.y,o.y,a.y),cr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tr=class extends bn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends bn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$i=class extends bn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lr(t,s.x,r.x,o.x),lr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends bn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lr(t,s.x,r.x,o.x),lr(t,s.y,r.y,o.y),lr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(wu(a,l.x,c.x,h.x,u.x),wu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:ca,CubicBezierCurve:wr,CubicBezierCurve3:ha,EllipseCurve:ks,LineCurve:Tr,LineCurve3:ua,QuadraticBezierCurve:$i,QuadraticBezierCurve3:fa,SplineCurve:Ar}),da=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Er=class extends da{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Tr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new $i(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new wr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ar(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ks(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qi=class extends Er{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Er().fromJSON(s))}return this}};function bm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=vf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Em(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Cr(r,o,e,a,l,c,0),o}function vf(n,t,e,i,s){let r;if(s===Bm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Tu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Tu(o/i|0,n[o],n[o+1],r);return r&&zs(r,r.next)&&(Pr(r),r=r.next),r}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(zs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Lm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?wm(n,i,s,r):Sm(n)){t.push(l.i,n.i,c.i),Pr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Tm(ts(n),t),Cr(n,t,e,i,s,r,2)):o===2&&Am(n,t,e,i,s,r):Cr(ts(n),t,e,i,s,r,1);break}}}function Sm(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&sr(s,a,r,l,o,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),p=Cc(d,g,t,e,i),M=Cc(y,m,t,e,i),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=M;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&sr(a,h,l,u,c,f,S.x,S.y)&&Ie(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&sr(a,h,l,u,c,f,x.x,x.y)&&Ie(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&sr(a,h,l,u,c,f,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&sr(a,h,l,u,c,f,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!zs(i,s)&&bf(i,e,e.next,s)&&Rr(i,s)&&Rr(s,i)&&(t.push(i.i,e.i,s.i),Pr(e),Pr(e.next),e=n=s),e=e.next}while(e!==n);return ts(e)}function Am(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Um(o,a)){let l=Sf(o,a);o=ts(o,o.next),l=ts(l,l.next),Cr(o,t,e,i,s,r,0),Cr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Em(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=vf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Nm(c))}s.sort(Cm);for(let r=0;r<s.length;r++)e=Rm(s[r],e);return e}function Cm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Rm(n,t){let e=Pm(n,t);if(!e)return t;let i=Sf(e,n);return ts(i,i.next),ts(e,e.next)}function Pm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(zs(n,e))return e;do{if(zs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Rr(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Im(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Im(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function Lm(n,t,e,i){let s=n;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dm(s)}function Dm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Cc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Nm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function sr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mf(n,t,e,i,s,r,o,a)}function Um(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Fm(n,t)&&(Rr(n,t)&&Rr(t,n)&&Om(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||zs(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function zs(n,t){return n.x===t.x&&n.y===t.y}function bf(n,t,e,i){let s=ko(Ie(n,t,e)),r=ko(Ie(n,t,i)),o=ko(Ie(e,i,n)),a=ko(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&Bo(n,e,t)||r===0&&Bo(n,i,t)||o===0&&Bo(e,n,i)||a===0&&Bo(e,t,i))}function Bo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ko(n){return n>0?1:n<0?-1:0}function Fm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Rr(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function Om(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sf(n,t){let e=Rc(n.i,n.x,n.y),i=Rc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tu(n,t,e,i){let s=Rc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Pc=class{static triangulate(t,e,i=2){return bm(t,e,i)}},Ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Au(t),Eu(i,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Eu(i,e[l]);let a=Pc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Eu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ir=class n extends ue{constructor(t=new Qi([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:km,S,x=!1,v,w,_,b;if(p){S=p.getSpacedPoints(h),x=!0,f=!1;let Y=p.isCatmullRomCurve3?p.closed:!1;v=p.computeFrenetFrames(h,Y),w=new V,_=new V,b=new V}f||(m=0,d=0,g=0,y=0);let E=a.extractPoints(c),T=E.shape,C=E.holes;if(!Ji.isClockWise(T)){T=T.reverse();for(let Y=0,st=C.length;Y<st;Y++){let ft=C[Y];Ji.isClockWise(ft)&&(C[Y]=ft.reverse())}}function P(Y){let ft=10000000000000001e-36,$=Y[0];for(let dt=1;dt<=Y.length;dt++){let ht=dt%Y.length,it=Y[ht],ut=it.x-$.x,Dt=it.y-$.y,wt=ut*ut+Dt*Dt,W=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs($.x),Math.abs($.y)),Yt=ft*W*W;if(wt<=Yt){Y.splice(ht,1),dt--;continue}$=it}}P(T),C.forEach(P);let A=C.length,R=T;for(let Y=0;Y<A;Y++){let st=C[Y];T=T.concat(st)}function U(Y,st,ft){return st||re("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(st,ft)}let D=T.length;function G(Y,st,ft){let $,dt,ht,it=Y.x-st.x,ut=Y.y-st.y,Dt=ft.x-Y.x,wt=ft.y-Y.y,W=it*it+ut*ut,Yt=it*wt-ut*Dt;if(Math.abs(Yt)>Number.EPSILON){let Xt=Math.sqrt(W),Qt=Math.sqrt(Dt*Dt+wt*wt),yt=st.x-ut/Xt,Ht=st.y+it/Xt,At=ft.x-wt/Qt,Bt=ft.y+Dt/Qt,O=((At-yt)*wt-(Bt-Ht)*Dt)/(it*wt-ut*Dt);$=yt+it*O-Y.x,dt=Ht+ut*O-Y.y;let I=$*$+dt*dt;if(I<=2)return new Pt($,dt);ht=Math.sqrt(I/2)}else{let Xt=!1;it>Number.EPSILON?Dt>Number.EPSILON&&(Xt=!0):it<-Number.EPSILON?Dt<-Number.EPSILON&&(Xt=!0):Math.sign(ut)===Math.sign(wt)&&(Xt=!0),Xt?($=-ut,dt=it,ht=Math.sqrt(W)):($=it,dt=ut,ht=Math.sqrt(W/2))}return new Pt($/ht,dt/ht)}let F=[];for(let Y=0,st=R.length,ft=st-1,$=Y+1;Y<st;Y++,ft++,$++)ft===st&&(ft=0),$===st&&($=0),F[Y]=G(R[Y],R[ft],R[$]);let k=[],B,H=F.concat();for(let Y=0,st=A;Y<st;Y++){let ft=C[Y];B=[];for(let $=0,dt=ft.length,ht=dt-1,it=$+1;$<dt;$++,ht++,it++)ht===dt&&(ht=0),it===dt&&(it=0),B[$]=G(ft[$],ft[ht],ft[it]);k.push(B),H=H.concat(B)}let q;if(m===0)q=Ji.triangulateShape(R,C);else{let Y=[],st=[];for(let ft=0;ft<m;ft++){let $=ft/m,dt=d*Math.cos($*Math.PI/2),ht=g*Math.sin($*Math.PI/2)+y;for(let it=0,ut=R.length;it<ut;it++){let Dt=U(R[it],F[it],ht);tt(Dt.x,Dt.y,-dt),$===0&&Y.push(Dt)}for(let it=0,ut=A;it<ut;it++){let Dt=C[it];B=k[it];let wt=[];for(let W=0,Yt=Dt.length;W<Yt;W++){let Xt=U(Dt[W],B[W],ht);tt(Xt.x,Xt.y,-dt),$===0&&wt.push(Xt)}$===0&&st.push(wt)}}q=Ji.triangulateShape(Y,st)}let z=q.length,K=g+y;for(let Y=0;Y<D;Y++){let st=f?U(T[Y],H[Y],K):T[Y];x?(_.copy(v.normals[0]).multiplyScalar(st.x),w.copy(v.binormals[0]).multiplyScalar(st.y),b.copy(S[0]).add(_).add(w),tt(b.x,b.y,b.z)):tt(st.x,st.y,0)}for(let Y=1;Y<=h;Y++)for(let st=0;st<D;st++){let ft=f?U(T[st],H[st],K):T[st];x?(_.copy(v.normals[Y]).multiplyScalar(ft.x),w.copy(v.binormals[Y]).multiplyScalar(ft.y),b.copy(S[Y]).add(_).add(w),tt(b.x,b.y,b.z)):tt(ft.x,ft.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let st=Y/m,ft=d*Math.cos(st*Math.PI/2),$=g*Math.sin(st*Math.PI/2)+y;for(let dt=0,ht=R.length;dt<ht;dt++){let it=U(R[dt],F[dt],$);tt(it.x,it.y,u+ft)}for(let dt=0,ht=C.length;dt<ht;dt++){let it=C[dt];B=k[dt];for(let ut=0,Dt=it.length;ut<Dt;ut++){let wt=U(it[ut],B[ut],$);x?tt(wt.x,wt.y+S[h-1].y,S[h-1].x+ft):tt(wt.x,wt.y,u+ft)}}}et(),pt();function et(){let Y=s.length/3;if(f){let st=0,ft=D*st;for(let $=0;$<z;$++){let dt=q[$];Q(dt[2]+ft,dt[1]+ft,dt[0]+ft)}st=h+m*2,ft=D*st;for(let $=0;$<z;$++){let dt=q[$];Q(dt[0]+ft,dt[1]+ft,dt[2]+ft)}}else{for(let st=0;st<z;st++){let ft=q[st];Q(ft[2],ft[1],ft[0])}for(let st=0;st<z;st++){let ft=q[st];Q(ft[0]+D*h,ft[1]+D*h,ft[2]+D*h)}}i.addGroup(Y,s.length/3-Y,0)}function pt(){let Y=s.length/3,st=0;Z(R,st),st+=R.length;for(let ft=0,$=C.length;ft<$;ft++){let dt=C[ft];Z(dt,st),st+=dt.length}i.addGroup(Y,s.length/3-Y,1)}function Z(Y,st){let ft=Y.length;for(;--ft>=0;){let $=ft,dt=ft-1;dt<0&&(dt=Y.length-1);for(let ht=0,it=h+m*2;ht<it;ht++){let ut=D*ht,Dt=D*(ht+1),wt=st+$+ut,W=st+dt+ut,Yt=st+dt+Dt,Xt=st+$+Dt;nt(wt,W,Yt,Xt)}}}function tt(Y,st,ft){l.push(Y),l.push(st),l.push(ft)}function Q(Y,st,ft){ot(Y),ot(st),ot(ft);let $=s.length/3,dt=M.generateTopUV(i,s,$-3,$-2,$-1);mt(dt[0]),mt(dt[1]),mt(dt[2])}function nt(Y,st,ft,$){ot(Y),ot(st),ot($),ot(st),ot(ft),ot($);let dt=s.length/3,ht=M.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);mt(ht[0]),mt(ht[1]),mt(ht[3]),mt(ht[1]),mt(ht[2]),mt(ht[3])}function ot(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function mt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ec[s.type]().fromJSON(s)),new n(i,t.options)}},km={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-u),new Pt(f,1-g),new Pt(y,1-p)]:[new Pt(a,1-l),new Pt(h,1-u),new Pt(d,1-g),new Pt(m,1-p)]}};function zm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class n extends aa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Wn=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-M,0),y.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let S=M+c*p,x=M+c*(p+1),v=M+1+c*(p+1),w=M+1+c*p;d.push(S,x,w),d.push(x,v,w)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Dr=class n extends ue{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new V,g=new Pt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let M=p+m,S=M,x=M+i+1,v=M+i+2,w=M+1;a.push(S,x,w),a.push(x,v,w)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vs=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let M=[],S=p/i,x=o+S*a,v=t*Math.cos(x),w=Math.sqrt(t*t-v*v),_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e,T=s+E*r;u.x=-w*Math.cos(T),u.y=v,u.z=w*Math.sin(T),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(E+_,1-S),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let S=h[p][M+1],x=h[p][M],v=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(S,x,w),(p!==i-1||l<Math.PI)&&d.push(x,v,w)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nr=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new V,d=new V,g=new V;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,x=(s+1)*y+m;l.push(p,M,x),l.push(M,S,x)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ah(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var wf={clone:cs,merge:sn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pa=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ur=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var es=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ia,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ma=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ga=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ci=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends Ci{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,a=2*e-i;break;case Ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,l=2*i-e;break;case Ac:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let v=0;v!==a;++v)r[v]=p*o[h+v]+M*o[c+v]+S*o[l+v]+x*o[u+v];return r}},_a=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ya=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},va=class extends Ci{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],p=d*f+g*2,M=u[p],S=u[p+1],x=t*f+g*2,v=h[x],w=h[x+1],_=Xm(i,e,M,v,s);r[g]=Tf(_,y,S,w,m)}return r}};function Tf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Wm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Xm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Wm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zo(t.settings)&&(i.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Np(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Qo;var Ri=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=hr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};Ma.prototype.ValueTypeName="color";var ba=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};ba.prototype.ValueTypeName="number";var Sa=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Sn{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=hr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};wa.prototype.ValueTypeName="vector";var Ta=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new Ta,Aa=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Br=class extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new oe,Iu=new V,Lu=new V,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fn,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new V,Go=new $e,Zn=new V,kr=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,Go,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Go,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Vo,Go,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Go,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new V,Du=new Pt,Nu=new Pt,Ye=class extends kr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ii=class extends kr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Ea{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ns=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rs=-90,Ps=1,Gs=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Rs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Rs,Ps,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Rs,Ps,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Rs,Ps,t,e);a.layers=this.layers,this.add(a);let l=new Ye(Rs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Rs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ca=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lh="\\[\\]\\.:\\/",qm=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",Ym="[^"+lh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",ch),Jm=/(WCOD+)?/.source.replace("WCOD",Ym),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),$m=new RegExp("^"+Zm+Jm+jm+Km+"$"),Qm=["material","materials","bones","map"],Lc=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(t){let e=$m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Lc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var Hs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Vr=class extends $n{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ot(i),s=new Ot(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,g=-a;f<=e;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let y=f===r?i:s;y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3}let h=new ue;h.setAttribute("position",new ee(l,3)),h.setAttribute("color",new ee(c,3));let u=new Hn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Gr=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hh(n,t,e,i){let s=t0(i);switch(e){case jc:return n*t;case Ui:return n*t/s.components*s.byteLength;case Ba:return n*t/s.components*s.byteLength;case Fi:return n*t*2/s.components*s.byteLength;case ka:return n*t*2/s.components*s.byteLength;case Kc:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case za:return n*t*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(n,16)*Math.max(t,8)/4;case Va:case Ha:return Math.max(n,8)*Math.max(t,8)/2;case Xa:case qa:case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case jr:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kr:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(n){switch(n){case dn:case qc:return{byteLength:1,components:1};case Ys:case Yc:case qn:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case Xn:case Ua:case Pn:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function n0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tg=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform float backgroundBlurriness;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,u1=`#define DISTANCE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,_1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,M1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,R1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:T0,common:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:C0,displacementmap_vertex:R0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:k0,fog_pars_vertex:z0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:J0,lights_toon_pars_fragment:j0,lights_phong_fragment:K0,lights_phong_pars_fragment:$0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,lightprobes_pars_fragment:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:_g,morphtarget_vertex:yg,normal_fragment_begin:vg,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Rg,opaque_fragment:Pg,packing:Ig,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ng,dithering_pars_fragment:Ug,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Vg,skinbase_vertex:Gg,skinning_pars_vertex:Hg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:Jg,transmission_fragment:jg,transmission_pars_fragment:Kg,uv_pars_fragment:$g,uv_pars_vertex:Qg,uv_vertex:t1,worldpos_vertex:e1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:o1,cube_frag:a1,depth_vert:l1,depth_frag:c1,distance_vert:h1,distance_frag:u1,equirect_vert:f1,equirect_frag:d1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:x1,meshlambert_vert:_1,meshlambert_frag:y1,meshmatcap_vert:v1,meshmatcap_frag:M1,meshnormal_vert:b1,meshnormal_frag:S1,meshphong_vert:w1,meshphong_frag:T1,meshphysical_vert:A1,meshphysical_frag:E1,meshtoon_vert:C1,meshtoon_frag:R1,points_vert:P1,points_frag:I1,shadow_vert:L1,shadow_frag:D1,sprite_vert:N1,sprite_frag:U1},Vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ei={basic:{uniforms:sn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:sn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:sn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:sn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:sn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:sn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:sn([Vt.points,Vt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:sn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:sn([Vt.common,Vt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:sn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:sn([Vt.sprite,Vt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:sn([Vt.common,Vt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:sn([Vt.lights,Vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:sn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var xl={r:0,b:0,g:0},F1=new oe,Jf=new ae;Jf.set(-1,0,0,0,1,0,0,0,1);function O1(n,t,e,i,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let x=M.backgroundBlurriness>0;S=t.get(S,x)}return S}function g(M){let S=!1,x=d(M);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(M,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new Re(new Bs(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:cs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==Me,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Re(new Wn(2,2),new Oe({name:"BackgroundMaterial",uniforms:cs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB(xl,ah(n)),e.buffers.color.setClear(xl.r,xl.g,xl.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:y,dispose:p}}function B1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,L,P,A,R){let U=!1,D=u(C,A,P,L);r!==D&&(r=D,c(r.object)),U=d(C,A,P,R),U&&g(C,A,P,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(C,L,P,A),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,L,P,A){let R=A.wireframe===!0,U=i[L.id];U===void 0&&(U={},i[L.id]=U);let D=C.isInstancedMesh===!0?C.id:0,G=U[D];G===void 0&&(G={},U[D]=G);let F=G[P.id];F===void 0&&(F={},G[P.id]=F);let k=F[R];return k===void 0&&(k=f(l()),F[R]=k),k}function f(C){let L=[],P=[],A=[];for(let R=0;R<e;R++)L[R]=0,P[R]=0,A[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:A,object:C,attributes:{},index:null}}function d(C,L,P,A){let R=r.attributes,U=L.attributes,D=0,G=P.getAttributes();for(let F in G)if(G[F].location>=0){let B=R[F],H=U[F];if(H===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),B===void 0||B.attribute!==H||H&&B.data!==H.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function g(C,L,P,A){let R={},U=L.attributes,D=0,G=P.getAttributes();for(let F in G)if(G[F].location>=0){let B=U[F];B===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));let H={};H.attribute=B,B&&B.data&&(H.data=B.data),R[F]=H,D++}r.attributes=R,r.attributesNum=D,r.index=A}function y(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){p(C,0)}function p(C,L){let P=r.newAttributes,A=r.enabledAttributes,R=r.attributeDivisors;P[C]=1,A[C]===0&&(n.enableVertexAttribArray(C),A[C]=1),R[C]!==L&&(n.vertexAttribDivisor(C,L),R[C]=L)}function M(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,A=L.length;P<A;P++)L[P]!==C[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function S(C,L,P,A,R,U,D){D===!0?n.vertexAttribIPointer(C,L,P,R,U):n.vertexAttribPointer(C,L,P,A,R,U)}function x(C,L,P,A){y();let R=A.attributes,U=P.getAttributes(),D=L.defaultAttributeValues;for(let G in U){let F=U[G];if(F.location>=0){let k=R[G];if(k===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let B=k.normalized,H=k.itemSize,q=t.get(k);if(q===void 0)continue;let z=q.buffer,K=q.type,et=q.bytesPerElement,pt=K===n.INT||K===n.UNSIGNED_INT||k.gpuType===Ua;if(k.isInterleavedBufferAttribute){let Z=k.data,tt=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Q=k.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let nt=0;nt<F.locationSize;nt++)p(F.location+nt,Z.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<F.locationSize;nt++)m(F.location+nt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let nt=0;nt<F.locationSize;nt++)S(F.location+nt,H/F.locationSize,K,B,tt*et,(Q+H/F.locationSize*nt)*et,pt)}else{if(k.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)p(F.location+Z,k.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Z=0;Z<F.locationSize;Z++)S(F.location+Z,H/F.locationSize,K,B,H*et,H/F.locationSize*Z*et,pt)}}else if(D!==void 0){let B=D[G];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(F.location,B);break;case 3:n.vertexAttrib3fv(F.location,B);break;case 4:n.vertexAttrib4fv(F.location,B);break;default:n.vertexAttrib1fv(F.location,B)}}}}M()}function v(){E();for(let C in i){let L=i[C];for(let P in L){let A=L[P];for(let R in A){let U=A[R];for(let D in U)h(U[D].object),delete U[D];delete A[R]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let P in L){let A=L[P];for(let R in A){let U=A[R];for(let D in U)h(U[D].object),delete U[D];delete A[R]}}delete i[C.id]}function _(C){for(let L in i){let P=i[L];for(let A in P){let R=P[A];if(R[C.id]===void 0)continue;let U=R[C.id];for(let D in U)h(U[D].object),delete U[D];delete R[C.id]}}}function b(C){for(let L in i){let P=i[L],A=C.isInstancedMesh===!0?C.id:0,R=P[A];if(R!==void 0){for(let U in R){let D=R[U];for(let G in D)h(D[G].object),delete D[G];delete R[U]}delete P[A],Object.keys(P).length===0&&delete i[L]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function k1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function z1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Yn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Pn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,maxSamples:v,samples:w}}function V1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new vn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,S=M*4,x=p.clippingState||null;l.value=x,x=h(g,f,S,d);for(let v=0;v!==S;++v)x[v]=e[v];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==y;++S,x+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var eo=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:ss});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===wn&&(e.minFilter=ke),new Gs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ef=256,G1=3,H1=20,jf=256,Kf=16,W1=3,X1=new V,q1=new Ot,yl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Re(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=X1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(q1));let m=new Gs(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ef,sh(t))}_fromTexture(t,e){t.mapping===os||t.mapping===qs?this._setSize(t.image.length===0?Ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cf(t,!1,!1),i=Math.log2(t)-G1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===os||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=Z1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-W1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Cf(n,t,e){return new eo(n,{minFilter:wn,generateMipmaps:t,type:qn,colorSpace:ur,depthBuffer:e})}function no(n,t,e){return new Oe({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:ln,blending:ss,depthTest:!1,depthWrite:!1})}function Y1(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function Z1(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function J1(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function Rf(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===La||d===Da)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new eo(g.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===La||d===Da,y=d===os||d===qs;if(g||y){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new yl(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return g&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new yl(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===La?f.mapping=os:d===Da&&(f.mapping=qs),f}function l(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function K1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&rr("WebGLRenderer: "+i+" extension not supported."),s}}}function $1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?yr:_r,x=new S(Math.ceil(M/3)*6,1),v=x.array;if(y!==null){let _=y.array;p=y.version;for(let b=0,E=0;b<M;b+=3){let T=_[b+0],C=_[b+1],L=_[b+2];v[E++]=T,v[E++]=C,v[E++]=C,v[E++]=L,v[E++]=L,v[E++]=T}}else{p=m.version;for(let _=0,b=0;_<M;_+=3){let E=_+0,T=_+1,C=_+2;v[b++]=E,v[b++]=T,v[b++]=T,v[b++]=C,v[b++]=C,v[b++]=E}}x.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,x)}function f(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Q1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,v=1;x>t.maxTextureSize&&(v=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*v*4*u),_=new pr(w,x,v,u);_.type=Pn,_.needsUpdate=!0;let b=S*4;for(let T=0;T<u;T++){let C=m[T],L=p[T],P=M[T],A=x*v*4*T;for(let R=0;R<C.count;R++){let U=R*b;d===!0&&(s.fromBufferAttribute(C,R),w[A+U+0]=s.x,w[A+U+1]=s.y,w[A+U+2]=s.z,w[A+U+3]=0),g===!0&&(s.fromBufferAttribute(L,R),w[A+U+4]=s.x,w[A+U+5]=s.y,w[A+U+6]=s.z,w[A+U+7]=0),y===!0&&(s.fromBufferAttribute(P,R),w[A+U+8]=s.x,w[A+U+9]=s.y,w[A+U+10]=s.z,w[A+U+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Pt(x,v)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function nx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ix={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function sx(n,t,e,i,s,r){let o=new on(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ue;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Re(h,u),d=new Ii(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,M=null,S=[],x=!1;this.setSize=function(v,w){o.setSize(v,w),a!==null&&a.setSize(v,w),l!==null&&l.setSize(v,w);for(let _=0;_<S.length;_++){let b=S[_];b.setSize&&b.setSize(v,w)}},this.setEffects=function(v){S=v,x=S.length>0&&S[0].isRenderPass===!0;let w=o.width,_=o.height;S.length>0&&a===null&&(a=new on(w,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new on(w,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new pi(w,_),r===!0&&(c.format=mi,c.type=as)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<S.length;E++){let T=S[E];T.setSize&&T.setSize(w,_),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(v,w){if(m||v.toneMapping===Qn&&S.length===0)return!1;if(M=w,w!==null){let _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return x===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=Qn,!0},this.hasRenderPass=function(){return x},this.end=function(v,w){v.toneMapping=p,m=!0;let _=o,b=a;for(let E=0;E<S.length;E++){let T=S[E];T.enabled!==!1&&(T.render(v,b,_,w),T.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,u.defines={},pe.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");let E=ix[y];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $f=new un,Qf=new pi(1,1),td=new Mr(1),ed=new pr,nd=new na,id=new vr,If=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function Js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),Ge(e,i)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),Ge(e,i)}}function ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),Ge(e,i)}}function fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function bl(n){return n.version===0&&(n.compareFunction=th,n.needsUpdate=!0),n}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bl(Qf):r=$f,e.setTexture2D(t||r,s)}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nd,s)}function bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bl(td):r=id,e.setTextureCube(t||r,s)}function Sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ed,s)}function wx(n){switch(n){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(n,t){n.uniform1fv(this.addr,t)}function Ax(n,t){let e=Js(t,this.size,2);n.uniform2fv(this.addr,e)}function Ex(n,t){let e=Js(t,this.size,3);n.uniform3fv(this.addr,e)}function Cx(n,t){let e=Js(t,this.size,4);n.uniform4fv(this.addr,e)}function Rx(n,t){let e=Js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Px(n,t){let e=Js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ix(n,t){let e=Js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lx(n,t){n.uniform1iv(this.addr,t)}function Dx(n,t){n.uniform2iv(this.addr,t)}function Nx(n,t){n.uniform3iv(this.addr,t)}function Ux(n,t){n.uniform4iv(this.addr,t)}function Fx(n,t){n.uniform1uiv(this.addr,t)}function Ox(n,t){n.uniform2uiv(this.addr,t)}function Bx(n,t){n.uniform3uiv(this.addr,t)}function kx(n,t){n.uniform4uiv(this.addr,t)}function zx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=bl(Qf):o=$f;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Vx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nd,r[o])}function Gx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bl(td):o=id;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Hx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ed,r[o])}function Wx(n){switch(n){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Cx;case 35674:return Rx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}var dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Ff(n,t){n.seq.push(t),n.map[t.id]=t}function Xx(n,t,e){let i=n.name,s=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ff(e,c===void 0?new dh(a,n,t):new ph(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new mh(a),Ff(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Of(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var qx=37297,Yx=0;function Zx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bf=new ae;function Jx(n){pe._getMatrix(Bf,pe.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case fr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(t),a)}else return r}function jx(n,t){let e=Jx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kx={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Vc]:"ACESFilmic",[Hc]:"AgX",[Wc]:"Neutral",[Gc]:"Custom"};function $x(n,t){let e=Kx[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new V;function Qx(){pe.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function e_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function to(n){return n!==""}function zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(n){return n.replace(i_,s_)}function s_(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(r_,o_)}function o_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var a_={[is]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function l_(n){return a_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[qs]:"ENVMAP_MODE_REFRACTION"};function h_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[Ia]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function f_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":u_[n.combine]||"ENVMAP_BLENDING_NONE"}function d_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h_(e),u=f_(e),f=t_(e),d=e_(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(to).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(to).join(`
`),m.length>0&&(m+=`
`)):(y=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?he.tonemapping_pars_fragment:"",e.toneMapping!==Qn?$x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,jx("linearToOutputTexel",e.outputColorSpace),Qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=gh(o),o=zf(o,e),o=Vf(o,e),a=gh(a),a=zf(a,e),a=Vf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+o,S=p+m+a,x=Of(s,s.VERTEX_SHADER,M),v=Of(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,v),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(x)||"",P=s.getShaderInfoLog(v)||"",A=C.trim(),R=L.trim(),U=P.trim(),D=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,v);else{let F=kf(s,x,"vertex"),k=kf(s,v,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+F+`
`+k)}else A!==""?ne("WebGLProgram: Program Info Log:",A):(R===""||U==="")&&(G=!1);G&&(T.diagnostics={runnable:D,programLog:A,vertexShader:{log:R,prefix:y},fragmentShader:{log:U,prefix:m}})}s.deleteShader(x),s.deleteShader(v),_=new Zs(s,g),b=n_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,qx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=v,this}var p_=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _h(t),e.set(t,i)),i}},_h=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(n){return n===Fi||n===jr||n===Kr}function g_(n,t,e,i,s,r){let o=new mr,a=new xh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,E,T,C,L){let P=T.fog,A=C.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||R,U),G=f[_.type],F=i.precision;_.precision!==null&&(F=i.getMaxPrecision(_.precision),F!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let k=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,B=k!==void 0?k.length:0,H=0;A.morphAttributes.position!==void 0&&(H=1),A.morphAttributes.normal!==void 0&&(H=2),A.morphAttributes.color!==void 0&&(H=3);let q,z,K,et;if(G){let St=ei[G];q=St.vertexShader,z=St.fragmentShader}else{q=_.vertexShader,z=_.fragmentShader;let St=a.getVertexShaderStage(_),jt=a.getFragmentShaderStage(_);a.update(_,St,jt),K=St.id,et=jt.id}let pt=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),tt=C.isInstancedMesh===!0,Q=C.isBatchedMesh===!0,nt=!!_.map,ot=!!_.matcap,mt=!!D,Y=mt&&D.isPMREMTexture===!0,st=!!_.aoMap,ft=!!_.lightMap,$=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,ht=!!_.displacementMap,it=!!_.emissiveMap,ut=!!_.metalnessMap,Dt=!!_.roughnessMap,wt=_.anisotropy>0,W=_.clearcoat>0,Yt=_.diffuseRoughness>0,Xt=_.dispersion>0,Qt=_.retroreflectivity>0,yt=_.iridescence>0,Ht=_.sheen>0,At=_.transmission>0,Bt=wt&&!!_.anisotropyMap,O=W&&!!_.clearcoatMap,I=W&&!!_.clearcoatNormalMap,rt=W&&!!_.clearcoatRoughnessMap,Tt=Yt&&!!_.diffuseRoughnessMap,vt=yt&&!!_.iridescenceMap,Rt=yt&&!!_.iridescenceThicknessMap,It=Ht&&!!_.sheenColorMap,gt=Ht&&!!_.sheenRoughnessMap,_t=!!_.specularMap,Ct=!!_.specularColorMap,X=!!_.specularIntensityMap,bt=At&&!!_.transmissionMap,Mt=At&&!!_.thicknessMap,Ut=!!_.gradientMap,Lt=!!_.alphaMap,Nt=_.alphaTest>0,Wt=!!_.alphaHash,J=!!_.extensions,ct=Qn;_.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Et=Y?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ft={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:z,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Q,batchingColor:Q&&C._colorsTexture!==null,instancing:tt,instancingColor:tt&&C.instanceColor!==null,instancingMorph:tt&&C.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:nt,matcap:ot,envMap:mt,envMapMode:mt&&D.mapping,envMapPMREM:Y,envMapMaxLod:Y?Et.length-1:null,envMapSize:Y?Et[0].width:null,aoMap:st,lightMap:ft,bumpMap:$,normalMap:dt,displacementMap:ht,emissiveMap:it,normalMapObjectSpace:dt&&_.normalMapType===rf,normalMapTangentSpace:dt&&_.normalMapType===$r,packedNormalMap:dt&&_.normalMapType===$r&&m_(_.normalMap.format),metalnessMap:ut,roughnessMap:Dt,anisotropy:wt,anisotropyMap:Bt,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:I,clearcoatRoughnessMap:rt,diffuseRoughness:Yt,diffuseRoughnessMap:Tt,dispersion:Xt,retroreflection:Qt,iridescence:yt,iridescenceMap:vt,iridescenceThicknessMap:Rt,sheen:Ht,sheenColorMap:It,sheenRoughnessMap:gt,specularMap:_t,specularColorMap:Ct,specularIntensityMap:X,transmission:At,transmissionMap:bt,thicknessMap:Mt,gradientMap:Ut,opaque:_.transparent===!1&&_.blending===Xs&&_.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Nt,alphaHash:Wt,combine:_.combine,mapUv:nt&&d(_.map.channel),aoMapUv:st&&d(_.aoMap.channel),lightMapUv:ft&&d(_.lightMap.channel),bumpMapUv:$&&d(_.bumpMap.channel),normalMapUv:dt&&d(_.normalMap.channel),displacementMapUv:ht&&d(_.displacementMap.channel),emissiveMapUv:it&&d(_.emissiveMap.channel),metalnessMapUv:ut&&d(_.metalnessMap.channel),roughnessMapUv:Dt&&d(_.roughnessMap.channel),anisotropyMapUv:Bt&&d(_.anisotropyMap.channel),clearcoatMapUv:O&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&d(_.sheenRoughnessMap.channel),specularMapUv:_t&&d(_.specularMap.channel),specularColorMapUv:Ct&&d(_.specularColorMap.channel),specularIntensityMapUv:X&&d(_.specularIntensityMap.channel),transmissionMapUv:bt&&d(_.transmissionMap.channel),thicknessMapUv:Mt&&d(_.thicknessMap.channel),alphaMapUv:Lt&&d(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(dt||wt),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(nt||Lt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:H,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:nt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:it&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ee,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:J&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&_.extensions.multiDraw===!0||Q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=f[_.type],E;if(b){let T=ei[b];E=wf.clone(T.uniforms)}else E=_.uniforms;return E}function S(_,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new d_(n,b,_,s),c.push(E),h.set(b,E)),E}function x(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:S,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:w}}function x_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,y,m,p){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:p},n[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=g,M.materialVariant=o(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=m,M.group=p),t++,M}function l(f,d,g,y,m,p,M){M.reversedDepth===!0&&(m=-m);let S=a(f,d,g,y,m,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(f,d,g,y,m,p){let M=a(f,d,g,y,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||__),i.length>1&&i.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function u(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function y_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xf,n.set(i,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function v_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ot};break;case"SpotLight":e={position:new V,direction:new V,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function M_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b_=0;function S_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w_(n){let t=new v_,e=M_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new oe,o=new oe;function a(c){let h=0,u=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,S=0,x=0,v=0,w=0,_=0,b=0,E=0,T=0;c.sort(S_);for(let L=0,P=c.length;L<P;L++){let A=c[L],R=A.color,U=A.intensity,D=A.distance,G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Fi?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=R.r*U,u+=R.g*U,f+=R.b*U;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],U);T++}else if(A.isSunLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=B,i.sunShadowMap[g]=G;let H=k.getViewportCount();for(let q=0;q<H;q++)i.sunShadowMatrix[y+q]=k.getMatrix(q),i.sunShadowCascade[y+q]=k._cascadeData[q];y+=H,g++}i.sun[d]=F,d++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=A.shadow.matrix,v++}i.directional[m]=F,m++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(R).multiplyScalar(U),F.distance=D,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[M]=F;let k=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,k.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[M]=k.matrix,A.castShadow){let B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[M]=B,i.spotShadowMap[M]=G,_++}M++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(R).multiplyScalar(U),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[S]=F,S++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let k=A.shadow,B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=A.shadow.matrix,w++}i.point[p]=F,p++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(U),F.groundColor.copy(A.groundColor).multiplyScalar(U),i.hemi[x]=F,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==S||C.hemiLength!==x||C.numSunShadows!==g||C.numDirectionalShadows!==v||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=S,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=M,C.rectAreaLength=S,C.hemiLength=x,C.numSunShadows=g,C.numDirectionalShadows=v,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=T,i.version=b_++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let x=c[M];if(x.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(x.isSpotLight){let v=i.spot[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function qf(n){let t=new w_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(n),t.set(s,[a])):r>=o.length?(a=new qf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,C_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],R_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Yf=new oe,Qr=new V,fh=new V;function P_(n,t,e){let i=new fn,s=new Pt,r=new Pt,o=new Te,a=new ma,l=new ga,c={},h=e.maxTextureSize,u={[Ni]:ln,[ln]:Ni,[Ee]:Ee},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:A_,fragmentShader:E_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let p=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ou&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==this.type;P&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(R=>R.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,R=w.length;A<R;A++){let U=w[A],D=U.shadow;if(D===void 0){ne("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let G=D.getFrameExtents();s.multiply(G),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,D.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||P===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ws){if(U.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new on(s.x,s.y,{format:Fi,type:qn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new pi(s.x,s.y,Pn),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=ui,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ze,D.map.depthTexture.magFilter=Ze}else U.isPointLight?(D.map=new eo(s.x),D.map.depthTexture=new Mr(s.x,Xn)):(D.map=new on(s.x,s.y),D.map.depthTexture=new pi(s.x,s.y,Xn)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=ui,this.type===is?(D.map.depthTexture.compareFunction=F?Qc:$c,D.map.depthTexture.minFilter=ke,D.map.depthTexture.magFilter=ke):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ze,D.map.depthTexture.magFilter=Ze);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let k=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,b);let B=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let H=0;H<k;H++){let q=D.getCamera(H);if(U.isPointLight){let z=D.camera,K=D.matrix,et=U.distance||z.far;et!==z.far&&(z.far=et,z.updateProjectionMatrix()),Qr.setFromMatrixPosition(U.matrixWorld),z.position.copy(Qr),fh.copy(z.position),fh.add(C_[H]),z.up.copy(R_[H]),z.lookAt(fh),z.updateMatrixWorld(),K.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Yf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Yf,z.coordinateSystem,z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,H),n.clear();else{H===0&&(n.setRenderTarget(D.map),n.clear());let z=D.getViewport(H);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(o)}i=D.getFrustum(H),x(_,b,q,U,B,this.type)}D.isPointLightShadow!==!0&&this.type===Ws&&M(D,b),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,T,C)};function M(w,_){let b=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new on(s.x,s.y,{format:Fi,type:qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,b,d,y,null)}function S(w,_,b,E){let T=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,P=_.uuid,A=c[L];A===void 0&&(A={},c[L]=A);let R=A[P];R===void 0&&(R=T.clone(),A[P]=R,_.addEventListener("dispose",v)),T=R}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Ws?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=b}return T}function x(w,_,b,E,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ws)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let A=t.update(w),R=w.material;if(Array.isArray(R)){let U=A.groups;for(let D=0,G=U.length;D<G;D++){let F=U[D],k=R[F.materialIndex];if(k&&k.visible){let B=S(w,k,E,C);w.onBeforeShadow(n,w,_,b,A,B,F),n.renderBufferDirect(b,null,A,B,w,F),w.onAfterShadow(n,w,_,b,A,B,F)}}}else if(R.visible){let U=S(w,R,E,C);w.onBeforeShadow(n,w,_,b,A,U,null),n.renderBufferDirect(b,null,A,U,w,null),w.onAfterShadow(n,w,_,b,A,U,null)}}let P=w.children;for(let A=0,R=P.length;A<R;A++)x(P[A],_,b,E,T,C)}function v(w){w.target.removeEventListener("dispose",v);for(let b in c){let E=c[b],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function I_(n,t){function e(){let X=!1,bt=new Te,Mt=null,Ut=new Te(0,0,0,0);return{setMask:function(Lt){Mt!==Lt&&!X&&(n.colorMask(Lt,Lt,Lt,Lt),Mt=Lt)},setLocked:function(Lt){X=Lt},setClear:function(Lt,Nt,Wt,J,ct){ct===!0&&(Lt*=J,Nt*=J,Wt*=J),bt.set(Lt,Nt,Wt,J),Ut.equals(bt)===!1&&(n.clearColor(Lt,Nt,Wt,J),Ut.copy(bt))},reset:function(){X=!1,Mt=null,Ut.set(-1,0,0,0)}}}function i(){let X=!1,bt=!1,Mt=null,Ut=null,Lt=null;return{setReversed:function(Nt){if(bt!==Nt){let Wt=t.get("EXT_clip_control");Nt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),bt=Nt;let J=Lt;Lt=null,this.setClear(J)}},getReversed:function(){return bt},setTest:function(Nt){Nt?Z(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(Nt){Mt!==Nt&&!X&&(n.depthMask(Nt),Mt=Nt)},setFunc:function(Nt){if(bt&&(Nt=gf[Nt]),Ut!==Nt){switch(Nt){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=Nt}},setLocked:function(Nt){X=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,bt&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){X=!1,Mt=null,Ut=null,Lt=null,bt=!1}}}function s(){let X=!1,bt=null,Mt=null,Ut=null,Lt=null,Nt=null,Wt=null,J=null,ct=null;return{setTest:function(Et){X||(Et?Z(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(Et){bt!==Et&&!X&&(n.stencilMask(Et),bt=Et)},setFunc:function(Et,Ft,St){(Mt!==Et||Ut!==Ft||Lt!==St)&&(n.stencilFunc(Et,Ft,St),Mt=Et,Ut=Ft,Lt=St)},setOp:function(Et,Ft,St){(Nt!==Et||Wt!==Ft||J!==St)&&(n.stencilOp(Et,Ft,St),Nt=Et,Wt=Ft,J=St)},setLocked:function(Et){X=Et},setClear:function(Et){ct!==Et&&(n.clearStencil(Et),ct=Et)},reset:function(){X=!1,bt=null,Mt=null,Ut=null,Lt=null,Nt=null,Wt=null,J=null,ct=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,S=null,x=null,v=null,w=null,_=null,b=new Ot(0,0,0),E=0,T=!1,C=null,L=null,P=null,A=null,R=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=G>=2);let k=null,B={},H=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),z=new Te().fromArray(H),K=new Te().fromArray(q);function et(X,bt,Mt,Ut){let Lt=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(X,Nt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<Mt;Wt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(bt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Nt}let pt={};pt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),pt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Ls),$(!1),dt(Nc),Z(n.CULL_FACE),st(ss);function Z(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function tt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Q(X,bt){return f[X]!==bt?(n.bindFramebuffer(X,bt),f[X]=bt,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=bt),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function nt(X,bt){let Mt=g,Ut=!1;if(X){Mt=d.get(bt),Mt===void 0&&(Mt=[],d.set(bt,Mt));let Lt=X.textures;if(Mt.length!==Lt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,Wt=Lt.length;Nt<Wt;Nt++)Mt[Nt]=n.COLOR_ATTACHMENT0+Nt;Mt.length=Lt.length,Ut=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(Mt)}function ot(X){return y!==X?(n.useProgram(X),y=X,!0):!1}let mt={[rs]:n.FUNC_ADD,[Bu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};mt[zu]=n.MIN,mt[Vu]=n.MAX;let Y={[Gu]:n.ZERO,[Pa]:n.ONE,[Hu]:n.SRC_COLOR,[Oc]:n.SRC_ALPHA,[Ju]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[Xu]:n.DST_ALPHA,[Wu]:n.ONE_MINUS_SRC_COLOR,[Wr]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[ju]:n.CONSTANT_COLOR,[Ku]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[Qu]:n.ONE_MINUS_CONSTANT_ALPHA};function st(X,bt,Mt,Ut,Lt,Nt,Wt,J,ct,Et){if(X===ss){m===!0&&(tt(n.BLEND),m=!1);return}if(m===!1&&(Z(n.BLEND),m=!0),X!==Ra){if(X!==p||Et!==T){if((M!==rs||v!==rs)&&(n.blendEquation(n.FUNC_ADD),M=rs,v=rs),Et)switch(X){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hr:n.blendFunc(n.ONE,n.ONE);break;case Uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",X);break}else switch(X){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",X);break}S=null,x=null,w=null,_=null,b.set(0,0,0),E=0,p=X,T=Et}return}Lt=Lt||bt,Nt=Nt||Mt,Wt=Wt||Ut,(bt!==M||Lt!==v)&&(n.blendEquationSeparate(mt[bt],mt[Lt]),M=bt,v=Lt),(Mt!==S||Ut!==x||Nt!==w||Wt!==_)&&(n.blendFuncSeparate(Y[Mt],Y[Ut],Y[Nt],Y[Wt]),S=Mt,x=Ut,w=Nt,_=Wt),(J.equals(b)===!1||ct!==E)&&(n.blendColor(J.r,J.g,J.b,ct),b.copy(J),E=ct),p=X,T=!1}function ft(X,bt){X.side===Ee?tt(n.CULL_FACE):Z(n.CULL_FACE);let Mt=X.side===ln;bt&&(Mt=!Mt),$(Mt),X.blending===Xs&&X.transparent===!1?st(ss):st(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ut=X.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),it(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(X){C!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),C=X)}function dt(X){X!==Uu?(Z(n.CULL_FACE),X!==L&&(X===Nc?n.cullFace(n.BACK):X===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),L=X}function ht(X){X!==P&&(D&&n.lineWidth(X),P=X)}function it(X,bt,Mt){X?(Z(n.POLYGON_OFFSET_FILL),(A!==bt||R!==Mt)&&(A=bt,R=Mt,o.getReversed()&&(bt=-bt,Mt=-Mt),n.polygonOffset(bt,Mt))):tt(n.POLYGON_OFFSET_FILL)}function ut(X){X?Z(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function Dt(X){X===void 0&&(X=n.TEXTURE0+U-1),k!==X&&(n.activeTexture(X),k=X)}function wt(X,bt,Mt){Mt===void 0&&(k===null?Mt=n.TEXTURE0+U-1:Mt=k);let Ut=B[Mt];Ut===void 0&&(Ut={type:void 0,texture:void 0},B[Mt]=Ut),(Ut.type!==X||Ut.texture!==bt)&&(k!==Mt&&(n.activeTexture(Mt),k=Mt),n.bindTexture(X,bt||pt[X]),Ut.type=X,Ut.texture=bt)}function W(){let X=B[k];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function Xt(){try{n.compressedTexImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function Qt(){try{n.texSubImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function yt(){try{n.texSubImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function Bt(){try{n.texStorage2D(...arguments)}catch(X){re("WebGLState:",X)}}function O(){try{n.texStorage3D(...arguments)}catch(X){re("WebGLState:",X)}}function I(){try{n.texImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function rt(){try{n.texImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function Tt(X){return u[X]!==void 0?u[X]:n.getParameter(X)}function vt(X,bt){u[X]!==bt&&(n.pixelStorei(X,bt),u[X]=bt)}function Rt(X){z.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),z.copy(X))}function It(X){K.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),K.copy(X))}function gt(X,bt){let Mt=c.get(bt);Mt===void 0&&(Mt=new WeakMap,c.set(bt,Mt));let Ut=Mt.get(X);Ut===void 0&&(Ut=n.getUniformBlockIndex(bt,X.name),n.uniformBlockBinding(bt,Ut,Ut),Mt.set(X,Ut))}function _t(X,bt,Mt){let Lt=c.get(bt).get(X);l[Lt]!==Mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Lt,Mt),l[Lt]=Mt)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,B={},f={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,S=null,x=null,v=null,w=null,_=null,b=new Ot(0,0,0),E=0,T=!1,C=null,L=null,P=null,A=null,R=null,z.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:tt,bindFramebuffer:Q,drawBuffers:nt,useProgram:ot,setBlending:st,setMaterial:ft,setFlipSided:$,setCullFace:dt,setLineWidth:ht,setPolygonOffset:it,setScissorTest:ut,activeTexture:Dt,bindTexture:wt,unbindTexture:W,compressedTexImage2D:Yt,compressedTexImage3D:Xt,texImage2D:I,texImage3D:rt,pixelStorei:vt,getParameter:Tt,updateUBOMapping:gt,uniformBlockBinding:_t,texStorage2D:Bt,texStorage3D:O,texSubImage2D:Qt,texSubImage3D:yt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:At,scissor:Rt,viewport:It,reset:Ct}}function L_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(O=>g.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,I){return m?new OffscreenCanvas(O,I):dr("canvas")}function M(O,I,rt){let Tt=1,vt=Bt(O);if((vt.width>rt||vt.height>rt)&&(Tt=rt/Math.max(vt.width,vt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Rt=Math.floor(Tt*vt.width),It=Math.floor(Tt*vt.height);f===void 0&&(f=p(Rt,It));let gt=I?p(Rt,It):f;return gt.width=Rt,gt.height=It,gt.getContext("2d").drawImage(O,0,0,Rt,It),ne("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Rt+"x"+It+")."),gt}else return"data"in O&&ne("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),O;return O}function S(O){return O.generateMipmaps}function x(O){n.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(O,I,rt,Tt,vt,Rt=!1){if(O!==null){if(n[O]!==void 0)return n[O];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let It;Tt&&(It=t.get("EXT_texture_norm16"),It||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=I;if(I===n.RED&&(rt===n.FLOAT&&(gt=n.R32F),rt===n.HALF_FLOAT&&(gt=n.R16F),rt===n.UNSIGNED_BYTE&&(gt=n.R8),rt===n.UNSIGNED_SHORT&&It&&(gt=It.R16_EXT),rt===n.SHORT&&It&&(gt=It.R16_SNORM_EXT)),I===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.R8UI),rt===n.UNSIGNED_SHORT&&(gt=n.R16UI),rt===n.UNSIGNED_INT&&(gt=n.R32UI),rt===n.BYTE&&(gt=n.R8I),rt===n.SHORT&&(gt=n.R16I),rt===n.INT&&(gt=n.R32I)),I===n.RG&&(rt===n.FLOAT&&(gt=n.RG32F),rt===n.HALF_FLOAT&&(gt=n.RG16F),rt===n.UNSIGNED_BYTE&&(gt=n.RG8),rt===n.UNSIGNED_SHORT&&It&&(gt=It.RG16_EXT),rt===n.SHORT&&It&&(gt=It.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(gt=n.RG16UI),rt===n.UNSIGNED_INT&&(gt=n.RG32UI),rt===n.BYTE&&(gt=n.RG8I),rt===n.SHORT&&(gt=n.RG16I),rt===n.INT&&(gt=n.RG32I)),I===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(gt=n.RGB16UI),rt===n.UNSIGNED_INT&&(gt=n.RGB32UI),rt===n.BYTE&&(gt=n.RGB8I),rt===n.SHORT&&(gt=n.RGB16I),rt===n.INT&&(gt=n.RGB32I)),I===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(gt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(gt=n.RGBA32UI),rt===n.BYTE&&(gt=n.RGBA8I),rt===n.SHORT&&(gt=n.RGBA16I),rt===n.INT&&(gt=n.RGBA32I)),I===n.RGB&&(rt===n.UNSIGNED_SHORT&&It&&(gt=It.RGB16_EXT),rt===n.SHORT&&It&&(gt=It.RGB16_SNORM_EXT),rt===n.UNSIGNED_INT_5_9_9_9_REV&&(gt=n.RGB9_E5),rt===n.UNSIGNED_INT_10F_11F_11F_REV&&(gt=n.R11F_G11F_B10F)),I===n.RGBA){let _t=Rt?fr:pe.getTransfer(vt);rt===n.FLOAT&&(gt=n.RGBA32F),rt===n.HALF_FLOAT&&(gt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(gt=_t===Me?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT&&It&&(gt=It.RGBA16_EXT),rt===n.SHORT&&It&&(gt=It.RGBA16_SNORM_EXT),rt===n.UNSIGNED_SHORT_4_4_4_4&&(gt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(gt=n.RGB5_A1)}return(gt===n.R16F||gt===n.R32F||gt===n.RG16F||gt===n.RG32F||gt===n.RGBA16F||gt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function _(O,I){let rt;return O?I===null||I===Xn||I===as?rt=n.DEPTH24_STENCIL8:I===Pn?rt=n.DEPTH32F_STENCIL8:I===Ys&&(rt=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Xn||I===as?rt=n.DEPTH_COMPONENT24:I===Pn?rt=n.DEPTH_COMPONENT32F:I===Ys&&(rt=n.DEPTH_COMPONENT16),rt}function b(O,I){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ze&&O.minFilter!==ke?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function E(O){let I=new WeakRef(O);i.get(O).__ref=I,g.add(I),y.register(O,I,I)}function T(O){let I=i.get(O).__ref;I!==void 0&&(g.delete(I),y.unregister(I))}function C(O){P(O.target)}function L(O){A(O.target)}function P(O){O.removeEventListener("dispose",C),T(O),U(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function A(O){O.removeEventListener("dispose",L),T(O),G(O)}function R(){for(let O of g){let I=O.deref();I!==void 0&&(I.isRenderTarget===!0?A(I):P(I))}g.clear(),u.clear()}function U(O){let I=i.get(O);if(I.__webglInit===void 0)return;let rt=O.source,Tt=d.get(rt);if(Tt){let vt=Tt[I.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&D(O),Object.keys(Tt).length===0&&d.delete(rt)}i.remove(O)}function D(O){let I=i.get(O);n.deleteTexture(I.__webglTexture);let rt=O.source,Tt=d.get(rt);delete Tt[I.__cacheKey],o.memory.textures--}function G(O){let I=i.get(O);I.__depthDisposeCallback&&I.__depthDisposeCallback();let rt=O.depthTexture;if(rt&&rt.renderTarget===O&&P(rt),O.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(I.__webglFramebuffer[vt]))for(let Rt=0;Rt<I.__webglFramebuffer[vt].length;Rt++)n.deleteFramebuffer(I.__webglFramebuffer[vt][Rt]);else n.deleteFramebuffer(I.__webglFramebuffer[vt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[vt])}else{if(Array.isArray(I.__webglFramebuffer))for(let vt=0;vt<I.__webglFramebuffer.length;vt++)n.deleteFramebuffer(I.__webglFramebuffer[vt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let vt=0;vt<I.__webglColorRenderbuffer.length;vt++)I.__webglColorRenderbuffer[vt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[vt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Tt=O.textures;for(let vt=0,Rt=Tt.length;vt<Rt;vt++){let It=i.get(Tt[vt]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(Tt[vt])}i.remove(O)}let F=0;function k(){F=0}function B(){return F}function H(O){F=O}function q(){let O=F;return O>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,O}function z(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.mipmapsAutoUpdate),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function K(O,I){let rt=i.get(O);if(O.isVideoTexture&&Ht(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&rt.__version!==O.version){let Tt=O.image;if(Tt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(rt,O,I);return}}else O.isExternalTexture&&(rt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+I)}function et(O,I){let rt=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&rt.__version!==O.version){ft(rt,O,I);return}else O.isExternalTexture&&(rt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+I)}function pt(O,I){let rt=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&rt.__version!==O.version){ft(rt,O,I);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+I)}function Z(O,I){let rt=i.get(O);if(O.version>0&&rt.__version!==O.version){$(rt,O,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+I)}let tt={[Ei]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},Q={[Ze]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[ke]:n.LINEAR,[Na]:n.LINEAR_MIPMAP_NEAREST,[wn]:n.LINEAR_MIPMAP_LINEAR},nt={[af]:n.NEVER,[th]:n.ALWAYS,[lf]:n.LESS,[$c]:n.LEQUAL,[cf]:n.EQUAL,[Qc]:n.GEQUAL,[hf]:n.GREATER,[uf]:n.NOTEQUAL};function ot(O,I){if(I.type===Pn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ke||I.magFilter===Na||I.magFilter===Xr||I.magFilter===wn||I.minFilter===ke||I.minFilter===Na||I.minFilter===Xr||I.minFilter===wn)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,tt[I.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,tt[I.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,tt[I.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,Q[I.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,Q[I.minFilter]),I.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,nt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ze||I.minFilter!==Xr&&I.minFilter!==wn||I.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function mt(O,I){let rt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",C),E(I));let Tt=I.source,vt=d.get(Tt);vt===void 0&&(vt={},d.set(Tt,vt));let Rt=z(I);if(Rt!==O.__cacheKey){vt[Rt]===void 0&&(vt[Rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),vt[Rt].usedTimes++;let It=vt[O.__cacheKey];It!==void 0&&(vt[O.__cacheKey].usedTimes--,It.usedTimes===0&&D(I)),O.__cacheKey=Rt,O.__webglTexture=vt[Rt].texture}return rt}function Y(O,I,rt){return Math.floor(Math.floor(O/rt)/I)}function st(O,I,rt,Tt){let Rt=O.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,rt,Tt,I.data);else{Rt.sort((X,bt)=>X.start-bt.start);let It=0;for(let X=1;X<Rt.length;X++){let bt=Rt[It],Mt=Rt[X],Ut=bt.start+bt.count,Lt=Y(Mt.start,I.width,4),Nt=Y(bt.start,I.width,4);Mt.start<=Ut+1&&Lt===Nt&&Y(Mt.start+Mt.count-1,I.width,4)===Lt?bt.count=Math.max(bt.count,Mt.start+Mt.count-bt.start):(++It,Rt[It]=Mt)}Rt.length=It+1;let gt=e.getParameter(n.UNPACK_ROW_LENGTH),_t=e.getParameter(n.UNPACK_SKIP_PIXELS),Ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let X=0,bt=Rt.length;X<bt;X++){let Mt=Rt[X],Ut=Math.floor(Mt.start/4),Lt=Math.ceil(Mt.count/4),Nt=Ut%I.width,Wt=Math.floor(Ut/I.width),J=Lt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(n.TEXTURE_2D,0,Nt,Wt,J,ct,rt,Tt,I.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,gt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function ft(O,I,rt){let Tt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Tt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Tt=n.TEXTURE_3D);let vt=mt(O,I),Rt=I.source;e.bindTexture(Tt,O.__webglTexture,n.TEXTURE0+rt);let It=i.get(Rt);if(Rt.version!==It.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+rt),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ct=pe.getPrimaries(pe.workingColorSpace),Et=I.colorSpace===gi?null:pe.getPrimaries(I.colorSpace),Ft=I.colorSpace===gi||ct===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let _t=M(I.image,!1,s.maxTextureSize);_t=At(I,_t);let Ct=r.convert(I.format,I.colorSpace),X=r.convert(I.type),bt=w(I.internalFormat,Ct,X,I.normalized,I.colorSpace,I.isVideoTexture);ot(Tt,I);let Mt,Ut=I.mipmaps,Lt=I.isVideoTexture!==!0,Nt=It.__version===void 0||vt===!0,Wt=Rt.dataReady,J=b(I,_t);if(I.isDepthTexture)bt=_(I.format===mi,I.type),Nt&&(Lt?e.texStorage2D(n.TEXTURE_2D,1,bt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,bt,_t.width,_t.height,0,Ct,X,null));else if(I.isDataTexture)if(Ut.length>0){Lt&&Nt&&e.texStorage2D(n.TEXTURE_2D,J,bt,Ut[0].width,Ut[0].height);for(let ct=0,Et=Ut.length;ct<Et;ct++)Mt=Ut[ct],Lt?Wt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Mt.width,Mt.height,Ct,X,Mt.data):e.texImage2D(n.TEXTURE_2D,ct,bt,Mt.width,Mt.height,0,Ct,X,Mt.data);I.generateMipmaps=!1}else Lt?(Nt&&e.texStorage2D(n.TEXTURE_2D,J,bt,_t.width,_t.height),Wt&&st(I,_t,Ct,X)):e.texImage2D(n.TEXTURE_2D,0,bt,_t.width,_t.height,0,Ct,X,_t.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Lt&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,J,bt,Ut[0].width,Ut[0].height,_t.depth);for(let ct=0,Et=Ut.length;ct<Et;ct++)if(Mt=Ut[ct],I.format!==Yn)if(Ct!==null)if(Lt){if(Wt)if(I.layerUpdates.size>0){let Ft=hh(Mt.width,Mt.height,I.format,I.type);for(let St of I.layerUpdates){let jt=Mt.data.subarray(St*Ft/Mt.data.BYTES_PER_ELEMENT,(St+1)*Ft/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,St,Mt.width,Mt.height,1,Ct,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Mt.width,Mt.height,_t.depth,Ct,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,bt,Mt.width,Mt.height,_t.depth,0,Mt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Mt.width,Mt.height,_t.depth,Ct,X,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,bt,Mt.width,Mt.height,_t.depth,0,Ct,X,Mt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Lt&&Nt&&e.texStorage2D(n.TEXTURE_2D,J,bt,Ut[0].width,Ut[0].height);for(let ct=0,Et=Ut.length;ct<Et;ct++)Mt=Ut[ct],I.format!==Yn?Ct!==null?Lt?Wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,Mt.width,Mt.height,Ct,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,bt,Mt.width,Mt.height,0,Mt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Wt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Mt.width,Mt.height,Ct,X,Mt.data):e.texImage2D(n.TEXTURE_2D,ct,bt,Mt.width,Mt.height,0,Ct,X,Mt.data)}else if(I.isDataArrayTexture)if(Lt){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,J,bt,_t.width,_t.height,_t.depth),Wt)if(I.layerUpdates.size>0){let ct=hh(_t.width,_t.height,I.format,I.type);for(let Et of I.layerUpdates){let Ft=_t.data.subarray(Et*ct/_t.data.BYTES_PER_ELEMENT,(Et+1)*ct/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,_t.width,_t.height,1,Ct,X,Ft)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ct,X,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,_t.width,_t.height,_t.depth,0,Ct,X,_t.data);else if(I.isData3DTexture)Lt?(Nt&&e.texStorage3D(n.TEXTURE_3D,J,bt,_t.width,_t.height,_t.depth),Wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ct,X,_t.data)):e.texImage3D(n.TEXTURE_3D,0,bt,_t.width,_t.height,_t.depth,0,Ct,X,_t.data);else if(I.isFramebufferTexture){if(Nt)if(Lt)e.texStorage2D(n.TEXTURE_2D,J,bt,_t.width,_t.height);else{let ct=_t.width,Et=_t.height;for(let Ft=0;Ft<J;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,bt,ct,Et,0,Ct,X,null),ct>>=1,Et>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),_t.parentNode!==ct){ct.appendChild(_t),u.add(I),ct.onpaint=Et=>{let Ft=Et.changedElements;for(let St of u)Ft.includes(St.image)&&(St.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_t);else{let Ft=n.RGBA,St=n.RGBA,jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ft,St,jt,_t)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Lt&&Nt){let ct=Bt(Ut[0]);e.texStorage2D(n.TEXTURE_2D,J,bt,ct.width,ct.height)}for(let ct=0,Et=Ut.length;ct<Et;ct++)Mt=Ut[ct],Lt?Wt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Ct,X,Mt):e.texImage2D(n.TEXTURE_2D,ct,bt,Ct,X,Mt);I.generateMipmaps=!1}else if(Lt){if(Nt){let ct=Bt(_t);e.texStorage2D(n.TEXTURE_2D,J,bt,ct.width,ct.height)}Wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,X,_t)}else e.texImage2D(n.TEXTURE_2D,0,bt,Ct,X,_t);S(I)&&I.mipmapsAutoUpdate===!0&&x(Tt),It.__version=Rt.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function $(O,I,rt){if(I.image.length!==6)return;let Tt=mt(O,I),vt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+rt);let Rt=i.get(vt);if(vt.version!==Rt.__version||Tt===!0){e.activeTexture(n.TEXTURE0+rt);let It=pe.getPrimaries(pe.workingColorSpace),gt=I.colorSpace===gi?null:pe.getPrimaries(I.colorSpace),_t=I.colorSpace===gi||It===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ct=I.isCompressedTexture||I.image[0].isCompressedTexture,X=I.image[0]&&I.image[0].isDataTexture,bt=[];for(let St=0;St<6;St++)!Ct&&!X?bt[St]=M(I.image[St],!0,s.maxCubemapSize):bt[St]=X?I.image[St].image:I.image[St],bt[St]=At(I,bt[St]);let Mt=bt[0],Ut=r.convert(I.format,I.colorSpace),Lt=r.convert(I.type),Nt=w(I.internalFormat,Ut,Lt,I.normalized,I.colorSpace),Wt=I.isVideoTexture!==!0,J=Rt.__version===void 0||Tt===!0,ct=vt.dataReady,Et=b(I,Mt);ot(n.TEXTURE_CUBE_MAP,I);let Ft;if(I.isDepthTexture){if(Nt=_(I.format===mi,I.type),J)if(Wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,Mt.width,Mt.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Nt,Mt.width,Mt.height,0,Ut,Lt,null)}else if(Ct){Wt&&J&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Nt,Mt.width,Mt.height);for(let St=0;St<6;St++){Ft=bt[St].mipmaps;for(let jt=0;jt<Ft.length;jt++){let $t=Ft[jt];I.format!==Yn?Ut!==null?Wt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,$t.width,$t.height,Ut,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,Nt,$t.width,$t.height,0,$t.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,$t.width,$t.height,Ut,Lt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,Nt,$t.width,$t.height,0,Ut,Lt,$t.data)}}}else{if(Ft=I.mipmaps,Wt&&J){Ft.length>0&&Et++;let St=Bt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Nt,St.width,St.height)}for(let St=0;St<6;St++)if(X){Wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,bt[St].width,bt[St].height,Ut,Lt,bt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Nt,bt[St].width,bt[St].height,0,Ut,Lt,bt[St].data);for(let jt=0;jt<Ft.length;jt++){let be=Ft[jt].image[St].image;Wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,be.width,be.height,Ut,Lt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,Nt,be.width,be.height,0,Ut,Lt,be.data)}}else{Wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ut,Lt,bt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Nt,Ut,Lt,bt[St]);for(let jt=0;jt<Ft.length;jt++){let $t=Ft[jt];Wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,Ut,Lt,$t.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,Nt,Ut,Lt,$t.image[St])}}}S(I)&&I.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),Rt.__version=vt.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function dt(O,I,rt,Tt,vt,Rt){let It=r.convert(rt.format,rt.colorSpace),gt=r.convert(rt.type),_t=w(rt.internalFormat,It,gt,rt.normalized,rt.colorSpace),Ct=i.get(I),X=i.get(rt);if(X.__renderTarget=I,!Ct.__hasExternalTextures){let bt=Math.max(1,I.width>>Rt),Mt=Math.max(1,I.height>>Rt);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,Rt,_t,bt,Mt,I.depth,0,It,gt,null):e.texImage2D(vt,Rt,_t,bt,Mt,0,It,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),yt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,vt,X.__webglTexture,0,Qt(I)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Tt,vt,X.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(O,I,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,O),I.depthBuffer){let Tt=I.depthTexture,vt=Tt&&Tt.isDepthTexture?Tt.type:null,Rt=_(I.stencilBuffer,vt),It=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(I),Rt,I.width,I.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(I),Rt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,O)}else{let Tt=I.textures;for(let vt=0;vt<Tt.length;vt++){let Rt=Tt[vt],It=r.convert(Rt.format,Rt.colorSpace),gt=r.convert(Rt.type),_t=w(Rt.internalFormat,It,gt,Rt.normalized,Rt.colorSpace);yt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(I),_t,I.width,I.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(I),_t,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,_t,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(O,I,rt){let Tt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=i.get(I.depthTexture);vt.__renderTarget=I;let Rt=Tt?I.depthTexture.image[0]:I.depthTexture.image;(!vt.__webglTexture||Rt.width!==I.width||Rt.height!==I.height)&&(Rt.width=I.width,Rt.height=I.height,I.depthTexture.needsUpdate=!0),Tt?Z(I.depthTexture,0):K(I.depthTexture,0);let It=vt.__webglTexture,gt=Qt(I),_t=Tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+rt:n.TEXTURE_2D,Ct=I.depthTexture.format===mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===ui)yt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,_t,It,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,_t,It,0);else if(I.depthTexture.format===mi)yt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,_t,It,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,_t,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(O){let I=i.get(O),rt=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let Tt=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Tt){let vt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Tt.removeEventListener("dispose",vt)};Tt.addEventListener("dispose",vt),I.__depthDisposeCallback=vt}I.__boundDepthTexture=Tt}if(O.depthTexture&&!I.__autoAllocateDepthBuffer)if(rt)for(let Tt=0;Tt<6;Tt++)it(I.__webglFramebuffer[Tt],O,Tt);else O.texture.mipmaps.length>0?it(I.__webglFramebuffer[0],O,0):it(I.__webglFramebuffer,O,0);else if(rt){I.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Tt]),I.__webglDepthbuffer[Tt]===void 0)I.__webglDepthbuffer[Tt]=n.createRenderbuffer(),ht(I.__webglDepthbuffer[Tt],O,!1);else{let vt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=I.__webglDepthbuffer[Tt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Rt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ht(I.__webglDepthbuffer,O,!1);else{let vt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(O,I,rt){let Tt=i.get(O);I!==void 0&&dt(Tt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&ut(O)}function wt(O){let I=O.texture,rt=i.get(O),Tt=i.get(I);O.addEventListener("dispose",L),E(O);let vt=O.textures,Rt=O.isWebGLCubeRenderTarget===!0,It=vt.length>1;if(It||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture()),Tt.__version=I.version,o.memory.textures++),Rt){rt.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(I.mipmaps.length>0){rt.__webglFramebuffer[gt]=[];for(let _t=0;_t<I.mipmaps.length;_t++)rt.__webglFramebuffer[gt][_t]=n.createFramebuffer()}else rt.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(I.mipmaps.length>0){rt.__webglFramebuffer=[];for(let gt=0;gt<I.mipmaps.length;gt++)rt.__webglFramebuffer[gt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(It)for(let gt=0,_t=vt.length;gt<_t;gt++){let Ct=i.get(vt[gt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&yt(O)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let gt=0;gt<vt.length;gt++){let _t=vt[gt];rt.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[gt]);let Ct=r.convert(_t.format,_t.colorSpace),X=r.convert(_t.type),bt=w(_t.internalFormat,Ct,X,_t.normalized,_t.colorSpace,O.isXRRenderTarget===!0),Mt=Qt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,bt,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(rt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,Tt.__webglTexture),ot(n.TEXTURE_CUBE_MAP,I);for(let gt=0;gt<6;gt++)if(I.mipmaps.length>0)for(let _t=0;_t<I.mipmaps.length;_t++)dt(rt.__webglFramebuffer[gt][_t],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,_t);else dt(rt.__webglFramebuffer[gt],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);S(I)?x(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(It){for(let gt=0,_t=vt.length;gt<_t;gt++){let Ct=vt[gt],X=i.get(Ct),bt=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(bt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,X.__webglTexture),ot(bt,Ct),dt(rt.__webglFramebuffer,O,Ct,n.COLOR_ATTACHMENT0+gt,bt,0),S(Ct)&&x(bt)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(gt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,Tt.__webglTexture),ot(gt,I),I.mipmaps.length>0)for(let _t=0;_t<I.mipmaps.length;_t++)dt(rt.__webglFramebuffer[_t],O,I,n.COLOR_ATTACHMENT0,gt,_t);else dt(rt.__webglFramebuffer,O,I,n.COLOR_ATTACHMENT0,gt,0);S(I)?x(gt):I.mipmaps.length>0&&n.texParameteri(gt,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&ut(O)}function W(O){let I=O.textures;for(let rt=0,Tt=I.length;rt<Tt;rt++){let vt=I[rt];if(S(vt)&&vt.mipmapsAutoUpdate===!0){let Rt=v(O),It=i.get(vt).__webglTexture;e.bindTexture(Rt,It),x(Rt),e.unbindTexture()}}}let Yt=[];function Xt(O){if(O.samples>0){if(yt(O)===!1){let I=O.textures,rt=O.width,Tt=O.height,vt=n.COLOR_BUFFER_BIT,Rt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(O),gt=I.length>1;if(gt)for(let Ct=0;Ct<I.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<I.length;Ct++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let X=i.get(I[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,rt,Tt,0,0,rt,Tt,vt,n.NEAREST),l===!0&&(Yt.length=0,Yt.push(n.COLOR_ATTACHMENT0+Ct),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Yt.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Ct=0;Ct<I.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let X=i.get(I[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,X,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let I=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Qt(O){return Math.min(s.maxSamples,O.samples)}function yt(O){let I=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ht(O){let I=o.render.frame;h.get(O)!==I&&(h.set(O,I),O.update())}function At(O,I){let rt=O.colorSpace,Tt=O.format,vt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||rt!==ur&&rt!==gi&&(pe.getTransfer(rt)===Me?(Tt!==Yn||vt!==dn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",rt)),I}function Bt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=et,this.setTexture3D=pt,this.setTextureCube=Z,this.rebindTextures=Dt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=yt,this.dispose=R}function D_(n,t){function e(i,s=gi){let r,o=pe.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===Fa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qc)return n.BYTE;if(i===Yc)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===Ua)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===jc)return n.ALPHA;if(i===Kc)return n.RGB;if(i===Yn)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===mi)return n.DEPTH_STENCIL;if(i===Ui)return n.RED;if(i===Ba)return n.RED_INTEGER;if(i===Fi)return n.RG;if(i===ka)return n.RG_INTEGER;if(i===za)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===Zr||i===Jr)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Ga||i===Ha||i===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===Ja||i===jr||i===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xa||i===qa)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ya)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Za)return r.COMPRESSED_R11_EAC;if(i===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(i===jr)return r.COMPRESSED_RG11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ka||i===$a||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ka)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===fl||i===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===ml||i===Kr||i===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oe({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Vn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new yh,p={},M=e.getContextAttributes(),S=null,x=null,v=[],w=[],_=new Pt,b=null,E=null,T=new Ye;T.viewport=new Te;let C=new Ye;C.viewport=new Te;let L=[T,C],P=new Ca,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=v[z];return K===void 0&&(K=new Os,v[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=v[z];return K===void 0&&(K=new Os,v[z]=K),K.getGripSpace()},this.getHand=function(z){let K=v[z];return K===void 0&&(K=new Os,v[z]=K),K.getHandSpace()};function U(z){let K=w.indexOf(z.inputSource);if(K===-1)return;let et=v[K];et!==void 0&&(et.update(z.inputSource,z.frame,c||o),et.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let z=0;z<v.length;z++){let K=w[z];K!==null&&(w[z]=null,v[z].disconnect(K))}A=null,R=null,m.reset();for(let z in p)delete p[z];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,x=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){let z=E.camera;z.fov=E.fov,z.zoom=E.zoom,z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,pt=null,Z=null;M.depth&&(Z=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=M.stencil?mi:ui,pt=M.stencil?as:Xn);let tt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new on(f.textureWidth,f.textureHeight,{format:Yn,type:dn,depthTexture:new pi(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new on(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(z){for(let K=0;K<z.removed.length;K++){let et=z.removed[K],pt=w.indexOf(et);pt>=0&&(w[pt]=null,v[pt].disconnect(et))}for(let K=0;K<z.added.length;K++){let et=z.added[K],pt=w.indexOf(et);if(pt===-1){for(let tt=0;tt<v.length;tt++)if(tt>=w.length){w.push(et),pt=tt;break}else if(w[tt]===null){w[tt]=et,pt=tt;break}if(pt===-1)break}let Z=v[pt];Z&&Z.connect(et)}}function F(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,et=z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(et=m.depthFar)),P.near=C.near=T.near=K,P.far=C.far=T.far=et,(A!==P.near||R!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,R=P.far),P.layers.mask=z.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let pt=z.parent,Z=P.cameras;F(P,pt);for(let tt=0;tt<Z.length;tt++)F(Z[tt],pt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&z.isPerspectiveCamera&&(E={camera:z,fov:z.fov,zoom:z.zoom}),k(z,P,pt)};function k(z,K,et){et===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Us*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(z){return p[z]};let B=null;function H(z,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let et=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let pt=!1;et.length!==P.cameras.length&&(P.cameras.length=0,pt=!0);for(let nt=0;nt<et.length;nt++){let ot=et[nt],mt=null;if(d!==null)mt=d.getViewport(ot);else{let st=u.getViewSubImage(f,ot);mt=st.viewport,nt===0&&(t.setRenderTargetTextures(x,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(x))}let Y=L[nt];Y===void 0&&(Y=new Ye,Y.layers.enable(nt),Y.viewport=new Te,L[nt]=Y),Y.matrix.fromArray(ot.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ot.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(mt.x,mt.y,mt.width,mt.height),nt===0&&(P.matrix.copy(Y.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pt===!0&&P.cameras.push(Y)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let nt=u.getDepthInformation(et[0]);nt&&nt.isValid&&nt.texture&&m.init(nt,s.renderState)}if(Z&&Z.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let nt=0;nt<et.length;nt++){let ot=et[nt].camera;if(ot){let mt=p[ot];mt||(mt=new br,p[ot]=mt);let Y=u.getCameraImage(ot);mt.sourceTexture=Y}}}}for(let et=0;et<v.length;et++){let pt=w[et],Z=v[et];pt!==null&&Z!==void 0&&Z.update(pt,K,c||o)}B&&B(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let q=new Zf;q.setAnimationLoop(H),this.setAnimationLoop=function(z){B=z},this.dispose=function(){}}},F_=new oe,sd=new ae;sd.set(-1,0,0,0,1,0,0,0,1);function O_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ah(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),S=M.envMap,x=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B_(n,t,e,i){let s={},r={};function o(M,S){let x=S.program;i.uniformBlockBinding(M,x,s[M.id])}function a(M,S){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",m));let v=S.program;i.updateUBOMapping(M,v);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let S=n.createBuffer(),x=M.__size,v=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,v),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],x=M.uniforms,v=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,_=x.length;w<_;w++){let b=x[w];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)h(b[E],w,E,v);else h(b,w,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,S,x,v){if(f(M,S,x,v)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){let T=_[E],C=y(T,!0);u(T,M.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function u(M,S,x){typeof M=="number"||typeof M=="boolean"?S[x]=M:M.isMatrix3?(S[x]=M.elements[0],S[x+1]=M.elements[1],S[x+2]=M.elements[2],S[x+3]=0,S[x+4]=M.elements[3],S[x+5]=M.elements[4],S[x+6]=M.elements[5],S[x+7]=0,S[x+8]=M.elements[6],S[x+9]=M.elements[7],S[x+10]=M.elements[8],S[x+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-x),x):M.toArray(S,x)}function f(M,S,x,v){let w=M.value,_=S+"_"+x;if(Array.isArray(w)){v[_]===void 0&&(v[_]=[]);let b=v[_],E=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(E=!0);return E}return d(w,v,_)}function d(M,S,x){if(S[x]===void 0)return typeof M=="number"||typeof M=="boolean"?S[x]=M:ArrayBuffer.isView(M)?S[x]=M.slice():S[x]=M.clone(),!0;{let v=S[x];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return S[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}function g(M){let S=M.uniforms,x=0,v=16;for(let _=0,b=S.length;_<b;_++){let E=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,C=E.length;T<C;T++){let L=E[T],P=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(S[_])||Array.isArray(L.value),R=x;for(let D=0,G=P.length;D<G;D++){let F=P[D],k=y(F,A),B=x%v,H=B%k.boundary,q=B+H;x+=H,q!==0&&v-q<k.storage&&(x+=v-q),D===0&&(R=x),x+=k.storage}let U=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new U((x-R)/Float32Array.BYTES_PER_ELEMENT),L.__offset=R}}let w=x%v;return w>0&&(x+=v-w),M.__size=x,M.__cache={},this}function y(M,S){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){let S=M.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function z_(){return ti===null&&(ti=new fi(k_,16,16,Fi,qn),ti.name="DFG_LUT",ti.minFilter=ke,ti.magFilter=ke,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var vl=class{constructor(t={}){let{canvas:e=df(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=dn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=d,m=new Set([za,ka,Ba]),p=new Set([dn,Xn,Ys,as,Fa,Oa]),M=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},v=null,w=null,_=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,P=null,A=null,R=null;this._outputColorSpace=yn;let U=0,D=0,G=null,F=-1,k=null,B=new Te,H=new Te,q=null,z=new Ot(0),K=0,et=e.width,pt=e.height,Z=1,tt=null,Q=null,nt=new Te(0,0,et,pt),ot=new Te(0,0,et,pt),mt=!1,Y=new fn,st=new ia,ft=!1,$=!1,dt=new oe,ht=new V,it=new Te,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function wt(){return G===null?Z:1}let W=i;function Yt(N,j){return e.getContext(N,j)}let Xt,Qt,yt,Ht,At,Bt,O,I,rt,Tt,vt,Rt,It,gt,_t,Ct,X,bt,Mt,Ut,Lt,Nt,Wt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",St,!1),W===null){let j="webgl2";if(W=Yt(j,N),W===null)throw Yt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}J()}catch(N){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),re("WebGLRenderer: "+N.message),N}function J(){Xt=new K1(W),Xt.init(),Lt=new D_(W,Xt),Qt=new z1(W,Xt,t,Lt),yt=new I_(W,Xt),Qt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),P=W.createFramebuffer(),A=W.createFramebuffer(),R=W.createFramebuffer(),Ht=new tx(W),At=new x_,Bt=new L_(W,Xt,yt,At,Qt,Lt,Ht),O=new j1(T),I=new n0(W),Nt=new B1(W,I),rt=new $1(W,I,Ht,Nt),Tt=new nx(W,rt,I,Nt,Ht),bt=new ex(W,Qt,Bt),_t=new V1(At),vt=new g_(T,O,Xt,Qt,Nt,_t),Rt=new O_(T,At),It=new y_,gt=new T_(Xt),X=new O1(T,O,yt,Tt,g,l),Ct=new P_(T,Tt,Qt),Wt=new B_(W,Ht,Qt,yt),Mt=new k1(W,Xt,Ht),Ut=new Q1(W,Xt,Ht),Ht.programs=vt.programs,T.capabilities=Qt,T.extensions=Xt,T.properties=At,T.renderLists=It,T.shadowMap=Ct,T.state=yt,T.info=Ht}y!==dn&&(E=new sx(y,e.width,e.height,a,s,r));let ct=new vh(T,W);this.xr=ct,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let N=Xt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Xt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(N){N!==void 0&&(Z=N,this.setSize(et,pt,!1))},this.getSize=function(N){return N.set(et,pt)},this.setSize=function(N,j,xt=!0){if(ct.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}et=N,pt=j,e.width=Math.floor(N*Z),e.height=Math.floor(j*Z),xt===!0&&(e.style.width=N+"px",e.style.height=j+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(et*Z,pt*Z).floor()},this.setDrawingBufferSize=function(N,j,xt){et=N,pt=j,Z=xt,e.width=Math.floor(N*xt),e.height=Math.floor(j*xt),this.setViewport(0,0,N,j)},this.setEffects=function(N){if(y===dn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let j=0;j<N.length;j++)if(N[j].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(B)},this.getViewport=function(N){return N.copy(nt)},this.setViewport=function(N,j,xt,at){N.isVector4?nt.set(N.x,N.y,N.z,N.w):nt.set(N,j,xt,at),yt.viewport(B.copy(nt).multiplyScalar(wt()).round())},this.getScissor=function(N){return N.copy(ot)},this.setScissor=function(N,j,xt,at){N.isVector4?ot.set(N.x,N.y,N.z,N.w):ot.set(N,j,xt,at),yt.scissor(H.copy(ot).multiplyScalar(wt()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(N){yt.setScissorTest(mt=N)},this.setOpaqueSort=function(N){tt=N},this.setTransparentSort=function(N){Q=N},this.getClearColor=function(N){return N.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,xt=!0){let at=0;if(N){let lt=!1;if(G!==null){let zt=G.texture.format;lt=m.has(zt)}if(lt){let zt=G.texture.type,qt=p.has(zt),kt=X.getClearColor(),Gt=X.getClearAlpha(),Kt=kt.r,le=kt.g,fe=kt.b;qt?(M[0]=Kt,M[1]=le,M[2]=fe,M[3]=Gt,W.clearBufferuiv(W.COLOR,0,M)):(S[0]=Kt,S[1]=le,S[2]=fe,S[3]=Gt,W.clearBufferiv(W.COLOR,0,S))}else at|=W.COLOR_BUFFER_BIT}j&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),L=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),X.dispose(),It.dispose(),gt.dispose(),Bt.dispose(),At.dispose(),O.dispose(),Tt.dispose(),rt.dispose(),Nt.dispose(),Wt.dispose(),vt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",yi),ct.removeEventListener("sessionend",ie),se.stop()};function Et(N){N.preventDefault(),nh("WebGLRenderer: Context Lost."),C=!0}function Ft(){nh("WebGLRenderer: Context Restored."),C=!1;let N=Ht.autoReset,j=Ct.enabled,xt=Ct.autoUpdate,at=Ct.needsUpdate,lt=Ct.type;J(),Ht.autoReset=N,Ct.enabled=j,Ct.autoUpdate=xt,Ct.needsUpdate=at,Ct.type=lt}function St(N){re("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function jt(N){let j=N.target;j.removeEventListener("dispose",jt),$t(j)}function $t(N){be(N),At.remove(N)}function be(N){let j=At.get(N).programs;j!==void 0&&(j.forEach(function(xt){vt.releaseProgram(xt)}),N.isShaderMaterial&&vt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,xt,at,lt,zt){j===null&&(j=ut);let qt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,kt=Vi(N,j,xt,at,lt);yt.setMaterial(at,qt);let Gt=xt.index,Kt=1;if(at.wireframe===!0){if(Gt=rt.getWireframeAttribute(xt),Gt===void 0)return;Kt=2}let le=xt.drawRange,fe=xt.attributes.position,Zt=le.start*Kt,de=(le.start+le.count)*Kt;zt!==null&&(Zt=Math.max(Zt,zt.start*Kt),de=Math.min(de,(zt.start+zt.count)*Kt)),Gt!==null?(Zt=Math.max(Zt,0),de=Math.min(de,Gt.count)):fe!=null&&(Zt=Math.max(Zt,0),de=Math.min(de,fe.count));let Ne=de-Zt;if(Ne<0||Ne===1/0)return;Nt.setup(lt,at,kt,xt,Gt);let we,Se=Mt;if(Gt!==null&&(we=I.get(Gt),Se=Ut,Se.setIndex(we)),lt.isMesh)at.wireframe===!0?(yt.setLineWidth(at.wireframeLinewidth*wt()),Se.setMode(W.LINES)):Se.setMode(W.TRIANGLES);else if(lt.isLine){let Qe=at.linewidth;Qe===void 0&&(Qe=1),yt.setLineWidth(Qe*wt()),lt.isLineSegments?Se.setMode(W.LINES):lt.isLineLoop?Se.setMode(W.LINE_LOOP):Se.setMode(W.LINE_STRIP)}else lt.isPoints?Se.setMode(W.POINTS):lt.isSprite&&Se.setMode(W.TRIANGLES);if(lt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Se.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Qe=lt._multiDrawStarts,Jt=lt._multiDrawCounts,rn=lt._multiDrawCount,_e=Gt?I.get(Gt).bytesPerElement:1,Hi=At.get(at).currentProgram.getUniforms();for(let tn=0;tn<rn;tn++)Hi.setValue(W,"_gl_DrawID",tn),Se.render(Qe[tn]/_e,Jt[tn])}else if(lt.isInstancedMesh)Se.renderInstances(Zt,Ne,lt.count);else if(xt.isInstancedBufferGeometry){let Qe=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Jt=Math.min(xt.instanceCount,Qe);Se.renderInstances(Zt,Ne,Jt)}else Se.render(Zt,Ne)};function te(N,j,xt,at){L!==null&&N.isNodeMaterial&&L.setObject(at,N),ft===!0&&_t.setState(N,xt,!1),N.transparent===!0&&N.side===Ee&&N.forceSinglePass===!1?(N.side=ln,N.needsUpdate=!0,Be(N,j,at),N.side=Ni,N.needsUpdate=!0,Be(N,j,at),N.side=Ee):Be(N,j,at)}this.compile=function(N,j,xt=null){xt===null&&(xt=N),L!==null&&L.renderStart(N,j,xt),w=gt.get(xt),w.init(j),b.push(w),xt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(j.layers)&&(w.pushLight(lt),lt.castShadow&&w.pushShadow(lt))}),N!==xt&&N.traverseVisible(function(lt){lt.isLight&&lt.layers.test(j.layers)&&(w.pushLight(lt),lt.castShadow&&w.pushShadow(lt))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),$=this.localClippingEnabled,ft=_t.init(this.clippingPlanes,$),ft===!0&&_t.setGlobalState(this.clippingPlanes,j),L!==null&&Ct.render(w.state.shadowsArray,xt,j);let at=new Set;return N.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let zt=lt.material;if(zt)if(Array.isArray(zt))for(let qt=0;qt<zt.length;qt++){let kt=zt[qt];te(kt,xt,j,lt),at.add(kt)}else te(zt,xt,j,lt),at.add(zt)}),w=b.pop(),L!==null&&L.renderEnd(),at},this.compileAsync=function(N,j,xt=null){let at=this.compile(N,j,xt);return new Promise(lt=>{function zt(){if(at.forEach(function(qt){let Gt=At.get(qt).currentProgram;(Gt===void 0||Gt.isReady())&&at.delete(qt)}),at.size===0){lt(N);return}setTimeout(zt,10)}Xt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ce=null;function Tn(N){Ce&&Ce(N)}function yi(){se.stop()}function ie(){se.start()}let se=new Zf;se.setAnimationLoop(Tn),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(N){Ce=N,ct.setAnimationLoop(N),N===null?se.stop():se.start()},ct.addEventListener("sessionstart",yi),ct.addEventListener("sessionend",ie),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(N,j);let xt=ct.enabled===!0&&ct.isPresenting===!0,at=E!==null&&(G===null||xt)&&E.begin(T,G);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(j),j=ct.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,j,G),w=gt.get(N,b.length),w.init(j),w.state.textureUnits=Bt.getTextureUnits(),b.push(w),dt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?st.setFromArrayCamera(j):Y.setFromProjectionMatrix(dt,Rn,j.reversedDepth),$=this.localClippingEnabled,ft=_t.init(this.clippingPlanes,$),v=It.get(N,_.length),v.init(),_.push(v),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let qt=T.xr.getDepthSensingMesh();qt!==null&&ve(qt,j,-1/0,T.sortObjects)}ve(N,j,0,T.sortObjects),v.finish(),L!==null&&L.updateLights(w.state.lightsArray),T.sortObjects===!0&&v.sort(tt,Q),Dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Dt&&X.addToRenderList(v,N),this.info.autoReset===!0&&this.info.reset(),ft===!0&&_t.beginShadows();let lt=w.state.shadowsArray;if(Ct.render(lt,N,j),ft===!0&&_t.endShadows(),(at&&E.hasRenderPass())===!1){let qt=v.opaque,kt=v.transmissive;if(w.setupLights(),j.isArrayCamera){let Gt=j.cameras;if(kt.length>0)for(let Kt=0,le=Gt.length;Kt<le;Kt++){let fe=Gt[Kt];me(qt,kt,N,fe)}Dt&&X.render(N);for(let Kt=0,le=Gt.length;Kt<le;Kt++){let fe=Gt[Kt];De(v,N,fe,fe.viewport)}}else kt.length>0&&me(qt,kt,N,j),Dt&&X.render(N),De(v,N,j)}G!==null&&D===0&&(Bt.updateMultisampleRenderTarget(G),Bt.updateRenderTargetMipmap(G)),at&&E.end(T),N.isScene===!0&&N.onAfterRender(T,N,j),Nt.resetDefaultState(),F=-1,k=null,b.pop(),b.length>0?(w=b[b.length-1],Bt.setTextureUnits(w.state.textureUnits),ft===!0&&_t.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,L!==null&&L.renderEnd()};function ve(N,j,xt,at){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)xt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let qt=j.isArrayCamera?st:Y;if(!N.frustumCulled||N.intersectsFrustum(qt)){at&&it.setFromMatrixPosition(N.matrixWorld).applyMatrix4(dt);let kt=Tt.update(N),Gt=N.material;Gt.visible&&v.push(N,kt,Gt,xt,it.z,null,j)}}else if(N.isMesh||N.isLine||N.isPoints){let qt=j.isArrayCamera?st:Y;if(!N.frustumCulled||N.intersectsFrustum(qt)){let kt=Tt.update(N),Gt=N.material;if(at&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),it.copy(N.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),it.copy(kt.boundingSphere.center)),it.applyMatrix4(N.matrixWorld).applyMatrix4(dt)),Array.isArray(Gt)){let Kt=kt.groups;for(let le=0,fe=Kt.length;le<fe;le++){let Zt=Kt[le],de=Gt[Zt.materialIndex];de&&de.visible&&v.push(N,kt,de,xt,it.z,Zt,j)}}else Gt.visible&&v.push(N,kt,Gt,xt,it.z,null,j)}}}let zt=N.children;for(let qt=0,kt=zt.length;qt<kt;qt++)ve(zt[qt],j,xt,at)}function De(N,j,xt,at){let{opaque:lt,transmissive:zt,transparent:qt}=N;w.setupLightsView(xt),ft===!0&&_t.setGlobalState(T.clippingPlanes,xt),at&&yt.viewport(B.copy(at)),lt.length>0&&hn(lt,j,xt),zt.length>0&&hn(zt,j,xt),qt.length>0&&hn(qt,j,xt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function me(N,j,xt,at){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[at.id]===void 0){let Zt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[at.id]=new on(1,1,{generateMipmaps:!0,type:Zt?qn:dn,minFilter:wn,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let zt=w.state.transmissionRenderTarget[at.id],qt=at.viewport||B;zt.setSize(qt.z*T.transmissionResolutionScale,qt.w*T.transmissionResolutionScale);let kt=T.getRenderTarget(),Gt=T.getActiveCubeFace(),Kt=T.getActiveMipmapLevel();T.setRenderTarget(zt),T.getClearColor(z),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),Dt&&X.render(xt);let le=T.toneMapping;T.toneMapping=Qn;let fe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),w.setupLightsView(at),ft===!0&&_t.setGlobalState(T.clippingPlanes,at),hn(N,xt,at),Bt.updateMultisampleRenderTarget(zt),Bt.updateRenderTargetMipmap(zt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let de=0,Ne=j.length;de<Ne;de++){let we=j[de],{object:Se,geometry:Qe,material:Jt,group:rn}=we;if(Jt.side===Ee&&Se.layers.test(at.layers)){let _e=Jt.side;Jt.side=ln,Jt.needsUpdate=!0,Nn(Se,xt,at,Qe,Jt,rn),Jt.side=_e,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(Bt.updateMultisampleRenderTarget(zt),Bt.updateRenderTargetMipmap(zt))}T.setRenderTarget(kt,Gt,Kt),T.setClearColor(z,K),fe!==void 0&&(at.viewport=fe),T.toneMapping=le}function hn(N,j,xt){let at=j.isScene===!0?j.overrideMaterial:null;for(let lt=0,zt=N.length;lt<zt;lt++){let qt=N[lt],{object:kt,geometry:Gt,group:Kt}=qt,le=qt.material;le.allowOverride===!0&&at!==null&&(le=at),kt.layers.test(xt.layers)&&Nn(kt,j,xt,Gt,le,Kt)}}function Nn(N,j,xt,at,lt,zt){L!==null&&lt.isNodeMaterial&&L.setObject(N,lt),N.onBeforeRender(T,j,xt,at,lt,zt),N.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),lt.onBeforeRender(T,j,xt,at,N,zt),lt.transparent===!0&&lt.side===Ee&&lt.forceSinglePass===!1?(lt.side=ln,lt.needsUpdate=!0,T.renderBufferDirect(xt,j,at,lt,N,zt),lt.side=Ni,lt.needsUpdate=!0,T.renderBufferDirect(xt,j,at,lt,N,zt),lt.side=Ee):T.renderBufferDirect(xt,j,at,lt,N,zt),N.onAfterRender(T,j,xt,at,lt,zt)}function An(N){let j=0;for(let xt of N)xt.texture!==null&&j++;return j}function Be(N,j,xt){j.isScene!==!0&&(j=ut);let at=At.get(N),lt=w.state.lights,zt=w.state.shadowsArray,qt=lt.state.version,kt=vt.getParameters(N,lt.state,zt,j,xt,w.state.lightProbeGridArray),Gt=vt.getProgramCacheKey(kt),Kt=at.programs;at.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?j.environment:null,at.fog=j.fog;let le=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;at.envMap=O.get(N.envMap||at.environment,le),at.envMapRotation=at.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,Kt===void 0&&(N.addEventListener("dispose",jt),Kt=new Map,at.programs=Kt,at.programVariants=new Map);let fe=Kt.get(Gt);if(fe!==void 0){if(at.currentProgram===fe&&at.lightsStateVersion===qt)return go(N,kt),fe}else kt.uniforms=vt.getUniforms(N),L!==null&&N.isNodeMaterial&&L.build(N,xt,kt),N.onBeforeCompile(kt,T),fe=vt.acquireProgram(kt,Gt),Kt.set(Gt,fe),at.uniforms=kt.uniforms;let Zt=at.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Zt.clippingPlanes=_t.uniform),go(N,kt),at.needsLights=Un(N),at.lightsStateVersion=qt,at.needsLights&&(Zt.ambientLightColor.value=lt.state.ambient,Zt.lightProbe.value=lt.state.probe,Zt.sunLights.value=lt.state.sun,Zt.sunLightShadows.value=lt.state.sunShadow,Zt.directionalLights.value=lt.state.directional,Zt.directionalLightShadows.value=lt.state.directionalShadow,Zt.spotLights.value=lt.state.spot,Zt.spotLightShadows.value=lt.state.spotShadow,Zt.rectAreaLights.value=lt.state.rectArea,Zt.ltc_1.value=lt.state.rectAreaLTC1,Zt.ltc_2.value=lt.state.rectAreaLTC2,Zt.pointLights.value=lt.state.point,Zt.pointLightShadows.value=lt.state.pointShadow,Zt.hemisphereLights.value=lt.state.hemi,Zt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Zt.sunShadowCascade.value=lt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=lt.state.spotLightMatrix,Zt.spotLightMap.value=lt.state.spotLightMap,Zt.pointShadowMatrix.value=lt.state.pointShadowMatrix),at.numLightProbeGrids=An(w.state.lightProbeGridArray),at.currentProgram=fe,at.uniformsList=null,fe}function gn(N,j,xt,at,lt){let zt=At.get(N),qt=zt.currentProgram.id+","+at+","+lt,kt=zt.programVariants.get(qt);return kt===void 0?(kt=Be(N,j,xt),zt.programVariants.set(qt,kt)):(zt.currentProgram=kt,zt.uniformsList=null,zt.outputColorSpace=at,zt.toneMapping=lt),kt}function En(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Zs.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function go(N,j){let xt=At.get(N);xt.outputColorSpace=j.outputColorSpace,xt.batching=j.batching,xt.batchingColor=j.batchingColor,xt.instancing=j.instancing,xt.instancingColor=j.instancingColor,xt.instancingMorph=j.instancingMorph,xt.skinning=j.skinning,xt.morphTargets=j.morphTargets,xt.morphNormals=j.morphNormals,xt.morphColors=j.morphColors,xt.morphTargetsCount=j.morphTargetsCount,xt.numClippingPlanes=j.numClippingPlanes,xt.numIntersection=j.numClipIntersection,xt.vertexAlphas=j.vertexAlphas,xt.vertexTangents=j.vertexTangents,xt.toneMapping=j.toneMapping}function Vi(N,j,xt,at,lt){j.isScene!==!0&&(j=ut),Bt.resetTextureUnits();let zt=j.fog,qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?j.environment:null,kt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:pe.workingColorSpace,Gt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Kt=O.get(at.envMap||qt,Gt),le=at.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,fe=!!xt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zt=!!xt.morphAttributes.position,de=!!xt.morphAttributes.normal,Ne=!!xt.morphAttributes.color,we=Qn;at.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(we=T.toneMapping);let Se=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,Qe=Se!==void 0?Se.length:0,Jt=At.get(at),rn=w.state.lights;if(ft===!0&&($===!0||N!==k)){let Pe=N===k&&at.id===F;_t.setState(at,N,Pe)}let _e=!1,Hi=!1;at.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==rn.state.version||lt.isBatchedMesh&&Jt.batching===!1||!lt.isBatchedMesh&&Jt.batching===!0||lt.isBatchedMesh&&Jt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Jt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Jt.instancing===!1||!lt.isInstancedMesh&&Jt.instancing===!0||lt.isSkinnedMesh&&Jt.skinning===!1||!lt.isSkinnedMesh&&Jt.skinning===!0||lt.isInstancedMesh&&Jt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Jt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Jt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Jt.instancingMorph===!1&&lt.morphTexture!==null||Jt.envMap!==Kt||at.fog===!0&&Jt.fog!==zt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==_t.numPlanes||Jt.numIntersection!==_t.numIntersection)||Jt.vertexAlphas!==le||Jt.vertexTangents!==fe||Jt.morphTargets!==Zt||Jt.morphNormals!==de||Jt.morphColors!==Ne||Jt.morphTargetsCount!==Qe||Jt.numLightProbeGrids!==An(w.state.lightProbeGridArray)?_e=!0:(Jt.outputColorSpace!==kt||Jt.toneMapping!==we)&&(Hi=!0):(_e=!0,Jt.__version=at.version);let tn=Jt.currentProgram;(_e===!0||Hi===!0)&&(tn=Hi===!0?gn(at,j,lt,kt,we):Be(at,j,lt),L&&at.isNodeMaterial&&L.onUpdateProgram(at,tn,Jt));let xo=!1,vi=!1,Wi=!1,xe=tn.getUniforms(),Ke=Jt.uniforms;if(yt.useProgram(tn.program)&&(xo=!0,vi=!0,Wi=!0),at.id!==F&&(F=at.id,vi=!0),xo||k!==N){yt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),xe.setValue(W,"projectionMatrix",N.projectionMatrix),xe.setValue(W,"viewMatrix",N.matrixWorldInverse);let Xe=xe.map.cameraPosition;Xe!==void 0&&Xe.setValue(W,ht.setFromMatrixPosition(N.matrixWorld)),Qt.logarithmicDepthBuffer&&xe.setValue(W,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&xe.setValue(W,"isOrthographic",N.isOrthographicCamera===!0),k!==N&&(k=N,vi=!0,Wi=!0)}if(Jt.needsLights&&(rn.state.sunShadowMap.length>0&&xe.setValue(W,"sunShadowMap",rn.state.sunShadowMap,Bt),rn.state.directionalShadowMap.length>0&&xe.setValue(W,"directionalShadowMap",rn.state.directionalShadowMap,Bt),rn.state.spotShadowMap.length>0&&xe.setValue(W,"spotShadowMap",rn.state.spotShadowMap,Bt),rn.state.pointShadowMap.length>0&&xe.setValue(W,"pointShadowMap",rn.state.pointShadowMap,Bt)),lt.isSkinnedMesh){xe.setOptional(W,lt,"bindMatrix"),xe.setOptional(W,lt,"bindMatrixInverse");let Pe=lt.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(W,"boneTexture",Pe.boneTexture,Bt))}lt.isBatchedMesh&&(xe.setOptional(W,lt,"batchingTexture"),xe.setValue(W,"batchingTexture",lt._matricesTexture,Bt),xe.setOptional(W,lt,"batchingIdTexture"),xe.setValue(W,"batchingIdTexture",lt._indirectTexture,Bt),xe.setOptional(W,lt,"batchingColorTexture"),lt._colorsTexture!==null&&xe.setValue(W,"batchingColorTexture",lt._colorsTexture,Bt));let Fn=xt.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&bt.update(lt,xt,tn),(vi||Jt.receiveShadow!==lt.receiveShadow)&&(Jt.receiveShadow=lt.receiveShadow,xe.setValue(W,"receiveShadow",lt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&j.environment!==null&&(Ke.envMapIntensity.value=j.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=z_()),vi){if(xe.setValue(W,"toneMappingExposure",T.toneMappingExposure),Jt.needsLights&&Gi(Ke,Wi),zt&&at.fog===!0&&Rt.refreshFogUniforms(Ke,zt),Rt.refreshMaterialUniforms(Ke,at,Z,pt,w.state.transmissionRenderTarget[N.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Pe=x,Xe=0;for(let si of w.state.lightProbeGridArray)si.texture!==null&&(Pe.textures[Xe]=si.texture,Pe.min[Xe]=si.boundingBox.min,Pe.max[Xe]=si.boundingBox.max,Pe.resolution[Xe]=si.resolution,Xe++);for(let si in Pe)Pe[si].length=Xe;Ke.probesSH.value=Pe.textures,Ke.probesMin.value=Pe.min,Ke.probesMax.value=Pe.max,Ke.probesResolution.value=Pe.resolution}Zs.upload(W,En(Jt),Ke,Bt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Zs.upload(W,En(Jt),Ke,Bt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&xe.setValue(W,"center",lt.center),xe.setValue(W,"modelViewMatrix",lt.modelViewMatrix),xe.setValue(W,"normalMatrix",lt.normalMatrix),xe.setValue(W,"modelMatrix",lt.matrixWorld),at.uniformsGroups!==void 0){let Pe=at.uniformsGroups;for(let Xe=0,si=Pe.length;Xe<si;Xe++){let $h=Pe[Xe];Wt.update($h,tn),Wt.bind($h,tn)}}return tn}function Gi(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.sunLights.needsUpdate=j,N.sunLightShadows.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function Un(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(N,j,xt){let at=At.get(N);at.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),At.get(N.texture).__webglTexture=j,At.get(N.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:xt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let xt=At.get(N);xt.__webglFramebuffer=j,xt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(N,j=0,xt=0){G=N,U=j,D=xt;let at=null,lt=!1,zt=!1;if(N){let kt=At.get(N);if(kt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(W.FRAMEBUFFER,kt.__webglFramebuffer),B.copy(N.viewport),H.copy(N.scissor),q=N.scissorTest,yt.viewport(B),yt.scissor(H),yt.setScissorTest(q),F=-1;return}else if(kt.__webglFramebuffer===void 0)Bt.setupRenderTarget(N);else if(kt.__hasExternalTextures)Bt.rebindTextures(N,At.get(N.texture).__webglTexture,At.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let le=N.depthTexture;if(kt.__boundDepthTexture!==le){if(le!==null&&At.has(le)&&(N.width!==le.image.width||N.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(N)}}let Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(zt=!0);let Kt=At.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Kt[j])?at=Kt[j][xt]:at=Kt[j],lt=!0):N.samples>0&&Bt.useMultisampledRTT(N)===!1?at=At.get(N).__webglMultisampledFramebuffer:Array.isArray(Kt)?at=Kt[xt]:at=Kt,B.copy(N.viewport),H.copy(N.scissor),q=N.scissorTest}else B.copy(nt).multiplyScalar(Z).floor(),H.copy(ot).multiplyScalar(Z).floor(),q=mt;if(xt!==0&&(at=P),yt.bindFramebuffer(W.FRAMEBUFFER,at)&&yt.drawBuffers(N,at),yt.viewport(B),yt.scissor(H),yt.setScissorTest(q),lt){let kt=At.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+j,kt.__webglTexture,xt)}else if(zt){let kt=j;for(let Gt=0;Gt<N.textures.length;Gt++){let Kt=At.get(N.textures[Gt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Gt,Kt.__webglTexture,xt,kt)}}else if(N!==null&&xt!==0){let kt=At.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,kt.__webglTexture,xt)}F=-1};function gs(N){let j=At.get(N);return(j.__readFormat!==N.format||j.__readType!==N.type)&&(j.__readFormat=N.format,j.__readType=N.type,j.__formatReadable=Qt.textureFormatReadable(N.format),j.__typeReadable=Qt.textureTypeReadable(N.type)),j}this.readRenderTargetPixels=function(N,j,xt,at,lt,zt,qt,kt=0){if(!(N&&N.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=At.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(Gt=Gt[qt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){yt.bindFramebuffer(W.FRAMEBUFFER,Gt);try{let Kt=N.textures[kt],le=Kt.format,fe=Kt.type;N.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+kt);let Zt=gs(Kt);if(Zt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-at&&xt>=0&&xt<=N.height-lt&&W.readPixels(j,xt,at,lt,Lt.convert(le),Lt.convert(fe),zt)}finally{let Kt=G!==null?At.get(G).__webglFramebuffer:null;yt.bindFramebuffer(W.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(N,j,xt,at,lt,zt,qt,kt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=At.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(Gt=Gt[qt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(j>=0&&j<=N.width-at&&xt>=0&&xt<=N.height-lt){yt.bindFramebuffer(W.FRAMEBUFFER,Gt);let Kt=N.textures[kt],le=Kt.format,fe=Kt.type;N.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+kt);let Zt=gs(Kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,de),W.bufferData(W.PIXEL_PACK_BUFFER,zt.byteLength,W.STREAM_READ),W.readPixels(j,xt,at,lt,Lt.convert(le),Lt.convert(fe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Ne=G!==null?At.get(G).__webglFramebuffer:null;yt.bindFramebuffer(W.FRAMEBUFFER,Ne);let we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await mf(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,de),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,zt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(de),W.deleteSync(we),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,xt=0){let at=Math.pow(2,-xt),lt=Math.floor(N.image.width*at),zt=Math.floor(N.image.height*at),qt=j!==null?j.x:0,kt=j!==null?j.y:0;Bt.setTexture2D(N,0),W.copyTexSubImage2D(W.TEXTURE_2D,xt,0,0,qt,kt,lt,zt),yt.unbindTexture()},this.copyTextureToTexture=function(N,j,xt=null,at=null,lt=0,zt=0){let qt,kt,Gt,Kt,le,fe,Zt,de,Ne,we=N.isCompressedTexture?N.mipmaps[zt]:N.image;if(xt!==null)qt=xt.max.x-xt.min.x,kt=xt.max.y-xt.min.y,Gt=xt.isBox3?xt.max.z-xt.min.z:1,Kt=xt.min.x,le=xt.min.y,fe=xt.isBox3?xt.min.z:0;else{let xe=Math.pow(2,-lt);qt=Math.floor(we.width*xe),kt=Math.floor(we.height*xe),N.isDataArrayTexture?Gt=we.depth:N.isData3DTexture?Gt=Math.floor(we.depth*xe):Gt=1,Kt=0,le=0,fe=0}at!==null?(Zt=at.x,de=at.y,Ne=at.z):(Zt=0,de=0,Ne=0);let Se=Lt.convert(j.format),Qe=Lt.convert(j.type),Jt;j.isData3DTexture?(Bt.setTexture3D(j,0),Jt=W.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Bt.setTexture2DArray(j,0),Jt=W.TEXTURE_2D_ARRAY):(Bt.setTexture2D(j,0),Jt=W.TEXTURE_2D),yt.activeTexture(W.TEXTURE0),yt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),yt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),yt.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);let rn=yt.getParameter(W.UNPACK_ROW_LENGTH),_e=yt.getParameter(W.UNPACK_IMAGE_HEIGHT),Hi=yt.getParameter(W.UNPACK_SKIP_PIXELS),tn=yt.getParameter(W.UNPACK_SKIP_ROWS),xo=yt.getParameter(W.UNPACK_SKIP_IMAGES);yt.pixelStorei(W.UNPACK_ROW_LENGTH,we.width),yt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we.height),yt.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),yt.pixelStorei(W.UNPACK_SKIP_ROWS,le),yt.pixelStorei(W.UNPACK_SKIP_IMAGES,fe);let vi=N.isDataArrayTexture||N.isData3DTexture,Wi=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let xe=At.get(N),Ke=At.get(j),Fn=At.get(xe.__renderTarget),Pe=At.get(Ke.__renderTarget);yt.bindFramebuffer(W.READ_FRAMEBUFFER,Fn.__webglFramebuffer),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Xe=0;Xe<Gt;Xe++)vi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(N).__webglTexture,lt,fe+Xe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(j).__webglTexture,zt,Ne+Xe)),W.blitFramebuffer(Kt,le,Kt+qt,le+kt,Zt,de,Zt+qt,de+kt,W.DEPTH_BUFFER_BIT,W.NEAREST);yt.bindFramebuffer(W.READ_FRAMEBUFFER,null),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(lt!==0||N.isRenderTargetTexture||At.has(N)){let xe=At.get(N),Ke=At.get(j);yt.bindFramebuffer(W.READ_FRAMEBUFFER,A),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,R);for(let Fn=0;Fn<Gt;Fn++)vi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.__webglTexture,lt,fe+Fn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xe.__webglTexture,lt),Wi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.__webglTexture,zt,Ne+Fn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ke.__webglTexture,zt),lt!==0?W.blitFramebuffer(Kt,le,Kt+qt,le+kt,Zt,de,Zt+qt,de+kt,W.COLOR_BUFFER_BIT,W.NEAREST):Wi?W.copyTexSubImage3D(Jt,zt,Zt,de,Ne+Fn,Kt,le,qt,kt):W.copyTexSubImage2D(Jt,zt,Zt,de,Kt,le,qt,kt);yt.bindFramebuffer(W.READ_FRAMEBUFFER,null),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Wi?N.isDataTexture||N.isData3DTexture?W.texSubImage3D(Jt,zt,Zt,de,Ne,qt,kt,Gt,Se,Qe,we.data):j.isCompressedArrayTexture?W.compressedTexSubImage3D(Jt,zt,Zt,de,Ne,qt,kt,Gt,Se,we.data):W.texSubImage3D(Jt,zt,Zt,de,Ne,qt,kt,Gt,Se,Qe,we):N.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,zt,Zt,de,qt,kt,Se,Qe,we.data):N.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,zt,Zt,de,we.width,we.height,Se,we.data):W.texSubImage2D(W.TEXTURE_2D,zt,Zt,de,qt,kt,Se,Qe,we);yt.pixelStorei(W.UNPACK_ROW_LENGTH,rn),yt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e),yt.pixelStorei(W.UNPACK_SKIP_PIXELS,Hi),yt.pixelStorei(W.UNPACK_SKIP_ROWS,tn),yt.pixelStorei(W.UNPACK_SKIP_IMAGES,xo),zt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&W.generateMipmap(Jt),yt.unbindTexture()},this.initRenderTarget=function(N){At.get(N).__webglFramebuffer===void 0&&Bt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Bt.setTextureCube(N,0):N.isData3DTexture?Bt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Bt.setTexture2DArray(N,0):Bt.setTexture2D(N,0),yt.unbindTexture()},this.resetState=function(){U=0,D=0,G=null,yt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var io=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],V_={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Sl(n,t){return V_[t]?.[n]??"#8b989d"}var so=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function G_(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var IS=Float32Array.from({length:65536},(n,t)=>G_(t));var ro=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],H_=io[0];function rd(){let n=[],t=[],e=new V,i=new $e;function s(f,d,g,y="hull"){n.push(...f,...d,...g),t.push(y)}function r(f,d,g,y,m){s(f,d,g,m),s(f,g,y,m)}function o(f,d="hull"){let g=f[0].length;for(let y=1;y<f.length;y++)for(let m=0;m<g;m++){let p=(m+1)%g;r(f[y-1][m],f[y-1][p],f[y][p],f[y][m],typeof d=="function"?d(m,y):d)}for(let y of[f[0],f.at(-1)])for(let m=2;m<g;m++)s(y[0],y[m-1],y[m],typeof d=="function"?d(0,0):d)}function a(f,d,g,y,m,p,M="steel",S=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([v,w])=>[f+v*y*.5*(x?S:1),d+x*m,g+w*p*.5*(x?S:1)])),M)}function l(f,d,g,y="ink",m=4){e.set(...d).sub(new V(...f)).normalize(),i.setFromUnitVectors(new V(0,1,0),e),o([f,d].map(p=>Array.from({length:m},(M,S)=>{let x=(S+.5)*Math.PI*2/m;return new V(Math.cos(x)*g,0,Math.sin(x)*g).applyQuaternion(i).add(new V(...p)).toArray()})),y)}function c(f,d,g,y,m,p,M="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([S,x])=>Array.from({length:10},(v,w)=>{let _=w*Math.PI/5;return[f+y*x*Math.cos(_),d+m*x*Math.sin(_),g+S*p]})),M)}function h(f,d,g,y){a(f,d,g,.18*y,.13*y,1.4*y,"white"),a(f,d+.06*y,g-.14*y,1.4*y,.055*y,.28*y,"light"),a(f,d+.09*y,g+.55*y,.64*y,.06*y,.14*y,"mark"),a(f,d+.12*y,g-.27*y,.12*y,.035*y,.27*y,"ink")}function u(f=H_){let d=new ue,g=[],y=new Ot;for(let m of t){let p=ro.indexOf(m);y.set(p<0?m:f[p]);for(let M=0;M<3;M++)g.push(y.r,y.g,y.b)}return d.setAttribute("position",new ee(n,3)),d.setAttribute("color",new ee(g,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:h,geometry:u}}var FS=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Le=[-1,1];function Oi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var pn=(n,t)=>n-(t-1)/2,od={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function W_(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(h,u,f,d,g,y)=>n.quad(t(h-d,f,u-g),t(h+d,f,u-g),t(h+d,f,u+g),t(h-d,f,u+g),y);for(let h=0;h<s;h++){let u=pn(h%r,r)*a,f=pn(Math.floor(h/r),o)*l;c(u,f,.163,.43*a,.42*l,"light"),s<=12&&(c(u,f,.166,.34*a,.32*l,"facet"),c(u,f-.31*l,.168,.19*a,.049*l,"steel"))}}function X_(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,h=(f,d,g)=>t(f,c+.54*g+d,g-.54*d),u=f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>h(d*o*r*1.12,g*l*a*1.22,f));n.skin([u(-.42),u(.4),u(.49)],(f,d)=>d?d===2?"steel":f===2?"hull":"facet":"light");for(let f=0;f<i;f++){let d=pn(f%r,r)*o*2.15,g=pn(Math.floor(f/r),l)*a*2.36,y=(m,p)=>h(d+m*o*.76,g+p*a*.78,.496);n.quad(y(-1,-1),y(1,-1),y(1,1),y(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=pn(l%r,r)*o*2.15,h=.43+Math.floor(l/r)*a*2.36,u=(f,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,y])=>t(c+g*o*d,h+.54*f+y*a*d,f-.54*y*a*d));n.skin([u(-.42,.9),u(-.36,1),u(.41,1),u(.49,1),u(.49,.72)],(f,d)=>d?d===1?"steel":d===2?f===2?"hull":"facet":"light":"ink")}}function q_(n,t,e,i,s){let r=(a,l,c,h)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,h-.12],[.61*l,h],[-.61*l,h],[-.86*l,h-.12],[-l,c+.19]].map(([u,f])=>t(u,a,f));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=pn(a,i)*o*2.24,c=(u,f,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,y])=>t(l+g*o*f,.33+.12*u+y*d,u));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(u,f)=>f?u===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(u,f)=>f?f===1?"steel":f===3?"ink":u===2?"light":"facet":"ink");let h=(u,f)=>t(l+u*o*(.83-.32*f),.33+.12*(.52+.79*f)+.082-.027*f,.52+.79*f);n.quad(h(-.26,0),h(.26,0),h(.26,1),h(-.26,1),"glass")}}function Bi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:h}=t,u=(x,v,w)=>[e+r*(a*x+o*w),i+v*r,s+r*(a*w-o*x)],f=(x,v,w,_,b,E,T,C=1)=>n.box(...u(x,v,w),r*(o?E:_),r*b,r*(o?_:E),T,C),d=(x,v,w,_,b=5)=>n.tube(u(...x),u(...v),r*w,_,b),g=Math.min(8,c),y=(x,v)=>pn(x,v)*Math.min(.242,.728/v),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){f(0,0,0,.95,.025,.85,"steel");for(let x of Le)f(.32*x,.024,0,.04,.013,.63,"white");f(0,.024,-.3,.65,.012,.046,"light");return}if(f(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){f(0,.11,0,.29,.16,.7,"steel");for(let x of Le)f(.12*x,.26,.12,.07,.08,1.28,"light");f(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(f(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),f(0,.54,0,1.05,.28,.15,"light",.88),f(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(f(0,.1,0,.51,.24,1.18,"white",1.17),f(0,.34,0,.43,.02,.93,"deck")):(f(0,.11,0,.94,.46,.68,"facet",.92),f(0,.57,0,.88,.065,.64,"light"),f(0,.636,0,.26,.014,.63,od[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&f(0,.637,0,.62,.015,.23,od[l]));return}if(l==="computer")return W_(n,u,f,c);if(l==="radar")return X_(n,u,f,g,h);if(t.railgun)return q_(n,u,f,g,h);if(!h&&c>8){f(0,.11,0,.94,.29,.78,"facet",.9),f(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),v=Math.ceil(Math.sqrt(x)),w=Math.ceil(x/v);for(let _=0;_<x;_++){let b=pn(_%v,v)*.79/v,E=pn(Math.floor(_/v),w)*.65/w,T=.53/v,C=.43/w;n.quad(u(b-T/2,.438,E-C/2),u(b+T/2,.438,E-C/2),u(b+T/2,.438,E+C/2),u(b-T/2,.438,E+C/2),"light")}return}if(l==="inertial"){f(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,g),v=Math.min(4,x);for(let w=0;w<x;w++){let _=pn(w%v,v)*.81/v,b=.36+.15*Math.floor(w/v);d([_,b,-.4],[_,b+.24,.45],.072,"light",4),d([_,b+.24,.45],[_,b+.27,.55],.074,"facet",4)}return}if(l==="underwater"){f(0,.11,0,.9,.15,.59,"steel");let x=Math.min(g,4);for(let v=0;v<g;v++){let w=pn(v%x,x)*.78/x,_=.29+.19*Math.floor(v/x);d([w,_,-.5],[w,_,.49],.096,"light",6),d([w,_,.49],[w,_,.54],.075,"ink",6)}return}let M=(x,v,w)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([_,b])=>u(_*v,x,b*w)),S=m?.49:.37;if(n.skin([M(.1,.47,.38),M(.28,.46,.37),M(S,.4,.3)],(x,v)=>v?x===4?"ink":v===2?"hull":"facet":"light"),f(0,S+.002,-.12,.48,.015,.062,"facet"),h){f(0,S+.025,.14,.78,.11,.46,"steel");for(let x of Le)d([.2*x,S,.18],[.2*x,S+.24,.9],.06,"ink");return}for(let x=0;x<g;x++){let v=y(x,g),w=m?.31:.2,_=Math.min(.054,.24/g),b=p?1.42:m?1.19:.96,E=T=>[v,w+T*(m?.3:.094),.2+(b-.2)*T];d(E(0),E(.31),_*1.24,"steel"),d(E(.3),E(1),_,p?"light":m?"facet":"ink",6),d(E(.83),E(.93),_*1.21,p?"glass":"white",5)}}var hs=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],Y_={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Mh={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function Z_(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",h=Y_[s],u=hs.map((f,d)=>{let g=e*h[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),y=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let m=d===0?.48:d===1?.27:d===2?.095:0;return[[-g,i+y,f],[g,i+y,f],[g*1.035,i-.1,f+m*.23],[g*1.09,.092,f+m*.78],[g*.83,.015,f+m],[g*.6,-.15,f*.96+m],[-g*.6,-.15,f*.96+m],[-g*.83,.015,f+m],[-g*1.09,.092,f+m*.78],[-g*1.035,i-.1,f+m*.23]]}return[[-g,i+y,f],[g,i+y,f],[g*.97,i-.1,f],[g*.85,.092,f],[g*.73,.015,f],[g*.5,-.15,f*.96],[-g*.5,-.15,f*.96],[-g*.73,.015,f],[-g*.85,.092,f],[-g*.97,i-.1,f]]});n.skin(u,(f,d)=>d?f===0?o?"facet":"deck":f===1||f===9?"hull":f===3||f===7?"ink":f===2||f===8?a?"steel":"facet":"steel":"facet");for(let f=0;f<u.length-1;f++)for(let d of[0,1]){let[g,y,m]=u[f][d],[p,M,S]=u[f+1][d];n.quad([g,y+.005,m],[p,M+.005,S],[p*.955,M+.005,S],[g*.955,y+.005,m],"hull");let x=d?1:-1,v=(w,_)=>{let b=w[d?3:8],E=w[d?4:7];return[b[0]+(E[0]-b[0])*_+x*.003,.092-.077*_,b[2]+(E[2]-b[2])*_]};n.quad(v(u[f],.02),v(u[f+1],.02),v(u[f+1],.24),v(u[f],.24),"facet")}if(!c)for(let f of[2,3,5,6,7]){let[d,g,y]=u[f][1],m=d*.92;n.quad([-m,g+.004,y],[m,g+.004,y],[m,g+.004,y+.012],[-m,g+.004,y+.012],"facet")}for(let f of Le){let d=f>0?1:0,g=(m,p)=>{let M=m+.056*p;return[(u[2][d][0]*(1-M)+u[3][d][0]*M)*(o?1.09-.055*p:.85+.12*p)+f*.009,.092+(i-.192)*p,hs[2]+M*(hs[3]-hs[2])]};if(t.domain!=="land")for(let[m,p]of[[.037,.146],[.191,.235]])n.quad(g(m,.05),g(p,.05),g(p,.98),g(m,.98),"mark");let y=(m,p)=>[(u[7][d][0]*(1-m)+u[8][d][0]*m)*(1+(o?.035:-.03)*p)+f*.004,i-.1*p,hs[7]+m*(hs[8]-hs[7])];for(let m of[.13,.32,.51,.7])n.quad(y(m,.28),y(m+.064,.28),y(m+.064,.64),y(m,.64),"steel");if(a&&!o){let m=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([p,M])=>[[M,.12],[M+.073,.19],[M+.078,i-.14],[M,i-.11]].map(([S,x])=>[S*e*f,x,p]));n.skin(m,(p,M)=>p===2?"light":M===2?"steel":"facet")}}}function ad(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Le)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Le){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function bh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function J_(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,g)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([y,m])=>[e+y*a*g,i+d*l,-.15+m*.58*g]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,g)=>g?g===1?"steel":g===4?"glass":g===5?"light":d%2?"hull":"facet":"light");let h=c(.75,.895),u=c(.83,.915);for(let d=0;d<8;d++){let g=(y,m)=>y[d].map((p,M)=>p+(y[(d+1)%8][M]-p)*m);for(let y of[.31,.67])n.quad(g(h,y),g(h,y+.048),g(u,y+.048),g(u,y),"steel")}for(let d of Le)for(let g of Le)bh(n,(y,m,p)=>{let M=.94-.077*m;return[e+d*(a*(.655+.31*y)*M+p),i+(.445+m*.195)*l,-.15+g*(.58*(.655-.31*y)*M+p)]});let f=i+.92*l;n.box(e,f,-.15,a,.39,.49,"hull",.5),n.box(e,f+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,f+.45,-.15],[e,f+.68,-.15],.026,"ink"),n.box(e,f+.49,-.15,a*1.48,.026,.056,"light");for(let d of Le)n.box(e+d*a*.6,f+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,f,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,f+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Le)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");Oi(t.bridge,4).forEach((d,g)=>{let y=g%2?1:-1,m=i+.23,p=.05+Math.floor(g/2)*.4;n.box(e+y*a*.93,m-.072,p,a*.61,.072,.35,"steel"),Bi(n,d,e+y*a*.99,m,p,r?.205:.306,y,0)})}function j_(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",h=s==="combat",u=o?.793:0,f=o?-.23:-.32;if(t.modern)return J_(n,t,u,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,g=o?.99:1,y=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(v,w,_,b,E,T=1)=>n.box(u,e+v*y,f,d*w,b*y,g*_,E,T);n.box(u,e,0,d*1.26,.19,1.45,"facet",.91),n.box(u,e+.18,0,d*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let v=-1;v<=1;v++)n.box(u+v*.294*d,e+.92*y,f,.225*d,.039*y,.628,"glass");for(let v of Le)n.box(u+v*.504*d,e+.92*y,f-.108,.018,.036*y,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let v of Le)n.tube([u+v*.32,e+.43,f-.29],[u+v*.32,e+.93,f-.19],.034,"steel"),n.box(u+v*.37,e+.55,f-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*y,M=p+(a?.8:.43+r*.046),S=h?.25:.06;if(n.tube([u,p,f],[u,M,f+S],.038,"ink"),!l){for(let v of Le)n.tube([u+d*v*.28,p-.08,f+.065],[u,M-.12,f+S-.02],.018,"light");n.box(u,M-.12,f+S-.02,a?1.22:.76,.041,.061,"steel"),n.box(u,M-.081,f+S-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(u,M+.15,f+.05,.3,.17,.289,"white"),n.box(u,M-.4,f,.91,.06,.14,"light")):n.box(u,M+.05,f+S,.05,.11,.055,"light")}if(l)for(let v of Le){let w=[i*v*.62,e+.95,1];n.tube([.28*v,e,.34],w,.059,"hull"),n.tube([.28*v,e+.53,.34],w,.018,"ink"),n.tube(w,[w[0],e+.49,1],.015,"steel"),n.box(.28*v,e,.34,.15,.58,.22,"steel")}else{let v=(c||r===5&&!o)&&!a?2:1;for(let w=0;w<v;w++){let _=v===1?.36:.174+.354*w,b=o?.14:v===1?.2:.166;n.tube([u,e+.18,_],[u,e+.67,_+.079],b,"hull",7),n.tube([u,e+.54,_+.056],[u,e+.621,_+.071],b+.009,"facet",7),n.tube([u,e+.65,_+.079],[u,e+.758,_+.093],b+.017,"ink",7)}}Oi(t.bridge,4).forEach((v,w)=>{let _=w%2?1:-1;Bi(n,v,u+_*d*.487,e+.235,.094+Math.floor(w/2)*.36,o?.205:.306,_,0)})}function ld(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,h,u,f,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[c].filter(v=>!o||!["parking-stand","preparation-area","runway"].includes(v.kind)),y=c==="mid"||c==="mid2",m=c==="tail",p=Oi(g,y?4:6),M=p.length,S=y?Math.min(2,M):m?Math.min(3,M):Math.ceil(M/3);if(!M)continue;let x=Math.ceil(M/S);p.forEach((v,w)=>{let _=Math.floor(w/S),b=Math.min(M-_*S,S),E=w%S,T=y||m||o||a||v.kind==="computer"?0:(v.railgun?.32:.25)*_,C=x===1?(f+u)*.5:f-_*(f-u)/(x-1),L=m?e*1.29:y?e*1.58:s==="recon"&&h<0?e*1.025:1.54*e,P=Math.min(a&&!o?e*.96/S:1/0,d*(s==="combat"?.84:1),L/S,x===1?1:(f-u)/(x-1)*1.07),A=pn(E,b)*P*(o?1.26:1.07),R=h*C;T&&n.box(A,i,R,.8*P,T,.61*P,"facet",.9),Bi(n,v,A,i+T,R,P,0,h)})}let l=Oi(t.beam,10);for(let[c,h]of l.entries()){let u=c%2?1:-1,f=Math.ceil((l.length-c%2)/2),d=pn(Math.floor(c/2),f)*Math.min(.79,3.16/Math.max(1,f-1)),g=u*(o?1.11:e*(s==="recon"?.8:.94)),y=o?.345:a?.235:.354;n.box(g,i-.16,d,.39,.16,.487,"facet",1.06),n.box(g,i-.061,d,.421,.06,.51,"hull"),Bi(n,h,g,i,d,y,u,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let h=o?-.53+.78*(c%2):c%2?-.37:.37,u=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(h,i,u,.44,.01,.48,"shadow");let f=i+(o?.018:.2),d=o?.37:.235;n.box(h,f,u,.18*d,.13*d,1.4*d,"hull"),n.box(h,f+.06*d,u-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(h,f+.09*d,u+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(h,f+.12*d,u-.27*d,.12*d,.035*d,.27*d,"ink")}}function K_(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let h=Math.PI*c/6;return[Math.cos(h)*e*a,i+Math.sin(h)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Le){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Le)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Le){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])bh(n,(l,c,h)=>[o*(.48+h),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=Oi(o,3);l.forEach((c,h)=>Bi(n,c,pn(h,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])Oi(o,4).forEach((c,h)=>Bi(n,c,h%2?.47:-.47,-.33,a+(h>=2?.44:0),.3,h%2?1:-1,0));Oi(t.bridge,2).forEach((o,a)=>Bi(n,o,0,i+e,a*.44,.39))}function $_(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Mh[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,h=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,p])=>Array.from({length:10},(M,S)=>{let x=S*Math.PI/5;return[r*p*Math.cos(x),a+o*p*Math.sin(x),m]}));n.skin(h,(m,p)=>p?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let u=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(u.map(([m,p])=>[[-p*r,l,m],[p*r,l,m],[p*r*1.17,a+.13,m],[-p*r*1.17,a+.13,m]]),(m,p)=>p&&m===0?"steel":"facet");for(let m of Le){let p=(S,x)=>[m*(r*(1-.191*x)+.003),a+o*.588*x,S+.065*x];for(let[S,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(p(S,.15),p(x,.15),p(x,.99),p(S,.99),"mark");for(let[S,x]of[[-2.95,.43],[3.05,.45]]){let v=m*(r+x);n.quad([0,a,S-.14],[v,a+.041,S+.08],[v,a+.041,S+.29],[0,a,S+.31],"facet"),n.quad([0,a,S-.14],[v,a+.041,S+.08],[v,a+.055,S+.115],[0,a,S-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let M=m*r*.72;n.tube([M,a-.082,2.6],[M,a-.12,3.83],.049,"steel",5);for(let S=0;S<3;S++){let x=(w,_,b)=>[M+Math.sin(w)*_,a-.12+Math.cos(w)*_,b],v=S*2*Math.PI/3;n.quad(x(v,.02,3.8),x(v+.38,.142,3.76),x(v+.93,.146,3.8),x(v+1.1,.024,3.84),"facet")}}for(let m of Le){let p=m<0?t.fore:[...t.aft,...t.tail],M=Math.min(8,p.reduce((S,x)=>S+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let S=0;S<M;S++){let x=(S%2?1:-1)*r*(m<0?.23:.28),v=m<0?-4.006:3.86,w=a+(.5*(Math.ceil(M/2)-1)-Math.floor(S/2))*.073;n.tube([x,w,v-m*.22],[x,w,v],.041,"facet",6),n.tube([x,w,v],[x,w,v+m*.009],.032,"ink",6)}}let f=s?ad(n,l,t):l,d=s?.793:0,g=(m,p,M,S)=>[[-.43,M],[.43,M],[1,M+.18],[1,S-.28],[.24,S],[-.24,S],[-1,S-.28],[-1,M+.18]].map(([x,v])=>[d+x*p,f+m,v]);if(n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,p)=>p?p===1?"facet":p===2?m<=2||m===7?"glass":"ink":"hull":"steel"),t.modern)for(let m of Le)for(let p of[-.29,.12])bh(n,(M,S,x)=>[d+m*(r*(.518-.04*S)+x),f+.21+.16*S,p+.178*M]);for(let m of[-.24,.021]){let p=f+(m<0?1.04:.93);n.tube([d,f+.55,m],[d,p,m],.034,"steel"),n.box(d,p-.048,m-.038,.068,.056,.144,"light")}Oi(t.bridge,4).forEach((m,p)=>Bi(n,m,d+(p%2?1:-1)*r*.29,f+.58,p<2?-.48:.21,r*.54));let y=m=>m.filter(p=>p.kind!=="underwater");ld(n,{...t,fore:y(t.fore),aft:y(t.aft),tail:y(t.tail)},s?Mh.carrier:r,f)}function Q_(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Le)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,h,u=0)=>[r+e*u,h,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([h,u])=>o(h,u,c));n.skin([l(-.497),l(0)],(c,h)=>h&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let h=(u,f,d)=>o(c*.548+Math.cos(u*Math.PI/4)*f,.27+Math.sin(u*Math.PI/4)*f,d);for(let u=0;u<8;u++)n.quad(h(u,.223,.003),h(u+1,.223,.003),h(u+1,.168,.025),h(u,.168,.025),"steel"),n.tri(h(u,.168,.025),h(u+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let h=c*.159;n.quad(o(h-.033,.013,.002),o(h+.033,.013,.002),o(h+.033,.068,.002),o(h-.033,.068,.002),"steel")}for(let c of Le)for(let[h,u,f,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(y,m,p)=>o(c*(y+.005),m,p);n.quad(g(h,u,-.488),g(f,d,-.488),g(f,d,.01),g(h,u,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(h,u)=>o(h+.082*u,.4+.208*u,.039-.01*u);for(let[h,u]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(h,0),c(u,0),c(u,1),c(h,1),"mark")}}}function cd(n,t){if(!t)return;if(t.domain==="air")return K_(n,t);if(t.domain==="submarine")return $_(n,t);let e=t.domain==="land",i=n.positions.length,s=Mh[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(Z_(n,t,s,r),t.hull==="carrier"&&(r=ad(n,r,t)),j_(n,t,r,s),ld(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;Q_(n,s)}}var oo=[-1,1];function hd(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:h,defense:u,stores:f,pods:d,bay:g}=t,y=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,M=a==="carrier"||a==="drone",S=!!t.stealth,x=!l&&!S&&t.forwardSwept,v=Math.min(16,t.engines),w=l?2.55+(c-4)*.048:p?.94:S?1.25+c*.034:(M?1.43:1.67)+c*.044,_=l?.32:p?.265:S?.302:.184+.014*c;function b(A,R,U,D){o(U.map(([G,F,k,B=0])=>[[A-F,R+B,G],[A-F*.56,R+B+k,G],[A+F*.56,R+B+k,G],[A+F,R+B,G],[A+F*.64,R+B-k,G],[A-F*.64,R+B-k,G]]),D)}let E=(A,R)=>R?A<=2?"hull":A===4?"steel":"facet":"steel";l?b(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],E):S&&p?b(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],E):S?b(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,_,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],E):p?b(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],E):b(0,0,[[-1.38,.026,.038],[-1.06,_*.78,.14],[-.62,_,.2],[.06,_,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],E),y?(b(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):b(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(R,U)=>U?R<=2?"glass":"steel":"ink");let T=p?.96:l?.958:M?.9:.88,C=S&&l?[[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],[.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:x?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[T,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:S&&p?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:S?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.4,.026,.068],[.62,-.145,.548,.023,.047],[T,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:M?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function L(A){let R=Math.max(1,C.findIndex(F=>F[0]>=A)),U=C[R-1],D=C[R],G=(A-U[0])/(D[0]-U[0]);return U.map((F,k)=>F+(D[k]-F)*G)}for(let A of oo){let R=function([F,k,B,H,q]){let z=A*w*F,K=B-k;return[[z,H,k],[z,H+q*.75,k+K*.115],[z,H+q,k+K*.43],[z,H+q*.37,B-K*.17],[z,H,B],[z,H-q*.72,k+K*.55],[z,H-q*.49,k+K*.12]]},U=T-(p?.075:l?.041:.047),D=[...C,L(U),...p&&!x?[L(T)]:[]].sort((F,k)=>F[0]-k[0]),G=D.map(R);if(o(G,(F,k)=>{if(!k)return"steel";let B=D[k][0];return B>U&&B<=T?"mark":B>T&&F===0?"light":S?["facet","steel","hull","steel","facet","steel","facet"][F]:["light","hull","hull","facet","facet","steel","steel"][F]}),!p)for(let F=1;F<G.length;F++){if(D[F-1][0]<(l?.42:.41)||D[F][0]>U)continue;let k=(q,z)=>{let K=q[3],et=q[4];return[K[0],K[1]+.002+z*(et[1]-K[1]),K[2]+z*(et[2]-K[2])]},B=G[F-1],H=G[F];i(k(B,0),k(H,0),k(H,.055),k(B,.055),"steel")}if(S&&!l&&!p){let F=[A*.114,.06,.614],k=[A*.671,.079,1.057],B=[A*.589,.071,1.319],H=[A*.112,.065,1.136];e(F,k,H,"facet"),e(k,B,H,"steel");let q=[A*.29,-.047,-.734],z=[A*.39,.055,-.41];i([A*.063,.022,-1.21],q,z,[A*.09,.034,-.61],"facet"),i(q,[A*.398,.06,-.443],[A*.33,-.099,-.4],[A*.148,-.11,-.629],"ink")}else if(!l){x&&!p&&(i([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.53,.08,-.61],[A*.09,.057,-.58],"hull"),e([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.17,.098,-.77],"light"));let F=p?.39:M?.59:.705;i([0,.1,.73],[A*F,.148,1.04],[A*F,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*F,.149,1.04],[A*F*.56,.169,1.003],"facet")}if(m){let F=A*.51;b(F,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],k=>k===1?"hull":"steel"),r([F,-.39,-.52],[F*.72,-.01,-.34],.03,"steel"),r([F,-.39,.23],[F*.74,0,.13],.03,"steel")}}if(S&&!l)for(let A of oo){let R=(G,F)=>[A*((p?.031:.181)+G*.63),(p?.223:.076)+G,F+(p?.34:0)],U=R(.337,.884),D=R(.337,1.14);e(R(0,.34),U,D,"steel"),e(R(0,.34),D,R(0,1.041),"facet"),i(U,R(.382,.958),R(.382,1.153),D,"mark")}else if(!l){let A=p?1.69:1.31,R=p?.19:.077,U=M?.11:.014;for(let D of M?oo:[1]){let G=(H,q)=>[D*(U+H*(M?.36:0)),R+H,q],k=G(.421,A-.61+.322468085106383),B=G(.421,A+.028-.421*.078/.47);i(G(0,A-.61),k,B,G(0,A+.028),"hull"),i(k,G(.47,A-.25),G(.47,A-.05),B,"mark")}}for(let A=0;A<v;A++){let R=Math.floor(v/2),U=v%2===1&&A===v-1;if(S){let et=U?0:(l?.136:p?.235:.195)+(A>>1)*(l?.072:p?.285:.183),[,pt,Z,tt,Q]=L(et),nt=(A%2?-1:1)*et*w,ot=U?.139:l?.087:p?.115:.114,mt=U?l?.153:p?.245:.033:tt+Q*.71,Y=U?p?-.37:l?-.12:.11:pt+(Z-pt)*.124,st=U?l?.875:p?.513:1.294:Z+(l?.036:p?.174:et<.24?.541:.138);b(nt,mt,[[Y,ot*.84,ot*.48],[Y+.074,ot,ot*.8],[st-.138,ot*.86,ot*.58],[st,ot*.8,ot*.32]],(ft,$)=>$?$===1?"facet":ft===1?"steel":"facet":"ink"),s(nt,mt-ot*.11,st+.002,ot*1.27,ot*.22,.01,"tip");continue}let D=U?0:(l?.18:.246)+(A>>1)*(l?.51:.37)/Math.max(1,R-1),[,G,,F,k]=L(D),B=(A%2?-1:1)*D*w,H=l?Math.min(.118,.745/Math.max(1,R)):U?.145:.122,q=U?l?.08:p?-.08:x?.32:-1.32:G-.12,z=U&&l?.221:U&&p?.301:U?0:l?F+k+H*.42:F+.022,K=x&&!p?U?.96:.6-D*.7-q:H*(l?5.6:3.95);b(B,z,[[q,H*.84,H*.83],[q+.045,H,H],[q+K*.62,H,H*.88],[q+K,H*.67,H*.59]],(et,pt)=>pt?pt===1?"light":et===1?"facet":et<3?"steel":"ink":"ink"),b(B,z,[[q-.009,H*.57,H*.56],[q-.004,H*.57,H*.56]],"ink"),s(B,z-H*.22,q+K,H*.72,H*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let R=A*Math.PI/2+.33,U=(D,G)=>[Math.cos(R)*D-Math.sin(R)*G,.555,-.1+Math.sin(R)*D+Math.cos(R)*G];i(U(0,-.056),U(1.39,-.04),U(1.39,.045),U(0,.056),"steel"),i(U(1.39,-.04),U(1.55,-.04),U(1.55,.045),U(1.39,.045),"mark")}}for(let[A,R]of h.entries()){let U=A===0&&h.length%2===1,D=A-h.length%2,G=U?0:(l?.285:.42)+Math.floor(D/2)*(l?.165:.119),F=(D%2?-1:1)*G*w,[,k,,B,H]=L(G),q=U?l?-1.31:p?-1.18:-1.38:k,z=U?-.066:B-H*.4;s(F,z-.04,q-.045,.14,.082,.254,"steel",.82);for(let K=0;K<R;K++){let et=F+(K-(R-1)*.5)*.033;r([et,z,q-.126],[et,z,q-.365],.016,"steel"),r([et,z,q-.33],[et,z,q-.373],.019,"light")}}for(let[A,R]of u.entries()){let U=A===0,D=U?0:A%2?1:-1,G=D*_*.97,F=U?p?.305:.183:.058,k=U?l?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(G,F-.066,k,.158,.14,.16,"facet",.74),s(G,F+.07,k,.095,.015,.09,"light");for(let B=0;B<R;B++){let H=(B-(R-1)*.5)*.033,q=[G+(U?H:0),F+.033,k+(U?0:H)],z=[G+D*.325+(U?H:0),F+.127,k+(U?.36:.156)+(U?0:H)];r(q,z,.016,"steel"),r(q.map((K,et)=>K*.12+z[et]*.88),z,.019,"light")}}if(g){let A=l?.226:.146,R=l?-.226:p?-.341:-.243;s(0,R,-.114,A*2,.124,1.154,"ink");for(let U of oo){s(U*A,R-.005,-.114,.05,.099,1.166,"steel");let D=U*(g==="closed"?.006:A*.76),G=R-(g==="closed"?.009:A*1.04);i([U*A,R,-.691],[D,G,-.691],[D,G,.462],[U*A,R,.462],g==="closed"?"facet":"hull"),g==="open"&&s(U*A*.78,R-.013,-.106,.016,.012,.876,"tip")}}let P=[...f,...d];for(let A=0;A<P.length;A++){let R=P[A],U=!g&&P.length%2===1&&A===0,D=A-(g?0:P.length%2),G=D%2?-1:1,F=U?0:(l?.233:.281)+Math.floor(D/2)*.139,k=F*w*G,[,B,H,q]=L(F),z=U?-.126:B+(H-B)*.42,K=U?p?-.52:-.366:q-(p?.244:.223),et=R==="torpedo"?.485:R==="tank"?.383:R==="pod"?.251:.285;if(r([k,q,z],[k,K,z],.027,"steel"),b(k,K,[[z-et,.019,.019],[z-et*.67,.067,.067],[z+et*.61,.06,.06],[z+et,.03,.03]],(pt,Z)=>Z===1&&R==="pod"?"glass":Z===1&&pt===1?"tip":R==="tank"?"hull":R==="pod"?"steel":"facet"),R!=="pod"&&R!=="tank")for(let pt of oo)e([k,K,z+et],[k+pt*.109,K,z+et],[k,K,z+et*.44],"steel")}}function ud(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,h,u,f,d]}=t,g=[-1,1];function y(v,w,_){for(let b of g)for(let E of[-.41,.29,.59])i([v+b*.23,.135,w+E],[v+b*.4,.135,w+E],.143,"ink",6);e(v,.17,w,.72,.18,1.54,"steel"),e(v,.32,w-.44,.71,.41,.55,"hull",.87),e(v,.49,w-.45,.72,.137,.54,"ink",.89),e(v,.625,w-.45,.68,.062,.51,"hull"),e(v-.148,.687,w-.45,.092,.012,.47,"mark");for(let b of g)e(v+.25*b,.33,w-.72,.105,.08,.024,"glass");if(_==="supply"){e(v,.33,w+.29,.69,.44,.92,"deck",.82);for(let b of g)e(v,.34,w+.28+.28*b,.71,.46,.075,"steel",.85)}else if(_==="command"||_==="signal")e(v,.33,w+.29,.68,.39,.87,"facet"),e(v,.7,w+.29,.71,.056,.87,"light"),e(v,.75,w+.29,.15,.24,.15,"ink"),i([v-.25,.56,w+.42],[v-.25,1.56,w+.52],.018,"steel"),i([v-.25,1.54,w+.52],[v-.25,1.59,w+.52],.032,"tip"),e(v,1,w+.29,.8,.17,.11,"facet",.87),_==="signal"&&i([v,1.06,w+.29],[v,1.25,w+.24],.41,"light",8);else if(_==="medic")e(v,.32,w+.23,.75,.54,1,"white",.95),e(v,.861,w+.23,.18,.017,.59,"tip"),e(v,.862,w+.23,.55,.017,.18,"tip");else if(_==="drone"){e(v,.35,w+.28,.71,.11,.9,"steel");for(let b of g)for(let E of g)i([v,1.33,w+.25],[v+b*.45,1.37,w+.25+E*.36],.04,"hull"),e(v+b*.45,1.4,w+.25+E*.36,.48,.02,.054,"ink");e(v,1.3,w+.25,.34,.18,.46,"light",.55)}else{let b=_==="sam";e(v,.32,w+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let T=[v+E*.209,.57,w+.64],C=[v+E*.209,b?1.54:1.02,w-(b?.015:.37)];i(T,C,.137,"hull",4),i(C,[C[0],C[1]+.06,C[2]-.06],.119,E?"steel":"light",4)}}}function m(v,w,_){let b=_==="heavy"?1.33:_==="cruiser"?.88:1,E=_==="spg",T=b*.5;for(let A of g){s([.65,1.08].map(R=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([U,D])=>[v+R*A*T,D,w+U])),R=>R===4?"facet":"ink");for(let R=-1;R<=1;R++)e(v+A*T*.88,.245,w+.51*R,T*.49,.19,.49,R?"steel":"facet",.88);e(v+A*T*1.117,.26,w,.013,.116,.209,"mark")}e(v,.21,w,T*2,.325,1.71,"facet",.84),e(v,.48,w,T*1.76,.079,1.61,"hull",.95);for(let A of g)e(v+A*T*.65,.49,w-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(v,.56,w+.46+.09*A,T*.94,.014,.059,"ink");let C=E?.26:-.065;e(v,.55,w+C,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,R])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([U,D])=>[v+U*T*R*.89,A,w+C+D*R*(E?.57:.49)])),(A,R)=>R===2?"light":A===0?"steel":"hull"),e(v+.095,.92,w+C,.29,.1,.23,"steel",.87),e(v+.095,1.02,w+C,.24,.025,.14,"facet");let L=E?-1.67:-1.46,P=E?1.38:.9;i([v,.74,w+C-.24],[v,P,w+L],.065,"steel",6),i([v,P-(E?.07:.016),w+L+.13],[v,P,w+L],.092,"ink",6),i([v,P,w+L],[v,P+.004,w+L-.038],.079,"shadow",6),e(v-T*.42,.892,w+C+.05,.087,.043,.34,"mark",.96)}function p(v,w){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([b,E,T,C,L,P,A])=>[[-T,E],[T,E],[L,C],[L,P-.09],[A,P],[-A,P],[-L,P-.09],[-L,C]].map(([R,U])=>[v+R,U,w+b])),b=>b===4?"hull":b===3||b===5?"light":"facet"),e(v,.594,w-1.12,.69,.06,.063,"hull",.84);for(let b of g){let E=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(T=>E.map(([C,L])=>[v+T*b,L,w+C])),"ink");for(let T=-3;T<=3;T++){let C=w+T*.252,L=Math.abs(T)===3?.253:.15,P=A=>[v+b*.493,L+.11*Math.sin(A*Math.PI/4),C+.11*Math.cos(A*Math.PI/4)];for(let A=0;A<8;A++)r(P(A),P(A+1),[v+b*.515,L,C],"steel")}e(v+b*.493,.33,w,.079,.085,1.69,"hull"),e(v+b*.52,.424,w-.3,.012,.118,.186,"mark"),e(v+b*.35,.56,w-.91,.093,.048,.066,"glass"),i([v+b*.389,.408,w+.96],[v+b*.389,.408,w+1.03],.082,"ink",6),e(v+b*.166,.666,w+.397,.314,.034,.71,"facet",.93),e(v+b*.166,.698,w+.397,.27,.019,.645,"hull"),e(v+b*.079,.717,w+.397,.033,.021,.164,"steel")}e(v,.218,w+.99,.574,.395,.042,"ink"),e(v,.235,w+1.01,.535,.353,.036,"hull",.96),e(v,.242,w+1.03,.594,.055,.058,"steel"),e(v,.497,w+1.045,.19,.031,.027,"steel"),i([v+.18,.66,w-.297],[v+.18,.739,w-.297],.208,"ink",8),e(v+.18,.724,w-.297,.39,.176,.409,"hull",.68),e(v+.18,.9,w-.238,.21,.033,.129,"light"),i([v+.18,.815,w-.43],[v+.18,.895,w-.953],.034,"steel",6),i([v-.231,.66,w-.452],[v-.231,.748,w-.452],.142,"steel",8),e(v-.231,.731,w-.452,.193,.04,.16,"light",.89),e(v-.231,.694,w-.579,.149,.037,.036,"glass");for(let b=0;b<3;b++)e(v-.222,.67,w-.241+.076*b,.265,.013,.039,"ink")}function M(v,w,_){for(let b of g)i([v+.23*b,.17,w],[v+.44*b,.17,w],.189,"ink",7),i([v,.32,w],[v+b*.54,.04,w+.78],.074,"steel");if(e(v,.27,w,.62,.15,.56,"facet",.85),e(v,.41,w-.12,.74,.42,.095,"hull",.65),_)for(let b of g)i([v+b*.16,.44,w],[v+b*.16,1.29,w-.74],.064,"mark");else i([v,.47,w],[v,.86,w-1.13],.078,"ink",6)}function S(v,w,_){for(let b=-1;b<=1;b++){let E=v+b*.32,T=w+Math.abs(b)*.21;for(let C of g)i([E+C*.075,.01,T+.06*C],[E+C*.043,.29,T],.055,"ink");if(e(E,.27,T,.21,.31,.168,"hull",.83),e(E,.52,T,.235,.055,.2,"mark"),e(E,.56,T,.148,.15,.15,"ink"),e(E,.66,T,.193,.1,.208,_==="engineer"?"light":"steel",.7),_==="engineer"){e(E,.303,T+.13,.201,.252,.134,"deck",.88),e(E,.383,T+.13,.21,.046,.15,"steel"),i([E-.095,.5,T],[E-.122,.293,T-.044],.05,"facet"),i([E+.095,.5,T],[E+.125,.372,T],.05,"facet"),i([E+.125,.372,T],[E+.15,.369,T-.12],.047,"hull"),i([E+.15,.116,T-.188],[E+.15,.698,T-.035],.025,"deck"),b?(e(E+.15,.058,T-.19,.13,.153,.042,"steel",.7),e(E+.15,.672,T-.035,.112,.033,.04,"steel")):i([E+.15,.73,T-.203],[E+.15,.659,T+.128],.045,"steel");continue}i([E+.109,.371,T+.15],[E+.11,.51,T-.427],.027,"steel"),(_==="mountain"||_==="assault")&&e(E,.32,T+.13,.204,.32,.118,"deck"),_==="sof"&&e(E,.6,T-.072,.142,.052,.04,"glass")}}function x(v,w){if(["tank","heavy","cruiser","spg"].includes(o))m(v,w,o);else if(o==="marine")p(v,w);else if(["at","artillery"].includes(o))M(v,w,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))y(v,w,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let _ of g){e(v+_*.31,.28,w,.31,.33,.82,"deck"),e(v+_*.31,.57,w-.32,.205,.35,.31,"steel"),e(v+_*.31,.61,w,.23,.42,.26,"hull");for(let b of g)e(v+_*.31,0,w+b*.26,.166,.32,.088,"ink")}else S(v,w,o)}if(l)for(let v=0;v<a;v++)x([0,-1.46,1.46][v],v?-.96:-1.82);c&&M(-2.29,.94,!1),f&&y(0,.38,"command"),h&&y(-1.02,1.92,"ssm"),u&&y(1.82,1.22,"sam"),d&&y(.38,2.28,"supply")}var fd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],ty=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function dd(n,t,e=0){let i=io[e].map(so);if(n==="army")for(let s=0;s<3;s++)i[s]=so(fd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=so(n==="army"&&s<3?fd[1][s]:io[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*ty[s]))}return i[7]=so(Sl(e,t)),i}var pd=n=>Sl(0,n)??"#8b989d";function ey({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var ny={navy:cd,air:hd,army:ud,ballistic:ey};function wl(n){let t=rd(),e=ny[n.branch];if(!e)return;e(t,n);let i=dd(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(ro.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new xr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Sh(n,t=!1){let e=new es({vertexColors:!0,flatShading:!0,side:Ee,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
`+i.vertexShader.replace("#include <color_vertex>",`
    role=paintRole;cloud=amaCover;
    paintPoint=position;
    vColor.xyz=color.xyz;
    #ifdef USE_INSTANCING_COLOR
      if(abs(role-7.)<0.2)vColor.xyz=instanceColor;
    #endif
  `),i.fragmentShader=`
  varying float role,cloud;
  varying vec3 paintPoint;
  uniform vec3 amaLight; // dusk, night and cloud cover
  float grainAt(vec3 p){
   p=fract(p*vec3(.113,.119,.097));
   p+=dot(p,p.yzx+31.4);
   return fract((p.x+p.y)*p.z);
  }
  `+i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 wn=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
    float sky=clamp(wn.y*.55+.46,0.,1.);
    float rim=pow(1.-clamp(dot(normal,eyeDir),0.,1.),3.);
    float night=amaLight.y;
    float dusk=amaLight.x*(1.-cloud*.63);
    vec3 skyHue=mix(vec3(.70,.88,1.),vec3(.67,.59,.81),dusk);
    vec3 sunHue=mix(vec3(.74,.83,.89),vec3(1.,.52,.27),dusk);
    float iron=1.-step(.3,abs(role-4.));
    float windowPane=1.-step(.3,abs(role-6.));
    float mark=1.-step(.3,abs(role-7.));
    float deck=1.-step(.3,abs(role-5.));
    float glare=0.;
    #if NUM_DIR_LIGHTS > 0
      vec3 halfDirection=normalize(eyeDir+directionalLights[0].direction);
      glare=pow(clamp(dot(normal,halfDirection),0.,1.),mix(19.,58.,windowPane));
    #endif
    // Object-local paint wear, filtered away at small projected size.
    float spread=length(fwidth(paintPoint));
    float closeUp=1.-smoothstep(.006,.043,spread);
    vec3 p=paintPoint*vec3(38.,27.,31.);
    float weathering=(grainAt(floor(p))-.5)*.18
      +(grainAt(floor(p*vec3(2.5,.26,2.5)))-.5)*.13
      -deck*.13*step(.86,fract(p.x*1.6));
    vec3 fill=skyHue*(.22+.32*sky)*(.80-.52*night);
    float localSun=clamp((1.-.55*cloud)/(1.-.55*amaLight.z),.44,2.);
    outgoingLight=outgoingLight*1.45*localSun+diffuseColor.rgb*fill;
    outgoingLight*=1.+closeUp*weathering;
    outgoingLight+=sunHue*(.18+.25*iron+.44*windowPane)*glare*(1.-night*.75)*(1.-cloud*.82);
    outgoingLight+=skyHue*(.073+.056*iron+.18*windowPane)*rim*(1.-night*.62);
    outgoingLight+=windowPane*(vec3(.084,.048,.023)+skyHue*.055*sky);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.02-night*.37),.81*mark);
    #include <opaque_fragment>
  `)},e}var iy=n=>n.branch==="army"?["side","top","angle"]:["side","top"],sy={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};function ry(n,t){let e=wl(n.plan);if(!e)return null;try{let i=e.getAttribute("position").array,s=e.getAttribute("paintRole").array,r={};for(let o of iy(n.plan)){let a=oy(i,s,n,o);if(!a)return null;let{width:l,height:c,pixels:h}=a;r[o]={width:l,height:c,faces:i.length/9,src:t(l,c,h)}}return r}finally{e.dispose()}}function oy(n,t,e,i){let s=new Float64Array(n.length);if(!s.length)return null;let r=e.plan.branch==="navy",o=e.length,a=1/0,l=-1/0,c=1/0,h=-1/0,u=i==="angle"?Math.PI*35/180:0,f=i==="angle"?Math.PI*27/180:0,d=Math.cos(u),g=Math.sin(u),y=Math.cos(f),m=Math.sin(f);for(let _=0;_<s.length;_+=3){let b=n[_]*(r?1:o),E=n[_+1]*(r?Math.sqrt(o):o),T=n[_+2]*o,C=T*d-b*g,L=-b*d-T*g,P=i==="top"?-b:-E*y+L*m,A=i==="top"?E:L*y+E*m;s[_]=C,s[_+1]=P,s[_+2]=A,a=Math.min(a,C),l=Math.max(l,C),c=Math.min(c,P),h=Math.max(h,P)}if(!(l>a&&h>c))return null;let p=Math.min(1056/(l-a),(r?440:558)/(h-c)),M=Math.ceil((l-a)*p)+10,S=Math.ceil((h-c)*p)+10,x=new Float32Array(M*S).fill(-1/0),v=new Uint8Array(M*S);for(let _=0;_<s.length;_+=3)s[_]=(s[_]-a)*p+4.5,s[_+1]=(s[_+1]-c)*p+4.5,s[_+2]*=p;for(let _=0;_<s.length;_+=9){let b=s[_],E=s[_+1],T=s[_+2],C=s[_+3],L=s[_+4],P=s[_+5],A=s[_+6],R=s[_+7],U=s[_+8],D=C-b,G=L-E,F=P-T,k=A-b,B=R-E,H=U-T,q=D*B-k*G;if(Math.abs(q)<1e-7)continue;let z=1/q,K=Math.ceil(Math.min(b,C,A)),et=Math.floor(Math.max(b,C,A)),pt=Math.ceil(Math.min(E,L,R)),Z=Math.floor(Math.max(E,L,R)),tt=(F*B-G*H)*z,Q=(D*H-F*k)*z,nt=(.43*tt+.72*Q+.52)/Math.hypot(1,tt,Q),ot=Math.min(244,Math.max(52,Math.round(43+(sy[ro[t[_/3]]]??.58)*160+51*nt)));for(let mt=pt;mt<=Z;mt++)for(let Y=K;Y<=et;Y++){let st=((Y-b)*B-(mt-E)*k)*z,ft=(D*(mt-E)-G*(Y-b))*z;if(st<-1e-5||ft<-1e-5||st+ft>1.00001)continue;let $=mt*M+Y,dt=T+st*F+ft*H;dt<x[$]-1e-5||(x[$]=dt,v[$]=ot)}}let w=new Uint8ClampedArray(M*S*4);for(let _=M;_<v.length-M;_++){if(!v[_])continue;let b=x[_],E=!v[_-1]||!v[_+1]||!v[_-M]||!v[_+M],T=b-Math.min(x[_-1],x[_+1],x[_-M],x[_+M])>2.3,C=Math.abs(2*b-x[_-1]-x[_+1])+Math.abs(2*b-x[_-M]-x[_+M])>1.2,L=E?254:T?235:C?214:v[_],P=_*4;w[P]=Math.max(3,L-20),w[P+1]=L+7,w[P+2]=L+23,w[P+3]=255}return{width:M,height:S,pixels:w}}var wh=Math.PI*2,ay=[16774316,16765529,16751150,16145444,14629908],ly=[3157298,4012352,5261386,6641755,7694699];function md(n,t,e,i){let s=t.point,r=t.form?.layout?.plan;if(!t.form?.ship||t.far||!r||t.extent<16){n.damage(s,t.size,e,t.heavy,t.fire,t.air?t.heading??0:null);return}let o=(t.heading||0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=t.form.length,h=Math.sqrt(c)*t.size,u=c*t.size,f=r.domain==="land"?.59:r.hull==="carrier"?.145:r.hull==="auxiliary"?.105:0,d=r.domain==="air"?.72:r.domain==="submarine"?.32:(.318+r.size*.043+f)*.47,g=t.flood?.18:0,y=u*(.37*Math.cos(g)+d*Math.sin(g)),m=s.x-a*y,p=s.y+h*(d*Math.cos(g)-.37*Math.sin(g)),M=s.z+l*y,S=h*(.86+.14*Math.min(2,50/t.extent)),x=Math.sin(t.x*.71+t.y*.97)*.5+.5,v=Math.ceil((t.heavy?16:10)*i);for(let _=0;_<v&&!n.full;_++){let b=(x+e*(t.heavy?.32:.54)+_/v)%1,E=.036+b*.095,T=b*b*(t.heavy?1.12:.58),C=S*(.065+.142*b)*(1-b**5)*(t.heavy?1.45:.89),L=(t.fire?.41:.09)+b*(t.heavy?2.05:1.12),P=wh*(x+.31*_+.17*b);n.puff(m+S*(E*Math.cos(P)+T),p+S*L,M+S*(E*Math.sin(P)+.3*T),C,ly[Math.min(4,Math.floor(b*3)+_%2)],1.28)}if(!t.fire)return;let w=Math.ceil(i*25);for(let _=0;_<w&&!n.full;_++){let b=(x+e*(1.07+.11*(_%4))+_/w)%1,E=wh*(x+.382*_+.018*Math.sin(b*wh)),T=(.073+.04*(_%3))*(1-.4*b),C=(1-b*.89)*(.086+.018*(_%3))*S,L=T*Math.cos(E),P=T*Math.sin(E);n.puff(m+S*(L*l-P*a+b*b*.14),p+S*(.092+b*(.53+.1*(_%3))),M+S*(L*a+P*l),C,ay[Math.min(4,Math.floor(b*5))],1.8+.52*Math.sin(_))}}var cy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],ao=new Map;for(let n of cy)for(let[t,e]of n.options)ao.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function hy(){return{day:1,time:"12:00",weather:"clear"}}function uy(n){if(n===void 0)return hy();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!ao.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...my(n.climate)}}var xd=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function _d(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function yd(n){return uy({time:n,weather:"clear"}),_d(xd(n))}function Th(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=_d((xd(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function vd(n,t){let e=ao.get(Th(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var fy=["white","blue","yellow","orange","red"],dy=24;function py(n){if(!n||typeof n!="object"||Array.isArray(n)||!ao.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function my(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>dy||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(py)}}}function gy(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Th(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function gd(n){return n==="high-temperature"||n==="icing"?0:fy.indexOf(ao.get(n)?.level)}function Md(n,t,e=t,i=gy(n)){let s=Th(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&gd(l.weather)>=gd(s)&&(s=l.weather)}return s}var Tl=n=>globalThis.amaTranslate?.(n)??n,bd={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},xy='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Sd={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Al=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function _y(n,t,e){let i=Al(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Sd[o]??Sd[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+xy;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Ah(n,t,e,i,s=!1){let r=_y(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=Al(o+20,a+20),c=l.getContext("2d"),h=r.getContext("2d");h.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function u(f,d,g,y,m,p){h.fillStyle=f,h.fillRect(0,0,r.width,r.height),c.globalAlpha=y,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+d,10+g,o,a)}return u("#0c0619",0,1,1,"#090417",5),u("#140822",0,1,.9,"#100916",3),u("#d560bc",-1,0,.46,"#be86f0",9),u("#65a3db",1,0,.44,"#6daedc",4),u(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var yy=n=>String(n).padStart(2,"0"),Eh=(n,t,e)=>Math.max(t,Math.min(n,e));function El(n,t=!1){let e=Al(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let x=document.getElementById("gazeExit");if(x){let v=Ah(Tl("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),w=Ah("<","#f3daff",0,2,!0),_=Al(v.w+38,Math.max(26,v.h+18)),b=_.getContext("2d");b.drawImage(w.sprite,0,Math.round((_.height-14)/2)-10),b.drawImage(v.sprite,19,-1),x.replaceChildren(_)}}n.append(e);let r=[],o=[],a=0,l=!1,c,h,u,f,d,g;function y(x,v,w=15,_=1,b=!1){let E=[x,v,w,_,b].join("|"),T=s.get(E);return T||(T=Ah(x,v,w,_,b),s.size>=280&&s.delete(s.keys().next().value),s.set(E,T)),T}function m(x,v,w){if(v=Math.round(v)-10,w=Math.round(w)-10,!t){i.drawImage(x.sprite,v,w);return}let _=o[a++]??={};_.sprite===x.sprite&&_.x===v&&_.y===w||(l=!0,_.sprite=x.sprite,_.x=v,_.y=w)}function p(x,v,w,_,b){if(c=x,h=v,f=b,d=b*2,u=0,g=c<670||h<410,a=0,l=e.width!==c||e.height!==h,l?(e.width=c,e.height=h):t||i.clearRect(0,0,c,h),r.length=0,t||r.push([c-181,0,c,Math.max(70,h*.05+48)]),!w?.time||c<235||h<135)return;let E=Math.round(Eh(c*.04,16,70)),T=Math.round(Eh(h*.06,15,68)),C=Md({weather:w.base},_,_,w.fronts??[]),L=yd(w.time).label,P=vd(C).label,A="DAY "+yy(w.day??1),R=t||g,U=y(w.time,"#fff4ff",0,R?3:4,!0),D=y(A,"#eedaff",0,R?1.55:2,!0),G=y(Tl(P)+"  /  "+Tl(L),"#f6e8ff",15,R?1:1.2),F=T+D.h+(R?7:11);m(D,E,T),m(U,E,F),m(G,E-1,F+U.h+(R?4:10));let k=A+" "+w.time+" "+P+" "+L;e.dataset.weather!==k&&(e.dataset.weather=k),r.push([0,0,E+Math.max(U.w,G.w)+20,F+U.h+G.h+17])}function M(x,v,w,_,b=20,E=!1){if(!w||u>=f||x<0||v<0||x>c||v>h||d--<=0)return;let T=bd[_]??bd.unknown,C=Math.max(5,Math.min(32,Math.floor((c-28)/18)));w=Tl(w);let L=w.length>C?Array.from(w).slice(0,C-1).join("")+"\u2026":w,P=y(L,T,16,t||g?1:1.17),A=t?12:16,R=E?[[x-P.w/2,h-49]]:[[x+A,v-b-P.h],[x-A-P.w,v-b-P.h],[x+A,v+b],[x-A-P.w,v+b],[x-P.w/2,v-b-P.h-20],[x-P.w/2,v+b+20]];for(let[U,D]of R){let G=Math.round(U),F=Math.round(D);if(!(G<8||F<9||G+P.w>c-7||F+P.h>h-8)&&!r.some(k=>G<k[2]+6&&G+P.w>k[0]-6&&F<k[3]+2&&F+P.h>k[1]-2)){if(r.push([G,F,G+P.w,F+P.h]),!t&&!E){let k=F>v,B=k?1:-1,H=Eh(x,G+2,G+P.w-2),q=k?F-2:F+P.h+1;i.fillStyle=T,i.globalAlpha=.6;let z=Math.max(1,Math.abs(q-v));for(let K=5;K<z;K++)i.fillRect(Math.round(x+(H-x)*K/z),Math.round(v+B*K),1,1);i.globalAlpha=1}m(P,G,F),u++;break}}}function S(){if(t&&(l||a!==o.length)){o.length=a,i.clearRect(0,0,c,h);for(let v of o)i.drawImage(v.sprite,v.x,v.y)}let x=String(u);e.dataset.labels!==x&&(e.dataset.labels=x)}return{start:p,caption:M,finish:S,dispose(){s.clear(),e.remove()}}}var vy=2*Math.PI,Ch=n=>n-Math.floor(n),Ln=n=>Ch(Math.sin(n*47.175+6.198)*7153.791),My=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function Rh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Cl(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function by(n,t,e,i){Cl(n,t,e,i*5.5,"128,173,238",.38),Cl(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,vy),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=Ln(r),a=Ln(r+250);Cl(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+Ln(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function Sy(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+Ln(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=Ch(a);if(c>.36)continue;let h=c/.36,u=Math.sin(Math.PI*h),f=t*(.17+.8*Ln(l+83)-s*.03)-r*.18*h,d=e*(.025+Ln(l+89)*.32+.46*h),g=r*(.043+.084*Ln(l+55))*(.31+u),y=-g*(.29+Ln(l+67)*.26),m=n.createLinearGradient(f,d,f+g,d+y);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(f,d),n.lineTo(f+g,d+y),n.globalAlpha=u*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=u,n.lineWidth=1.1,n.stroke(),Cl(n,f,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(f-1,d-1,2.2,2)}n.globalAlpha=1}function wy(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,h=c*8+r*4.5,u=h+.5*Math.sin(h*1.8+i*.29)+.16*Math.sin(4*h-i*.21)+i*.1,f=e*(.54-.14*r+.125*Math.sin(u)+.045*Math.cos(u*3+i*.24)+.036*Math.sin(h*3.7+i*.5)),d=.68+.12*Math.sin(h*62+i)+.14*Math.sin(h*183-i*.71)+.06*Math.sin(h*29+i*.34),g=e*(.58+.22*Math.sin(u*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(u*1.5)),n.setTransform(1,0,(l/t-.5)*g*.44,g,l,f),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function wd(n){let t,e,i="";function s(r,o,a,l,c,h){let u=r.weather;if(!My(u)||!l||!c){t&&(t.hidden=!0),i="";return}let f=o.matrixWorld.elements,d=f[0]-f[2],g=Rh(r.solar,o),y=u==="aurora"?h==="low"?7:15:30,m=!r.motion||u==="full-moon"?0:Math.floor(a*y),p=[u,l,c,m,d.toFixed(3),g.toFixed(4),r.night.toFixed(3),h].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=u;let M=Math.min(1,(h==="low"?750:h==="high"?1920:1320)/l);l=Math.ceil(l*M),c=Math.ceil(c*M*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let S=e.createLinearGradient(0,0,0,c);S.addColorStop(0,"#060a21e0"),S.addColorStop(.35,"#10162e99"),S.addColorStop(.74,"#20254424"),S.addColorStop(1,"#21274700"),e.fillStyle=S,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let v=Ln(x+601),w=.55+1.2*Ln(x+150);e.globalAlpha=(1-v)*(.32+.62*Ln(x)),e.fillRect(l*Ch(Ln(x+66)-d*.09),c*v*.85,w,w)}e.globalAlpha=1,u==="full-moon"&&by(e,g*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),u==="aurora"&&wy(e,l,c,m/y,d),u==="meteor-shower"&&Sy(e,l,c,m/y,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Rl=`
float iceCrest(vec2 point) {
 vec2 b = mod(floor(point),256.), f = fract(point);
 f *= f * (3. - 2. * f);
 // Evaluate one lattice row pair without a texture or a high frequency sine.
 vec2 nextCell = mod(b + 1.,256.);
 vec4 h = vec4(b.x,nextCell.x,b.x,nextCell.x) + vec4(b.y,b.y,nextCell.y,nextCell.y) * 71.;
 h = fract(h * .1031);
 h *= h + 31.32;
 h = fract(h * (h + h));
 return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
vec3 seaLight(vec2 worldXZ, vec3 eye, vec3 sun, vec3 tint, float time, float cover) {
 vec2 axis = normalize(sun.xz + vec2(.00001));
 vec2 q = vec2(dot(worldXZ,vec2(-axis.y, axis.x)),dot(worldXZ,axis));
 // A broad shoulder survives in the distance. Fade the fine glints when
 // their projected spacing falls below a pixel rather than letting them crawl.
 float width = fwidth(q.y);
 float swell = iceCrest(q * vec2(.31,1.16) + time*vec2(.14,.28));
 float facet = iceCrest(q * vec2(1.14,6.4) + vec2(swell*1.7-time*.33,time*.67));
 float vein = mix(swell, mix(swell,facet,.66), 1.-smoothstep(.04,.32,width));
 float align = dot(-normalize(eye.xz + vec2(.00001)),axis);
 float column = exp2(-max(0.,1.-align) * (76.+86.*vein));
 float tilt = exp(-abs(eye.y-sun.y)*2.75);
 float glitter = smoothstep(.63,.89,vein) * (1.-smoothstep(.52,1.7,width));
 float sky = (1.-cover)*(.12+.88*tilt);
 return tint * column * sky * (.018+.135*vein+2.1*glitter);
}
`;function js(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var Ty=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Td=new Map;for(let n of Ty)for(let[t,e]of n.options)Td.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var Ay=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Ey(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function lo(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Ey((Ay(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var Cy=["white","blue","yellow","orange","red"],Pl=24;function Ry(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||lo(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function us(n){return n==="high-temperature"||n==="icing"?0:Cy.indexOf(Td.get(n)?.level)}function Ad(n,t,e=t,i=Ry(n)){let s=lo(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&us(l.weather)>=us(s)&&(s=l.weather)}return s}var Ph=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],Il=(n,t,e)=>n+(t-n)*e;function Py(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(Il(n>>s&255,t>>s&255,e))<<s;return i}function Iy(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=Ph.findIndex(u=>u[0]>e),s=Ph[i-1],r=Ph[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((u,f)=>(f<4?Py:Il)(u,r[f+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],h=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*h,c,-Math.sin(l)*h],night:Il(s[7],r[7],o),dusk:Il(s[8],r[8],o)}}var Ly={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},Ed=new Map(Object.entries(Ly).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function _i(n){return Ed.get(n)??Ed.get("clear")}function Ll(n){if(!n?.time)return n;let t=lo(n.base,n.time),e=i=>lo(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Ih(n,t){return n=Ll(n),n?.showEffects===!1?"clear":Ad({weather:n?.base??"clear"},t,t,n?.fronts??[])}function Dl(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=Ll(n),r=us(t),o=s.filter(a=>a.radius>0&&us(a.weather)>=r).sort((a,l)=>us(a.weather)-us(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function ki(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function Cd(n,t={x:0,y:0},e=0){let i=Ih(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=Iy(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,..._i(i),weather:i,bearing:r,flash:i==="thunderstorm"?ki(e):0}}var fs=4200,co=n=>n-Math.floor(n),ho=xi.clamp;function Nl(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var Rd={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function Dy(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),..._i(t.weather)}})}function Pd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?ho(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Lh(){let n=new Je,t=new fn,e=new oe,i=[],s=[],r=0,o=0,a=0;function l(h,u=fs,f){if(r=ho(Math.floor(u),0,fs),i=[],s=[],!(!h||!r)){o=h.width/2,a=h.height/2,i=Dy(f??Dl(h));for(let d of i)!Rd[d.weather]||d.blockers.some(g=>Math.hypot(g.x-d.x,g.y-d.y)+d.radius<=g.radius)||s.push({...d,rate:Rd[d.weather],weight:0})}}function c(h,u,f,d,g,y){if(!s.length||!(f>0))return 0;y?.motion===!1&&(h=0);let m=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let p=ki(h),M=0,S=0;for(let x of s){let v=x.global?1:Math.min(1,x.radius/f),w=x.global||Math.hypot(u.x-x.x,u.y-x.y)<=f+x.radius;x.weight=w?x.rate*Math.max(.025,v*v):0,M+=x.weight}for(let x of s){if(!x.weight||S>=r)continue;let v=x.weather,w=x.snow,_=v==="typhoon",b=Math.min(f,500),E=x.global?f:Math.min(x.radius,f),T=x.global?u.x:ho(u.x,x.x-x.radius+E,x.x+x.radius-E),C=x.global?u.y:ho(u.y,x.y-x.radius+E,x.y+x.radius-E),L=Math.min(160,f*.38);if(v==="thunderstorm"&&p>.16&&S+16<=r){let D=Math.floor(h/6),G=Math.min(E*.14,L*.18),F=T+Math.sin(D*7.7)*G,k=C+Math.cos(D*1.7)*G,B=F,H=k,q=L;for(let z=1;z<=16;z++){let K=F+Math.sin(z*3.91+D)*G*.17+Math.sin(z*.56)*G*.4,et=k+Math.cos(z*2.4+D)*G*.21,pt=L*(1-z/16);Math.abs(K)<=o&&Math.abs(et)<=a&&Math.abs(B)<=o&&Math.abs(H)<=a&&Pd(x,B,H,K,et)&&(g(B,q,H,K,pt,et,v,p,!0),S++),B=K,H=et,q=pt}}let P=Math.min(r-S,Math.ceil(r*x.weight/Math.max(1,M))),A=Math.max(.035,b*(w?.0014+.0014*x.wind:.011+x.wind*.009)),R=(w?.45:.18)+x.wind*(w?1.7:.64),U=h*(w?.1+x.wind*.08:.56+x.wind*.36);n.radius=A*(2+R);for(let D=0;D<P;D++){let G=Nl(D+fs+1),F=co(Nl(D+1)+U*(.83+.34*G)),k=(1-F)*L,B=x.dx,H=x.dy,q,z,K=Nl(D+2*fs+1),et=Nl(D+3*fs+1),pt=(F-.5)*R*L;if(_){let ot=T+(2*co(K-T/(2*E))-1)*E-x.x,mt=C+(2*co(et-C/(2*E))-1)*E-x.y,Y=Math.hypot(ot,mt),st=pt/(Y+L*.12);if(Y<.06*E)continue;let ft=Math.sin(st),$=Math.cos(st);q=x.x+ot*$-mt*ft,z=x.y+ot*ft+mt*$,B=(x.y-z)/Y,H=(q-x.x)/Y}else{let ot=w?Math.sin(D+h*2.9)*A*3.7:0;q=T+(2*co(K+(pt*B+ot*H-T)/(2*E))-1)*E,z=C+(2*co(et+(pt*H-ot*B-C)/(2*E))-1)*E}if(Math.abs(q)>o||Math.abs(z)>a||(n.center.set(q,k,z),d&&!t.intersectsSphere(n)))continue;let Z=m?ho(.5+((q-u.x)*m[8]+(z-u.y)*m[10])/f,0,1):.5,tt=A*(.44+.58*Z+.54*G),Q=q-tt*R*B,nt=z-tt*R*H;Math.abs(Q)>o||Math.abs(nt)>a||!Pd(x,q,z,Q,nt)||(g(q,k,z,Q,k+tt,nt,v,.25+.34*Z+.4*G,!1),S++)}}return S}return{configure:l,paint:c,get fields(){return i}}}var uo={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function Ny(){let n=new fi(js(),128,128,Ui);n.wrapS=n.wrapT=Ei,n.minFilter=wn,n.magFilter=ke,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new ns,e=new Wn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=Pl+1;function s(m){let p=new Gn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new Pt},extent:{value:new Pt},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new Ot},flash:{value:0}},h=new Oe({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
   attribute vec4 disk,flow,ink,level;
   uniform vec2 extent;
   uniform float range;
   varying vec2 world,st;
   varying vec4 vFlow,vInk,vLevel;
   void main(){
    st=vec2(position.x,-position.y);
    world=disk.w>0.?st*extent:disk.xy+st*disk.z;
    float h=min(range,450.)*level.x;
    vFlow=flow; vInk=ink; vLevel=level;
    gl_Position=projectionMatrix*viewMatrix*vec4(world.x,h,world.y,1.);
   }`,fragmentShader:`
   uniform sampler2D lattice;
   uniform vec3 cuts[${i}],light;
   uniform vec2 extent,focus;
   uniform float clock,range,flash;
   varying vec2 world,st;
   varying vec4 vFlow,vInk,vLevel;
   void main(){
    if(any(greaterThan(abs(world),extent)))discard;
    float radius=length(st);
    if(vLevel.w<.5&&radius>1.)discard;
    float mask=vLevel.w>.5?1.:1.-smoothstep(.86,1.,radius);
    // Only visit the span of stronger fronts that intersect this bank.
    for(int j=int(vFlow.z+.5);j<int(vFlow.w+.5);j++){
     vec3 b=cuts[j];vec2 d=world-b.xy;
     float d2=dot(d,d);
     if(d2<=b.z)discard;
     mask=min(mask,smoothstep(b.z,b.z*1.26,d2));
    }
    float mode=vLevel.y,layer=vLevel.z;
    vec2 axis=normalize(vFlow.xy);
    vec2 pos=world/max(1.,min(range,450.));
    vec2 q=vec2(dot(pos,axis),dot(pos,vec2(axis.y,-axis.x)));
    q.x-=clock*length(vFlow.xy)*(.035+.012*layer);
    q+=vec2(.57,.23)*layer;
    if(mode>3.5)q*=vec2(1.2,8.);
    float billow=texture2D(lattice,q*vec2(.025,.054)).r;
    float shreds=texture2D(lattice,q*vec2(.065,.16)+.019*billow).r;
    float detail=texture2D(lattice,q*vec2(.23,.46)+.022*shreds).r;
    float vapor=.57*billow+.3*shreds+.13*detail;
    float farSide=clamp(.5-dot(vec2(viewMatrix[0][2],viewMatrix[2][2]),world-focus)/range,0.,1.);
    float density=smoothstep(.08,.81,vapor)*(.7+.76*farSide);
    vec3 tint=vInk.rgb*light;
    if(mode>0.5&&mode<2.5){
     // Wind-stretched rain curtains darken between the illuminated gaps.
     density*=.48+.8*smoothstep(.20,.78,shreds);
     if(mode>1.5){
      float pulse=flash*exp(-28.*dot(world-focus,world-focus)/(range*range));
      tint=mix(tint,vec3(.64,.78,1.),pulse);
      density+=pulse*.5;
     }
    }else if(mode>2.5&&mode<3.5){
     float arm=sin(atan(st.y,st.x+.00001)*4.+radius*19.-clock*.82+vapor*3.);
     density*=smoothstep(.06,.16,radius)*(.56+.99*smoothstep(-.6,.86,arm));
    }
    gl_FragColor=vec4(tint*(.63+.7*vapor),mask*min(.75,vInk.a*density));
    #include <colorspace_fragment>
   }`}),u=new Re(t,h);u.frustumCulled=!1,u.renderOrder=2;let f=new Ot,d=new Ot;function g(m,p,M){c.extent.value.set(m.width*.5,m.height*.5);let S=M<=640?1:M<=2400?2:3,x=0;for(let[v,w]of p.entries()){c.cuts.value.set([w.x,w.y,w.radius*w.radius],3*v);let _=uo[w.weather];if(!_)continue;let[b,E,T,C]=_,L=C===4?1:S,P=1-(1-E)**(1/L);f.set(b);for(let A=0;A<L;A++){let R=.18+w.wind;r.setXYZW(x,w.x,w.y,w.radius,+!!w.global),o.setXYZW(x,w.dx*R,w.dy*R,w.first,w.last),a.setXYZW(x,f.r,f.g,f.b,P),l.setXYZW(x,T*(A+.23)/L,C,A,+!!w.global),x++}}t.instanceCount=x;for(let v of[r,o,a,l])v.needsUpdate=!0}function y(m,p,M,S){S?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,M),c.focus.value.set(p.x,p.y),c.flash.value=ki(m),c.light.value.set(16777215).lerp(d.set(S?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(S?.night??0))}return{mesh:u,configure:g,paint:y,dispose(){h.dispose(),t.dispose(),n.dispose()}}}function Dh(n){let t=Lh(),e,i,s="",r=0,o=0,a=!1,l=new Ot(9816550),c=new Ot(16120319),h=new Ot(14085119);function u(){let m=new ue;for(let p of["position","color"])m.setAttribute(p,new Fe(new Float32Array(fs*6),3).setUsage(In));e=new $n(m,new Hn({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=Ny(),n.add(e,i.mesh)}function f(m,p=fs){let M=p+"|"+JSON.stringify(m);M!==s&&(s=M,t.configure(m,p),a=t.fields.some(S=>uo[S.weather]),a&&(e||u(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(m,p,M,S,x,v,w,_,b){let{position:E,color:T}=e.geometry.attributes,C=2*r++;E.setXYZ(C,m,p,M),E.setXYZ(C+1,S,x,v);let L=b?h:w.includes("snow")||w==="blizzard"?c:l,P=b?_*1.8:_*(1-o*.53)*(L===c?1.32:1),A=L===l?P*.28:P;T.setXYZ(C,L.r*P,L.g*P,L.b*P),T.setXYZ(C+1,L.r*A,L.g*A,L.b*A)}function g(m,p,M,S,x){if(!a)return;o=x?.night??0,r=0,i.paint(m,p,M,x),t.paint(m,p,M,S,d,x);let v=e.geometry;if(e.visible=r>0,v.setDrawRange(0,r*2),r)for(let w of[v.attributes.position,v.attributes.color])w.clearUpdateRanges(),w.addUpdateRange(0,r*6),w.needsUpdate=!0}function y(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:f,paint:g,get count(){return r},active:()=>a,dispose:y}}function Nh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,h=e-s,u=c*c*(3-2*c),f=h*h*(3-2*h);return((n[a+r]*(1-u)+n[a+o]*u)*(1-f)+(n[l+r]*(1-u)+n[l+o]*u)*f)/255-.5}function Id(){let n=Lh(),t=new oe,e=js(),i=new V,s=new V,r=new V,o=Array.from({length:5},()=>[]),a,l,c,h,u,f,d=0,g,y,m,p;function M(T,C,L,P,A,R){(T!==a||l!==R)&&(l=R,a=T,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=C,h=Math.max(1,L),f=A,u=f.motion===!1?0:P,p=ki(u)}function S(T,C){let L=n.fields;for(let P=L.length-1;P>=0;P--){let A=L[P];if(A.global||(T-A.x)**2+(C-A.y)**2<=A.radius**2)return A}}function x(T,C,L,P,A){if(!(!n.fields.length||A===2))return i.set(2*(T+.5)/L-1,1-2*(C+.5)/P,A).applyMatrix4(t),S(i.x,i.z)}function v(T){if(T.global)return 1;let C=((i.x-T.x)**2+(i.z-T.y)**2)/(T.radius*T.radius);return 1-xi.smoothstep(C,.47,1)}function w(T,C,L,P,A,R,U){if(!n.fields.length)return;t.copy(A).invert();let D=A.elements;for(let G=0,F=Math.min(2600,Math.floor(L*P/300));G<F;G++){let k=G*6,B=Math.floor((R[k]*256+R[k+1])*L/65536),H=Math.floor((R[k+2]*256+R[k+3])*P/65536),q=x(B,H,L,P,C[H*L+B]);if(!q||q.wind<.2||R[k+4]>255*q.wind)continue;let z=-q.dy,K=q.dx;q.weather==="typhoon"&&(z=i.x-q.x,K=i.z-q.y);let et=(z*D[0]+K*D[8])*L,pt=-(z*D[1]+K*D[9])*P,Z=Math.hypot(et,pt)||1,tt=Math.max(0,Math.sin(G*1.53+u*(.7+q.wind*2))),Q=(69+52*(q.weather==="sea-tide"))*v(q)*tt*q.wind*(1-f.night*.68);if(!(Q<2))for(let nt=0;nt<2+q.wind*R[k+5]/34;nt++){let ot=B+Math.round(nt*et/Z),mt=H+Math.round(nt*pt/Z);if(ot<0||ot>=L||mt<0||mt>=P||C[mt*L+ot]===2)break;if(U?.[mt*L+ot])continue;let Y=(mt*L+ot)*4;T[Y]+=Q*.7,T[Y+1]+=Q*.91,T[Y+2]+=Q}}}function _(T,C,L){let P=Math.min(144,Math.ceil(C/9)),A=Math.min(88,Math.ceil(L/9));g||(g=document.createElement("canvas"),y=g.getContext("2d")),(!m||g.width!==P||g.height!==A)&&(g.width=P,g.height=A,m=y.createImageData(P,A));let R=m.data;R.fill(0);for(let U=0;U<A;U++)for(let D=0;D<P;D++){let G=Math.floor((D+.5)*C/P),F=Math.floor((U+.5)*L/A),k=x(G,F,C,L,T[F*C+G]);if(!k||!uo[k.weather])continue;let[B,H,q,z]=uo[k.weather],K=(i.x-k.x)/h,et=(i.z-k.y)/h,pt=(K*k.dx+et*k.dy)*8-u*(.18+k.wind*.7),Z=(K*k.dy-et*k.dx)*5,tt=Nh(e,pt,Z),Q=1+.54*tt+.31*Nh(e,pt*3.3,Z*2.4+tt)+.15*Nh(e,Z*6,pt*7)+(z===3?.18*Math.sin(Math.atan2(et,K)*4-Math.hypot(K,et)*44-u*2):0),nt=Math.max(.18,1-i.y/(q*h+1)),ot=z===2?p:0,mt=1-.64*f.night+.45*ot,Y=(U*P+D)*4;R[Y]=(B>>16)*mt,R[Y+1]=(B>>8&255)*(mt-.1*f.dusk),R[Y+2]=(B&255)*(mt+.13*f.night-.19*f.dusk),R[Y+3]=255*v(k)*Math.min(.86,(H*Q+ot*.2)*Math.min(1,nt))}y.putImageData(m,0,0)}function b(T,C,L,P,A){d=0;for(let R of o)R.length=0;n.fields.length&&(t.copy(P).invert(),_(T,C,L),n.paint(u,c,h,A,(R,U,D,G,F,k,B,H,q)=>{if(s.set(R,U,D).applyMatrix4(P),r.set(G,F,k).applyMatrix4(P),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let z=(1+s.x)*C/2,K=(1-s.y)*L/2;if(z<0||z>=C||K<0||K>=L||s.z>T[Math.floor(K)*C+Math.floor(z)]+1e-6)return;let et=q?4:(_i(B).snow?2:0)+(H>.58?1:0);o[et].push(z,K,(1+r.x)*C/2,(1-r.y)*L/2),d++},f))}function E(T,C,L){if(n.fields.length){T.save(),T.drawImage(g,0,0,C,L),T.lineCap="round";for(let P=0;P<o.length;P++){let A=o[P];if(A.length){T.beginPath();for(let R=0;R<A.length;R+=4)T.moveTo(A[R],A[R+1]),T.lineTo(A[R+2],A[R+3]);P===4&&(T.strokeStyle="#8cbffa",T.lineWidth=7,T.globalAlpha=.34*p,T.stroke()),T.strokeStyle=P<2?"#c1dbf2":"#f4faff",T.lineWidth=[.8,1,1.4,2,1.8][P],T.globalAlpha=P===4?p:[.24,.48,.54,.84][P]*(1-.37*f.night),T.stroke()}}T.restore()}}return{set:M,waves:w,prepare:b,draw:E,at:S,sample:x,get count(){return d},get flash(){return p}}}var Uy=n=>Math.min(1,Math.max(0,n)),Fy=[4185343,12255231,3179007,8385279],Oy=[16744992,16768116,16732180,16757281],Ld=(n,t)=>t||n==="ray"||n==="computer",Ul=n=>1-Math.exp(-Math.max(0,n+.009)*17);function Dd(n,t,e,i,s,r){if(t<0||t>.96||s<1)return;let o=e?Fy:Oy;for(let a=0;a<s;a++){let l=a+n*31,c=(a/3|0)+n*17,h=.5+.5*Math.sin(l*4.33+1),u=.5+.5*Math.cos(l*3.11+1),f=a%3===0,d=a%6===1,g=d?.84+.116*u:f?.26+.14*h:.37+.25*u,y=t/g;if(y>=1)continue;let m=c*2.399963+.27*Math.sin(c*8.25)+(f?0:.41*(u-.5)),p=i?.94*Math.sin(l*8.17+.27):Math.min(.985,.23+.64*Math.sin(c*8.17+.27)+(f?0:(h-.5)*.29)),M=Math.sqrt(1-p*p),S=Math.cos(m)*M,x=Math.sin(m)*M,w=(f?6.3+9.3*h:d?8.4+10*u:4.1+9.9*h)*(d?.4*(1-Math.exp(-t*10))+.6*y:.63*(1-Math.exp(-t*13))+.37*y),_=w*(1-(d?.085+.33*Math.exp(-t*13):(f?.94:.42)*(1-y*y)*(1-.78*y))),b=(f?.85+.42*u:d?.27:.24+.22*h)*(1-.68*y),E=(d?.93:f?1.34:1.08)*(1-y*y)*(1-.45*y);r(S*_,p*_,x*_,S*w,p*w,x*w,b,o[a%4],E)}}function Nd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,h=Math.hypot(l,c);if(h<.4||a<.004)return;let u=-c/h,f=l/h;function d(g,y,m){let p=l*.16,M=c*.16,S=u*g,x=f*g;n.globalAlpha=Uy(y),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+S,e+M+x),n.lineTo(i,s),n.lineTo(t+p-S,e+M-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var Fd=n=>Math.max(0,Math.min(1,n)),zi=n=>(n=Fd(n),n*n*(3-2*n)),Ud={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function Od(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function Bd(n,t,e,i,s){if(!n||t<=0||t>=Ud[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,h=a?2304825:o?9747666:10389875;for(let u=0;u<l;u++){let f=u*2.399963+e*.92,d=.5+.5*Math.sin(f*6.2),g=.5+.5*Math.cos(f*2.86),y=.025+u%3*.076+d*.06,m=t-y;if(m<=0)continue;let p=Ud[n]*(u%3===1?.75:.87+.13*g)-y,M=zi(m/.24)*(1-zi((m/p-.28)/.72));if(M<.004)continue;let S=1-Math.exp(-m*1.56),x=f+m*(u%2?-.56:.66),v=.32+S*(.98+1.56*d)+m*.54,w=v*Math.cos(x),_=v*Math.sin(x);if(r){s(w,.4+m*(4+3*g),_,.32+.37*d,8642047,.58*M,f);continue}let b=u%3!==1,E=a?1.8+S*(b?3+3*g:1.5)+m*(b?1.6:.92):o?1.1+S*(2+g*3)-m*.66:.9+m*(1.25+g),T=m*(a?2.92:1.9)*(.77+.41*g),C=(.64+S*(1.15+1.39*d)+m*.64)*(a?1.19:1),L=u%4===2,P=L?c:a&&u%4===3?5464177:h,A=(L?.32:a?.68:.43)*M;s(w+T,E+Math.sin(x)*S*.63,_+T*.27,C,P,A,f+m*.31)}}var fo=new Map,ni=64,By;function ky(){let n=new Float64Array(ni*ni*3),t=(s,r)=>{let o=Math.imul(s+71,374761393)+Math.imul(r+13,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},e=(s,r,o)=>s+(r-s)*o,i=(s,r)=>{let o=Math.floor(s),a=Math.floor(r),l=zi(s-o),c=zi(r-a);return e(e(t(o,a),t(o+1,a),l),e(t(o,a+1),t(o+1,a+1),l),c)};for(let s=0;s<ni;s++)for(let r=0;r<ni;r++){let o=(r+.5)/ni*2-1,a=(s+.5)/ni*2-1,l=Math.hypot(o,a),c=.54*i(o*3,a*3)+.28*i(o*6,a*6)+.18*i(o*13,a*13),h=(1-zi((l-.15+.78*(c-.5))/.7))*(1-zi((l-.85)/.15)),u=.7+.54*c,f=47*zi((.12-a)*1.44)*zi(l*2.1)*c*1.8,d=(s*ni+r)*3;n[d]=u,n[d+1]=f,n[d+2]=255*h*(.57+c*.52)}return n}function zy(n){let t=document.createElement("canvas");t.width=t.height=ni;let e=t.getContext("2d"),i=e.createImageData(ni,ni),s=i.data,r=By??=ky();for(let o=0,a=0;o<s.length;o+=4,a+=3){let l=r[a],c=r[a+1];s[o]=(n>>16)*l+c,s[o+1]=(n>>8&255)*l+c,s[o+2]=(n&255)*l+c,s[o+3]=r[a+2]}return e.putImageData(i,0,0),t}function kd(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=fo.get(s);a||(fo.size>=16&&fo.delete(fo.keys().next().value),fo.set(s,a=zy(s))),n.save(),n.globalAlpha=Fd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var zd=new V,ge=new V,Fl=new V,Ol=new V,Uh=new V,Vd=new V,Vy=new V(0,1,0),Gy=new V(1,0,0),Fh=new Ot,Bl=n=>Math.max(0,Math.min(1,n));// Unit ring samples are shared by every pressure front and blast.
const rimX=Float64Array.from({length:33},(_,j)=>Math.cos(j*Math.PI/16));
const rimY=Float64Array.from({length:33},(_,j)=>Math.sin(j*Math.PI/16));
function Gd(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let h=1152,u=48,stride=c>1152?Math.ceil(c/960):1;function f(y){y.applyMatrix4(e.matrixWorldInverse);let m=e.isPerspectiveCamera?-y.z:1;return m<=0||(y.applyMatrix4(e.projectionMatrix),Math.abs(y.z)>1)?0:(y.x=i*(1+y.x)*.5,y.y=s*(1-y.y)*.5,s*.5*e.projectionMatrix.elements[5]/m)}function d(y,m,p,M,S,x,v){n.beginPath(),n.moveTo(y,m),n.lineTo(p,M),n.strokeStyle=x,n.lineWidth=S,n.globalAlpha=Bl(v),n.stroke()}function g(y,m,p,M,S,x,v){let w=p-y,_=M-m,b=Math.hypot(w,_);if(b<.25)return;let E=-_*S/b,T=w*S/b,C=n.createLinearGradient(y-E,m-T,y+E,m+T);for(let L of[-.5,.5])C.addColorStop(.5+L,x+"00"),C.addColorStop(.5+L*.6,x+"0b"),C.addColorStop(.5+L*.39,x+"19"),C.addColorStop(.5+L*.29,"#ff380955"),C.addColorStop(.5+L*.18,"#ff4c0d89"),C.addColorStop(.5+L*.128,"#ff9c30ac"),C.addColorStop(.5+L*.095,"#ffc73fcc"),C.addColorStop(.5+L*.066,"#ffda7de0"),C.addColorStop(.5+L*.042,"#fffffc");n.lineCap="butt",d(y,m,p,M,S*2,C,v),d(y,m,p,M,Math.max(.7,S*.104),"#fffde8",v*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let y=0;y<c&&h;y++){let m=l.getY(y),p=l.getZ(y),M=l.getX(y);if(stride>1&&y%stride&&m!==1&&m!==7)continue;Fl.fromBufferAttribute(r,y);let S=f(zd.copy(Fl));if(!S)continue;let x=Math.min(Math.max(i,s),M*S);if(x<.25)continue;let{x:v,y:w}=zd,_=m===0||m>=5&&m<=8;if(!_&&(v<-x||v>i+x||w<-x||w>s+x))continue;if(h--,Fh.fromBufferAttribute(a,y),n.globalCompositeOperation=m===4?"source-over":"lighter",n.drawImage&&(m===4||m===2&&l.getW(y)!==0)){kd(n,v,w,x,Fh.getHex(),p,l.getW(y));continue}let b="#"+Fh.getHexString();if(m===10){let E=n.createRadialGradient(v,w,0,v,w,x);E.addColorStop(0,"#fff1b8"),E.addColorStop(.16,b+"bb"),E.addColorStop(.35,b+"32"),E.addColorStop(1,b+"00"),n.globalAlpha=Bl(p),n.fillStyle=E,n.fillRect(v-x,w-x,2*x,2*x);continue}if(_){ge.fromBufferAttribute(o,y).add(Fl);let E=f(ge);if(!E)continue;if(m===7){let T=(x+Math.min(Math.max(i,s),M*E))*.5;u>0&&n.createLinearGradient?(u--,g(v,w,ge.x,ge.y,T,b,p)):(d(v,w,ge.x,ge.y,Math.max(1,T*.56),b,p*.36),d(v,w,ge.x,ge.y,Math.max(.9,T*.26),"#ffb93c",p*.54),d(v,w,ge.x,ge.y,Math.max(.7,T*.11),"#fffffc",p));continue}if(m===8){d(v,w,ge.x,ge.y,Math.max(1,x*.93),b,p*.21),d(v,w,ge.x,ge.y,Math.max(.8,x*.39),b,p*.58),d(v,w,ge.x,ge.y,Math.max(.6,x*.14),"#e7ffff",p);continue}if(m===6){d(v,w,ge.x,ge.y,Math.max(1,x*1.45),b,p*.21),d(v,w,ge.x,ge.y,Math.max(.65,x*.42),b,p*.54);continue}if(m===5&&n.fill){Nd(n,v,w,ge.x,ge.y,x,b,p);continue}d(v,w,ge.x,ge.y,Math.max(1,x*1.5),b,p*.14),d(v,w,ge.x,ge.y,Math.max(.75,x*.58),b,p*.55),d(v,w,ge.x,ge.y,Math.max(.54,x*.18),"#fffcf5",p*.87)}else if(m===3){Ol.fromBufferAttribute(o,y).normalize(),Uh.crossVectors(Ol,Math.abs(Ol.y)>.98?Gy:Vy).normalize(),Vd.crossVectors(Ol,Uh),n.beginPath();let E=!0;for(let T=0;T<=32;T++){if(ge.copy(Fl).addScaledVector(Uh,.91*M*rimX[T]).addScaledVector(Vd,.91*M*rimY[T]),!f(ge)){E=!0;continue}E?n.moveTo(ge.x,ge.y):n.lineTo(ge.x,ge.y),E=!1}n.strokeStyle=b;if(l.getW(y)<-1){if(c<=384){n.lineWidth=Math.max(2.4,x*.23);n.globalAlpha=Bl(p*.17);n.stroke()}n.globalAlpha=Bl(p*.94);n.lineWidth=Math.max(1.2,x*.075)}else{n.globalAlpha=Bl(p*.72);n.lineWidth=Math.max(.65,x*.028)}n.stroke()}else{let E=m===4,T=m===1,C=n.createRadialGradient(v,w,0,v,w,x);C.addColorStop(0,E?b:"#fffef2"),C.addColorStop(T?.14:.34,b+(E?"9a":T?"c0":"cb")),C.addColorStop(.64,b+(E?"43":"15")),C.addColorStop(1,b+"00"),n.globalAlpha=Bl(p),n.fillStyle=C,n.fillRect(v-x,w-x,2*x,2*x),T&&x>3&&(d(v-x*.73,w,v+x*.73,w,.7,b,p*.28),d(v-x*.22,w,v+x*.22,w,.8,"#ffffff",p*.69))}}n.restore()}function kl(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new vl({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return qy(document.createElement("canvas"))}function Wd(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function Hy(n,t,e,i){function s(r,o,a,l,c,h,u){if(h<=c)return;let f=(o.x-r.x)/(o.y-r.y),d=(o.z-r.z)/(o.y-r.y),g=(l.x-a.x)/(l.y-a.y),y=(l.z-a.z)/(l.y-a.y);for(let m=c;m<h;m++){let p=m+.5-r.y,M=m+.5-a.y,S=r.x+p*f,x=a.x+M*g,v=r.z+p*d,w=a.z+M*y;if(x<S){let C=S,L=v;S=x,x=C,v=w,w=L}let _=Math.max(0,Math.ceil(S-.5)),b=Math.min(n,Math.ceil(x-.5));if(_>=b)continue;let E=(w-v)/(x-S),T=v+(_+.5-S)*E;for(let C=m*n+_,L=m*n+b;C<L;C++,T+=E)T<i[C]&&T>=-1&&T<=1&&(i[C]=T,e[C]=u)}}return function(o,a,l,c){if(o.y>a.y){let d=o;o=a,a=d}if(a.y>l.y){let d=l;l=a,a=d}if(o.y>a.y){let d=o;o=a,a=d}let h=Math.max(0,Math.ceil(o.y-.5)),u=Math.ceil(a.y-.5),f=Math.min(t,Math.ceil(l.y-.5));h>=f||(u>h&&s(o,a,o,l,h,Math.min(u,f),c),u<f&&s(a,l,o,l,Math.max(u,h),f,c))}}var Wy=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Hd=new Ot,ds;function Oh(n){if(n<=0)return 0;if(n>=1)return 255;if(!ds){ds=new Uint8Array(16385);for(let e=0;e<ds.length;e++)ds[e]=Hd.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return ds[t]===ds[t+1]?ds[t]:Hd.setRGB(n,0,0).getHex()>>>16}function Bh(n,t){let e=Oh(n.r)<<16|Oh(n.g)<<8|Oh(n.b),i=Math.round(t*255);return Wy?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function Xy(n,t,e,i,s,r,o,a,l=0,c,h){let u=Math.min(2048,Math.floor(e*i/350)),f=Math.min(e*.34,i*.58);for(let d=0;d<u;d++){let g=d*5,y=s[g]*i/256+s[g+1]*i/65536|0,m=(s[g+2]+s[g+3]-255)/255,p=r+f*m|0;if(p+6<0||p>=e)continue;let M=c?.(p,y,e,i,t[y*e+Math.max(0,p)]),S=1-Math.abs(m),x=s[g+4]/255,w=(.72+.28*Math.cos(l*(1+3*(M?.wind??.13))+d*1.61))*o*(1-.9*(M?.cover??0))*S*S*(1-.79*y/i)*(.17+.83*x*x);for(let _=Math.max(0,p),b=Math.min(e,p+1+x*5);_<b;_++){let E=y*e+_;t[E]===2||h?.[E]||(n[E*4]+=w*a.r,n[E*4+1]+=w*a.g,n[E*4+2]+=w*a.b)}}}function qy(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new oe,i=new oe,s=new oe,r=new V,o=new V,a=new V,l=new V,c=new Ot,h=new Ot,u=new Ot,f=new ae,d=new V(-.46,.82,.34).normalize(),g=[],y=new fn,m=new Je,p=1,M,S,x,v,w,_,b,E,T,C,L=!1,P=[];function A(B){let H=P.length===B.length;P.length=B.length;for(let q=0;q<B.length;q++){let z=B[q],K=P[q]??={},et=z.instanceMatrix?.version,pt=z.instanceColor?.version,Z=z.count,tt=z.material.opacity;(K.mesh!==z||K.matrix!==et||K.color!==pt||K.count!==Z||K.opacity!==tt||!K.world?.equals(z.matrixWorld))&&(H=!1,K.mesh=z,K.matrix=et,K.color=pt,K.count=Z,K.opacity=tt,(K.world??=new oe).copy(z.matrixWorld))}return H}function R(B){return!B||M*S>21e5?(L=!1,null):(C??={vp:new oe,color:new Uint32Array(M*S),water:new Float32Array(M*S),terrain:new Float32Array(M*S)},C)}function U(B,H,q,z,K){E!==K&&(L=!1),E=K,T=E.motion===!1?0:z,b??=Id(),b.set(B,H,q,T,E,n.dataset.quality),d.fromArray(E.solar),d.y=Math.max(.12,d.y),d.normalize()}function D(B,H){C=null,L=!1,M=n.width=Math.max(1,Math.floor(B*p)),S=n.height=Math.max(1,Math.floor(H*p)),x=t.createImageData(M,S),w=new Uint32Array(x.data.buffer),v=new Float32Array(M*S),_=Hy(M,S,w,v)}function G(B,H){let q=s.elements,z=M*.5,K=S*.5;if(q[3]===0&&q[7]===0&&q[11]===0&&q[15]===1&&H)for(let et=0,pt=0;pt<H.length;et++,pt+=3){let Z=H[pt],tt=H[pt+1],Q=H[pt+2],nt=g[et]??=new V;nt.x=(1+(q[0]*Z+q[4]*tt+q[8]*Q+q[12]))*z,nt.y=(1-(q[1]*Z+q[5]*tt+q[9]*Q+q[13]))*K,nt.z=q[2]*Z+q[6]*tt+q[10]*Q+q[14]}else{let et=H?H.length/3:B.count;for(let pt=0;pt<et;pt++){let Z=g[pt]??=new V;H?Z.fromArray(H,pt*3):Z.fromBufferAttribute(B,pt),Z.applyMatrix4(s),Z.x=(1+Z.x)*z,Z.y=(1-Z.y)*K}}}function F(B,H){B.save();for(let q of H){let z=q.geometry,K=z.attributes.position,et=z.attributes.color;s.multiplyMatrices(e,q.matrixWorld),B.globalAlpha=q.material.opacity;for(let pt=z.drawRange.start,Z=Math.min(K.count,pt+z.drawRange.count,pt+8e3);pt+1<Z;pt+=2)o.fromBufferAttribute(K,pt).applyMatrix4(s),a.fromBufferAttribute(K,pt+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(B.strokeStyle=(et?u.fromBufferAttribute(et,pt):q.material.color).getStyle(),B.beginPath(),B.moveTo((1+o.x)*M/2,(1-o.y)*S/2),B.lineTo((1+a.x)*M/2,(1-a.y)*S/2),B.stroke())}B.restore()}function k(B,H,q=!1){if(!x)return;B.updateMatrixWorld(),H.updateMatrixWorld(),e.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse);let z=H.projectionMatrix.elements,K=q==="duel"&&(z[8]||z[9]);L&&!K&&!C.vp.equals(e)&&(L=!1),y.setFromProjectionMatrix(e);let et=[],pt=[],Z=[],tt=[],Q=[],nt=K?null:R(q),ot=!!nt&&q==="incident",mt=!!nt&&q==="duel";nt&&nt.duel!==mt&&(L=!1,nt.duel=mt),nt&&nt.incident!==ot&&(L=!1,nt.incident=ot),B.traverseVisible($=>{if($.isLineSegments&&Z.push($),!$.isMesh)return;let dt=$.geometry;ot&&$.parent?.userData.chartDamage?Q.push($):$.userData.surface?et.push($):dt.isInstancedBufferGeometry&&dt.attributes.style&&dt.attributes.origin?tt.push(dt):$.material.isShaderMaterial||pt.push($)});let Y=et.find($=>$.userData.surface==="water")?.material.uniforms;function st($){let dt=$.geometry,ht=$.material,it=dt.attributes.position,ut=dt.attributes.color;if(!it||!it.count||!ht.visible)return;let Dt=$.userData.surface==="water",wt=dt.attributes.paintRole,W=wt&&ht.userData.appearance.value,Yt=E?.dusk??W?.x??0,Xt=E?.night??W?.y??0,Qt=new V,yt=dt.index?.array,Ht=dt.drawRange.start,At=Math.min(Ht+dt.drawRange.count,yt?.length??it.count),Bt=!it.isInterleavedBufferAttribute&&it.itemSize===3&&!it.normalized&&!it.isFloat16BufferAttribute?it.array:null,O=!Dt&&ht.isMeshBasicMaterial&&!wt;dt.boundingSphere||dt.computeBoundingSphere();for(let I=0,rt=$.isInstancedMesh?$.count:1;I<rt;I++){if($.isInstancedMesh){if($.getMatrixAt(I,i),i.premultiply($.matrixWorld),!y.intersectsSphere(m.copy(dt.boundingSphere).applyMatrix4(i)))continue}else i.copy($.matrixWorld);!O&&!Dt&&f.getNormalMatrix(i);let Tt=O?null:b?.at(i.elements[12],i.elements[14]);wt&&Qt.setFromMatrixPosition(i).sub(H.position).normalize(),s.multiplyMatrices(e,i),G(it,Bt),$.instanceColor?$.getColorAt(I,h):h.copy(ht.color??Y.sea.value);for(let vt=Ht;vt+2<At;vt+=3){let Rt=yt?yt[vt]:vt,It=yt?yt[vt+1]:vt+1,gt=yt?yt[vt+2]:vt+2,_t=g[Rt],Ct=g[It],X=g[gt];if(Math.max(_t.z,Ct.z,X.z)>1)continue;let bt=Math.min(_t.y,Ct.y,X.y),Mt=Math.max(_t.y,Ct.y,X.y);if(Mt<=.5||bt>=S||Math.ceil(bt-.5)===Math.ceil(Mt-.5))continue;let Ut=Math.min(_t.x,Ct.x,X.x),Lt=Math.max(_t.x,Ct.x,X.x);if(Lt<=.5||Ut>=M||Math.ceil(Ut-.5)===Math.ceil(Lt-.5))continue;if(u.copy(h),O){ut&&ht.vertexColors&&u.multiply(c.fromBufferAttribute(ut,Rt)),_(_t,Ct,X,Bh(u,ht.opacity));continue}let Nt=b&&$.userData.surface?b.at((it.getX(Rt)+it.getX(It)+it.getX(gt))/3,(it.getZ(Rt)+it.getZ(It)+it.getZ(gt))/3):Tt,Wt=b?Nt?.cover??0:W?.z??0,J=Nt?.weather==="thunderstorm"?b.flash:0;if(Dt){let ct=it.getY(Rt)>0||it.getY(It)>0||it.getY(gt)>0;if(u.multiplyScalar(Y.tint.value*(ct?1.65:1)*(1-.32*Wt)),Nt?.weather==="aurora"){let Ft=.5+.38*Math.sin((_t.x+Ct.x+X.x)/M*2.7+T*.12);u.g+=Ft*.044,u.b+=Ft*.032}J&&u.lerp(Y.haze.value,.34*J);let Et=Math.min(1,Math.max(0,1-(_t.y+Ct.y+X.y)/(3*S)));u.lerp(Y.haze.value,(.17+.17*Wt)*Et**3)}else{if(wt){let ct=wt.getX(Rt);ct!==7&&u.fromBufferAttribute(ut,Rt),o.fromBufferAttribute(it,Rt),a.fromBufferAttribute(it,It),l.fromBufferAttribute(it,gt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(f),r.dot(Qt)>0&&r.negate();let Et=.46+.31*r.y,Ft=Math.max(0,r.dot(d))*(1-.49*Wt),St=.061*Math.pow(1+r.dot(Qt),3),jt=1-Xt*.65+J*.42,$t=Yt*(1-Wt*.63);ct!==7?(u.r=(u.r*(Et*.92+Ft*(1+.56*$t))+St)*jt,u.g=(u.g*(Et+Ft*(1-.32*$t))+St)*jt,u.b=(u.b*(Et*1.13+Ft*(1-.71*$t))+St)*jt,ct===6&&(u.r+=.094,u.g+=.049,u.b+=.04)):u.multiplyScalar(1-Xt*.37)}else ut&&ht.vertexColors&&u.multiply(c.fromBufferAttribute(ut,Rt));if(!wt&&!ht.isMeshBasicMaterial)if(o.fromBufferAttribute(it,Rt),a.fromBufferAttribute(it,It),l.fromBufferAttribute(it,gt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(f),E){let ct=(.21+.4*Math.max(0,r.y))*(1-.8*Xt)*(1-.23*Wt)+J*.48,Et=.56*E.palette[4]*Math.max(0,r.dot(d))*(1-.69*Wt);u.r*=ct*(.92-.19*Xt)+Et*(1+.42*Yt),u.g*=ct+Et*(1-.32*Yt),u.b*=ct*(1.13+.38*Xt)+Et*(1-.66*Yt)}else u.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}_(_t,Ct,X,Bh(u,Dt?Y.alpha.value:ht.opacity))}}}function ft($,dt){if(!Y?.windField||Y.alpha.value<=0)return;let ht=r.copy(Y.solar.value).transformDirection(H.matrixWorldInverse),it=E?.weather==="full-moon",ut=M*(it?Rh(E.solar,H):.5+Math.max(-.47,Math.min(.47,.285*ht.x/Math.max(.46,-ht.z)))),Dt=it?225:186*(1-.58*(E?.night??0))*(.21+.79*xi.smoothstep(-ht.z,-.36,.65)),wt=Y.windField.value.image.data;b?.waves(x.data,$,M,S,e,wt,dt),Xy(x.data,$,M,S,wt,ut,Dt,Y.lightTint.value,T,b?.sample,dt)}if(nt&&(q==="replay"||q==="duel")&&!A(pt)&&(L=!1),nt&&L)w.set(nt.color),ot&&v.set(nt.hulls),ft(nt.water,mt?nt.covered:null),b?.prepare(nt.terrain,M,S,e,H);else{if(Y){let $=Y.high.value,dt=Y.haze.value;for(let ht=0;ht<64;ht++)w.fill(Bh(u.copy($).lerp(dt,Math.min(1,ht/28)),1),Math.floor(ht*S/64)*M,Math.floor((ht+1)*S/64)*M)}else w.fill(0);v.fill(2);for(let $ of et)$.userData.surface==="water"&&st($);nt?nt.water.set(v):ft(v);for(let $ of et)$.userData.surface!=="water"&&st($);nt&&nt.terrain.set(v),b?.prepare(v,M,S,e,H),v.fill(2);for(let $ of pt)st($);if(nt){if(mt){let $=nt.covered??=new Uint8Array(v.length);for(let dt=0;dt<v.length;dt++)$[dt]=v[dt]!==2||nt.terrain[dt]!==nt.water[dt]}else for(let $=0;$<v.length;$++)(v[$]!==2||nt.terrain[$]!==nt.water[$])&&(nt.water[$]=2);ot&&(nt.hulls??=new Float32Array(v.length)).set(v),nt.vp.copy(e),nt.color.set(w),L=!0,ft(nt.water,mt?nt.covered:null)}}for(let $ of Q)st($);if(t.putImageData(x,0,0),b?.draw(t,M,S),nt&&q==="replay"&&Z.length){if(!nt.lines){let ht=document.createElement("canvas");ht.width=M,ht.height=S,nt.lines={vp:new oe,layer:ht,ctx:ht.getContext("2d")}}let $=nt.lines,dt="";for(let ht of Z){let it=ht.geometry.drawRange;dt+=ht.id+":"+ht.material.opacity+":"+it.start+":"+it.count+"/"}($.id!==dt||!$.vp.equals(e))&&($.ctx.clearRect(0,0,M,S),F($.ctx,Z),$.vp.copy(e),$.id=dt),t.drawImage($.layer,0,0)}else F(t,Z);for(let $ of tt)Gd(t,$,H,M,S)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(B){p=Math.min(B,1)},getPixelRatio(){return p},setSize:D,setClimate:U,get weatherCount(){return b?.count??0},render:k,forceContextLoss(){},resetReplay(){P.length=0,C=b=E=null,L=!1},dispose(){P.length=0,n.width=n.height=0,x=w=v=_=b=E=C=null,g.length=0}}}var ii=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function Xd(n){return Object.hasOwn(ii,n)?ii[n]:ii.standard}function qd(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function Yd(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:h,up:u,down:f}=t,d=h*o,g=[],y=[],m=[];for(let x of n){let v=x.z*r,w=x.x-e.x,_=x.y-e.y,b=(w*c-_*l)*d,E=((w*l+_*c)*f-v*u)*d,T=Math.max(1,x.form?.length??1)*x.size*d,C=T*3+3;if(Math.abs(b)>i/2+C||Math.abs(E)>s/2+C)continue;let L=(x.selected?1e6:0)+T/(1+Math.abs(b)/i+Math.abs(E)/s),P={...x,px:b,py:E,worldY:v,lod:"far",extent:T,far:!0,rank:L};if(x.wreck){m.push(P);continue}g.push(P),x.form&&!x.symbol?.shadow&&(x.selected||T*2.8>=a.midPx)&&y.push(P)}y.sort((x,v)=>v.rank-x.rank);let p=0,M=0;for(let x of y){if(p>=a.detail&&M>=a.medium)break;let v=x.form.kind==="city";if(p<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!v||a.shadow===2))x.lod="near",p++;else if(M<a.medium&&(!v||a.shadow>0))x.lod="medium",M++;else continue;x.far=!1}let S=0;if(m.length){let x=new Set;m.sort((v,w)=>w.rank-v.rank);for(let v of m){let w=Math.floor(v.px/10)+":"+Math.floor(v.py/10);!v.selected&&(S>=a.wrecks||x.has(w))||(x.add(w),g.push(v),S++)}}return{visible:g,detailed:p,medium:M,wrecks:S,culled:n.length-g.length}}function Zd(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,h)=>l[Math.round(h*(i-1)/(r||1))])})}function Jd(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let h=n.keys().next().value;for(let u of n.get(h))u.dispose();n.delete(h)}return c}return{get:s,clear:i,get hits(){return e}}}var zl=Pl+1;function jd(n){let t=new Float32Array(4*zl),e=new Float32Array(4*zl);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=Dl(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=_i(o.weather),h=o.bearing*Math.PI/180,u=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,u],a*4),e.set([l,c,Math.sin(h),-Math.cos(h)],a*4)})}}var kh=`
uniform int zoneCount;
uniform vec4 zoneArea[${zl}],zoneSea[${zl}];
vec4 conditionsAt(vec2 q,out float kind,out float weight){
 // Only soften the optical boundary inside the winning disk. Never
 // extrapolate a weather effect outside its simulation radius.
 weight=1.;
 vec4 fair=vec4(0.,.13,.9063078,.4226183);
 for(int i=zoneCount-1;i>=0;--i){
  vec4 zone=zoneArea[i];
  vec2 d=q-zone.xy;
  if(zone.z>=0.&&dot(d,d)>zone.z)continue;
  vec4 flow=zoneSea[i];
  kind=zone.w;
  if(zone.z>0.){
   weight=1.-smoothstep(.47*zone.z,zone.z,dot(d,d));
   vec2 background=zoneArea[0].z<0.?zoneSea[0].xy:fair.xy;
   flow.xy=mix(background,flow.xy,weight);
  }
  if(kind==1.)flow.zw=dot(d,d)>.00001?normalize(vec2(-d.y,d.x)):vec2(0.,1.);
  return flow;
 }
 kind=0.;
 return fair;
}`;var Yy=0;function Kd(n,t,e,i,s){let r=t.uniforms,o=jd(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new Pt},r.night={value:0};let a=new fi(js(),128,128,Ui);a.wrapS=a.wrapT=Ei,a.minFilter=wn,a.magFilter=ke,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let q of["high","haze","lightTint","sea"])r[q]={value:new Ot};r.solar={value:new V},r.cover={value:0},r.range={value:1},r.focus={value:new V};let l=new Re(new Wn(2,2),new Oe({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
  void main(){
   vec3 d=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
   if(isOrthographic){
    // The chart has parallel world rays. Use the horizontal camera axes
    // to turn the sky with it. The simulated skyline stays above the chart.
    vec2 right=vec2(viewMatrix[0][0],viewMatrix[2][0]);
    vec2 forward=vec2(right.y,-right.x);
    vec2 horizontal=forward+right*position.x*1.85;
    ray=vec3(horizontal.x,(position.y-.5)*.64,horizontal.y);
   }else ray=(vec4(d,0.)*viewMatrix).xyz;
   gl_Position=vec4(position.xy,1.,1.);
  }`,fragmentShader:`varying vec3 ray;
  uniform vec3 high,haze,lightTint,solar;
  uniform float clock,cover,glare,flash,night,stormLight;uniform vec2 skyFlow;
  uniform sampler2D windField;
  float cloudAt(vec2 p){return texture2D(windField,p/128.).r;}
  void main(){
   vec3 r=normalize(ray);
   vec3 key=lightTint*(1.-.85*night);
   float h=max(0.,r.y),d=length(r-solar);
   if(glare<.5 || r.y<-.04){
    // No textured cloud pass for the performance preset or below the skyline.
    vec3 low=mix(haze,high,1.-exp(-h*6.4));
    low+=key*(1.-cover)*(.49*exp(-3.85*d)+1.9*(1.-smoothstep(.023,.026,d)));
    gl_FragColor=vec4(low+vec3(.21,.29,.43)*stormLight,1.);
    #include <colorspace_fragment>
    return;
   }
   vec2 q=r.xz/(h+.115)*1.47-skyFlow*clock;
   float bank=cloudAt(q);
   float grain=cloudAt(q*2.69+bank);
   float density=.62*bank+.38*grain;
   float gauze=cloudAt(q*6.13+grain*.7);
   float wisps=cloudAt(q*15.+gauze*1.28);
   density=.68*density+.21*gauze+.11*wisps;
   float cloud=smoothstep(.34-cover*.34,.71-cover*.21,density)*smoothstep(.0,.135,h);
   vec3 c=mix(haze,high,1.-exp(-h*6.4));
   vec3 veil=high*.68+haze*(.12+.19*grain);
   c=mix(c,veil,cloud*.93);
   // Blue-grey shore haze, underlit clouds and a soft-edged solar disc.
   float skyline=smoothstep(-.04,.0,r.y);
   float sunBand=skyline*exp(-abs(r.y-solar.y)*33.-d*3.);
   float rim=cloud*(1.-cloud)*2.;
   c+=key*(1.-cover)*(
     (.49+rim-cloud*.36)*exp(-3.85*d)+.13*sunBand+
     (1.-cloud)*(.56*skyline*exp(-21.*d)+1.9*(1.-smoothstep(.023,.026,d))));
   gl_FragColor=vec4(c+vec3(.28,.37,.56)*stormLight*(.43+cloud),1.);
   #include <colorspace_fragment>
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new gr;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let h=document.createElement("div");h.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(h);let u=h.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),f=document.createElement("canvas");f.width=f.height=96;let d=f.getContext("2d"),g=d.createImageData(96,96);for(let q=0;q<g.data.length;q+=4){let z=(Math.sin(q*91.13)*43133.46%1+1)*127;g.data.set([z,z,z,255],q)}d.putImageData(g,0,0);let y=document.createElement("div");y.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+f.toDataURL()+")",c.append(y),s.append(c);let m=y.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),M=!0,S=new Ot(6648966),x=s.querySelector("canvas"),v="ama-rx-"+ ++Yy,w="http://www.w3.org/2000/svg",_=document.createElementNS(w,"svg");_.setAttribute("width","0"),_.setAttribute("height","0"),_.style.cssText="position:absolute;pointer-events:none",_.setAttribute("aria-hidden","true"),s.append(_);function b(q,z,K){let et=document.createElementNS(w,z);for(let[pt,Z]of Object.entries(K))et.setAttribute(pt,Z);return q.append(et),et}let E=b(_,"filter",{id:v,x:0,y:0,width:1,height:1}),T=b(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),C=b(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});b(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),b(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let L=b(E,"feOffset",{in:"signal",result:"lag"});b(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),b(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),b(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let P=0,A=0,R=0,U="";function D(){if(!x||!M||!R||U==="low"||document.hidden){P=0;return}let q=++A;C.setAttribute("y",18+q*31%62+"%"),T.setAttribute("dx",R*(U==="high"?7:4)*(q%2?1:-1)),L.setAttribute("dx",R*(U==="high"?1.8:1)),x.style.filter="url(#"+v+")",P=setTimeout(()=>{x.style.filter="",P=setTimeout(D,3800+q*1571%4200)},U==="high"?112:78)}function G(q,z,K){let et=Math.min(1,Math.max(0,Number(q)||0)),pt=!!(et&&z&&!document.hidden);if(!(U===K&&R===et&&M===pt&&(!pt||U==="low"||P))){if(U=K,R=et,c.hidden=!R,c.style.opacity=String(R),M!==pt){M=pt;for(let Z of[m,p,u])pt?Z.play():(Z.pause(),Z.currentTime=0)}m.playbackRate=U==="low"?.35:U==="high"?1.2:.85,pt&&U!=="low"?P||(P=setTimeout(D,2600)):P&&(clearTimeout(P),P=0,x&&(x.style.filter=""))}}let F=new Ot(12168663),k=new Ot(6837355);function B(q,z,K,et=!0,pt=!0,Z="standard"){G(et,pt,Z),o(q);let tt=Cd(q,z),{palette:Q,cover:nt,fog:ot,storm:mt,snow:Y,night:st,dusk:ft,wind:$,bearing:dt}=tt,ht=dt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((it,ut)=>r[it].value.set(Q[ut])),S.set(8556701).multiplyScalar(1-.89*st-.26*ft),r.haze.value.lerp(S,nt*.86),r.high.value.lerp(S,nt*.55),r.solar.value.fromArray(tt.solar),r.cover.value=nt,r.night.value=st,r.skyFlow.value.set(Math.sin(ht),-Math.cos(ht)).multiplyScalar(.008+$*.087),r.focus.value.set(z.x,0,z.y),r.range.value=Math.max(K,1),n.fog.color.copy(r.haze.value),n.fog.density=(ot?1.32:.25+nt*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(F,ft),i.groundColor.set(6452611).lerp(k,ft),tt.key=e.intensity=Q[4]*(1-nt*.78),tt.fill=i.intensity=Q[4]*(Y?1.29:mt?.67:1.01),tt.motion=pt,tt}function H(q,z){r.flash.value=q.motion?ki(z):0,r.stormLight.value=q.flash=q.weather==="thunderstorm"?r.flash.value:0,e.intensity=q.key+.81*q.flash,i.intensity=q.fill+1.02*q.flash,r.clock.value=z*.8}return{set:B,tick:H,dispose(){clearTimeout(P),_.remove(),x&&(x.style.filter=""),m.cancel(),p.cancel(),u.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function $d(n,t,e){let i=n[0]?.length??0,s=n.length*i,r=s<=65535?Uint16Array:Uint32Array;function o(c){let h=new Uint32Array(s),u=[],f=[],d=[];function g(y){if(!h[y]){let m=n[Math.floor(y/i)][y%i];u.push(m.x,c?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),c&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),f.push(e.r,e.g,e.b)),h[y]=u.length/3}d.push(h[y]-1)}return{vertex:g,finish:()=>({position:new Float32Array(u),colors:new Float32Array(f),indices:new r(d)})}}let a=o(!0),l=o(!1);for(let c=1;c<n.length;c++)for(let h=1;h<i;h++){let u=c*i+h,f=u-i-1,d=n[c-1][h-1].z<=0&&n[c][h].z<=0,g=d&&n[c-1][h].z<=0?l:a,y=d&&n[c][h-1].z<=0?l:a;g.vertex(f),g.vertex(u),g.vertex(f+1),y.vertex(f),y.vertex(u-1),y.vertex(u)}return[a.finish(),l.finish()]}var Qd={type:"change"},Vh={type:"start"},ep={type:"end"},Vl=new Ki,tp=new vn,Zy=Math.cos(70*xi.DEG2RAD),He=new V,mn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6,Gl=class extends Gr{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new $e,this._lastTargetPosition=new V,this._quat=new $e().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new V,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new V,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jy.bind(this),this._onPointerDown=Jy.bind(this),this._onPointerUp=Ky.bind(this),this._onContextMenu=sv.bind(this),this._onMouseWheel=tv.bind(this),this._onKeyDown=ev.bind(this),this._onTouchStart=nv.bind(this),this._onTouchMove=iv.bind(this),this._onMouseDown=$y.bind(this),this._onMouseMove=Qy.bind(this),this._interceptControlDown=rv.bind(this),this._interceptControlUp=ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qd),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=He.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vl.origin.copy(this.object.position),Vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vl.direction))<Zy?this.object.lookAt(this.target):(tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vl.intersectPlane(tp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent(Qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Jy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function jy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ky(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ep),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $y(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case Li.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case Li.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Vh)}function Qy(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function tv(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ep))}function ev(n){this.enabled!==!1&&this._handleKeyDown(n)}function nv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1){this.state=ye.NONE;break}this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1){this.state=ye.NONE;break}this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Vh)}function iv(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function sv(n){this.enabled!==!1&&n.preventDefault()}function rv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ov(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var np=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function ip(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+np(t)}function sp(n,t={}){let e=ip(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function Hl(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=ip(n,t),a=r?.22:.09,l=2370362,c=4739172,h=7107715,u=10066845,f=13882052,d=8939605,g=12015424,y=13208387,m=4553360,p=16761992,M=[],S=[],x=new Ot;function v(A,R,U,D,G=1){M.push(...A,...R,...U),x.set(D),i?D===p&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*G);for(let F=0;F<3;F++)S.push(x.r,x.g,x.b)}function w(A,R,U,D,G,F){v(A,R,U,G,F),v(A,U,D,G,F)}function _(A,R,U,D,G){return[[A-U/2,G,R-D/2],[A-U/2,G,R+D/2],[A+U/2,G,R+D/2],[A+U/2,G,R-D/2]]}function b(A,R,U,D,G,F){w(..._(A,R,U,D,G),F)}function E(A,R,U){for(let D=2;D<R.length;D++)v(R[0],R[D-1],R[D],U);if(!s){for(let D=0;D<R.length;D++){let G=(D+1)%R.length;w(A[D],A[G],R[G],R[D],U,D%2?.44:.7)}if(i)for(let D=2;D<A.length;D++)v(A[0],A[D],A[D-1],U)}}function T(A,R,U,D,G,F,k=a,B=1){if(s&&k>=a)return b(A,R,U*B,D*B,a+.02+(k+G)*.025,F);E(_(A,R,U,D,k),_(A,R,U*B,D*B,k+G),F)}function C(A,R,U,D,G=a,F=i?10:6){let k=B=>Array.from({length:F},(H,q)=>{let z=q*2*Math.PI/F;return[A+Math.sin(z)*U,B,R+Math.cos(z)*U]});if(E(k(G),k(G+D),u),i){E(k(G+D),k(G+D+.045),g);let B=k(G+D+.045);for(let H=0;H<F;H++)v(B[H],B[(H+1)%F],[A,G+D+U*.46,R],f)}}function L(A,R,U,D,G,F){if(T(A,R,U,D,G,u),s)return;let[k,B,H,q]=_(A,R,U*1.06,D*1.04,a+G),z=[A,a+G+U*.31,k[2]],K=[A,a+G+U*.31,B[2]];w(k,B,K,z,F,.67),w(z,K,H,q,F),v(k,z,q,u),v(B,H,K,u),i&&(T(A,R-D/2,U*.38,.025,G*.73,l),T(A+U/2,R,.025,D*.67,.06,p,a+G*.51))}if(r&&T(0,0,3.6,3.6,.135,u,0),T(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let A of[-1.68,1.68])for(let R of[-1.68,1.68])r?T(A,R,.22,.22,.15,h,.135):b(A,R,.17,.08,a+.01,y);if(n==="city")if(o==="town"){for(let A of[-.9,0,.9])for(let R of[-.69,.69])s&&R>0&&A===0||L(A,R,.61,.82,A===0?.53:.33,R<0==(A===0)?d:g);i&&T(.18,.89,.11,.15,.29,h,a+.58)}else if(o==="metro"){let A=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let R=0;R<9;R++){if(s&&R%2)continue;let U=(R%3-1)*.87,D=(Math.floor(R/3)-1)*.87,G=A[R];if(T(U,D,.64,.67,G,R%3?h:u),i){for(let F=.22;F<G-.08;F+=.28)T(U,D,.654,.684,.073,F>.62?m:l,a+F);T(U,D,.39,.4,.1,u,a+G)}}}else{for(let A of[-1,1])if(T(A*1,0,.28,2,.51,h),T(A*.63,-1,.74,.28,.51,h),!s)for(let R of[-1,1])T(A*1,R,.56,.56,.86,u,a,.85),i&&(T(A*1,R,.59,.59,.13,h,a+.86),T(A*1,R,.37,.37,.07,l,a+.99));if(T(0,1,1.9,.28,.51,h),T(0,0,.88,.85,1.15,u),i){T(0,-1,.64,.34,.12,u,a+.42),T(0,0,.98,.95,.14,h,a+1.15);for(let A of[-1,1])for(let R of[-.38,.38])T(A*.39,R,.19,.19,.15,u,a+1.29)}}else if(n==="port")if(b(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let A of[-.79,.79])L(A,.69,.72,1.01,.47,d),T(A,-.58,.32,1.3,.13,u);s||T(0,-.71,.55,1.54,.14,h),T(0,.35,.55,.62,1.07,u),i&&(T(0,.35,.57,.63,.13,p,a+.82),T(0,.35,.73,.78,.4,m,a+1.07,.19))}else if(o==="supply"){for(let A of[-.7,.7])T(A,-.72,.48,1.58,.13,h),s?T(A,.61,.83,.85,.7,f):(C(A,.64,.44,.71),T(A,-.66,.09,1.51,.12,y,a+.13),i&&T(A,-1.34,.25,.14,.26,y,a+.13));if(s)T(0,0,.41,.48,.91,u);else for(let A of[.29,.99])C(0,A,.21,.42)}else{for(let A of[-.83,.83])T(A,-.61,.55,1.37,.12,h),T(A,-.23,.22,.23,.99,y,a+.12),s||(T(A,-.51,.16,1.61,.13,y,a+1.11),i&&(T(A,.18,.33,.35,.22,l,a+1.12),T(A,-1.16,.03,.03,.49,l,a+.62),T(A,-1.16,.1,.12,.08,y,a+.56)));if(s)T(0,.69,2.2,.8,.4,u);else for(let A=0;A<3;A++)for(let R=0;R<2;R++){let U=(A-1)*.8,D=.43+R*.47;T(U,D,.71,.39,.29,[m,g,y][(A+R)%3]),i&&A!==R&&T(U,D,.71,.39,.28,[y,h,m][A],a+.29)}}else if(o==="airship"){if(s)T(0,.33,1.64,1.91,1.19,u);else{let A=i?10:4,R=(U,D=0)=>[[-.84-D,a,U],...Array.from({length:A+1},(G,F)=>{let k=F*Math.PI/A;return[-(.84+D)*Math.cos(k),a+.48+(.71+D)*Math.sin(k),U]}),[.84+D,a,U]];if(E(R(1.27),R(-.65),h),i){for(let U of[-.62,0,.62,1.22]){let D=R(U,.012),G=R(U+.042,.012);for(let F=0;F<=A+1;F++)w(D[F],G[F],G[F+1],D[F+1],u)}T(0,-.657,1.22,.04,.72,l),T(0,-.68,.037,.035,.72,u)}}T(0,-1.18,.32,.32,1.32,u,a,.32),T(0,-1.18,.34,.32,.12,y,a+1.32)}else{if(o==="anchorage"){b(0,-.52,1.72,1.95,a+.009,m);for(let A of[-.44,.44])if(T(A,-.31,.29,2.21,.105,u),i){T(A,.79,.49,.33,.13,d);for(let R of[-1.24,-.88,-.52])b(A,R,.19,.05,a+.114,f)}if(!s)for(let A of[-.58,0,.58])T(A,-1.45,.12,.12,.18,g)}else{let A=np(t);for(let R=0;R<A;R++){let U=(R-(A-1)/2)*.56;if(T(U,0,.445,3.11,.04,i?l:u),i){for(let D=-3;D<=3;D++)b(U,D*.35,.042,.17,a+.05,f);for(let D of[-1.34,1.34])for(let G of[-.1,0,.1])b(U+G,D,.056,.21,a+.05,f)}}}if(T(-1.12,-.83,.27,.28,.67,u,a,.7),T(-1.12,-.83,.42,.41,.15,i?p:f,a+.67),i){T(-1.12,-.83,.46,.46,.06,h,a+.82);for(let A of[.05,.83])L(-1.1,A,.37,.64,.26,h)}}if(i){let A=0;for(let R of["repair","supply","control"])for(let U=0;U<Math.min(6,t[R]);U++,A++){let D=A%2?1.485:-1.485,G=1.32-Math.floor(A/2)*.33;R==="supply"?C(D,G,.124,.29,a,6):T(D,G,.245,.265,R==="repair"?.29:.56,R==="repair"?d:u,a,.83)}for(let R=0;R<Math.min(5,t.deck);R++){let U=n==="airport"?1.13:(R-2)*.44,D=n==="airport"?-1.16+R*.55:1.45;T(U,D,.056,.35,.04,f),T(U,D-.044,.335,.074,.03,u,a+.04),T(U,D+.127,.14,.043,.04,h,a+.04)}}let P=new ue;return P.setAttribute("position",new ee(M,3)),P.setAttribute("color",new ee(S,3)),i&&P.computeVertexNormals(),P}function Gh(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function Hh(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function rp(n,t={}){if(["port","airport","city"].includes(n))return Hl(n,t);let e=t?.plan??Gh(n,t)??Hh(n,t);if(e&&!n.startsWith("star")){let _=wl(e);if(_)return t?.plan||_.deleteAttribute("paintRole"),_}let i=[],s=[],r=new Ot,o=new V,a=new $e,l=2237750,c=5462119,h=9736596,u=9139044,f=16760692,d=1646122;function g(_,b,E,T){i.push(..._,...b,...E),r.set(T),T===f&&r.multiplyScalar(3.5);for(let C=0;C<3;C++)s.push(r.r,r.g,r.b)}function y(_,b,E,T,C){g(_,b,E,C),g(_,E,T,C)}function m(_,b){let E=_[0].length;for(let T=1;T<_.length;T++)for(let C=0;C<E;C++){let L=(C+1)%E;y(_[T-1][C],_[T-1][L],_[T][L],_[T][C],typeof b=="function"?b(C,T):b)}for(let T of[_[0],_.at(-1)])for(let C=2;C<E;C++)g(T[0],T[C-1],T[C],typeof b=="function"?b(0,0):b)}function p(_,b,E,T,C,L,P=c,A=1){m([0,1].map(R=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,D])=>[_+U*T*.5*(R?A:1),b+R*C,E+D*L*.5*(R?A:1)])),P)}function M(_,b,E,T=l,C=4){o.set(...b).sub(new V(..._)).normalize(),a.setFromUnitVectors(new V(0,1,0),o),m([_,b].map(L=>Array.from({length:C},(P,A)=>{let R=(A+.5)*Math.PI*2/C;return new V(Math.cos(R)*E,0,Math.sin(R)*E).applyQuaternion(a).add(new V(...L)).toArray()})),T)}function S(_,b,E,T,C,L,P){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([A,R])=>Array.from({length:10},(U,D)=>{let G=D*Math.PI/5;return[_+T*R*Math.cos(G),b+C*R*Math.sin(G),E+A*L]})),P)}function x(_,b,E,T){p(_,b,E,.18*T,.13*T,1.4*T,c),p(_,b+.06,E-.14*T,1.4*T,.055*T,.28*T,h),p(_,b+.09*T,E+.55*T,.64*T,.06*T,.14*T,c)}function v(_,b,E,T,C,L,P=0){L===1&&b>.24&&p(_,.23,E,.38,b-.23,.16,l),p(_,b,E,.45*L,.095*L,.18*L,l),p(_,b+.086*L,E,.44*L,.187*L,.19*L,c,.79),p(_,b+.27*L,E,.33*L,.016*L,.14*L,h);for(let A=0;A<C;A++){let R=(A-(C-1)/2)*.085*L;M([_+(P?0:R),b+.176*L,E+(P?R*.47:0)],[_+(P?P*.48*L:R),b+.31*L,E+(P?R*.47:.405*L*T)],.028*L,d)}}if(n==="skyship"){S(0,.62,0,.74,.73,1.4,_=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][_]);for(let _ of[-1,1])g([0,.62,.83],[0,.62+_*1.04,1.36],[0,.62,1.29],c),g([0,.62,.83],[_*1.06,.62,1.36],[0,.62,1.29],h),S(_*.65,.18,.45,.134,.114,.35,c),M([_*.65,.18,.77],[_*.65,.18,.86],.18,l,6);for(let _ of[-.43,.43])for(let b of[-1,1])M([b*.17,-.2,_],[b*.49,.17,_],.023,h);for(let _ of[-.36,.36])for(let b=0;b<10;b++){let E=T=>[.745*Math.cos(T*Math.PI/5),.62+.736*Math.sin(T*Math.PI/5),_];M(E(b),E(b+1),.013,c)}p(0,-.29,0,.43,.28,1.32,c,.78),p(0,-.18,0,.45,.04,1.22,f);for(let[_,b]of[[t.fore,-1],[t.aft,1]])_?.forEach((E,T)=>v(0,-.42,b*(.26+T*.17),b,E,.48))}else if(["wing","rotor"].includes(n)){let _=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;S(0,0,0,.195,.19,1.36,c),S(0,.16,-.48,.123,.096,.38,l);for(let E of[-1,1])y([0,0,-.58],[_*E,.095,-.2],[_*E,.1,.07],[0,0,.13],h),y([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(S(E*.45,-.44,-.14,.083,.105,.83,c),M([E*.45,-.4,0],[E*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&S(0,-.19,0,.21,.14,1.28,l);let b=t.engines||1;for(let E=0;E<b;E++){let T=(E-(b-1)/2)*_*1.54/Math.max(b,2),C=T===0?-1.12:-.41;M([T,0,C-.24],[T,0,C+.22],.146,c,7),M([T,0,C-.26],[T,0,C-.23],.136,d,7)}if(n==="rotor"){M([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])M([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,d)}t.stores?.forEach((E,T)=>{let C=t.stores.length===1?0:(T%2?1:-1)*(.43+.26*Math.floor(T/2));M([C,0,-.1],[C,-.31,-.1],.035),S(C,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?h:l)})}else if(["armor","column","battery"].includes(n)){let _=t.type??"infantry";for(let b=0;b<(t.rank??3);b++){let E=[0,-.78,.78][b],T=[-.65,.23,.23][b];if(["infantry","mountain","assault","sof","cavalry"].includes(_))for(let C=-1;C<=1;C++)p(E+C*.198,0,T,.115,.32,.12,l,.7),p(E+C*.198,.33,T,.098,.1,.097,h);else{let C=_==="heavy";p(E,0,T,C?.79:.58,C?.4:.286,.96,c,.83);for(let L of[-1,1])p(E+L*.27,0,T,.14,.16,1,d);if(["ssm","sam"].includes(_))for(let L=-1;L<=1;L++)M([E+L*.17,.34,T+.31],[E+L*.17,1,T-.53],.078,h);else if(_==="signal")M([E,.26,T],[E,1.38,T],.025);else if(_==="medic"){p(E,.27,T,.49,.25,.72,h);for(let L of[0,1])p(E,.53,T,L?.37:.1,.02,L?.1:.37,12203311)}else["motor","transport"].includes(_)?p(E,.28,T+.11,.53,.31,.63,u,.79):(_==="spg"&&p(E,.28,T+.1,.52,.21,.56,l,.8),v(E,_==="spg"?.47:C?.4:.28,T,-1,1,C?1.26:1))}}if(t.rank!==0){for(let b=0;b<t.rear;b++)M([-.5+.49*b,.14,1.18],[-.5+.49*b,.61,.62],.105,c);for(let b=0;b<t.aid;b++)p(1.23,.01,-.75+b*.54,.35,.34,.43,u,.46);for(let b=0;b<t.front;b++)p(-.6+b*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&M([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let _=Number(n.slice(4));for(let b=0;b<2;b++){let E=T=>{let C=T*Math.PI/_+b*Math.PI/_,L=(T%2?.76:1.66)*(1-b*.21);return[L*Math.sin(C),.65+b*.45+L*.31*Math.sin(C+b*3),-L*Math.cos(C)]};for(let T=0;T<2*_;T++)M(E(T),E(T+1),.052,b?f:h)}for(let b=0;b<_;b++)p(1.94*Math.sin(b*6.28/_),.75+.43*Math.sin(b),1.94*Math.cos(b*6.28/_),.11,.21,.11,h,.12)}else{let _=n==="carrier"||t.runway>0,b=_?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(E.map(([P,A,R])=>[[-A*b,R,P],[A*b,R,P],[A*b*.86,-.055,P],[-A*b*.86,-.055,P]]),P=>P===0?u:l),_?p(0,.26,0,1.63,.058,2.75,u):p(0,.23,0,b*1.46,.108,1.21,c);let T=_?.63:0,C=n==="armored"?4:2;for(let P=0;P<C;P++)p(T,.334+P*.125,-.24,.33-P*.037,.13,.21,c,.82),p(T,.447+P*.125,-.24,.39-P*.04,.023,.22,h);let L=.35+C*.125;M([T,.32,.53],[T,.91,.53],.016,l),M([T,L+.27,-.24],[T,.9,.53],.007,d),M([T-.21,.83,.53],[T+.21,.83,.53],.012,l);for(let P of[-1,1])M([P*b*.65,.25,-.49],[T,L+.05,-.24],.009,c);p(T,L,-.24,.32,.033,.14,f),M([T,L,-.24],[T,L+.375,-.24],.021);for(let P=0;P<(t.bridge||1);P++)p(T,L+.093+P*.078,-.24,.34-P*.04,.015,.018,d);for(let P=0;P<(n==="armored"?2:1);P++){let A=.078+P*.219;M([T,.31,A],[T,.731,A+.04],.086,c,8),M([T,.704,A+.04],[T,.77,A+.04],.093,d,8)}for(let[P,A]of[["fore",-1],["aft",1]])(t[P]??[]).forEach((R,U)=>v(0,.24+U*.105,A*(1.04-U*.245),A,R,1));t.mid?.forEach((P,A)=>v(-b*.61,.35,-.43+A*.31,-1,P,.51)),t.mid2?.forEach((P,A)=>v(b*.61,.35,-.26+A*.31,1,P,.51)),t.beam?.forEach((P,A)=>v((A%2?1:-1)*b,.23,-.51+Math.floor(A/2)*.32,0,P,.54,A%2?1:-1)),t.tail?.forEach((P,A)=>v((A-1)*.16,.26,1.23,1,P,.37));for(let P=0;P<t.catapult;P++)M([0,.29,1.08],[P?-.63:.63,.4,1.34],.048,h);for(let P=0;P<Math.min(t.deck,_?6:2);P++)x(P%2?-.29:.24,.41,_?-.97+Math.floor(P/2)*.74:1.19,.22);for(let P of[-1,1])for(let A=1;A<E.length;A++){let[R,U,D]=E[A-1],[G,F,k]=E[A];M([b*U*P,D,R],[b*F*P,k,G],.009,h),M([.9*b*U*P,.02,R],[.9*b*F*P,.02,G],.012,h)}for(let P of[-1,1])for(let A=-3;A<=3;A++)p(b*P,.145,A*.185,.017,.02,.021,A%3?d:f)}let w=new ue;return w.setAttribute("position",new ee(i,3)),w.setAttribute("color",new ee(s,3)),w.computeVertexNormals(),w}function op(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.stealth?t.wing?"stealth-flying-wing":n==="rotor"?"stealth-rotor":"stealth-wing":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function ap(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(h,u,f,d){i.push(...h,...u,...f);for(let g=0;g<3;g++)s.push(d,d,d)}function o(h,u,f,d=.8,g=.6){let y=h.length,m=h.reduce(([x,v],[w,_])=>[x+w/y,v+_/y],[0,0]),p=h.map(([x,v])=>[x,u,v]),M=h.map(([x,v])=>[m[0]+(x-m[0])*d,u+f,m[1]+(v-m[1])*d]),S=[m[0],u+f+.022,m[1]];for(let x=0;x<y;x++){let v=(x+1)%y,w=g*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([m[0],u,m[1]],p[x],p[v],.07),r(p[x],p[v],M[x],w),r(M[x],p[v],M[v],w)),r(M[x],M[v],S,g*(t?1:x%2?.48:.68)),!t&&f>.12){let _=[M[x][0],M[x][1]-.022,M[x][2]],b=[M[v][0],M[v][1]-.022,M[v][2]];r(_,b,M[x],.98),r(M[x],b,M[v],.98)}}}let a=(h,u,f,d,g,y,m=.62)=>o([[h-f,u-d],[h+f,u-d],[h+f,u+d],[h-f,u+d]],g,y,.82,m),l=(h,u,f=!1)=>Array.from({length:h},(d,g)=>{let y=g*2*Math.PI/h,m=f&&g%2?u*.46:u;return[Math.sin(y)*m,-Math.cos(y)*m]});if(n==="ballistic"){let h=l(t?3:8,t?.33:.23);for(let u=0;u<h.length;u++){let f=h[u],d=h[(u+1)%h.length],g=u%2?.58:.88;r([0,0,-1.8],[...f,-1.1],[...d,-1.1],1),r([...f,-1.1],[...d,-1.1],[...d,1.8],g),r([...f,-1.1],[...d,1.8],[...f,1.8],g),u>=2&&r([...h[0],1.8],[...h[u-1],1.8],[...f,1.8],.16)}for(let[u,f]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[u*.6,f*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let h=n==="subdeck",u=h?.36:.26,f=e?.89:.75,d=[[0,-1.4],[u*f,-1.28],[u,-.89],[u,.52],[0,1.4],[-u,.52],[-u,-.89],[-u*f,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let g of[-1,1])r([0,0,-1.17],[g*.55,.02,-.95],[0,0,-.85],.81);h&&a(0,0,.66,1.35,.13,.07,.75),(!h||!t)&&a(h?.43:0,0,e?.15:.125,e?.32:.26,h?.2:.13,.27,.98),t||a(h?.43:0,-.09,.023,.026,h?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let h of[-1,1]){let u=h*.54;if(t)r([u-.17,.26,-1.06],[u+.17,.26,-1.06],[u+.17,.26,1.06],.45),r([u-.17,.26,-1.06],[u+.17,.26,1.06],[u-.17,.26,1.06],.45);else for(let f of[-.55,.55])a(u,f,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="stealth-flying-wing"){if(o([[0,-1.31],[2.53,.88],[2.53,1.08],[2.18,.77],[1.9,.92],[1.45,.59],[1.09,.86],[.57,.52],[0,.81],[-.57,.52],[-1.09,.86],[-1.45,.59],[-1.9,.92],[-2.18,.77],[-2.53,1.08],[-2.53,.88]],.01,.13,1,.87),!t)for(let h of[-1,1])a(h*.46,-.05,.12,.49,.12,.069,.77)}else if(n==="stealth-wing"||n==="stealth-rotor"){let h=n==="stealth-rotor",u=h?.94:1.33;o([[0,h?-1.2:-1.44],[.28,-.22],[0,h?1.53:1.23],[-.28,-.22]],-.065,.205,1,.86);for(let f of[-1,1])o([[f*.13,h?-.44:-.94],[f*u,h?.05:.4],[f*u,h?.24:.64],[f*.13,h?.13:.56]],0,.075,1,.81),r([f*.12,.08,.53],[f*.42,.47,1.15],[f*.14,.08,1.08],.64),h?r([0,.46,-.2],[f*1.54,.46,-.1],[0,.46,0],.97):r([0,.07,.55],[f*.67,.12,1.17],[0,.07,1.22],.86);t||a(0,-.47,.119,.29,.128,.12,.93)}else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let h of[-1,1])a(h*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let h=n==="forward-rotor",u=h?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let f of[-1,1])o([[f*.12,-.29],[f*u,-.98],[f*u,-.64],[f*.12,.67]],0,.068,1,.86),r([0,.07,.79],[f*.62,.12,1.17],[0,.07,1.3],.68),h?r([0,.35,-.14],[f*1.58,.35,-.18],[f*1.58,.35,-.09],.98):r([0,.05,-.93],[f*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let h of[-1,1])a(h*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let h of[-.5,0,.5])a(h,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let h=0;h<6;h++)a(h%3-1,h<3?-.6:.6,.37,.41,.16,.48+h*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let h=-1;h<=1;h++)a(h,1,.24,1,.16,.32,.93)}else{let h=n==="carrier",u=h?.94:n==="armored"?.85:n==="recon"?.5:.7,f=h?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let g=0;g<9;g++){let y=-1.4+g*.31,m=d*(u+.08)*Math.min(1,(y+1.57)*1.9);r([m,0,y],[m*1.15,.003,y+.28],[m*.8,0,y+.23],.034),r([m,.007,y],[m*1.09,.007,y+.16],[m,.007,y+.198],.66+.46*Math.sin(g*7))}if(o([[-f,-1.4],[f,-1.4],[u,-.68],[u,1.09],[u*.66,1.4],[-u*.66,1.4],[-u,1.09],[-u,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=h?.63:0,g=h?.18:u*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([y,m])=>[d+y*g,m]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,m])=>[d+y*g*.47,m*.15]),.73,n==="recon"?.5:.32,.36,.81),h&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let y of[-.74,.86])a(0,y,.25,.19,.32,.115,.88)}else if(!t){if(h&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(h?.62:0,.12,h?.14:u*.56,.42,.31,.35,.78),a(h?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new ue;return c.setAttribute("position",new ee(i,3)),c.setAttribute("color",new ee(s,3)),c}function av(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new Pt(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new $i(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function lp(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Nr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of av(o.d))if(a.closed&&o.fill==="currentColor")e.push(new Qi(a));else for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],u=new Pt(c.y-h.y,h.x-c.x).normalize().multiplyScalar(.85);e.push(new Qi([c.clone().add(u),h.clone().add(u),h.clone().sub(u),c.clone().sub(u)]))}let i=new Ir(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new V),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function lv(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:h,itemSize:u})=>({data:h instanceof Float32Array?new Uint32Array(h.buffer,h.byteOffset,h.length):h,itemSize:u})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(h,u){for(let{data:f,itemSize:d}of o)for(let g=0;g<d;g++)if(f[h*d+g]!==f[u*d+g])return!1;return!0}for(let h=0,u=0;h<e;h++,u+=3){let f=Math.imul(a[u],73856093)^Math.imul(a[u+1],19349663)^Math.imul(a[u+2],83492791),d=r.get(f)??-1,g=d;for(;g>=0&&!c(h,i[g]);)g=l[g];g<0&&(g=i.length,l[g]=d,r.set(f,g),i.push(h)),s.push(g)}if(i.length===e)return n;for(let[h,u]of Object.entries(n.attributes)){let{array:f,itemSize:d}=u,g=new f.constructor(i.length*d);for(let y=0,m=0;y<i.length;y++)for(let p=0;p<d;p++)g[m++]=f[i[y]*d+p];n.setAttribute(h,new Fe(g,d,u.normalized))}return n.setIndex(s),n}var cv={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},Xh=new V;function Wh(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(Xh.setScalar(i)).setPosition(t)}function qh(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function Wl(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),qh(i,t);return}}function cp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),qh(n.instanceColor,t))}function Xl(n,t){let e=new Map,i=new oe,s=new oe,r=new Mn({transparent:!0,depthTest:!1,side:Ee});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new es({vertexColors:!0,flatShading:!0,side:Ee}),h=c.clone();h.transparent=!0,h.forceSinglePass=!0;let u={value:new V},f=Sh(u),d=Sh(u,!0),g=new Ot("#ff635c"),y=new Ot(16777215),m,p=.21,M=.26,S=new Mn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Ee});S.forceSinglePass=!0;let x=[],v=[],w=[],_,b,E;function T(A,R,U,D,G=6){let F=e.get(A);if(F&&e.delete(A),!F||F.instanceMatrix.count<R){let k=F?.geometry??lv(U());F&&(n.remove(F),F.dispose());let B=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,R))));(D===f||D===d)&&k.setAttribute("amaCover",new Gn(new Float32Array(B),1).setUsage(In)),F=new di(k,D,B),F.instanceMatrix.setUsage(In),F.frustumCulled=!1,F.renderOrder=G,n.add(F)}return F.visible=!0,F.count=R,e.set(A,F),v.push(F),F}let C,L;function P(A,R=0,U=null){U!==C&&(C=U,L=U?new WeakMap:null),E=R;for(let G of v)G.visible=!1;v.length=0,x.length=A.length;let D=new Map;for(let[G,F]of A.entries()){let k=F.status==="sunk"&&F.beforeStatus!=="sunk",B=F.symbol?.shadow||["classified","shadow"].includes(F.observationLevel),H=B?null:F.form,q=B?{shadow:!0}:F.symbol,z=F.lod??(F.far?"far":"near");if(H&&!H.layout?.plan){let ot=Hh(H.kind,H.layout)??(z==="near"?Gh(H.kind,H.layout,1+2*(H.length-1)):null);ot&&(H={...H,layout:{...H.layout,plan:ot}})}let K=H?.layout?.plan,et=z==="near"?H?.kind:op(H?.kind,K),pt=z!=="near"&&sp(et,H?.layout),Z;if(et&&z!=="near")Z=z+":"+Number(k)+":"+(pt||et);else{let ot=z==="near"?K??H?.layout:null,mt=ot??q,Y=L?.get(mt);Y&&Y.shape===et&&Y.fade===k&&Y.lod===z?Z=Y.key:(Z=JSON.stringify([et??q,k,z,ot]),L&&mt&&typeof mt=="object"&&!B&&L.set(mt,{key:Z,shape:et,fade:k,lod:z}))}let tt=D.get(Z);tt||(tt={symbol:q,count:0,fade:k,form:H,lod:z,shape:et,facility:pt},D.set(Z,tt)),tt.count++;let Q=x[G]??={tint:new Ot},nt=Q.tint.set(F.color??(F.side==="ally"?6864383:F.side==="enemy"?16751461:F.side==="neutral"?16769876:12041679));B?nt.set(12041679):K&&z==="near"?nt.set(pd(F.side)):H&&z==="near"?nt.lerp(y,.72):K&&z==="medium"&&nt.lerp(y,.54),Q.group=tt,Q.heading=F.heading,Q.form=H}for(let[G,F]of D){let{form:k,lod:B,fade:H}=F,q=k&&B==="near",z=q&&k.layout?.plan?H?d:f:q?H?h:c:k?H?l:a:H?o:r;F.mesh=T(G,F.count,()=>q?rp(k.kind,k.layout):F.facility?Hl(k.kind,k.layout,B):k?ap(F.shape,B==="far"):lp(F.symbol),z),F.mesh.castShadow=F.mesh.receiveShadow=!!q&&R===2}for(_=T("wrecks",A.length,()=>lp(cv),r),_.count=0,b=R?T("shades",A.length,()=>new Sr(1,10).rotateX(-Math.PI/2),S,1):null,b&&(b.count=0);e.size>v.length+12;){let[G,F]=e.entries().next().value;e.delete(G),n.remove(F),F.geometry.dispose(),F.dispose()}}return P(t),{configure:P,lighting(A,R=0,U,D){m=D;let G=U?.night??+(A==="night");if(u.value.set(U?.dusk??+(A==="dusk"),G,R),S.opacity=.32*(1-.71*R)*(1-.48*G),U){let[F,k,B]=U.solar,H=.55-.34*k;p=-F*H,M=-B*H}},get models(){return v.reduce((A,R)=>A+(R.geometry.userData.fieldModel?R.count:0),0)},begin(A=1){w.length=0,d.opacity=h.opacity=l.opacity=o.opacity=A;for(let R of v)R.count=0},set(A,R,U,D=0,G=!1){if(!(U>0))return;if(G){let et=_.count++;Wl(_,et,Wh(i,R,0,U)),cp(_,et,g);return}let{group:F,heading:k,form:B,tint:H}=x[A],q=F.mesh,z=q.count++;if(Wh(i,R,k,U),B){let{length:et,ship:pt}=B;i.scale(Xh.set(pt?1:et,pt?Math.sqrt(et):et,et))}D&&i.multiply(s.makeRotationX(D)),Wl(q,z,i),cp(q,z,H);let K=q.geometry.attributes.amaCover;if(K){let et=m?.fronts?.length?_i(Ih(m,{x:R.x,y:R.z})).cover:u.value.z;K.getX(z)!==Math.fround(et)&&(K.setX(z,et),qh(K,z))}B?.kind.startsWith("star")&&F.lod==="near"&&w.push({mesh:q,index:z,base:i.clone(),y:R.y}),b&&B&&F.lod!=="far"&&R.y>=0&&!["skyship","wing","rotor","ballistic"].includes(B.kind)&&!B.kind.startsWith("star")&&(E===1||R.y===0)&&(Wh(i,R,k,U),i.scale(Xh.set(B.ship?.92:B.length,1,B.length*1.5)),i.elements[12]+=U*p,i.elements[13]+=.02,i.elements[14]+=U*M,Wl(b,b.count++,i))},animate(A){for(let R of w)i.copy(R.base).multiply(s.makeRotationY(A*.36)),i.elements[13]=R.y+Math.sin(A*1.31)*.25,Wl(R.mesh,R.index,i)},get moving(){return w.length>0},finish(){for(let A of v)A.visible=A.count>0},dispose(){for(let A of e.values())n.remove(A),A.geometry.dispose(),A.dispose();e.clear(),x.length=v.length=w.length=0,C=L=null,f.dispose(),d.dispose(),c.dispose(),h.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),S.dispose()}}}function ql(n,t){let e=new Lr(1),i=new Mn({transparent:!0,opacity:.9,depthTest:!1}),s=new di(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new ze,o=new Ot;s.instanceMatrix.setUsage(In);let a=1,l=s.instanceMatrix.count;function c(u){!u||!s.count||(u.clearUpdateRanges(),u.addUpdateRange(0,u.itemSize*s.count),u.needsUpdate=!0)}function h(u,f,d,g,y,m=1){g<=0||s.count>=l||(r.position.set(u,f,d),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(y)))}return{begin(u=1,f=s.instanceMatrix.count){s.count=0,a=u,l=Math.min(s.instanceMatrix.count,f)},get count(){return s.count},get full(){return s.count>=l},damage(u,f,d,g,y,m=null){if(s.count>=l||!g&&!y)return;let p=(m??0)*Math.PI/180,M=Math.ceil(5*a),S=Math.ceil(9*a);if(g)for(let x=0;x<M;x++){let v=(d*.45+x/M)%1;h(u.x+(m==null?v*3:-Math.sin(p)*v*10)*f,u.y+(.7+v*(m==null?9:1.6))*f,u.z+(m==null?0:Math.cos(p)*v*10*f),f*(.6+1.35*v)*(1-v**8),x%2?2567219:3752010)}if(y)for(let x=0;x<S;x++){let v=(d*1.7+x/S)%1;h(u.x+Math.cos(x*17+v)*f*.75,u.y+(.6+v*2.9)*f,u.z+Math.sin(x*7)*f*.74,f*(1-v)*.7,v<.32?16772228:v<.62?16747798:15221012,2.3)}},launch(u,f,d,g){if(d<0||d>=.32||s.count>=l)return;let y=d/.32;!g&&y<.3&&h(u.x,u.y+f*.8,u.z,2.2*f*(1-y/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let M=y*(.5+p/(m*1.5));h(u.x+Math.cos(p*2.4)*f*M*2,u.y+f*M*4,u.z+Math.sin(p*2.4)*f*M*2,f*(1-y)*(g?.38:.52+y),g?10022399:9934488)}},puff:h,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var po=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function Yh(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var hp={direct:"#ff8426",lobbed:"#ffa223",inertial:"#ffb354",ray:"#aa76ff",radar:"#ff3432",computer:"#37e9ab"};function fp(n){return n.hotRay&&n.id==="ray"?"#ffaf42":n.railgun&&n.id==="direct"&&!n.underwater?"#74dfff":n.underwater?"#00ceff":n.large?"#ff5421":hp[n.id]??hp.direct}var Zl=[.28,.57,.8],Jl=[.23],Yl=[0,...Zl,1],Zh=[0,.063,-.038,.024,0],up=n=>n<.12?n*n/.24:n-.06;function hv(n){let t=0;for(;t<3&&n>Yl[t+1];)t++;let e=(n-Yl[t])/(Yl[t+1]-Yl[t]),i=e<.5?up(e)/.88:1-up(1-e)/.88;return Zh[t]+(Zh[t+1]-Zh[t])*i}function uv(n,t,e,i,s){let r=Jl[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,h=t.z-n.z,u=Math.hypot(s,h),f=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,g=n.z+h*l;if(e.airLaunch||e.underwater){let y=(e.releaseSide||1)*u*.205*c;return{x:f+(s?(n.y-t.y)/s:1)*y,y:d+(s?(t.x-n.x)/s:0)*y,z:g}}return{x:f,y:d,z:g+(.265*u+Math.max(0,h)*.85)*c}}function dp(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,h;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=hv(i),l=.025*a;break;case"computer":if(h=uv(n,t,e,i,o),!e.underwater)return h;break}let u=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let f=Math.min(n.z,t.z,0)-Math.min(6,o*.035);u=f+(n.z-f)*Math.max(0,1-4*i)**2+(t.z-f)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(u=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(u+=Math.min(3,o*.012)*a)}return{x:h?.x??n.x+s*i-r*c,y:h?.y??n.y+r*i+s*c,z:u}}var fv=n=>Math.max(0,Math.min(1,n)),Dn=650*.7/1242;function ps(n,t){if(t?.kind==="ray")return n<Dn?0:1;let e=fv((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function pp(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,h=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(u,f=new V){if(u<=0)return f.copy(n);if(u>=1)return f.copy(t);if(o){let g=e.reentry?u*(2-u):u*u;return f.lerpVectors(n,t,g).setY(n.y+(t.y-n.y)*(e.reentry?u*u:u*(2-u)))}let d=dp(i,s,r,u);if(f.set(d.x,d.z,d.y),!e.underwater){let g=(e.deflection||0)*4*u*(1-u);return e.kind==="lobbed"&&(f.y+=a*.059*g,f.z+=(t.x-n.x)*g*.023),e.kind==="radar"&&(f.z+=(t.x-n.x)*g*.042,f.x-=(t.z-n.z)*g*.042,f.y+=a*.018*g),f}if(u<l)f.y=n.y*(1-(u/l)**2);else if(u>c)f.y=t.y*((u-c)/(1-c))**2;else{let g=(u-l)/(c-l);f.y=h+(Math.min(0,n.y)-h)*Math.max(0,1-4*g)**2+(Math.min(0,t.y)-h)*Math.max(0,4*g-3)**2,r.id==="lobbed"&&(f.y=Math.min(0,f.y+Math.min(3,a*.012)*4*g*(1-g))),r.id==="inertial"&&(f.y=Math.min(0,n.y)*(1-g*g)+Math.min(0,t.y)*g*g-Math.min(3,.021*a)*4*g*(1-g))}return f}}}var dv=[0,.006,.012,.021];function mp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let h=c-(o.kind==="ray"?Dn:.04);if(h<0||h>=.11||o.reentry||a.y<0||!s(a,0))continue;let u=dv[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,u*(1-h/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function Jh(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}var cn=n=>Math.min(1,Math.max(0,n));var gv=.9610000000000001;function xp(n,t,e){return(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar")&&!t&&!e&&n.hits>0&&!n.underwater&&!n.ram&&!n.blast&&!n.large&&!n.pendingImpact&&n.cue!=="shatter"&&n.cue!=="equipment"}function _p(n,t,e,i,s,r,o,a){return function(c,h,u){let{i:f,b:d,shot:g}=c,y=g.kind==="lobbed",m=y||g.kind==="radar",p=a(g),M=p?1.55:m?2.55:2.06;if(h<0||h>=M)return;let S=u*(p?.41:m?.79:.635),x=h/(p?.68:m?1.07:1),v=1-Math.exp(-16*x),w=1-Math.exp(-9*x),_=cn((M-h)/(M*.78))**1.78,b=cn(1-x/.14),E=cn(1-x/(y?.42:m?.63:.52)),T=cn(1-h/(p?.59:1.08)),C=(.28+2*v+1.19*w+1.56*x)*(y?1.19:1),L=f*2.41+(y?.9:m?.42:0),P=(f%2?-1:1)*(.9*x+.51*x*x);if(x<.26&&n(1,d,null,S*(7.45+v*6.17),16757329,2.3*b*b+.91*cn(1-x/.26)),E>0&&(t.set(d.x,d.y+.39*S*C,d.z),n(2,t,null,S*(2.86+4.21*v),16735514,.93*E**1.94,1.3+f+.63*x)),x<.45&&(n(3,d,i,S*(.45+8.28*v+6.2*x),16762742,.54*cn(1-x/.45)**1.92,L),n(3,d,s,S*(.3+6.84*v+5.2*x),16771794,.5*cn(1-x/.345)**1.72,L+.31)),!o())return;let A=cn((x-.032)*6.2),R=cn((x-.155)*2.75),U=.46*T**1.57,D=(.12+.57*R)*_,G=Math.ceil((p?8:14)*Math.min(1,r.density+.3));for(let B=0;A>0&&B<G&&o();B++){let H=B%3===0,q=H?U:D;if(!q)continue;let z=L+B*2.399963,K=.5+.5*Math.sin(B*17.07+f*.49),et=H?(2.73+K*3.52)*w+1.89*x:(1.05+2.1*K)*v+1.11*x,pt=H?.63*w+.68*x:C*(.45+.73*K)+.62*x,Z=z+(H?.09:-.23)*x;t.set(d.x+S*(P*(H?.2:1)+Math.cos(Z)*et),d.y+S*pt,d.z+S*(Math.sin(Z)*et+.35*x));let tt=S*(H?.51+1.97*v+.68*x:.6+3.37*v+1.75*x)*(.83+.41*K);n(4,t,null,tt,B%3===1?3357006:B%3===2?4739688:8025217,q*A,L+B*4.2+x*.68)}if(x>.27){let B=cn((x-.27)*2.6)*_;for(let H=0;H<(p?2:4)&&o();H++){let q=L+H*2.399963+.48*x,z=(1.45+1.61*x)*w;t.set(d.x+S*(P+Math.cos(q)*z),d.y+S*C*(.89+.12*H),d.z+S*Math.sin(q)*z),n(4,t,null,S*(2.54+1.61*x),H===3?10593724:3159371,B*(H===3?.39:.59),H*1.7+L+.45*x)}}if(!o())return;if(E>0){t.set(d.x+S*P,d.y+S*.49*C,d.z),n(2,t,null,S*(6+8.28*v),16731405,.325*E**1.25,.82+L);let B=p?4:m?7:6;for(let H=0;H<B&&o();H++){let q=x-.017*H;if(q<=0)break;let z=L+H*2.399963,K=H%3===1,et=.5+.5*Math.cos(4.65*H+f),pt=1-Math.exp(-18*q),Z=z+(.19*w+.38*x)*(H%2?-1:1),tt=(H===0?.31:2.21+et*1.45)*pt+1.29*x,Q=(K?.94+et*.31:H%3===2?.12:.39)*C+.35*pt,nt=(y?.42:m?.63:.52)*(K?1.07:.75+.29*et),ot=cn(1-q/nt),mt=cn(q/.044)*cn(E*6),Y=(.69+2.93*pt+.47*q)*(.76+.51*et)*(1-.39*(1-ot));t.set(d.x+S*(Math.cos(Z)*tt+P),d.y+S*Q,d.z+S*(Math.sin(Z)*tt+.28*x)),n(2,t,null,S*Y,H%2?16751125:16734481,(H%3===2?1.21:1.51)*mt*ot**1.46,L+1.75*H+.82*q)}}if(x<=0||x>=gv||!o())return;let F=x<.74?Math.ceil((p?21:m?65:54)*r.density):0;for(let B=0;B<F&&o();B++){let H=Math.floor(B/3),q=B%3,z=f*73+B,K=.5+.5*Math.sin(34.11*z+1.72),et=.5+.5*Math.sin(5.863*z+.3),pt=q===2,Z=q===0,tt=Z?.006*(H%6):pt?.058+et*.096:.013+et*.042,Q=x-tt,nt=Z?.247+.153*et:pt?.359+.227*K:.318+.151*K;if(Q<=0||Q>=nt)continue;let ot=Q/nt,mt=L+H*2.399963+.24*Math.sin(H*3.241)+(Z?0:.55*(et-.5)),Y=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(H*4.198+.46)+(Z?0:.54*(K-.5)))),st=Math.sqrt(1-Y*Y),ft=Math.cos(mt)*st,$=Math.sin(mt)*st,ht=(Z?9.44+K*6.09:pt?7.46+K*7.11:8.01+K*5.18)*(p?.9:1)*(.69*(1-Math.exp(-Q*16.8))+.31*ot),ut=ht*(1-(Z?.79:pt?.29:.49)*(1-.74*ot)*(1-ot**1.38)),Dt=(Z?.46+.37*et:pt?.19+.18*et:.23+.19*et)*(1-.63*ot),wt=(Z?1.44:pt?.92:1.22)*cn(Q/.022)*(1-ot**2)*(1-.39*ot),W=q===1?16746019:H%4===0?16738119:H%4===2?16767847:16756276,Yt=S*.4*w;t.set(d.x+ft*ut*S,d.y+Y*ut*S+Yt,d.z+$*ut*S),e.set(d.x+ft*ht*S,d.y+Y*ht*S+Yt,d.z+$*ht*S),n(5,t,e,S*Dt,W,wt)}if(x<=.071)return;let k=p?8:m?23:19;for(let B=0;B<k&&o();B++){let H=x-(.071+B%6*.038);if(H<=0)continue;let q=.5+.5*Math.sin(B*17.24+f*35.1+1.9),z=.38+q*.32;if(H>=z)continue;let K=.5+.5*Math.cos(B*71.36+f*25.33),et=(1.89+4.57*K)*(1-Math.exp(-H*9))+(2.89+4.22*K)*H,pt=L+B*2.39996+.28,Z=(.73+4.52*q)*(1-Math.exp(-H*8))+(1.47+3.93*q)*H-2.91*H*H;t.set(d.x+S*Math.cos(pt)*et,d.y+S*Z,d.z+S*Math.sin(pt)*et),n(10,t,null,S*(.23+.185*K),B%3?16761942:16749129,cn(H/.058)*(1-(H/z)**2)*(1.26+.25*q))}}}var yp=(()=>{const T={InstancedBufferGeometry:ns,Float32BufferAttribute:ee,InstancedBufferAttribute:Gn,DynamicDrawUsage:In,ShaderMaterial:Oe,DoubleSide:Ee,CustomBlending:Ra,OneFactor:Pa,OneMinusSrcAlphaFactor:Wr,Mesh:Re,Color:Ot,Vector3:V},makeRadiantImpact=_p,usesRadiantImpact=xp,flightProgress=ps,beamStart=Dn,radarTurns=Zl,computerTurns=Jl,coldBurst=Ld,burstFront=Ul,radiantBurst=Dd,residue=Bd,residueKind=Od;







// Analytic, seekable attack effects. A single quad stream carries real world
// endpoints. The shader expands streaks in camera space and rings in world space.
// No pictures, random dice, timer state, extra lights or full-screen bloom.
const vertexShader=`
 uniform bool mirrorPass;
 attribute vec3 origin,delta,hue;
 attribute vec4 style;
 varying vec4 v;
 varying vec3 dye;
 varying vec2 uv0;
 void main(){
   // A wake beneath the surface has no second image in the sky.
   if(mirrorPass&&(origin.y<-.001||style.y==6.)){
     gl_Position=vec4(2.,2.,2.,1.);return;
   }
   v=style;dye=hue;uv0=position.xy;
   vec4 a=modelViewMatrix*vec4(origin,1.);
   vec3 d=mat3(modelViewMatrix)*delta;
   float size=style.x;
   if(style.y==3.){
     vec3 normal=normalize(d);
     vec3 right=normalize(cross(normal,abs(normal.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.)));
     a.xyz+=size*(position.x*right+position.y*cross(normal,right));
   }else if(style.y==0.||(style.y>=5.&&style.y<=8.)){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     float cap=style.y==0.?1.:style.y==8.?.12:0.;
     a.xy+=size*(cap*position.x*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
 }`;
const fragmentShader=`
 varying vec4 v;
 varying vec3 dye;
 varying vec2 uv0;
 float hash(vec2 p){
   vec3 q=fract(vec3(p.xyx)*.1031);
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),u=fract(p);
   u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
 }
 void main(){
   vec2 p=uv0;
   float r=length(p),amp=0.;
   vec3 c=dye;
   // Rounded type avoids branch noise from perspective interpolation.
   float mode=floor(v.y+.5);
   if(mode==10.){
     amp=exp(-r*r*42.)+.31*exp(-r*r*5.);
     c=mix(c,vec3(1.,.94,.65),1.-smoothstep(.0,.16,r));
   }else if(mode==7.){
     // A single continuous hot beam. Its core stays bright all the way
     // to the two endpoints, even on a long, foreshortened trajectory.
     float y=abs(p.y);
     float orange=1.-smoothstep(.18,.39,y);
     float gold=1.-smoothstep(.095,.18,y);
     float core=1.-smoothstep(.042,.079,y);
     c=mix(c,vec3(1.,.072,.004),orange);
     c=mix(c,vec3(1.,.57,.058),gold);
     c=mix(c,vec3(1.,1.,.97),core);
     amp=.46*exp(-3.9*y)+.31*orange+.17*gold+.26*core;
   }else if(mode==6.){
     float ripple=.62+.38*noise(p*3.+v.w);
     amp=ripple*exp(-3.1*abs(p.y));
   }else if(mode==5.){
     float along=.5+.5*p.x;
     float width=.042+1.18*min(1.,along*6.25)*pow(max(0.,1.-along),.88);
     float across=abs(p.y)/width;
     float hot=1.-smoothstep(.055,.17,across);
     amp=.36*exp(-across*3.5)+.81*(1.-smoothstep(.12,.45,across))+hot*.91;
     c=mix(c,vec3(1.),hot*.86);
   }else if(mode==0.||mode==8.){
     // White incandescent filament, coloured inner bloom, faint wide halo.
     float x=abs(p.x),y=abs(p.y);
     float tip=mode==8.?1.:1.-smoothstep(.46,1.,x);
     float core=(1.-smoothstep(.018,.13,y))*tip;
     amp=(.23*exp(-4.8*y)+.48*exp(-15.*y))*tip+core;
     if(mode==8.)amp+=.44*exp(-3.7*y);
     c=mix(c,vec3(1.),core*.83);
   }else if(mode==1.){
     float glint=exp(-abs(p.y)*95.-abs(p.x)*3.)+.23*exp(-abs(p.x)*62.-abs(p.y)*6.);
     amp=exp(-r*r*39.)+.55*exp(-r*4.)+glint;
     c=mix(c,vec3(1.),1.-smoothstep(.02,.19,r));
   }else if(mode==3.){
     float wave=abs(r-.91);
     if(v.w< -1.){
       // A bright lip and a soft inner condensation band. Keep fine rings
       // visible at oblique incidence without widening other shock waves.
       float lip=abs(r-.865);
       float aa=clamp(fwidth(r)*.64,.012,.092);
       float rim=1.-smoothstep(.014,.049+aa,lip);
       float haze=smoothstep(.56,.83,r)*(1.-smoothstep(.84,.97,r));
       amp=(.79*rim+.32*haze)*(.78+.22*noise(p*5.+v.w));
       c=mix(c,vec3(1.),rim*.38);
     }else{
       amp=(.55*exp(-wave*30.)+.45*(1.-smoothstep(.003,.024,wave)))*(.66+.34*noise(p*8.+v.w));
     }
   }else{
     vec2 coord=p*2.8+vec2(v.w,-v.w*.8);
     float f=.55*noise(coord)+.32*noise(coord*2.25)+.13*noise(coord*5.);
     float edge=r+.72*(f-.5);
     if(mode==2.){
       // Broken hot edge and small incandescent pockets, in the same quad.
       edge+=.21*(f-.5);
       amp=(1.-smoothstep(.18,.67,edge))*(.72+.28*f)+.14*exp(-r*4.);
       c=mix(c,vec3(1.,.89,.56),.84*(1.-smoothstep(.02,.34,edge)));
     }else{
       amp=(1.-smoothstep(.1,.77,edge))*(.55+.45*f);
       // Cooler skylight catches the rolling upper edges of the plume.
       float rim=smoothstep(.05,.67,p.y+f*.22)*smoothstep(.18,.56,r);
       c=c*(.34+f)+vec3(.15,.18,.21)*rim;
     }
   }
   float edge=mode==7.?abs(p.y):max(abs(p.x),abs(p.y));
   amp*=v.z*(1.-smoothstep(.94,1.,edge));
   if(amp<.002)discard;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   // Premultiplied smoke attenuates the background. Additive light has
   // zero coverage and therefore leaves distant scenery unobscured.
   gl_FragColor.rgb*=amp;
   gl_FragColor.a=mode==4.?min(1.,amp):0.;
 }`;

const tau=Math.PI*2;
const clamp=x=>Math.min(1,Math.max(0,x));

const palettes={direct:0xff751a,lobbed:0xff9e38,inertial:0xffb24d,ray:0xab88ff,radar:0xff5934,computer:0x3aeebd};
const hotRay=shot=>shot.hotRay===true&&shot.kind==='ray'&&!shot.skipFlash&&!shot.underwater;
const railgun=shot=>shot.railgun===true&&shot.kind==='direct'&&!shot.skipFlash&&!shot.underwater;
const shortBurst=shot=>shot.burst3===true&&!shot.skipFlash&&!shot.large&&!shot.ram&&!shot.reentry&&
 (shot.kind==='direct'||shot.kind==='lobbed'||shot.kind==='radar'||shot.kind==='computer');
// About 78 ms between pulses at the default playback rate. The final round
// arrives at exactly the recorded impact, including on the staggered clock.
const spacing=.044,burstSpeed=.615/(.615-2*spacing);
function attackEffects(root,profile,shots,gain=1){
 const capacity=Math.max(1,Math.min(profile.trails,shots*164));
 // A small afterimage reserve never consumes impact slots or exceeds the tier.
 const streamLimit=Math.min(profile.trails,capacity+Math.min(24,shots*2));
 const geometry=new T.InstancedBufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
 geometry.setIndex([0,1,2,0,2,3]);
 function stream(name,width){
  const attr=new T.InstancedBufferAttribute(new Float32Array(streamLimit*width),width);
  attr.setUsage(T.DynamicDrawUsage);geometry.setAttribute(name,attr);return attr;
 }
 const origin=stream('origin',3),delta=stream('delta',3),hue=stream('hue',3),style=stream('style',4);
 const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{mirrorPass:{value:false}},transparent:true,
  side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.CustomBlending,
  blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
 material.forceSinglePass=true;
 const layer=new T.Mesh(geometry,material);
 layer.onBeforeRender=(_renderer,_scene,camera)=>{
  material.uniforms.mirrorPass.value=!!camera.userData.reflection;
  material.uniformsNeedUpdate=true;
 };
 layer.frustumCulled=false;layer.renderOrder=12;layer.visible=false;layer.name='replay-attack-batch';root.add(layer);
 const color=new T.Color(),up=new T.Vector3(0,1,0),axis=new T.Vector3(),side=new T.Vector3();
 const p=new T.Vector3(),q=new T.Vector3(),head=new T.Vector3();
 const slope=new T.Vector3(.23,.91,.34).normalize();
 const launches=new Set(),railLaunches=new Set(),burstLaunches=new Set(),impacts=new Map();
 // A small per-replay palette avoids converting the same smoke and beam
 // colours from sRGB for every puff. Never cache a mutable colour object.
 const pigments=new Map();
 let n=0,end=capacity,attenuation=1;
 // 0 = luminous segment, 1 = hot core, 2 = fire, 3 = pressure front, 4 = smoke,
 // 5–8 carry endpoints (shaft, wake, beam, arc). 10 is a spark billboard.
 const radiantImpact=makeRadiantImpact(emit,p,q,up,slope,profile,()=>n<end,shortBurst);
 function emit(mode,at,towards,radius,tint,power,seed=0){
  power*=gain*attenuation;
  if(n>=end||power<.004||radius<=0)return;
  origin.setXYZ(n,at.x,at.y,at.z);
  if(mode===0||mode>=5&&mode<=8)delta.setXYZ(n,towards.x-at.x,towards.y-at.y,towards.z-at.z);
  else if(mode===3)delta.setXYZ(n,towards.x,towards.y,towards.z);
  let ink=pigments.get(tint);
  if(!ink){
   if(typeof tint==='number'&&pigments.size<96){
    ink=new T.Color(tint);pigments.set(tint,ink);
   }else ink=color.set(tint);
  }
  hue.setXYZ(n,ink.r,ink.g,ink.b);
  style.setXYZW(n,radius,mode,power,seed);n++;
 }
 const normal=new T.Vector3(),anchor=new T.Vector3();
 function basis(){
  axis.normalize();side.crossVectors(axis,up);
  if(side.lengthSq()<.001)side.set(1,0,0);else side.normalize();
  normal.crossVectors(side,axis).normalize();
 }
 // Flight marks are evaluated at the replay cursor, never integrated from
 // the previous frame. Reverse, pause, zoom and camera changes are lossless.
 const rocket=shot=>shot.kind==='inertial'&&shot.large&&!shot.underwater&&
  !shot.reentry&&!shot.ram&&!shot.skipFlash;
 const rocketLaunches=new Set();
 function boosterCloud(c,t,s){
  const u=(t-.04)/.54;
  if(u<0||u>=1)return;
  const {a,i}=c,spread=1-Math.exp(-7*u),dim=(1-u)**1.55;
  const count=Math.min(32,Math.ceil(25*profile.density),end-n);
  if(count<1)return;
  emit(1,a,null,s*(5+spread*3),0xffb058,1.35*dim*dim);
  // The gas hits the deck, rolls radially outwards and curls upward.
  // Golden-angle sampling keeps even the lowest tier evenly distributed.
  for(let j=0;j<count&&n<end;j++){
   const k=j*2.39996+i*1.73,band=.5+.5*Math.sin(7.7*j+i);
   const dist=s*spread*(1.65+6.9*band);
   p.set(a.x+dist*Math.cos(k),a.y+s*(.15+u*(.84+2.1*(1-band))+
    .52*spread*Math.sin(2*k+u*5)),a.z+dist*Math.sin(k));
   emit(4,p,null,s*(.82+spread*(1.9+1.55*(1-band))+u),j%3?0xf3f1e7:0xc3cedb,.85*dim,k+u*.64);
  }
  if(u<.43){
   emit(3,a,up,s*(.64+spread*9.5),0xfff7da,.55*(1-u/.43),i);
   q.copy(a);q.y+=s*(2+spread*2);
   emit(5,a,q,s*1.25,0xffba46,1.18*dim);
  }
 }
 function booster(c,f,s,reduced){
  const {curve,i,shot}=c;
  const burn=(shot.pendingImpact?1-clamp((f-.86)/.14):1-clamp((f-.68)/.32))*
   (.92+.08*Math.sin(f*103+i));
  emit(1,head,null,s*(1.25+burn*1.65),0xffb45c,reduced?.34:1.27);
  if(reduced||burn<.01||n>=end)return;
  const reach=Math.min(f,.15)*burn;
  // A white throat, an amber envelope and turbulent orange flame tips.
  // Stop at the muzzle rather than painting through the launching unit.
  curve.getPoint(f-reach*.8,anchor);
  axis.subVectors(anchor,head);
  if(axis.lengthSq()<1e-9)return;
  basis();
  emit(5,head,anchor,s*1.52,0xff5817,1.36*burn);
  curve.getPoint(f-reach*.44,p);
  emit(0,head,p,s*1.03,0xffed9c,1.65*burn);
  const steps=Math.min(end-n,Math.ceil(profile.density*12));
  for(let j=0;j<steps;j++){
   const u=(j+.5)/steps,k=(f-reach*u)*97+i;
   curve.getPoint(f-reach*u,q);
   q.addScaledVector(side,s*.28*u*Math.sin(k)).addScaledVector(normal,s*u*.22*Math.cos(k*1.65));
   emit(2,q,null,s*(.93-.59*u)*(.91+.16*Math.cos(k)),u<.29?0xffbf37:0xff4e11,
    burn*(1-u)*.94,k*.1+.14);
  }
 }
 // Vapour stays at the point where the round crossed the air. An older puff
 // is wider and less opaque. New samples never jump ahead at a course change.
 // Exhaust is sampled on a fixed lattice along an immutable replay curve.
 // Reuse only the anchor and drift coefficients, never frame opacity or
 // position after drift. The cache is bounded and discarded with the replay.
 const plumes=new WeakMap();
 let slots=Math.min(profile.trails*2,24576);
 function vapour(c,f,s,mini,spent=0){
  const {curve,shot,i}=c,radar=shot.kind==='radar';
  const span=(radar?.40:.46)*(mini?.55:1),left=end-n;
  if(left<2||f<=0||spent>=1)return;
  const full=Math.ceil((mini?11:30)*profile.density),count=Math.min(left,full);
  const step=span/count,base=Math.floor(f/step);
  let table;
  if(count===full&&count>=5){
   let cached=plumes.get(c);
   if(!cached&&!spent){
    const size=1+Math.floor(1/step);
    if(size<=slots){
     slots-=size;
     cached={curve,step,i,data:new Float64Array(size*8)};
     plumes.set(c,cached);
    }
   }
   if(cached&&cached.curve===curve&&cached.step===step&&cached.i===i)table=cached.data;
  }
  const first=Math.max(0,base-count+1);
  for(let j=base;j>=first&&n<end;j--){
   const k=j*step,u=(f-k)/span+spent;
   if(u>=1)break;
   const seed=k*98+i*1.73;
   const offset=j*8;
   let dx,dy,dz,width;
   if(table&&table[offset+7]){
    p.set(table[offset],table[offset+1],table[offset+2]);
    dx=table[offset+3];dy=table[offset+4];dz=table[offset+5];width=table[offset+6];
   }else{
    curve.getPoint(k,p);
    dx=Math.cos(seed*1.7);dy=.6+.23*Math.sin(seed*1.29);
    dz=Math.sin(seed);width=1+.15*Math.cos(seed);
    if(table){
     table[offset]=p.x;table[offset+1]=p.y;table[offset+2]=p.z;
     table[offset+3]=dx;table[offset+4]=dy;table[offset+5]=dz;
     table[offset+6]=width;table[offset+7]=1;
    }
   }
   const drift=u*s*(mini?.54:1);
   p.x+=drift*.22*dx;p.y+=drift*dy;p.z+=drift*.29*dz;
   const r=(mini?.50:.84)+u*(mini?.69:1.24);
   emit(4,p,null,s*r*width,j%4?0xf1f7ff:0xd9e6f0,
    (mini?.46:.69)*(1-u)**1.42*clamp((f-k)/step),seed*.32+u*.39);
  }
 }
 function whiteTrail(c,f,s,mini,guided){
  const {curve,shot}=c;
  if(!guided){
   // Thin, rapidly breaking chalk-white threads for unpowered shells.
   const length=Math.min(f,(shot.kind==='lobbed'?.178:.122)*(mini?.48:1));
   const parts=Math.min(end-n,mini?3:Math.ceil(6*profile.density));
   p.copy(head);
   for(let j=1;j<=parts&&n<end;j++){
    const u=j/parts;
    curve.getPoint(f-length*u,q);
    emit(0,p,q,s*(mini?.25:.44)*(1-.63*u),0xf4faff,1.12*(1-.91*u));
    p.copy(q);
   }
   return;
  }
  // A short hot nozzle blends into a much wider opaque-white exhaust.
  curve.getPoint(Math.max(0,f-(mini?.024:.043)),p);
  emit(0,head,p,s*(mini?.39:.75),0xfff4df,1.31);
  if(!mini)emit(5,head,p,s*.75,0xffa24a,.88);
  vapour(c,f,s,mini);
 }
 function compression(c,f,s,ray){
  if(n>=end||f<=.048||f>=.948+(ray?.63:.42))return;
  const {a,b,i,shot}=c;
  axis.subVectors(b,a);
  if(axis.lengthSq()<1e-9||shot.skipFlash||shot.ram||shot.underwater)return;
  axis.normalize();
  // A negative seed distinguishes swept fronts from blast/water rings in
  // both renderers. No extra material, history buffer or full-frame pass.
  const tint=ray?(shot.hotRay?0xffd99a:0xd9c6ff):0x99eaff;
  const white=ray?(shot.hotRay?0xfff4cf:0xf3edff):0xd9f9ff;
  const mass=!!shot.timing?.mass,life=ray?.63:.42;
  // Newest first. Preserve live fronts when the salvo budget is tight.
  for(let j=6;j>=0&&n<end;j--){
   const k=.048+j*.15,age=(f-k)/life;
   if(age<0)continue;
   if(age>=1)break;
   const u=clamp((age-.105)/.895);
   const power=(1-u*u*(3-2*u))*clamp(age/.055)*(mass?.69:1);
   const r=s*((ray?1.67:1.15)+(ray?5.14:4.46)*Math.sqrt(age));
   const seed=-2-((i+j)%79);
   p.lerpVectors(a,b,k+.032*age);
   emit(3,p,axis,r,tint,1.07*power,seed);
   if(!mass&&profile.density>.7&&age<.78&&n<end){
    q.copy(p).addScaledVector(axis,-s*(.42+.68*age));
    emit(3,q,axis,r*.82,white,.48*power*clamp((.78-age)/.24),seed-.6);
   }
  }
 }
 function railPulse(c,t,s){
  // A brief blue-white discharge along the bore, with a front advancing
  // downrange and two broken arcs closing around it. No propellant cloud.
  const age=clamp((t-.04)/.22);
  if(age>=1)return;
  const power=1-clamp((t-.085)/.175),reach=1-Math.exp(-12*age);
  head.copy(c.a);
  emit(1,head,null,s*5.8,0x308aff,power*power*1.54);
  anchor.copy(head).addScaledVector(axis,s*(1.2+reach*7.4));
  emit(5,head,anchor,s*.98,0x88ebff,1.54*power*power);
  p.copy(head).addScaledVector(axis,s*(.55+age*6));
  emit(3,p,axis,s*(.48+reach*1.2+age*.88),0x63deff,power*.97,c.i);
  const steps=Math.min(8,Math.floor((end-n)/2));
  if(steps<3)return;
  for(const sign of [-1,1]){
   p.copy(head);
   for(let j=1;j<=steps;j++){
    const u=j/steps,k=c.i*7+sign*j*4.3+age*19;
    const r=s*reach*Math.sin(Math.PI*u);
    q.copy(head).lerp(anchor,u);
    q.addScaledVector(normal,sign*r*(1.12+.69*Math.cos(k)));
    q.addScaledVector(side,r*(1.1*Math.sin(k*1.7)+sign*.64));
    emit(8,p,q,s*.39,0x329dff,power*1.12);
    p.copy(q);
   }
  }
 }
 function burstFlash(c,t,s,tint,water){
  const dt=t-.065;
  if(dt<0||dt>=3*spacing||c.shot.underwater&&c.a.y>0)return;
  const age=(dt%spacing)/spacing,light=1-clamp(age*1.26)**2;
  if(!light||c.curve.getPoint(.025,axis).sub(c.a).lengthSq()<1e-9)return;
  axis.normalize();
  head.copy(c.a);
  if(!water)head.y+=s*.28;
  p.copy(head).addScaledVector(axis,s*(1.3+age*1.28));
  emit(1,head,null,s*(water?1.4:2.3),tint,(water?.47:1.27)*light);
  emit(water?6:5,head,p,s*.54,water?0x89cfda:tint,light);
 }
 function launch(c,t,s,tint,water){
  const {a,curve,i,shot}=c;
  if(shot.reentry||shot.kind==='ray'||shot.underwater&&a.y>0)return;
  if(curve.getPoint(.04,axis).sub(a).lengthSq()<1e-9)return;
  basis();
  const age=clamp((t-.04)/.27),remain=1-age;
  if(water){
   emit(3,a,axis,s*(.3+age*3.4),0x66c6d4,remain*.35,i);
   for(let j=0;j<12&&n<end;j++){
    const k=j*2.4+i;
    p.copy(a).addScaledVector(axis,s*age*(j*.32+.35)).addScaledVector(side,s*.56*Math.sin(k));
    p.y+=s*(.45*Math.cos(k)+age*age);
    emit(1,p,null,s*(.26+j*.044),0x89cfda,.27*remain);
   }
   return;
  }
  if(railgun(shot)){railPulse(c,t,s);return}
  const gun=shot.kind==='lobbed'||shot.kind==='direct';
  const burst=(1-clamp((t-.072)/(gun?.13:.18)))**2;
  if(!burst)return;
  const r=s*(shot.kind==='direct'?.84:gun?1:.61);
  head.copy(a);head.y+=s*.54;
  const blast=1-Math.exp(-.45-16*age);
  emit(1,head,null,r*(gun?9.2:6),tint,burst*(gun?2.32:1.35));
  p.copy(head).addScaledVector(axis,r*(gun?9.6:5)*blast);
  emit(5,head,p,1.65*r,tint,1.65*burst);
  if(gun){
   // A compact overpressure disc and two lateral vents at the muzzle.
   anchor.copy(head).addScaledVector(axis,r*(.8+age*9));
   emit(3,anchor,axis,r*(.28+blast*2.7+age*4.2),0xffd696,.76*burst,i);
   for(const sign of [-1,1]){
    q.copy(head).addScaledVector(side,sign*r*(2+blast*4)).addScaledVector(axis,r*.68);
    emit(5,head,q,r*1.24,0xff8b2e,burst*1.24);
   }
   for(let j=0;j<14&&n<end;j++){
    const k=j*2.4+i;
    p.copy(head).addScaledVector(axis,r*blast*(3+6*(.5+.5*Math.sin(j*49))));
    p.addScaledVector(side,r*blast*Math.cos(k)*3).addScaledVector(normal,r*blast*Math.sin(k)*2.6);
    q.copy(head).lerp(p,.18+.63*age);
    emit(5,q,p,r*(j%4?.19:.52),j%3?tint:0xffdb86,burst);
   }
  }
  for(let j=0;j<6&&n<end;j++){
   p.copy(head).addScaledVector(axis,r*blast*(1.7+j*.84));
   p.addScaledVector(side,(j%2?-1:1)*r*(.28+.19*j));
   p.y+=r*.58*Math.sin(j*7.5);
   emit(2,p,null,r*(2.1-j*.17),tint,burst*.91,i+j*.72+age);
  }
 }
 function muzzleSmoke(c,t,s,water){
  const age=(t-.04)/.60;
  if(age>=1||water||c.shot.kind==='ray'||c.shot.reentry||c.shot.underwater||railgun(c.shot))return;
  const strength=.57*clamp(age*6.8)*(1-age**2);
  const count=Math.ceil(7*profile.density);
  c.curve.getPoint(.04,axis).sub(c.a);basis();
  for(let j=0;j<count&&n<end;j++){
   const k=c.i+j*2.39996;
   const drift=Math.sqrt(age)*(1+j/count)*s*2;
   p.copy(c.a).addScaledVector(axis,drift*(.35+.8*Math.sin(k*4)));
   p.addScaledVector(side,drift*Math.cos(k));
   p.x+=drift*.38;p.y+=age*s*(1.2+3.6*j/count);
   emit(4,p,null,s*(1.15+Math.sqrt(age)*2.9),j%2?0x909197:0x626674,strength,k+age*.9);
  }
 }
 function lingeringCloud(c,age,s){
  const type=residueKind(c.shot,c.b.y);
  const limit=Math.min(end-n,Math.ceil(16*profile.density));
  residue(type,age,c.i,limit,(x,y,z,r,tint,opacity,phase)=>{
   p.set(c.b.x+x*s,c.b.y+y*s,c.b.z+z*s);
   emit(type==='bubbles'?1:4,p,null,r*s*1.24,tint,type==='bubbles'?opacity*.48:opacity,phase);
  });
 }
 // 151 ms gather, 650 ms cut-through, 1242 ms impact. The individual
 // salvo clock supplies t. No simulation state or previous frame is read.
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 function beam(c,t,s,tint,reduced){
  const {a,b,shot}=c,hot=hotRay(shot),mass=!!shot.timing?.mass;
  const charge=.085;
  const elapsed=t-beamStart;
  if(elapsed<0){
   if(reduced||shot.skipFlash||shot.underwater||t<=charge)return;
   const u=clamp((t-charge)/(beamStart-charge));
   axis.subVectors(b,a);if(axis.lengthSq()<1e-9)return;
   basis();
   // The intake expands briefly, then snaps back into the emitter.
   const swell=smooth(u/.47),pinch=smooth((u-.66)/.34);
   const r=s*(.5+5.5*swell)*(1-.86*pinch);
   const power=smooth(u/.65)*(.94-.39*pinch);
   const lip=hot?0xffbf68:0xc7c0ff;
   emit(1,a,null,s*(.85+4.8*swell-3.45*pinch),tint,power);
   if(mass)return;
   emit(3,a,axis,r,lip,power*.95,c.i);
   emit(1,a,null,s*(.75+1.52*swell-.91*pinch),lip,power*1.12);
   if(u>.28)emit(3,a,up,r*.81,tint,power*.55,c.i+.31);
   const count=Math.ceil(13*profile.density);
   for(let j=0;j<count&&n<end;j++){
    const k=j*2.39996+c.i+.46*u;
    const v=clamp((u-.24*(j%5)/4)/.75);
    if(v<=0||v>=1)continue;
    const radius=s*(1-smooth(v))*(5.8+1.6*Math.cos(j*3.7));
    p.copy(a).addScaledVector(side,radius*Math.cos(k)).addScaledVector(normal,radius*Math.sin(k));
    p.addScaledVector(axis,radius*.44*Math.sin(k*5.2));
    q.copy(p).lerp(a,.12+.52*v);
    emit(5,p,q,s*(.21+.27*v),j%4?tint:lip,.91*Math.sin(v*Math.PI),j+.3);
   }
   return;
  }
  const u=clamp(elapsed/(.7-beamStart));
  const snap=1-smooth(u/.18),load=smooth((u-.58)/.42);
  // Immediate leading edge, stable shaft and a final hot spot on target.
  // The travelling pressure front is separate from the instantaneous beam.
  const energy=.79+.21*snap+.085*load+.026*Math.sin(u*5*Math.PI)*Math.sin(u*Math.PI);
  if(hot)emit(7,a,b,s*(reduced?1.6:3.12+.91*snap+.24*load),0xff2609,(reduced?.29:1.36)*energy);
  else emit(0,a,b,s*(reduced?.78:1.24+.62*snap+.16*load),tint,(reduced?.26:1.66)*energy);
  if(reduced||shot.skipFlash||shot.underwater||n>=end)return;
  const rim=hot?0xffc062:0xd3c5ff;
  const contact=smooth(u/.14);
  const heat=shot.hits>0||shot.blast?load:0;
  emit(1,a,null,s*(hot?5.7+3.2*snap:3.5+2.9*snap),tint,.88+.8*snap);
  emit(1,b,null,s*(3.2+1.2*contact+2.1*heat),tint,.7+.38*contact+.46*heat);
  if(!hot)emit(0,a,b,s*(3.25+1.64*snap),tint,.32+.14*snap);
  if(mass||n>=end)return;
  emit(1,a,null,s*(hot?3.05:2.1),rim,.97+.4*snap);
  emit(1,b,null,s*(1.62+1.15*heat),rim,.84+.5*heat);
  // The front crosses the range in ~340 ms, then clears the impact.
  compression(c,u*1.74,s,true);
  if(n>=end||axis.subVectors(b,a).lengthSq()<1e-9)return;
  basis();
  // One flare at release. Short lateral jets track the hot contact;
  // they never make a second impact event, even on reverse seek.
  if(snap>0){
   for(let j=0;j<8&&n<end;j++){
    const k=j*2.4+c.i,reach=s*(.6+3.2*(1-snap));
    p.copy(a).addScaledVector(axis,s*(1.7+4.2*(1-snap)));
    p.addScaledVector(side,reach*Math.cos(k)).addScaledVector(normal,reach*Math.sin(k));
    q.copy(a).lerp(p,.28+.55*(1-snap));
    emit(5,q,p,s*.23,j%2?tint:rim,snap*.9,j);
   }
  }
  if(!shot.hits&&!shot.blast)return;
  for(let j=0;j<6&&n<end;j++){
   const phase=u*2.15+j/6;
   const v=phase-Math.floor(phase),k=j*2.4+c.i+Math.floor(phase)*1.7;
   const r=s*(.38+v*(1.35+1.15*heat));
   p.copy(b).addScaledVector(axis,-s*v*1.55);
   p.addScaledVector(side,r*Math.cos(k)).addScaledVector(normal,r*Math.sin(k));
   q.copy(b).lerp(p,.33+.45*v);
   emit(5,q,p,s*.24,rim,.86*contact*Math.sin(v*Math.PI),k);
  }
 }
 // After the hit the source cuts out quickly. The afterimage then fades.
 // This pass runs after explosion allocation, including for shared endpoints.
 const retiring=[];
 function residualBeam(c,seconds,s,gainAtHit){
  const {a,b,shot}=c,hot=hotRay(shot);
  const u=clamp(seconds/.328),cut=smooth(seconds/.108);
  const fade=(1-.57*cut)*(1-u);
  attenuation=gainAtHit;
  if(hot)emit(7,a,b,s*(3.36-2.22*cut-.8*u),0xff2609,1.19*fade);
  else emit(0,a,b,s*(1.40-.77*cut-.39*u),0xab88ff,1.4525*fade);
  if(!shot.timing?.mass&&n<end&&seconds<.145){
   emit(1,a,null,s*(hot?5.7:3.5)*(1-.78*cut),hot?0xff5215:0xab88ff,.86*(1-smooth(seconds/.145)));
  }
 }
 function wake(c,f,s,reduced){
  const {curve,i,shot}=c,entry=curve.entry||0;
  const count=reduced?3:Math.ceil(profile.density*19);
  const L=Math.min(f-entry,.34);
  if(L<.001)return;
  emit(1,head,null,s*1.42,0x80cbd7,reduced?.19:.46);
  // A widening pair of cool, broken eddies. No hot filament in water.
  for(const sign of [-1,1]){
   p.copy(head);
   for(let j=1;j<=count&&n<end;j++){
    const u=j/count,k=f-L*u;
    curve.getPoint(k,q);
    axis.subVectors(head,q);axis.y=0;basis();
    const phase=i+sign*3+k*126;
    q.addScaledVector(side,sign*s*(.10+u*.77+.09*Math.cos(phase)));
    q.y+=s*u*(.3+.18*Math.cos(phase*2));
    emit(6,p,q,s*(.20+.42*u),0x7cbdc7,(reduced?.18:.51)*(1-u*.94),phase);
    p.copy(q);
    if(!reduced&&j%2){
     q.addScaledVector(side,s*.43*Math.sin(phase));
     q.y+=s*u*(.55+.4*Math.sin(phase));
     emit(1,q,null,s*(.26+.17*Math.cos(phase)),0x91d5df,.41*(1-u));
    }
   }
  }
  const since=f-entry;
  if(!reduced&&entry>0&&since<.26){
   curve.getPoint(entry,anchor);
   const u=since/.26;
   emit(3,anchor,up,s*(.42+u**.6*4.8),0x93d1e1,.66*(1-u),i);
   for(let j=0;j<14&&n<end;j++){
    const a=j*2.4+i;
    q.set(anchor.x+s*u*2*Math.cos(a),s*(2+1.85*Math.sin(j*8))*4*u*(1-u),anchor.z+s*u*2*Math.sin(a));
    p.copy(q).lerp(anchor,.46);
    emit(6,p,q,.33*s,0xb5e5ef,.57*(1-u),j);
   }
  }
  if(!reduced&&(shot.kind==='radar'||shot.kind==='computer')){
   for(const k of shot.kind==='radar'?radarTurns:computerTurns){
    const u=(f-k)/.16;
    if(k<=entry||u<0||u>=1)continue;
    curve.getPoint(k,p);
    emit(3,p,up,s*(.48+u*1.42),0x93dadd,.32*(1-u),i);
   }
  }
  if(!reduced&&shot.kind==='radar')emit(3,head,up,s*(.5+2*(f*4%1)),0x86dae5,.25*(1-f*4%1),i);
 }
 // Three compact heads on a single observed curve. Do not duplicate journal
 // events, hit effects, damage or camera impulses.
 function burstTrail(c,t,s,tint,reduced){
  const {shot,curve}=c;
  const guided=shot.kind==='radar'||shot.kind==='computer';
  const limit=end;
  for(let j=0;j<3&&n<limit;j++){
   const local=.085+(t-.085-j*spacing)*burstSpeed;
   if(local<=.085)break;
   if(local>=.7)continue;
   const f=flightProgress(local,shot);
   const wet=shot.underwater&&f>=(curve.entry||0)&&f<=(curve.exit??1);
   const cold=shot.underwater,base=cold?0x96deeb:tint;
   curve.getPoint(f,head);
   end=limit;
   emit(1,head,null,s*(cold?.72:1.05),base,reduced?.29:cold?.68:1.33);
   // Leave a head for each following round when many units fire at once.
   end=limit-(2-j);
   if(!reduced&&n<end){
    if(cold){
     curve.getPoint(f-Math.min(f,wet?.054:guided?.035:.029),p);
     emit(6,head,p,s*(wet?.22:.32),base,.61);
    }else{
     const available=end;
     end=Math.min(available,n+Math.ceil((available-n)/(3-j)));
     whiteTrail(c,f,s,true,guided);
     end=available;
    }
   }
  }
  end=limit;
 }
 function trail(c,f,s,tint,reduced){
  if(f<=0)return;
  const {shot,curve,i}=c;
  curve.getPoint(f,head);
  const wet=shot.underwater&&f>=(curve.entry||0)&&f<=(curve.exit??1);
  if(wet){wake(c,f,s,reduced);return}
  if(shot.underwater){
   // A released store coasts unpowered until it physically reaches the sea.
   curve.getPoint(Math.max(0,f-.029),p);
   emit(6,p,head,s*.24,0xcbe0e8,.78);
   emit(1,head,null,s*.96,0xbcd9ee,reduced?.26:.65);return;
  }
  if(shot.ram||shot.skipFlash){
   emit(1,head,null,s*1.5,0xe4ebf1,reduced?.27:.88);
   return;
  }
  if(rocket(shot)){booster(c,f,s,reduced);return}
  if(shot.large&&shot.reentry){
   // Re-entry retains the incandescent nose, never another launch cloud.
   curve.getPoint(Math.max(0,f-.008),axis).sub(head).normalize();
   const heat=clamp((f-.25)*1.5);
   p.copy(head).addScaledVector(axis,-s*.96);
   emit(1,p,null,s*(1+3.4*heat),0xff481c,heat*(reduced?.28:1.31));
   if(reduced)return;
   basis();
   for(const sign of [-1,1]){
    q.copy(p).addScaledVector(axis,s*3.42).addScaledVector(side,sign*s*.67);
    emit(5,p,q,s*.42,0xff6b31,heat);
   }
   return;
  }
  if(shot.kind==='inertial'){
   // A specular point, never a burning exhaust or a painted route.
   emit(1,head,null,s*2.82,0xff384d,reduced?.42:1.52);
   if(!reduced)emit(1,head,null,s*1.1,0xffd5cc,1);
   return;
  }
  const radar=shot.kind==='radar',computer=shot.kind==='computer',guided=radar||computer;
  emit(1,head,null,s*(guided?2.24:2.7),tint,reduced?.27:1.48);
  if(reduced||n>=end)return;
  if(railgun(shot)){
   curve.getPoint(Math.max(0,f-.057),p);
   emit(5,head,p,s*.68,0xa9ebff,1.38);
   compression(c,f,s,false);
   return;
  }
  whiteTrail(c,f,s,false,guided);
  if(!guided||n>=end)return;
  if(radar){
   if(!shot.pendingImpact&&f>.36){
    const u=(f-.36)/.64;
    emit(3,c.b,up,s*(1.26+6*(1-u)**2),0xff7557,.68*Math.sin(Math.PI*u),i);
   }
  }
  // Short transverse flashes mark the bends in each guidance path.
  for(const k of radar?radarTurns:computerTurns){
   const u=(f-k)/.16;
   if(u< -1e-8||u>1)continue;
   curve.getPoint(k,anchor);
   curve.getPoint(k+.03,axis).sub(anchor);basis();
   for(const sign of [-1,1]){
    p.copy(anchor).addScaledVector(side,sign*s*(.55+Math.abs(u)));
    q.copy(p).addScaledVector(side,sign*s*1.6);
    emit(0,p,q,s*.42,tint,1.1*(1-Math.abs(u)));
   }
  }
 }
 function impact(c,age,s,water,hit,reduced,density){
  const {b,i,shot}=c,remain=1-age;
  const spray=water||!hit&&Math.abs(b.y)<.01;
  const hot=hotRay(shot)&&!water,cold=!hot&&coldBurst(shot.kind,water);
  const deflect=hit&&!shot.blast&&(shot.cue==='shatter'||shot.cue==='equipment');
  const hue=spray?0x6ddaff:hit?cold?0x57dcff:0xff861b:0xd2b69f;
  const flash=(!shot.timing||shot.timing.mass&&(shot.large||!density))?1-clamp((age-.09)/.31):
    shots>6?1-clamp((age-.021)/.069):1-clamp((age-.034)/.117);
  if(reduced){
   emit(1,b,null,s*(hit?2:1.3),hue,.33*remain);return;
  }
  // Glancing equipment strikes have a short directional fan instead of
  // the explosive flash. Orient it along the observed incoming flight path.
  if(deflect){
   c.curve.getPoint(.96,axis).sub(b);axis.y=0;
   if(axis.lengthSq()<.0001)axis.set(0,0,1);
   axis.normalize();side.crossVectors(axis,up).normalize();
   for(let j=0;j<15&&n<end;j++){
    const f=clamp(age/(.24+.36*((j*31)%17)/17));
    const d=(3+5*(j%7)/7)*(.63*burstFront(age)+.37*f)*s;
    p.copy(b).addScaledVector(axis,-d).addScaledVector(side,d*.57*Math.cos(j*7));
    p.y+=s*(.3+(1.5+1.2*Math.sin(j*11))*burstFront(age)-.29*f*f);
    q.copy(b).lerp(p,.24+.66*f);
    emit(5,q,p,s*(j%3?.22:.44),cold?0x83eeff:j%3?0xffc670:0xd5f4ff,(1-f)*1.3);
   }
   return;
  }
  const inertial=hit&&!water&&shot.kind==='inertial';
  const front=burstFront(age);
  if(inertial&&shot.large){
   // A transient planar pressure pulse, independent of the recorded area
   // shell. The second, paler condensation front follows the initial shock.
   for(let j=0;j<2&&n<end;j++){
    const u=age-j*.075;
    if(u<0||u>.85)continue;
    const radius=s*((1-Math.exp(-4.2*u))*22+u*4);
    emit(3,b,up,radius,j?0xffcc9d:0xff7c3d,(1-u/.85)**2*(j?.61:1.08),i+j);
    emit(3,b,up,radius*.936,0xffebcc,(1-u/.85)**3*.42,i+j);
   }
  }
  // The shock shell for an area event is drawn at its actual radius by wave.js.
  if(hit){
   const snap=clamp(1-age/.16);
   // Keep exactly one core per contact, even during a staggered salvo.
   emit(1,b,null,s*(5+7*front+age*2),hue,flash*(1.26+snap*1.26));
  }
  if(!shot.blast){
   emit(3,b,up,s*(hit?front*8+age*4:.42+Math.sqrt(age)*7.2),hue,(hit?.54*clamp(1-age/.48)**2:.62*remain*remain),i);
   if(hit)emit(3,b,slope,s*(front*5.6+age*5.1),cold?0xceffff:0xffd799,.48*clamp(1-age/.36)**2,i+.38);
  }
  if(hit){
   const limit=Math.min(Math.ceil((inertial?94:water?39:cold?83:65)*profile.density),Math.floor((end-n)*.65));
   const reach=s*(inertial?shot.large?1.59:1.34:water?.68:1);
   radiantBurst(i,age*1.058,cold,water,limit,(x,y,z,X,Y,Z,r,dye,power)=>{
    p.set(b.x+x*reach,b.y+y*reach,b.z+z*reach);
    q.set(b.x+X*reach,b.y+Y*reach,b.z+Z*reach);
    emit(5,p,q,s*r*(inertial?1.25:1),dye,power*(inertial?1.22:1));
   });
  }
  if(hit&&!cold&&!hot&&age<.77){
   // Delayed, unequal pockets of burning gas. The lower pocket dies first,
   // then the hotter upper rolls open into the existing smoke plume.
   const scale=s*(shortBurst(shot)?.74:inertial?1.28:1);
   for(let j=0;j<8&&n<end;j++){
    const theta=i*1.61+j*2.39996,h=.5+.5*Math.sin(theta*4.9);
    const u=(age-(j%4)*.023)/(.4+.29*h);
    if(u<=0||u>=1)continue;
    const swell=1-Math.exp(-7*u),lift=scale*swell;
    const ring=(1.15+2.9*h)*lift;
    p.set(b.x+ring*Math.cos(theta),b.y+lift*(.31+u*(3.2+4.6*h)),b.z+ring*Math.sin(theta));
    const heat=(1-u*u)*(1-.38*u);
    emit(2,p,null,scale*(1.38+2.59*swell+.92*u)*(1.16-.48*h),
     u>.56?0xe33b0c:j%3?0xff5713:0xffae3d,heat*(j%2?.67:.88),i+j+u*.63);
   }
  }
  // Tight, cool jets rise at the exact observed near-miss point.
  if(shot.timing&&spray&&!hit&&!water&&age<.65){
   for(let j=0;j<7&&n<end;j++){
    const a=j*2.4+i,h=.65+.32*Math.sin(a*1.9);
    const t=age/.65,dy=17*s*h*t*(1-t),r=s*t*(.6+(j%3)*.68);
    p.set(b.x+r*Math.cos(a),b.y+dy,b.z+r*Math.sin(a));
    q.copy(b).lerp(p,t*.87);
    emit(5,p,q,s*(.25+.39*t),j%2?0x9ac3db:0xe8faff,(1-t)*.91);
   }
  }
  // Ballistic debris has an analytic velocity, drag and gravity. Misses throw
  // up a narrower, cooler water column or dust instead of a damage flash.
  const count=Math.ceil((hit?27:14)*profile.density);
  for(let j=0;j<count&&n<end;j++){
   const angle=i*1.84+j*2.39996,k=.5+.5*Math.sin(j*93.1+i);
   const glowing=hit&&!spray;
   const life=.32+.43*k;
   if(glowing&&age>=life)continue;
   const travel=(spray?3.3:hit?17.2:4.2)*(.41+.85*k)*s;
   const speed=(spray?11.7:hit?8.1:3.4)*s*(.47+.55*Math.cos(j*4.14+i));
   const dt=Math.min(age,glowing?.022+.034*k:.018+.094*k);
   const gravity=(water?1.1:spray?9.6:glowing?1.12:6.3)*s;
   const place=(v,a)=>{
    const d=travel*(inertial?.93*(1-Math.exp(-4.6*a))+.49*a:glowing?a*(1-.13*a):a*(1-.31*a));
    v.set(b.x+d*Math.cos(angle),b.y+speed*a-gravity*a*a,b.z+d*Math.sin(angle));
   };
   place(p,age);place(q,Math.max(0,age-dt));
   if(spray&&!water&&p.y<0)continue;
   emit(0,p,q,s*(spray?.51:j%4?.37:.66),spray?0xb8efff:j%4?hue:cold?0xd5ffff:0xffedd4,glowing?1.37*(1-(age/life)**2):remain*(spray?.61:1.63));
  }
 }
 function paint(active,clock,scale,visible,reduced,tail=Infinity,density=0){
  n=0;retiring.length=0;rocketLaunches.clear();launches.clear();railLaunches.clear();burstLaunches.clear();impacts.clear();
  let lanes=0,weight=0;
  // Reserve the core of each live shot. Recycle capacity from cooling
  // impacts for the first shock front and the new muzzle flashes.
  let mass=false;
  for(const c of active)if(c.shot.timing?.mass){mass=true;break}
  if(mass)for(const c of active){
   const t=c.time??clock;
   c.weight=t<.7?(t<.18?6:2):t<.76?(c.shot.hits||c.shot.blast?14:4):t<.9?3:t<1?1.5:.65;
   weight+=c.weight;
  }
  for(const c of active){
   if((c.time??clock)<.7){lanes++;continue}
   if(c.shot.pendingImpact)continue;
   // A single time bucket must not suppress subsequent arrivals on the same hull.
   const key=c.shot.timing?c:c.b;
   const previous=impacts.get(key);
   if(!previous||c.shot.hits>previous.shot.hits)impacts.set(key,c);
  }
  const share=(capacity-active.length)/Math.max(1,weight);
  const flat=Math.max(1,Math.floor(capacity/Math.max(1,lanes+impacts.size)));
  for(const c of active){
   if(n>=capacity||!gain)break;
   const {shot,a,b,time:t=clock}=c;
   if(t<.04||t>=1&&(!Number.isFinite(tail)||reduced))continue;
   const per=mass?Math.max(1,1+Math.floor(share*c.weight)):flat;
   const age=clamp((t-.7)/.3);
   const f=t<.7?flightProgress(t,shot):1;
   const water=t<.7?shot.underwater&&a.y<=0:b.y<0||shot.underwater&&b.y===0;
   const stacked=c.overlap??1;
   const waterLight=t>=.7&&water?.41:1;
   attenuation=waterLight*stacked;
   const rail=railgun(shot),burst=t<.7&&shortBurst(shot);
   const tint=water?0x34dcff:hotRay(shot)?0xff5215:rail?0x59cfff:
     shot.large?0xff6227:palettes[shot.kind]??0xff922d;
   // Tighten the halo only where many events share a screen area.
   // At inspection distance the original radius and peak are restored.
   const packed=shot.timing?.mass&&!shot.large;
   const s=shot.timing?.mass?scale*(packed?1.24*(1-.28*density)*(.70+.30*stacked):1.49):scale*(shot.timing?(shots<=6?1.40:1.08):(shot.large?1.49:1.24)*(active.length<=6?1.30:1));
   const endpoint=b;
   const hit=shot.hits>0||!!shot.blast;
   const start=n;
   // Reserve a projectile for every visible lane before spending detail.
   end=Math.min(capacity,start+per);
   // One hull may fire both conventional and electromagnetic mounts.
   const fired=burst?burstLaunches:rail?railLaunches:rocket(shot)?rocketLaunches:launches;
   if(!reduced&&t<.64&&!shot.skipFlash&&shot.kind!=='ray'&&(shot.timing||!fired.has(a))&&visible(a,9*s)){
    fired.add(a);
    const budget=end;
    if(burst){
     end=f===0?budget:budget-3;
     burstFlash(c,t,s,tint,water);
    }else if(rocket(shot)){
     end=f===0?budget:Math.min(budget-1,start+Math.floor(per*.55));
     boosterCloud(c,t,s);
    }else{
     end=start+Math.floor(per*.18);if(!shot.timing||shot.timing.mass||shot.slot===0&&shot.kind==="lobbed")muzzleSmoke(c,t,s,water);
     end=f===0?budget:Math.min(budget-1,start+Math.floor(per*.44));launch(c,t,s*(shot.timing&&!shot.timing.mass?(shot.slot>0?.56:.87):1),tint,water);
    }
    end=budget;
   }
   if(t<.7){
    if(shot.kind==='ray')beam(c,t,s,tint,reduced);
    else if(burst)burstTrail(c,t,s,tint,reduced);
    else trail(c,f,s,tint,reduced);
    continue;
   }
   if(!reduced&&!shot.skipFlash&&!shot.pendingImpact&&!shot.ram&&!shot.underwater&&
      shot.kind==='ray'&&t<.794&&visible(endpoint,12*s)){
    const dt=(t-.7)*1.058/.3;
    if(dt<.328)retiring.push(c,dt,s,attenuation*(shot.timing&&shots>6?(shot.timing.mass?1-density*.5:.48):1));
   }
   const key=shot.timing?c:endpoint;
   if(impacts.get(key)!==c||!visible(endpoint,(shot.large?25:12)*s))continue;
   impacts.delete(key);
   if(shot.timing&&shots>6)attenuation*=shot.timing.mass?1-density*.5:.48;
   const seconds=shot.timing?(t-.7)*1.058/.3:age*1.058+(t>=1?tail:0);
   // At contact, let the last unpowered wisps thin behind the flash.
   // Only use spare capacity and leave the impact core its own budget.
   if(!reduced&&!water&&!shot.skipFlash&&!shot.ram&&!shot.underwater&&!shot.timing?.mass&&
      seconds<.38&&per>=48&&(shot.kind==='radar'||shot.kind==='computer')){
    const full=end;
    end=Math.min(full,n+Math.min(24,Math.floor(per*.16)));
    vapour(c,1,s,shortBurst(shot),seconds/.38);
    end=full;
   }
   if(usesRadiantImpact(shot,water,reduced)){
    radiantImpact(c,seconds,s);
   }else{
    end=Math.min(capacity,start+(mass&&t>=1?per:Math.floor(per*.24)));
    if(!reduced)lingeringCloud(c,seconds,s*.8);
    if(shot.timing?.mass)attenuation=waterLight*stacked*(1-density*.66*clamp((age-.065)/.32));
    else if(shot.timing&&shots>6)attenuation=1-.66*clamp((age-.065)/.32);
    if(t>=1)continue;
    end=Math.min(capacity,start+per);impact(c,age,s,water,hit,reduced,density);
   }
   // Let the last fronts roll out after contact. Preserve core and burst budgets.
   if(!reduced&&!water&&!shot.skipFlash&&!shot.ram&&!shot.underwater&&!shot.timing?.mass&&
      seconds<.18&&per>=64&&n<end&&rail){
    const full=end;
    end=Math.min(full,n+Math.min(10,Math.floor(per*.1)));
    compression(c,1+seconds/.44,s,false);
    end=full;
   }
  }
  end=streamLimit;
  for(let j=0;j<retiring.length&&n<end;j+=4)residualBeam(retiring[j],retiring[j+1],retiring[j+2],retiring[j+3]);
  retiring.length=0;
  geometry.instanceCount=n;layer.visible=n>0;
  if(n)for(const attr of [origin,delta,hue,style]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true;
  }
 }
 return {paint,get count(){return n}};
}

return attackEffects})();function vp(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",h=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",u=Math.floor(a.x/i),f=Math.floor(a.z/i),d;for(let g=u-1;g<=u+1&&!d;g++)for(let y=f-1;y<=f+1&&!d;y++){let m=e.get(h+g+","+y);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(d=m)}d?r.sharedImpact=d:e.set(h+u+","+f,r)}}function Mp(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function bp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function Sp(n,t,e,i=1/0){let s=t.filter(p=>p.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(p,M)=>{let S=new Mn({transparent:!0,depthTest:!1,depthWrite:!1,side:Ee,blending:Hr}),x=new di(p,S,r);return x.count=0,x.instanceMatrix.setUsage(In),x.frustumCulled=!1,x.renderOrder=M,n.add(x),x},a=o(new Dr(.94,1,64).rotateX(-Math.PI/2),10),l=o(new Vs(1,20,12),9),c=o(new Vs(1,12,8),11),h=new oe,u=new Je,f=[5696255,2528767,11270911].map(p=>new Ot(p)),d=[16764800,16751680,16772522].map(p=>new Ot(p)),g=(p,M,S,x,v)=>{p.setMatrixAt(M,h.makeScale(x,x,x).setPosition(S)),p.setColorAt(M,v)},y=s.some(p=>p.shot.timing?.mass),m=new Ot;return(p,M,S,x=!1)=>{let v=1-p;a.material.opacity=v**.55,l.material.opacity=.19*v,c.material.opacity=Math.max(0,1-p*2.7),y&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let w=0,_=p;if(!x&&(y||p>0&&p<1))for(let{shot:b,b:E}of s){let T=y&&b.timing?(S-b.timing.arrival)/1058:_;if(b.pendingImpact||!(T>0&&T<1))continue;let C=b.blast.radius*Math.sqrt(Math.min(1,T*1.35)),L=Math.max(e*.012,b.blast.radius*.26)*(1+T);if(M&&!M.intersectsSphere(u.set(E,Math.max(C,L))))continue;let P=b.underwater||b.blast.center.z<0?f:d;if(y){let A=1-T;g(a,w,E,C,m.copy(P[0]).multiplyScalar(A**.55)),g(l,w,E,C,m.copy(P[1]).multiplyScalar(.19*A));let R=Math.max(0,1-T*2.7);g(c,w,E,R?L:0,m.copy(P[2]).multiplyScalar(R))}else g(a,w,E,C,P[0]),g(l,w,E,C,P[1]),g(c,w,E,L,P[2]);if(++w===r)break}for(let b of[a,l,c])b.count=w,b.visible=w>0&&b.material.opacity>0,b.visible&&(b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0)}}function wp({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,strength:h=.7,profile:u=ii.standard}){let f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),d=new Set(o.filter(J=>J.symbol?.shadow||["shadow","classified"].includes(J.observationLevel)).map(J=>J.id)),g=new Map(o.map(J=>[J.id,new V(J.x,J.z,J.y)])),y=new an().setFromPoints([...g.values()]),m=({x:J,y:ct,z:Et})=>new V(J,Et,ct);for(let{blast:J}of a)if(J){let ct=m(J.center);y.expandByPoint(ct.clone().addScalar(J.radius)),y.expandByPoint(ct.clone().subScalar(J.radius))}let p=Math.max(6,y.getSize(new V).length()),M=new zn;n.add(M);let S=[],x=[],v=[],w=[],_=new Map;function b(J,ct,Et){S.push(J.x,J.y,J.z,ct.x,ct.y,ct.z),x.push(Et.r,Et.g,Et.b,Et.r,Et.g,Et.b)}let E=o.some(J=>J.form&&!J.projectileState&&J.beforeLayout&&JSON.stringify(J.form.layout)!==JSON.stringify(J.beforeLayout)),T=E?o.map(J=>J.form&&!J.projectileState&&J.beforeLayout?{...J,form:{...J.form,layout:J.beforeLayout}}:J):o,C=0,L=!0,P=0,A=1/0,R=Xl(M,[]),U=ql(M,u.puffs),D=p*.013,G=a.some(J=>J.timing?.mass),F=new Map,k=Mp(),B=1,H=1,q=0;o.forEach(J=>{let ct=g.get(J.id),Et=!J.symbol?.shadow&&!["shadow","classified"].includes(J.observationLevel),Ft=J.surface??0;if(Et&&!J.projectileState&&ct.y!==Ft){let jt=new V(ct.x,Ft,ct.z);b(ct,jt,new Ot(8302525)),y.expandByPoint(jt)}let St={p:ct.clone(),origin:ct,u:J,known:Et,visible:!1,index:v.length,priority:0};v.push(St),F.set(J.id,St)});let z=new Map,K=new Map,et=a.map((J,ct)=>{let Et=g.get(J.actorId),Ft=J.blast?m(J.blast.center):g.get(J.targetId);if(J.blast&&!J.reentry){let te=new Ot(16763761),Ce=p*.018;for(let Tn of[new V(Ce,0,0),new V(0,Ce,0),new V(0,0,Ce)])b(Ft.clone().sub(Tn),Ft.clone().add(Tn),te)}if(d.has(J.actorId)&&(J={...J,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),J.kind==="computer"&&F.get(J.actorId)?.u.branch==="air"){let te=-(K.get(J.actorId)??-1);K.set(J.actorId,te),J={...J,airLaunch:!0,releaseSide:te}}if(d.has(J.targetId)&&!J.blast&&(J={...J,pendingImpact:!0}),!J.hits&&!J.blast&&!J.ram&&!J.pendingImpact&&Math.abs(Ft.y)<.01){let te=Number.isFinite(J.spread)?J:Ft;if(!z.has(te)){let Ce=new V(Et.z-Ft.z,0,Ft.x-Et.x);Ce.lengthSq()||(Ce.x=1),z.set(te,Ft.clone().addScaledVector(Ce.normalize(),p*(Number.isFinite(J.spread)?.095*J.spread:.079)))}Ft=z.get(te)}let St=pp(Et,Ft,J),jt=new an,$t=new V;for(let te=0;te<=u.segments;te++)St.getPoint(te/u.segments,$t),jt.expandByPoint($t),w.push($t.x,$t.y,$t.z);y.union(jt);let be={curve:St,shot:J,a:Et,b:Ft,i:ct,box:jt.expandByScalar(p*.1)};return J.large&&(J.pendingImpact||J.reentry)&&_.set(J.reentry?J.actorId:J.targetId,be),be});for(let J of v)J.known&&J.u.projectileState&&(J.leg=_.get(J.u.id));G&&vp(et,D);let tt=new Map;for(let{shot:J}of et)J.timing&&J.hits>0&&!J.pendingImpact&&tt.set(J.targetId,Math.max(tt.get(J.targetId)??0,J.timing.arrival));for(let{shot:J}of et)!J.timing&&J.hits>0&&tt.has(J.targetId)&&tt.set(J.targetId,Math.max(tt.get(J.targetId),1242));let Q=new Map;if(G){for(let J of o)Number.isFinite(J.replayHitMs)&&tt.set(J.id,J.replayHitMs);for(let{shot:J}of et)if(J.timing?.mass&&!J.skipFlash){let{start:ct,arrival:Et}=J.timing,Ft=J.kind==="ray"?ct+(Dn-.085)*(Et-ct)/.615:ct;Q.set(J.actorId,Math.max(Q.get(J.actorId)??0,Ft))}for(let J of o)["sunk","destroyed","rebuilding"].includes(J.status)&&Q.has(J.id)&&tt.set(J.id,Math.max(tt.get(J.id)??1242,Q.get(J.id)))}let nt=Sp(M,et,p,u.waves);function ot(J,ct){let Et=new ue;return Et.setAttribute("position",new ee(J,3)),Et.setAttribute("color",new ee(ct,3)),Et}let mt=new $n(ot(S,x),new Hn({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));mt.renderOrder=5,M.add(mt);let Y=Math.min(1,Math.max(0,h))/.7,st=yp(M,u,et.length,Y),ft=y.getCenter(new V),$=y.getBoundingSphere(new Je).radius,dt=et.length===1&&_.size===1?v.find(J=>J.leg):null,ht=new V,it=new V,ut=!1;function Dt(){ut=!1}e.addEventListener?.("start",Dt);function wt(){if(!dt||!ut||f?.matches)return;let{curve:J,shot:ct}=dt.leg,Et=ps(P,ct);J.getPoint(Et,it);let Ft=ct.reentry?1-Et*Et:Et*(2-Et),St=Ft*Ft*(3-2*Ft);it.y+=p*(ct.reentry?-.082*Math.sin(Math.PI*Et):.105*(1-Ft));let jt=p*((ct.reentry?1.26:.91)*(1-St)+.51*St);e.target.copy(it),t.position.copy(it).addScaledVector(ht,jt/Math.min(1,t.aspect)),t.lookAt(it)}function W(){Yt=null,mt.material.opacity=.34;let J=new V(.5,.65,1).normalize();if(o.length===2){let te=v[1].origin.clone().sub(v[0].origin);te.y=0,te.lengthSq()>.01&&(te.normalize(),J.set(-te.z,0,te.x),J.z<0&&J.negate(),J.addScaledVector(te,-.32),J.y=.61,J.normalize())}let ct=new V().crossVectors(t.up,J).normalize(),Et=new V().crossVectors(J,ct),Ft=Math.tan(t.fov*Math.PI/360),St=new V,jt=Math.max(1.2,p*(o.length===2?.151:.105)),$t=Math.max(6,$*1.26);function be(te,Ce,Tn){St.set(te,Ce,Tn).sub(ft),$t=Math.max($t,St.dot(J)+Math.max((Math.abs(St.dot(ct))+jt)/(.89*Ft*t.aspect),(Math.abs(St.dot(Et))+jt)/(.85*Ft)))}for(let te=0;te<S.length;te+=3)be(S[te],S[te+1],S[te+2]);for(let te=0;te<w.length;te+=3)be(w[te],w[te+1],w[te+2]);for(let{origin:te}of v)be(te.x,te.y,te.z);if(a.some(te=>te.blast)&&($t=Math.max($t,1.12*$/Math.sin(Math.atan(Ft*Math.min(1,t.aspect))))),B=$t,e.target.copy(ft),t.position.copy(ft).addScaledVector(J,$t),e.minDistance=.8,e.maxDistance=Math.max($t*5,200),t.far=Math.max(1e4,$t*12),t.updateProjectionMatrix(),dt){ut=!0;let{a:te,b:Ce}=dt.leg;ht.set(te.z-Ce.z,0,Ce.x-te.x),ht.z<0&&ht.negate(),ht.lengthSq()||(ht.z=1),ht.normalize(),ht.y=.88,ht.normalize(),wt()}e.update(),r()}let Yt=null;function Xt(J){let ct=v.find(Ce=>Ce.u.id===J);if(!ct?.known||!ct.u.form?.layout?.plan)return;let{p:Et,u:Ft}=ct;Dt(),Yt=J,mt.material.opacity=.06;let St=D*Math.max(1,Ft.form.length),jt=2.1-(Ft.heading||0)*Math.PI/180,$t=new V(Math.sin(jt),.68,Math.cos(jt)).normalize(),be=ct.leg?ct.leg.shot.reentry?66:23:Ft.branch==="army"?4.9:3.65,te=Math.max(1.2,St*be/Math.min(1,t.aspect*.73));e.target.copy(Et),Ft.branch!=="air"&&(e.target.y+=D*.34),t.position.copy(e.target).addScaledVector($t,te),e.update(),r()}W();let Qt=new V,yt=new V,Ht=0,At=new oe,Bt=new oe,O=new Je,I=new fn,rt=new V,Tt=[],vt,Rt,It=[],gt={point:new V,tile(J){return rt.copy(J).applyMatrix4(Bt),Math.floor((1+rt.x)*vt/112)+4096*Math.floor((1-rt.y)*Rt/112)}},_t;function Ct(J,ct){return I.intersectsSphere(O.set(J,ct))}let X=[];if(G&&E)for(let[J,ct]of o.entries()){if(!ct.beforeLayout||!ct.form||JSON.stringify(ct.form.layout)===JSON.stringify(ct.beforeLayout))continue;let Et=ct.branch==="air"?Q.get(ct.id)??568:tt.get(ct.id)??1242;X.push({i:J,at:Et})}let bt=X.length?T.slice():null;function Mt(){let J=bt??(C===2?o:T),ct=[],Et=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,Ft=J.map(($t,be)=>{!G&&C===1&&$t.branch==="air"&&($t=o[be]);let te={...$t,lod:"far"},Ce=v[be].p,Tn=D*Math.max(1,$t.form?.length??1);if(!$t.form||$t.symbol?.shadow||!Ct(Ce,Tn*3))return te;rt.copy(Ce).applyMatrix4(t.matrixWorldInverse);let yi=2.8*Tn*Et/Math.max(.1,-rt.z);return yi>=u.midPx&&ct.push({v:te,extent:yi}),te});ct.sort(($t,be)=>be.extent-$t.extent);let St=0,jt=0;for(let{v:$t,extent:be}of ct){let te=$t.form.kind==="city";St<u.detail&&be>=u.nearPx&&(!te||u.shadow===2)?($t.lod="near",St++):jt<u.medium&&(!te||u.shadow>0)&&($t.lod="medium",jt++)}R.configure(Ft,u.shadow),L=!1;for(let[$t,be]of Ft.entries())v[$t].far=be.lod==="far"}function Ut(J,ct=!0,Et=1/0){P=J,A=Et,q=po(J,Et),H=t.position.distanceTo(e.target)/B;for(let ie of v)ie.priority=ie.u.id===Yt?100:0;for(let ie of v)if(ie.leg){let{curve:se,shot:ve}=ie.leg,De=ve.timing?Yh(q,ve):J,me=ps(De,ve);ie.legTime=De,ie.hidden=ve.reentry?De>=.7:me<=0,se.getPoint(me,Qt),Yt===ie.u.id&&(yt.subVectors(Qt,ie.p),t.position.add(yt),e.target.add(yt)),ie.p.copy(Qt),se.getPoint(Math.min(1,me+.002),yt).sub(se.getPoint(Math.max(0,me-.002),Qt)),ie.pitch=Math.atan2(yt.y,Math.hypot(yt.x,yt.z))}wt(),t.updateMatrixWorld();let Ft=At;Bt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ft.equals(Bt)||(L=!0,Ft.copy(Bt)),I.setFromProjectionMatrix(Bt);let St=!!f?.matches,jt=Math.max(0,(J-.7)/.3);nt(St||!Y?0:jt,I,q,St||!Y);let $t=Math.min(1,jt/.91),be=J>=.7?2:J>=.32?1:0;if(G)for(let{i:ie,at:se}of X){let ve=q>=se?o[ie]:T[ie];bt[ie]!==ve&&(bt[ie]=ve,L=!0)}else E&&C!==be&&(C=be,L=!0);L&&Mt(),R.begin(G?1:1-$t*$t*(3-2*$t)),U.begin(u.density);let te=0;for(let[ie,se]of v.entries()){let{p:ve,origin:De,u:me,known:hn}=se;if(se.hidden){se.visible=!1;continue}se.leg||ve.copy(De);let Nn=tt.get(me.id),An=Nn===void 0?J<.7:q<Nn,Be=Nn===void 0?$t:Math.min(1,Math.max(0,(q-Nn)/963)),gn=Be*Be*(3-2*Be),En=hn?An?me.beforeStatus:me.status:void 0,go=hn&&(An?me.beforeFire:me.fire),Vi=D,Gi=0,Un=!1,gs=En==="sunk"&&me.navalKind==="air";if(se.leg)Gi=se.pitch,Vi*=1.46;else if(En==="destroyed"&&me.projectileState){se.visible=!1;continue}else if(En==="destroyed"&&me.branch!=="air"||En==="rebuilding")Vi*=1-gn,Un=Be>=1,Un&&(Vi=D);else if(En==="sunk"&&me.navalKind==="land")Un=!0;else if(En==="sunk"&&!gs)Un=Be>=1||me.beforeStatus==="sunk",Un||(ve.y-=gn*D*5,Vi*=1-gn*.35,Gi=-.9*gn);else if(gs||En==="destroyed"&&me.branch==="air"){let j=me.surface??0,xt=(at,lt)=>{at.copy(De),at.y+=(j-De.y)*lt*lt};if(xt(ve,Be),Gi=-1.25*Be,Ct(ve,D*12))for(let at=1;at<=10;at++){let lt=Be-at*.054;if(lt<0)break;xt(Qt,lt),U.puff(Qt.x,Qt.y,Qt.z,D*(.34+at*.055)*(1-(G?Be:jt)),at%2?3422528:5329753)}Be>=1&&(Un=!0,Gi=0)}else if(ve.y>=0&&Ct(ve,D*12)){let j=se.far?Math.floor(J*6*u.farHz)/u.farHz:J*6;U.damage(ve,D,j,En==="heavy",go,me.branch==="air"?me.heading??0:null)}if(se.visible=Ct(ve,D*3*Math.max(1,me.form?.length??1)),!se.visible)continue;(!Un||te++<u.wrecks)&&R.set(ie,ve,Vi,Gi,Un);let N=gs||me.branch==="air"?"\u589C\u843D":En==="sunk"&&me.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";se.caption=!se.leg||se.legTime>=.7||se.legTime<.085||Yt===me.id,se.text=hn?me.name+"  \xB7  "+(Un?N:ve.y===De.y?me.level:(ve.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(ve.y).toFixed(1)):me.name}R.finish(),R.animate(J*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(R.models)&&(s.domElement.dataset.fieldModels=R.models),Tt.length=0;function Ce(ie,se){let ve=F.get(ie);ve?.known&&se>ve.priority&&(ve.priority=se)}let Tn=G&&Yt===null&&H>.56,yi=Tn?Math.min(1,(H-.56)/.34):0;for(let ie of et){if(!I.intersectsBox(ie.box))continue;let se=ie.time=ie.shot.timing?Yh(q,ie.shot):P;se<.04||se>=1&&(St||!Number.isFinite(Et))||se>=.7&&(ie.shot.pendingImpact||!Ct(ie.b,p*(ie.shot.large?.68:.18)))||se>1.57||(se<.7&&(ie.progress=ps(se,ie.shot)),!(se<.7&&ie.shot.kind!=="ray"&&!Ct(ie.curve.getPoint(ie.progress,Qt),p*.23)&&(se>=.47||!Ct(ie.a,p*.13)))&&(se<.7&&!ie.shot.skipFlash&&Ce(ie.shot.actorId,se<.3?5:2),!ie.shot.pendingImpact&&se>=.38&&se<.88&&Ce(ie.shot.targetId,se<.7?3:ie.shot.hits?8:4),!(Tn&&se>=.7&&ie.sharedImpact&&Ct(ie.sharedImpact.b,0))&&Tt.push(ie)))}if(G&&(vt=i.clientWidth,Rt=i.clientHeight,k(Tt,gt,yi)),st.paint(Tt,J,D,Ct,St,Et,yi),Ht=mp(J,Tt,Y,St,Ct),l){let ie=0;if(!St&&Y)for(let{a:se,b:ve,shot:De,time:me}of Tt){let hn=me<.7,Nn=hn?De.kind==="ray"?Math.max(0,1-Math.abs(me-Dn)*12):Math.max(0,1-Math.max(0,me-.08)/.14):Math.max(0,1-(me-.7)/(De.timing?.045:.13));if(!Nn||hn&&De.reentry)continue;let An=hn?se:ve;if(De.underwater||Math.abs(An.y)>.02||!Ct(An,D*10)||(hn?De.skipFlash:!De.hits&&!De.blast||De.pendingImpact))continue;let Be=!1;for(let gn=0;gn<ie;gn++)if(l[gn].x===An.x&&l[gn].y===An.z){l[gn].w=Math.max(l[gn].w,Nn*Y),Be=!0;break}if(!Be&&(l[ie++].set(An.x,An.z,D*(hn?9:13),Nn*Y),ie>=l.length))break}for(;ie<l.length;ie++)l[ie].w=0}U.finish(),ct&&r()}function Lt(){let J=i.clientWidth,ct=i.clientHeight;_t??=El(i,!0);let Et=bp(v.length,u.labels,J,ct,H);_t.start(J,ct,c,{x:e.target.x,y:e.target.z},Et),It.length=0;for(let St of v)!St.visible||!St.caption||(Qt.copy(St.p).project(t),!(Math.abs(Qt.x)>1||Math.abs(Qt.y)>1||Math.abs(Qt.z)>1)&&(St.px=(1+Qt.x)*J/2,St.py=(1-Qt.y)*ct/2,St.rank=St.priority*2+1-Qt.z,It.push(St)));(v.length>18||Yt!==null)&&It.sort((St,jt)=>jt.rank-St.rank||St.index-jt.index);let Ft=v.length<=8?Math.min(71,ct*.125):24;for(let St of It){let jt=v.length>18&&H>.68&&St.priority<8?St.u.name:St.text;_t.caption(St.px,St.py,jt,St.known?St.u.side:"unknown",Ft,Yt===St.u.id)}_t.finish()}function Nt(){Ut(P,!1,A)}function Wt(J){let ct=G&&Number.isFinite(q)&&q>2300?1+(q-2300)*.3/1058:P,Et=s?.domElement;return G&&s?.software&&Et?.style?(Jh(t,ct,Ht,()=>{let Ft=t.projectionMatrix.elements,St=Ht?-Ft[8]*i.clientWidth*.5+"px "+Ft[9]*i.clientHeight*.5+"px":"";Et.style.translate!==St&&(Et.style.translate=St)}),J()):Jh(t,ct,Ht,J)}return{paint:Ut,names:Lt,home:W,inspect:Xt,refresh:Nt,draw:Wt,lighting:R.lighting,dispose(){e.removeEventListener?.("start",Dt),U.dispose(),R.dispose(),e.dispose(),_t?.dispose(),M.traverse(J=>{J.geometry?.dispose(),J.material?.dispose(),J.isInstancedMesh&&J.dispose()}),n.remove(M)}}}var Kh=new WeakMap;function Tp(n,t,e,i,s,r){let o=n&&Kh.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(Kh.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(Kh.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var $l=40,ms=236,Ap=22,Mv=.055,bv=n=>Math.max(0,Math.min(n,1));function Sv(n){return n=bv(n),n*n*(3-2*n)}function wv(n){let t=Sv(n),e=ms*Math.pow(Ap/ms,t);return{x:$l*(1-e/ms)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Ep(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Cp(){let n=[],t=[],e=new Ot;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let h=0;h<3;h++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,h){i(o,a,l,h),i(o,l,c,h)}function r(){let o=new ue;return o.setAttribute("position",new ee(n,3)),o.setAttribute("color",new ee(t,3)),new Re(o,new Mn({vertexColors:!0,side:Ee}))}return{tri:i,quad:s,mesh:r}}function Tv(n){let t=Cp(),e=Ep(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=ms-r,a=$l*(o/ms)+Math.sin(2*Math.PI*Math.log(r/ms)/Math.log(Ap/ms))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),h=.04+(.06+.095*e())*l,u=e(),f=u<.37?8885164:u<.7?11318728:12634841,d=[],g=(e()-.5)*.08;for(let y=0;y<7;y++){let m=y*2*Math.PI/7,p=l*(.56+.44*e()),M=p*Math.cos(m);d.push([c+M,h+g*M,r+p*Math.sin(m)*.68])}for(let y=0;y<7;y++){let m=d[y],p=d[(y+1)%7],M=[m[0],0,m[2]],S=[p[0],0,p[2]];t.tri([c,h,r],m,p,f),t.quad(m,p,S,M,i[y%3]);let x=[M[0]-.14,0,M[2]+h*.81];t.quad(M,S,[S[0]-.14,0,S[2]+h*.81],x,2568521),y<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function Av(){let n=Cp(),t=2371652,e=1186861,i=6186877,s=Ep(1401);function r(c,h,u,f=8,d=t){for(let g=0;g<f;g++){let y=(g-.5)*Math.PI*2/f,m=(g+.5)*Math.PI*2/f,p=[h*Math.cos(y),c,h*Math.sin(y)],M=[h*Math.cos(m),c,h*Math.sin(m)],S=[p[0],c+u,p[2]],x=[M[0],c+u,M[2]];n.quad(p,M,x,S,g%3===0?i:g%3===1?d:e),n.tri([0,c+u,0],S,x,10265523)}}function o(c,h,u,f=t){let d=new V(...c),g=new V(...h),y=g.clone().sub(d).normalize(),p=(Math.abs(y.y)>.95?new V(1,0,0):new V(0,1,0)).cross(y).normalize().multiplyScalar(u),M=y.cross(p).normalize().multiplyScalar(u),S=p;for(let x of[M,p.clone().negate(),M.clone().negate(),p])n.quad(d.clone().add(S).toArray(),d.clone().add(x).toArray(),g.clone().add(x).toArray(),g.clone().add(S).toArray(),f),S=x}function a(c,h,u,f,d){for(let g=0;g<d;g++){let y=(m,p)=>{let M=Math.PI*(.5+m)/2,S=(g+p)/d,x=u+(f-u)*S;return[Math.cos(M)*x,c+S*h,Math.sin(M)*x]};for(let m=0;m<4;m++){let p=y(m,0),M=y(m+1,0);o(p,y(m,1),.076,m<2?e:t),o(p,M,.044),o(p,y(m+1,1),.03),o(M,y(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let h=c*2*Math.PI/17,u=Math.cos(h),f=Math.sin(h);o([1.32*u,5.32,1.32*f],[1.32*u,5.42,1.32*f],.061,s()<.77?16765850:e),o([1.78*u,4.7,1.78*f],[1.78*u,4.99,1.78*f],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let h=11.53-c*.49,u=.38+c*.19;o([-u,h,0],[u,h,0],.034);for(let f of[-1,1])o([f*u,h,0],[f*u,h+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,h,u,f]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(g,y)=>{let m=g*Math.PI/7,p=u*y*Math.cos(m),M=u*y*Math.sin(m),S=u*y*y*.35;return[c+f*(.71*S-.47*p-.51*M),h+.5*S+.86*p,.31+.5*S-.32*p+.79*M]};for(let g=0;g<14;g++)n.tri(d(g,.54),d(g+1,.54),d(0,0),t),n.quad(d(g,.54),d(g+1,.54),d(g+1,1),d(g,1),g%3===1?i:t),g%5===0&&o(d(g,1),[c+f*u*.81,h+u*.58,.31+u*.56],.015);o([0,h-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=$l,l}function Ev(n){let t=new Wn(1500,1500);t.rotateX(-Math.PI/2);let e=new Oe({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Rl}
    uniform float time;
    varying vec3 at;
    void main(){
      vec3 eye=normalize(cameraPosition-at);
      vec3 sun=normalize(vec3(.21,.135,-1.));
      vec3 glint=seaLight(at.xz,eye,sun,vec3(.94,.92,1.),time,.13);
      float ridge=iceCrest(at.xz*vec2(.6,4.8)+vec2(.0,time*.59));
      float contrast=1.-smoothstep(.14,1.2,fwidth(at.z));
      vec3 field=mix(vec3(.021,.032,.062),vec3(.14,.175,.235),ridge);
      float opacity=.45*contrast;
      gl_FragColor=vec4(field+glint,opacity);
      #include <colorspace_fragment>
    }`}),i=new Re(t,e);return i.position.y=-Mv,i}function Cv(n="standard",t=!1){let e=kl({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new Ye(47,16/9,.09,850),r=new ji,o={value:0},a=n==="low"||e.software,l=Tv(a?280:n==="high"?720:510),c=Av();r.add(l,c),e.software||r.add(Ev(o));let h=e.software?null:e.getContext(),u,f=new V;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,p){if(u){if(h.clientWaitSync(u,0,0)===h.TIMEOUT_EXPIRED)return null;h.deleteSync(u),u=null}let M=wv(m);return s.position.set(M.x,M.y,M.z),o.value=p,e.render(r,s),h&&i.isConnected&&(u=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0)),f.set($l,13,0).project(s),{x:(f.x+1)*.5,y:(1-f.y)*.5}}function y(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();u&&h.deleteSync(u),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:d,dispose:y,canvas:i,software:!!e.software}}function Rp(n,t=!1){let e=kl({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new ji,r=new zr(16773331,2);r.position.set(-5,8,3);let o=new Br(14085631,6452611,1.7);s.add(r,o);let a=new Ur({vertexColors:!0,flatShading:!0,roughness:.88,side:Ee}),l=new Re(new ue,a),c=new Ye,h=new Ii,u=new on(512,288),f=Array.from({length:4},()=>new Te(0,0,1,0)),d=new Oe({uniforms:{flashes:{value:f},glare:{value:1},refl:{value:u.texture},reflecting:{value:!1},resolution:{value:new Pt},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Rl}
${kh}
uniform sampler2D windField;
float windAt(vec2 p){return texture2D(windField,p/128.).r;}
uniform vec4 flashes[4];uniform sampler2D refl;uniform vec2 resolution;uniform bool reflecting;varying vec3 p;uniform float glare,clock,tint,alpha,flash,night,range;uniform vec3 solar,haze,sea,lightTint,focus;
  void main(){
   vec2 q=p.xz;
   float kind,weight;
   vec4 flow=conditionsAt(q,kind,weight);
   float cover=flow.x,wind=flow.y;
   vec2 along=vec2(dot(q,vec2(-flow.w,flow.z)),dot(q,flow.zw));
   float drift=clock*(.29+2.12*wind);
   if(kind==1.){
    // A tangent projected against its own radius collapses to zero.
    // Advect a broken field instead, crossfading two offset wind phases
    // to keep shear bounded even after a long time in the same view.
    float phase=fract(drift*.12);
    vec2 crest=q+flow.zw*(4.-phase*8.);
    vec2 other=q+flow.zw*(4.-fract(phase+.5)*8.);
    float broken=mix(windAt(crest*.11),windAt(other*.11),abs(phase*2.-1.));
    along=vec2(.81*q.x-.58*q.y,.81*q.y+.58*q.x)+flow.zw*5.+vec2(2.,4.)*broken;
   }
   float swell=(windAt(along*vec2(.041,.19)+drift*vec2(.025,-.14))-.5)*2.;
   float h1=glare>.5?windAt(along*vec2(.19,1.1)+vec2(swell,-drift*.36)):.5+.4*swell;
   float a=(swell*.53+(h1-.5)*3.2)*(.61+wind);
   vec3 v=normalize(cameraPosition-p);
   float shore=clamp(p.y*50.,0.,1.);
   float grazing=pow(1.-clamp(v.y,0.,1.),4.);
   vec3 c=sea*(.94+.14*swell+.09*a)*(1.-cover*.48);
   c=mix(c,dot(c,vec3(.21,.72,.07))*vec3(.73,1.,1.12),cover*.68);
   c=mix(c,haze,.46*grazing);
   float wave=h1-.5;
   if(glare>.5){
    float ripples=windAt(along*vec2(.81,4.8)+vec2(h1-drift*.31,-drift*.81))-.5;
    wave=wave*.54+ripples*.46;
    a=.78*a+ripples*1.8;
    c+=vec3(.11,.14,.16)*(.09*wave+.2*smoothstep(1.08,1.89,a)*(.14+.86*lightTint.b));
   }
   if(reflecting){
    vec2 uv=gl_FragCoord.xy/resolution;
    vec2 at=vec2(uv.x,1.-uv.y)+vec2(wave*.021,wave*.125+swell*.016)*(.55+wind)*(isOrthographic?1.:min(1.,85./distance(cameraPosition,p)));
    vec3 reflected=texture2D(refl,clamp(at,.001,.999)).rgb;
    c=mix(c,reflected,.20+.54*grazing);
    float horizonFade=(1.-smoothstep(.10,.37,v.y))*(1.-smoothstep(18.,48.,range));
    c=mix(c,mix(sea,haze,.18+grazing*.48),horizonFade*.82);
   }
   c+=shore*vec3(.021,.092,.081)*(.75+smoothstep(.96,1.78,a+swell*.23));
   if(isOrthographic){
    // Project the sun's bearing onto the film plane. Ripples stay readable
    // when hundreds of cells occupy a pixel and fade when looking away.
    vec2 clip=gl_FragCoord.xy/resolution*2.-1.;
    vec3 bearing=(viewMatrix*vec4(solar,0.)).xyz;
    float distanceBand=clamp(.5+.5*clip.y,0.,1.);
    float front=smoothstep(-.36,.65,-bearing.z);
    float lane=clip.x-clamp(.57*bearing.x/max(.46,-bearing.z),-.94,.94)+.038*swell;
    float fade=exp2(-abs(lane)*6.8)*(1.-cover*.88)*(.21+.79*front);
    float facets=glare>.5?windAt(vec2(clip.x*74.,clip.y*310.)+vec2(wave+clock*.8,swell*.6+clock*1.66)):h1;
    float ridge=smoothstep(.67,1.13,facets+.175*a);
    c=mix(c,sea,.125);
    c+=vec3(.015,.018,.026)*(.22+.65*distanceBand)*(.34+.33*a+facets*.8);
    c+=lightTint*fade*(1.-night*.84)*(.008+.093*distanceBand*distanceBand+(.16+.72*glare)*ridge)*(.20+.84*distanceBand);
    c=mix(c,haze,.19*pow(distanceBand,3.));
   }else{
    if(glare>.5)c+=seaLight(q,v,solar,lightTint*(1.-night*.84),drift,cover);
    c=mix(c,haze,smoothstep(.54,2.2,length(p-focus)/range)*.84);
   }
   // Wind-driven crests, bright current lines and stationary, cracked ice.
   float foam=smoothstep(.33,.97,wind)*smoothstep(.81,2.04,a+swell*.57);
   if(kind==3.)foam+=weight*.49*smoothstep(.81,.99,sin(along.y*.78+4.*swell-drift))*smoothstep(-.31,.81,a);
   if(kind==2.){
    float ice=windAt(q*.19)+.19*windAt(q*.77);
    float veins=1.-smoothstep(.0,.038,abs(ice-.61));
    c=mix(c,vec3(.24,.39,.49)*(.24+ice*.61+veins*.72)*(1.-.84*night),.77*weight);
   }
   if(glare>.5&&(kind==4.||kind==5.))foam+=weight*.22*wind*smoothstep(.78,.94,windAt(q*3.2+vec2(drift,0.)));
   if(kind==6.){
    float arc=sin(gl_FragCoord.x/resolution.x*8.+clock*.13+wave*.72);
    c+=vec3(.012,.085,.069)*weight*(.52+.44*arc)*(.53+.36*swell+.43*wave);
   }
   if(kind==7.){
    float moon=.5+.27*(solar.x*viewMatrix[0][0]+solar.z*viewMatrix[2][0]);
    float shaft=exp(-abs(gl_FragCoord.x/resolution.x-moon+wave*.054)*18.);
    c+=vec3(.49,.69,1.)*weight*shaft*(.085+.74*smoothstep(.48,1.5,a+swell*.31));
   }
   if(kind==4.)c+=vec3(.19,.26,.41)*weight*flash*(.22+max(0.,a)*.38);
   c+=vec3(.22,.31,.35)*foam*(1.-.83*night);
   for(int i=0;i<4;i++){
    vec4 pulse=flashes[i];
    if(pulse.w<=0.)break;
    vec2 d=(q-pulse.xy)/pulse.z;
    vec2 forward=normalize(cameraPosition.xz-q+.0001);
    float lane=dot(forward,d);
    vec2 crossway=d-forward*lane;
    float footprint=dot(crossway,crossway)*5.+lane*lane*(lane>0.?.86:5.);
    float scatter=.17+.83*smoothstep(.25,1.83,a+.21*swell);
    c+=vec3(1.,.46,.115)*pulse.w*scatter*exp(-footprint)*1.4;
   }
   gl_FragColor=vec4(max(vec3(0.),c)*tint,alpha);
   #include <colorspace_fragment>
  }`,side:Ee}),g=new Re(new ue,d);g.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",g.userData.surface="water",s.add(l,g);let y=Kd(s,d,r,o,n),m=wd(n);a.onBeforeCompile=C=>{for(let L of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])C.uniforms[L]=d.uniforms[L];C.vertexShader=`varying vec3 groundPoint;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=kh+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let p=Jd(),M=new V,S=new V,x=ii.standard;s.add(r.target),e.shadowMap.type=is,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function v(C){x=Xd(C),e.software&&(x=Wd(x));let L=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==L&&e.setPixelRatio(L),u.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}v();function w(C,L=!0,P=C,A="grid"){let R=p.get(P,JSON.stringify([x.name,A,L]),x.terrainSlots,()=>$d(Zd(typeof C=="function"?C():C,x.terrain),L,new Ot).map((U,D)=>{let G=new ue;return G.setAttribute("position",new Fe(U.position,3)),G.setIndex(new Fe(U.indices,1)),D===0&&G.setAttribute("color",new Fe(U.colors,3)),G}));for(let[U,D]of[l,g].entries())D.geometry=R[U],D.visible=D.geometry.index.count>0;i.dataset.terrainHits=p.hits}let _=-1/0;function b(C,L=!0,P=!1){let A=L&&x.reflection>0&&(C.isPerspectiveCamera||x.shadow===2)&&C.position.y>0&&g.visible;if(d.uniforms.reflecting.value=!!A,r.castShadow){let U=d.uniforms.range.value,D=r.shadow.camera;S.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(U*2).add(r.target.position),Object.assign(D,{left:-U,right:U,top:U,bottom:-U,near:.1,far:4*U}),D.updateProjectionMatrix(),e.shadowMap.needsUpdate=!P}d.uniforms.resolution.value.set(i.width,i.height);let R=d.uniforms.clock.value;if(A&&(!P||R<_||R-_>=.8/x.farHz)){_=R;let U=C.isPerspectiveCamera?c:h;U.copy(C,!1),U.layers.disable(1),U.userData.reflection=!0,U.position.y*=-1,C.getWorldDirection(M),M.y*=-1,U.lookAt(M.add(U.position)),g.visible=!1,e.setRenderTarget(u);try{e.render(s,U)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,C,P):e.render(s,C),r.castShadow&&r.position.copy(S)}function E(){i.style.visibility="hidden",i.style.translate="";for(let C of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[C];m.dispose();for(let C of f)C.w=0;_=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function T(){p.clear(),u.dispose(),m.dispose(),y.dispose(),r.shadow.dispose();for(let C of[l,g])C.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:b,target:u,world:y,stars:m,reflections:f,renderer:e,canvas:i,scene:s,ground:l,ocean:g,terrain:w,configure:v,resetReplay:E,dispose:T}}function Pp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:Ll(n)}function Ip(n,t,e,i,s,r,o,a,l=!1){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),l||n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function Lp(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function sw(n,t=!1,e=!1){let i=Rp(n,t),{scene:s,renderer:r,canvas:o,ground:a,ocean:l}=i,c=e?null:El(n),h=new Ii(-1,1,1,-1,.1,1e5),u=new V,f=Xl(s,[]),d=Dh(s),g,y,m,p,M=ii.standard,S=[],x,v=[],w,_=!1,b=-1/0,E=!1,T=!1,C=1,L=qd();function P(){cancelAnimationFrame(w),w=0}function A(D){if(!L.due(D)){w=requestAnimationFrame(A);return}R(D,T)}function R(D,G=!1){if(w=0,Ip(i,d,m,g,y,h,p,D/1e3,e),f.animate(D*.001),x&&(E||D-b>=1e3/M.farHz)){b=D,x.begin(C,M.puffs);for(let k of v){if(x.full)break;let B=k.far?Math.floor(D*M.farHz/1e3)/M.farHz:D/1e3;md(x,k,B,C)}x.finish()}i.render(h,!0,G);let F=String((x?.count??0)+d.count+(r.weatherCount??0));o.dataset.particles!==F&&(o.dataset.particles=F),_&&(w=requestAnimationFrame(A))}function U({weather:D,basis:G,center:F,width:k,height:B,zoom:H,vertical:q,grid:z,colored:K,items:et,opacity:pt,submerged:Z,motion:tt,crt:Q,quality:nt,frameRate:ot,terrainSource:mt,terrainKey:Y,reveal:st=1}){M=i.configure(nt),m=Pp(D),d.configure(m,M.weather),g=F,y=Math.hypot(k,B)/(H*G.k*G.down)/2,p=i.world.set(m,F,y,e?0:Q,tt,M.name),Lp(o,m,p),f.lighting(m?.period,p.cover,p,m),s.fog.density=0,z&&i.terrain(z,K,Y==null?z:mt,Y),a.scale.y=q,a.material.transparent=pt<1,a.material.opacity=pt,l.material.transparent=pt<1||Z,l.material.opacity=pt,l.material.uniforms.tint.value=Z?.38:K?1:.55,l.material.uniforms.alpha.value=pt*(Z?.54:1);let{c:ft,s:$,k:dt,down:ht,up:it}=G;(o.width!==Math.floor(k*r.getPixelRatio())||o.height!==Math.floor(B*r.getPixelRatio()))&&r.setSize(k,B,!1),h.right=k/(2*H*dt),h.left=-h.right,h.top=B/(2*H*dt),h.bottom=-h.top,h.position.set(F.x+$*it*5e4,ht*5e4,F.y+ft*it*5e4),h.lookAt(F.x,0,F.y),h.updateProjectionMatrix(),h.updateMatrixWorld(),et&&(S=et);let{visible:ut,detailed:Dt,medium:wt,wrecks:W,culled:Yt}=Yd(S,{basis:G,center:F,width:k,height:B,vertical:q,zoom:H},M);if(st<.42)for(let At of ut)At.form=null,At.lod="far";if(c?.start(k,B,D,F,M.labels),c&&st>.8)for(let At of ut)c.caption(k/2+At.px,B/2+At.py,At.name,At.side,Math.min(B*.26,Math.max(14,At.extent*.68+6)));c?.finish(),f.configure(ut,M.shadow,S),f.begin(),v=[],b=-1/0,ut.forEach((At,Bt)=>{u.set(At.x,At.worldY,At.y),f.set(Bt,u,At.size*(At.form?.kind?Math.min(1,.52+st*.55):1),At.flood?.18:0,At.wreck),!At.wreck&&(At.heavy||At.fire)&&v.push({...At,point:u.clone()})}),f.finish(),E=v.some(At=>!At.far);let Xt=v.reduce((At,Bt)=>At+(Bt.form?.ship&&!Bt.far&&Bt.extent>=16?(Bt.heavy?16:10)+(Bt.fire?25:0):(Bt.heavy?5:0)+(Bt.fire?9:0)),0);if(C=Math.max(.01,Math.min(M.density,(M.puffs-v.length*2)/Math.max(1,Xt))),!x&&v.length){let At=new zn;At.userData.chartDamage=!0,s.add(At),x=ql(At,r.software?M.puffs:e?ii.standard.puffs:ii.high.puffs)}Object.assign(o.dataset,{fieldModels:f.models,units:S.length,visibleUnits:ut.length,detailed:Dt,medium:wt,culled:Yt,wrecks:W,smoke:v.filter(At=>At.heavy).length,fires:v.filter(At=>At.fire).length,flooding:ut.filter(At=>At.flood).length});let Qt=At=>At==="aurora"||At==="thunderstorm";T=!f.moving&&!Qt(m?.base)&&!m?.fronts?.some(At=>Qt(At.weather))&&(!v.length||r.software&&"incident"),_=tt&&(!r.software&&l.visible||f.moving||v.length>0||d.active()||r.software&&(p.weather!=="clear"||m?.fronts?.length>0)),P();let Ht=document.timeline?.currentTime??performance.now();L.reset(ot,Ht),R(Ht)}return{update:U,suspend:P,dispose(){c?.dispose(),d.dispose(),_=!1,P(),f.dispose(),x?.dispose(),i.dispose()}}}function rw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return Tp(c,n,o,a,Rp,h=>Rv(h,n,t,e,i,s,r,o,l))}function Rv(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:h,canvas:u}=n,f=n.configure(a),d=Pp(r);n.terrain(e);let g=new Ye(42,1,.1,1e5),y=new Gl(g,u),m=k=>k==="aurora"||k==="thunderstorm",p=h.software&&!m(d?.base)&&!d?.fronts?.some(k=>m(k.weather))?s.some(k=>k.timing?.mass)?"replay":"duel":!1,M=Dh(c);M.configure(d,f.weather);let S=new Vr(1e3,100,5806509,4884377);S.visible=!1,S.position.set(i[0].x,.05,i[0].y),c.add(S);let x=matchMedia("(prefers-reduced-motion: reduce)"),v,w,_=!1,b=!1,E=!1,T=0,C,L,P;function A(){!w&&!_&&(w=requestAnimationFrame(()=>{if(w=0,_)return;let k={x:y.target.x,y:y.target.z},B=g.position.distanceTo(y.target),H=!x.matches;(!C||k.x!==L.x||k.y!==L.y||B!==P||C.motion!==H)&&(C=n.world.set(d,k,B,o,H,f.name),P=B,L=k,Lp(u,d,C),v?.lighting(d?.period,C.cover,C,d)),(b||!E)&&(v?.refresh(),b=!1,E=!0),Ip(n,M,d,k,B,g,C,T*6),v.draw(()=>n.render(g,i.length<=f.medium,p)),v.names(),u.style.visibility&&(u.style.visibility="");let q=String(M.count+(h.weatherCount??0));u.dataset.particles!==q&&(u.dataset.particles=q)}))}function R(){b=!0,A()}function U(){if(_)return;let k=t.clientWidth||1,B=t.clientHeight||1;k===D&&B===G||(D=k,G=B,h.setSize(k,B,!1),g.aspect=k/B,g.updateProjectionMatrix(),R())}let D,G;U();let F=new ResizeObserver(U);F.observe(t),y.addEventListener("change",R);try{v=wp({scene:c,camera:g,controls:y,view:t,renderer:h,schedule:A,units:i,shots:s,profile:f,strength:l,weather:r,reflections:h.software?null:n.reflections})}catch(k){throw F.disconnect(),cancelAnimationFrame(w),y.dispose(),M.dispose(),c.remove(S),S.dispose(),k}return{...v,paint(k,B){_||(T=k+(k>=1&&Number.isFinite(B)?B/6:0),b=!1,v.paint(k,!0,B))},grid(){S.visible=!S.visible,A()},dispose(){_=!0,F.disconnect(),cancelAnimationFrame(w),y.removeEventListener("change",R),c.remove(S),S.dispose(),M.dispose(),v.dispose()}}}export{sw as chart,Cv as makePassage,ry as makePlates,rw as play,Rp as stage};
