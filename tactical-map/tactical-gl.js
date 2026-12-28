/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uu=0,Dc=1,Fu=2;var ts=1,Ou=2,Vs=3,Di=0,an=1,Ee=2,es=0,Gs=1,Vr=2,Nc=3,Uc=4,Aa=5;var ns=100,Bu=101,ku=102,zu=103,Vu=104,Gu=200,Ea=201,Hu=202,Wu=203,Fc=204,Gr=205,Xu=206,qu=207,Yu=208,Zu=209,Ju=210,Ku=211,ju=212,$u=213,Qu=214,Go=0,Ho=1,Wo=2,Rs=3,Xo=4,qo=5,Yo=6,Zo=7,Ca=0,tf=1,ef=2,jn=0,Oc=1,Bc=2,kc=3,zc=4,Vc=5,Gc=6,Hc=7;var Wc=300,is=301,Hs=302,Ra=303,Pa=304,Ai=1e3,Yn=1001,Jo=1002,Xe=1003,nf=1004;var Hr=1005;var Fe=1006,Ia=1007;var wn=1008;var dn=1009,Xc=1010,qc=1011,Ws=1012,La=1013,Hn=1014,Cn=1015,Wn=1016,Da=1017,Na=1018,ss=1020,Yc=35902,Zc=35899,Jc=1021,Kc=1022,Xn=1023,ci=1026,di=1027,Ni=1028,Ua=1029,Ui=1030,Fa=1031;var Oa=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ba=35840,ka=35841,za=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,Zr=37490,Ya=37491,Za=37808,Ja=37809,Ka=37810,ja=37811,$a=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,Jr=36285,dl=36286;var lr=2300,Ko=2301,zo=2302,bc=2303,Sc=2400,wc=2401,Tc=2402;var sf=3200;var Kr=0,rf=1,pi="",yn="srgb",cr="srgb-linear",hr="linear",ye="srgb";var Vo=7680;var of=519,af=512,lf=513,cf=514,jc=515,hf=516,uf=517,$c=518,Qc=519,ff=35044,Rn=35048;var th="300 es",En=2e3,Ps=2001;function Lp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function df(){let n=ur("canvas");return n.style.display="block",n}var Qh={},Is=null;function eh(...n){let t="THREE."+n.shift();Is?Is("log",t,...n):console.log(t,...n)}function pf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=pf(n);let t="THREE."+n.shift();if(Is)Is("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ie(...n){n=pf(n);let t="THREE."+n.shift();if(Is)Is("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ir(...n){let t=n.join(" ");t in Qh||(Qh[t]=!0,te(...n))}function mf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gf={[Go]:Go,[Wo]:Yo,[Xo]:Xo,[Rs]:qo,[Ho]:Ho,[Yo]:Wo,[Zo]:Zo,[qo]:Rs},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,sr=Math.PI/180,Ls=180/Math.PI;function rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function nh(n,t){return(n%t+t)%t}function Np(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Up(n,t,e){return n!==t?(e-n)/(t-n):0}function rr(n,t,e){return(1-e)*n+e*t}function Fp(n,t,e,i){return rr(n,t,1-Math.exp(-e*i))}function Op(n,t=1){return t-Math.abs(nh(n,t*2)-t)}function Bp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function kp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function zp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vp(n,t){return n+Math.random()*(t-n)}function Gp(n){return n*(.5-Math.random())}function Hp(n){n!==void 0&&(tu=n);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wp(n){return n*sr}function Xp(n){return n*Ls}function qp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Yp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ih(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(n,t){if(t.constructor===Float32Array)return n;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _f(n,t){if(t.constructor===Float32Array)return n;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var mi={DEG2RAD:sr,RAD2DEG:Ls,generateUUID:rs,clamp:le,euclideanModulo:nh,mapLinear:Np,inverseLerp:Up,lerp:rr,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:kp,randInt:zp,randFloat:Vp,randFloatSpread:Gp,seededRandom:Hp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:ih,setQuaternionFromProperEuler:Zp,normalize:_f,denormalize:xf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==d||u!==g){let m=l*f+c*d+u*g+h*y;m<0&&(f=-f,d=-d,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+y*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new z,eu=new Je,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],v=s[1],S=s[4],x=s[7],M=s[2],T=s[5],_=s[8];return r[0]=o*y+a*v+l*M,r[3]=o*m+a*S+l*T,r[6]=o*p+a*x+l*_,r[1]=c*y+u*v+h*M,r[4]=c*m+u*S+h*T,r[7]=c*p+u*x+h*_,r[2]=f*y+d*v+g*M,r[5]=f*m+d*S+g*T,r[8]=f*p+d*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new re,nu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var de=Jp();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ps,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ps===void 0&&(ps=ur("canvas")),ps.width=t.width,ps.height=t.height;let s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tc(s[o].image)):r.push(tc(s[o]))}else r=tc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function tc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var jp=0,ec=new z,un=class n extends kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=Fe,o=wn,a=Xn,l=dn,c=n.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=rs(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Wc;un.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(d+1)/2,M=(p+1)/2,T=(u+f)/4,_=(h+y)/4,b=(g+m)/4;return S>x&&S>M?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=_/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-y)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends kn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends $o{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,g,y,m)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;e[0]=f-y*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*u,e[4]=y-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-y*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Qp)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),vi.crossVectors(i,xn),vi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),vi.crossVectors(i,xn)),vi.normalize(),mo.crossVectors(xn,vi),s[0]=vi.x,s[4]=mo.x,s[8]=xn.x,s[1]=vi.y,s[5]=mo.y,s[9]=xn.y,s[2]=vi.z,s[6]=mo.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],v=i[3],S=i[7],x=i[11],M=i[15],T=s[0],_=s[4],b=s[8],E=s[12],w=s[1],C=s[5],L=s[9],P=s[13],A=s[2],R=s[6],N=s[10],D=s[14],X=s[3],F=s[7],V=s[11],B=s[15];return r[0]=o*T+a*w+l*A+c*X,r[4]=o*_+a*C+l*R+c*F,r[8]=o*b+a*L+l*N+c*V,r[12]=o*E+a*P+l*D+c*B,r[1]=u*T+h*w+f*A+d*X,r[5]=u*_+h*C+f*R+d*F,r[9]=u*b+h*L+f*N+d*V,r[13]=u*E+h*P+f*D+d*B,r[2]=g*T+y*w+m*A+p*X,r[6]=g*_+y*C+m*R+p*F,r[10]=g*b+y*L+m*N+p*V,r[14]=g*E+y*P+m*D+p*B,r[3]=v*T+S*w+x*A+M*X,r[7]=v*_+S*C+x*R+M*F,r[11]=v*b+S*L+x*N+M*V,r[15]=v*E+S*P+x*D+M*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],v=l*d-c*f,S=a*d-c*h,x=a*f-l*h,M=o*d-c*u,T=o*f-l*u,_=o*h-a*u;return e*(y*v-m*S+p*x)-i*(g*v-m*M+p*T)+s*(g*S-y*M+p*_)-r*(g*x-y*T+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],v=e*a-i*o,S=e*l-s*o,x=e*c-r*o,M=i*l-s*a,T=i*c-r*a,_=s*c-r*l,b=u*y-h*g,E=u*m-f*g,w=u*p-d*g,C=h*m-f*y,L=h*p-d*y,P=f*p-d*m,A=v*P-S*L+x*C+M*w-T*E+_*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=(a*P-l*L+c*C)*R,t[1]=(s*L-i*P-r*C)*R,t[2]=(y*_-m*T+p*M)*R,t[3]=(f*T-h*_-d*M)*R,t[4]=(l*w-o*P-c*E)*R,t[5]=(e*P-s*w+r*E)*R,t[6]=(m*x-g*_-p*S)*R,t[7]=(u*_-f*x+d*S)*R,t[8]=(o*L-a*w+c*b)*R,t[9]=(i*w-e*L-r*b)*R,t[10]=(g*T-y*x+p*v)*R,t[11]=(h*x-u*T-d*v)*R,t[12]=(a*E-o*C-l*b)*R,t[13]=(e*C-i*E+s*b)*R,t[14]=(y*S-g*M-m*v)*R,t[15]=(u*M-h*S+f*v)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,y=o*u,m=o*h,p=a*h,v=l*c,S=l*u,x=l*h,M=i.x,T=i.y,_=i.z;return s[0]=(1-(y+p))*M,s[1]=(d+x)*M,s[2]=(g-S)*M,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(f+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+S)*_,s[9]=(m-v)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Un.copy(this);let c=1/o,u=1/a,h=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,e.setFromRotationMatrix(Un),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=En,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===En)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ps)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=En,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===En)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ps)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ms=new z,Un=new se,$p=new z(0,0,0),Qp=new z(1,1,1),vi=new z,mo=new z,xn=new z,su=new se,ru=new Je,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,ou=new z,gs=new Je,ii=new se,go=new z,Js=new z,em=new z,nm=new Je,au=new z(1,0,0),lu=new z(0,1,0),cu=new z(0,0,1),hu={type:"added"},im={type:"removed"},xs={type:"childadded",child:null},nc={type:"childremoved",child:null},Oe=class n extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Zn,i=new Je,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new re}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Js,go,this.up):ii.lookAt(go,Js,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ii),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),xs.child=t,this.dispatchEvent(xs),xs.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new z(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function ic(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=nh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ic(o,r,t+1/3),this.g=ic(o,r,t),this.b=ic(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return de.workingToColorSpace(tn.copy(this),t),Math.round(le(tn.r*255,0,255))*65536+Math.round(le(tn.g*255,0,255))*256+Math.round(le(tn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(tn.copy(this),e);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=yn){de.workingToColorSpace(tn.copy(this),t);let e=tn.r,i=tn.g,s=tn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(xo);let i=rr(Mi.h,xo.h,e),s=rr(Mi.s,xo.s,e),r=rr(Mi.l,xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ft;Ft.NAMES=yf;var pr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new z,si=new z,sc=new z,ri=new z,_s=new z,ys=new z,uu=new z,rc=new z,oc=new z,ac=new z,lc=new we,cc=new we,hc=new we,Ti=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),si.subVectors(i,e),sc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(si),l=Fn.dot(sc),c=si.dot(si),u=si.dot(sc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,i),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),si.subVectors(t,e),Fn.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Fn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,i),ys.subVectors(r,i),rc.subVectors(t,i);let l=_s.dot(rc),c=ys.dot(rc);if(l<=0&&c<=0)return e.copy(i);oc.subVectors(t,s);let u=_s.dot(oc),h=ys.dot(oc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(_s,o);ac.subVectors(t,r);let d=_s.dot(ac),g=ys.dot(ac);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ys,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return uu.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(uu,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),yo.subVectors(this.max,Ks),vs.subVectors(t.a,Ks),Ms.subVectors(t.b,Ks),bs.subVectors(t.c,Ks),bi.subVectors(Ms,vs),Si.subVectors(bs,Ms),Gi.subVectors(vs,bs);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Gi.z,Gi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Gi.z,0,-Gi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Gi.y,Gi.x,0];return!uc(e,vs,Ms,bs,yo)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,vs,Ms,bs,yo))?!1:(vo.crossVectors(bi,Si),e=[vo.x,vo.y,vo.z],uc(e,vs,Ms,bs,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,_o=new on,vs=new z,Ms=new z,bs=new z,bi=new z,Si=new z,Gi=new z,Ks=new z,yo=new z,vo=new z,Hi=new z;function uc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hi.fromArray(n,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),u=i.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var De=new z,Mo=new Pt,rm=0,Ne=class extends kn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ff,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var mr=class extends Ne{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var gr=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},om=new on,js=new z,fc=new z,qe=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):om.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(fc)),this.expandByPoint(js.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,An=new se,dc=new Oe,Ss=new z,_n=new on,$s=new on,He=new z,he=class n extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(_n.min,$s.min),_n.expandByPoint(He),He.addVectors(_n.max,$s.max),_n.expandByPoint(He)):(_n.expandByPoint($s.min),_n.expandByPoint($s.max))}_n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)He.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(t,c),He.add(Ss)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new z,l[E]=new z;let u=new z,h=new z,f=new z,d=new Pt,g=new Pt,y=new Pt,m=new z,p=new z;function v(E,w,C){c[E]=c[w]=c[C]=1,u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,C),h.sub(u),f.sub(u),g.sub(d),y.sub(d);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(L),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(L),a[E].add(m),a[w].add(m),a[C].add(m),l[E].add(p),l[w].add(p),l[C].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,w=S.length;E<w;++E){let C=S[E],L=C.start,P=C.count;for(let A=L,R=L+P;A<R;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new z,M=new z,T=new z,_=new z;function b(E){T.fromBufferAttribute(s,E),_.copy(T);let w=a[E];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),M.crossVectors(_,w);let L=M.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,L)}for(let E=0,w=i.count;E<w;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Ne(f,u,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new z,lm=new z,cm=new re,vn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pc.subVectors(i,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cm.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,Jn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Gs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Gr,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new z,mc=new z,bo=new z,So=new z,Zi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mc.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=So.dot(this.direction),l=-So.dot(bo),c=So.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(mc).addScaledVector(bo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,x=Math.abs(l),M=Math.abs(c),T=Math.abs(u),_,b,E,w,C,L,P,A,R,N,D,X;if(x>=M&&x>=T?(E=l,L=h,R=g,X=p,l>=0?(_=c,b=u,w=f,C=d,P=y,A=m,N=v,D=S):(_=u,b=c,w=d,C=f,P=m,A=y,N=S,D=v)):M>=T?(E=c,L=f,R=y,X=v,c>=0?(_=u,b=l,w=d,C=h,P=m,A=g,N=S,D=p):(_=l,b=u,w=h,C=d,P=g,A=m,N=p,D=S)):(E=u,L=d,R=m,X=S,u>=0?(_=l,b=c,w=h,C=f,P=g,A=y,N=p,D=v):(_=c,b=l,w=f,C=h,P=y,A=g,N=v,D=p)),E===0)return null;let F=_/E,V=b/E,B=1/E,G=w-F*L,Z=C-V*L,k=P-F*R,Q=A-V*R,et=N-F*X,ft=D-V*X,j=et*Q-ft*k,J=G*ft-Z*et,$=k*Z-Q*G;if(s){if(j<0||J<0||$<0)return null}else if((j<0||J<0||$<0)&&(j>0||J>0||$>0))return null;let ot=j+J+$;if(ot===0)return null;let st=B*(j*L+J*R+$*X);return(ot>0?st<0:st>0)?null:this.at(st/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new se,Wi=new Zi,wo=new qe,du=new z,To=new z,Ao=new z,Eo=new z,gc=new z,Co=new z,pu=new z,Ro=new z,Ce=class extends Oe{constructor(t=new he,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(gc.fromBufferAttribute(h,t),o?Co.addScaledVector(gc,u):Co.addScaledVector(gc.sub(e),u))}e.add(Co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(wo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(wo,du)===null||Wi.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=S;x<M;x+=3){let T=a.getX(x),_=a.getX(x+1),b=a.getX(x+2);s=Po(this,p,t,i,c,u,h,T,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Po(this,o,t,i,c,u,h,v,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=S;x<M;x+=3){let T=x,_=x+1,b=x+2;s=Po(this,p,t,i,c,u,h,T,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=m,S=m+1,x=m+2;s=Po(this,o,t,i,c,u,h,v,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function um(n,t,e,i,s,r,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:n}}function Po(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,To),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Eo);let u=um(n,t,e,i,To,Ao,Eo,pu);if(u){let h=new z;Ti.getBarycoord(pu,To,Ao,Eo,h),s&&(u.uv=Ti.getInterpolatedAttribute(s,a,l,c,h,new Pt)),r&&(u.uv1=Ti.getInterpolatedAttribute(r,a,l,c,h,new Pt)),o&&(u.normal=Ti.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Ti.getNormal(To,Ao,Eo,f.normal),u.face=f,u.barycoord=h}return u}var hi=class extends un{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Xe,u=Xe,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new se,mu=new se,Io=[],gu=new on,fm=new se,Qs=new Ce,tr=new qe,ui=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),gu.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),tr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(i),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),mu.multiplyMatrices(i,ws),Qs.matrixWorld=mu,Qs.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){let l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(s*this.count),s,this.count,Ni,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xi=new qe,dm=new Pt(.5,.5),Lo=new z,fn=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=En,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],v=r[12],S=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-o,d-u,p-g,M-v).normalize(),s[1].setComponents(c+o,d+u,p+g,M+v).normalize(),s[2].setComponents(c+a,d+h,p+y,M+S).normalize(),s[3].setComponents(c-a,d-h,p-y,M-S).normalize(),i)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,p-m,M-x).normalize();else if(s[4].setComponents(c-l,d-f,p-m,M-x).normalize(),e===En)s[5].setComponents(c+l,d+f,p+m,M+x).normalize();else if(e===Ps)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=dm.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new se,ta=class n{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fn),i[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Vn=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ea=new z,na=new z,_u=new se,er=new Zi,Do=new qe,xc=new z,yu=new z,ia=class extends Oe{constructor(t=new he,e=new Vn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ea.fromBufferAttribute(e,s-1),na.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ea.distanceTo(na);t.setAttribute("lineDistance",new $t(i,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;_u.copy(s).invert(),er.copy(t.ray).applyMatrix4(_u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=u.getX(y),v=u.getX(y+1),S=No(this,t,er,l,p,v,y);S&&e.push(S)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(d),p=No(this,t,er,l,y,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=No(this,t,er,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=No(this,t,er,l,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function No(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ea.fromBufferAttribute(a,s),na.fromBufferAttribute(a,r),e.distanceSqToSegment(ea,na,xc,yu)>i)return;xc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xc);if(!(c<t.near||c>t.far))return{distance:c,point:yu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var vu=new z,Mu=new z,Kn=class extends ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)vu.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vu.distanceTo(Mu);t.setAttribute("lineDistance",new $t(i,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _r=class extends un{constructor(t=[],e=is,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var fi=class extends un{constructor(t,e,i=Hn,s,r,o,a=Xe,l=Xe,c,u=ci,h=1){if(u!==ci&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends fi{constructor(t,e=Hn,i=is,s,r,o=Xe,a=Xe,l,c=ci){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function g(y,m,p,v,S,x,M,T,_,b,E){let w=x/_,C=M/b,L=x/2,P=M/2,A=T/2,R=_+1,N=b+1,D=0,X=0,F=new z;for(let V=0;V<N;V++){let B=V*C-P;for(let G=0;G<R;G++){let Z=G*w-L;F[y]=Z*v,F[m]=B*S,F[p]=A,c.push(F.x,F.y,F.z),F[y]=0,F[m]=0,F[p]=T>0?1:-1,u.push(F.x,F.y,F.z),h.push(G/_),h.push(1-V/b),D+=1}}for(let V=0;V<b;V++)for(let B=0;B<_;B++){let G=f+B+R*V,Z=f+B+R*(V+1),k=f+(B+1)+R*(V+1),Q=f+(B+1)+R*V;l.push(G,Z,Q),l.push(Z,k,Q),X+=6}a.addGroup(d,X,E),d+=X,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mr=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,u=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var sa=class n extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new z,x=new z,M=new z;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],x),d(e[T+2],M),l(S,x,M,v)}function l(v,S,x,M){let T=M+1,_=[];for(let b=0;b<=T;b++){_[b]=[];let E=v.clone().lerp(x,b/T),w=S.clone().lerp(x,b/T),C=T-b;for(let L=0;L<=C;L++)L===0&&b===T?_[b][L]=E:_[b][L]=E.clone().lerp(w,L/C)}for(let b=0;b<T;b++)for(let E=0;E<2*(T-b)-1;E++){let w=Math.floor(E/2);E%2===0?(f(_[b][w+1]),f(_[b+1][w]),f(_[b][w])):(f(_[b][w+1]),f(_[b+1][w+1]),f(_[b+1][w]))}}function c(v){let S=new z;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){let v=new z;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(x,1-M)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],M=o[v+4],T=Math.max(S,x,M),_=Math.min(S,x,M);T>.9&&_<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let x=v*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){let v=new z,S=new z,x=new z,M=new z,T=new Pt,_=new Pt,b=new Pt;for(let E=0,w=0;E<r.length;E+=9,w+=6){v.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),T.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),M.copy(v).add(S).add(x).divideScalar(3);let C=m(M);y(T,w+0,v,C),y(_,w+2,S,C),y(b,w+4,x,C)}}function y(v,S,x,M){M<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new se;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Fs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var bu=new z,Su=new z,_c=new rh,yc=new rh,vc=new rh,oa=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),c=Su);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),_c.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,y,m),yc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,y,m),vc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),yc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),vc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(_c.calc(l),yc.calc(l),vc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function pm(n,t){let e=1-n;return e*e*t}function mm(n,t){return 2*(1-n)*n*t}function gm(n,t){return n*n*t}function or(n,t,e,i){return pm(n,t)+mm(n,e)+gm(n,i)}function xm(n,t){let e=1-n;return e*e*e*t}function _m(n,t){let e=1-n;return 3*e*e*n*t}function ym(n,t){return 3*(1-n)*n*n*t}function vm(n,t){return n*n*n*t}function ar(n,t,e,i,s){return xm(n,t)+_m(n,e)+ym(n,i)+vm(n,s)}var br=class extends bn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends bn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends bn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends bn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ji=class extends bn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends bn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(wu(a,l.x,c.x,u.x,h.x),wu(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:oa,CubicBezierCurve:br,CubicBezierCurve3:aa,EllipseCurve:Fs,LineCurve:Sr,LineCurve3:la,QuadraticBezierCurve:Ji,QuadraticBezierCurve3:ca,SplineCurve:wr}),ha=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Tr=class extends ha{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Sr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ji(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new br(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Fs(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ki=class extends Tr{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Tr().fromJSON(s))}return this}};function Mm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=vf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Am(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ar(r,o,e,a,l,c,0),o}function vf(n,t,e,i,s){let r;if(s===Om(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Tu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Tu(o/i|0,n[o],n[o+1],r);return r&&Os(r,r.next)&&(Cr(r),r=r.next),r}function ji(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Os(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ar(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Im(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sm(n,i,s,r):bm(n)){t.push(l.i,n.i,c.i),Cr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=wm(ji(n),t),Ar(n,t,e,i,s,r,2)):o===2&&Tm(n,t,e,i,s,r):Ar(ji(n),t,e,i,s,r,1);break}}}function bm(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&nr(s,a,r,l,o,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),y=Math.max(a,l,c),m=Math.max(u,h,f),p=Ec(d,g,t,e,i),v=Ec(y,m,t,e,i),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&nr(a,u,l,h,c,f,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,u,l,h,c,f,x.x,x.y)&&Pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&nr(a,u,l,h,c,f,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,u,l,h,c,f,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Os(i,s)&&bf(i,e,e.next,s)&&Er(i,s)&&Er(s,i)&&(t.push(i.i,e.i,s.i),Cr(e),Cr(e.next),e=n=s),e=e.next}while(e!==n);return ji(e)}function Tm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nm(o,a)){let l=Sf(o,a);o=ji(o,o.next),l=ji(l,l.next),Ar(o,t,e,i,s,r,0),Ar(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Am(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=vf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dm(c))}s.sort(Em);for(let r=0;r<s.length;r++)e=Cm(s[r],e);return e}function Em(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Cm(n,t){let e=Rm(n,t);if(!e)return t;let i=Sf(e,n);return ji(i,i.next),ji(e,e.next)}function Rm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Os(n,e))return e;do{if(Os(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Er(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Pm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Pm(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function Im(n,t,e,i){let s=n;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ec(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Dm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function nr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mf(n,t,e,i,s,r,o,a)}function Nm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Um(n,t)&&(Er(n,t)&&Er(t,n)&&Fm(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Os(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Os(n,t){return n.x===t.x&&n.y===t.y}function bf(n,t,e,i){let s=Fo(Pe(n,t,e)),r=Fo(Pe(n,t,i)),o=Fo(Pe(e,i,n)),a=Fo(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Uo(n,e,t)||r===0&&Uo(n,i,t)||o===0&&Uo(e,n,i)||a===0&&Uo(e,t,i))}function Uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fo(n){return n>0?1:n<0?-1:0}function Um(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Er(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function Fm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sf(n,t){let e=Cc(n.i,n.x,n.y),i=Cc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tu(n,t,e,i){let s=Cc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Rc=class{static triangulate(t,e,i=2){return Mm(t,e,i)}},qi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Au(t),Eu(i,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Eu(i,e[l]);let a=Rc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Eu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rr=class n extends he{constructor(t=new Ki([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bm,S,x=!1,M,T,_,b;if(p){S=p.getSpacedPoints(u),x=!0,f=!1;let H=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(u,H),T=new z,_=new z,b=new z}f||(m=0,d=0,g=0,y=0);let E=a.extractPoints(c),w=E.shape,C=E.holes;if(!qi.isClockWise(w)){w=w.reverse();for(let H=0,tt=C.length;H<tt;H++){let it=C[H];qi.isClockWise(it)&&(C[H]=it.reverse())}}function P(H){let it=10000000000000001e-36,rt=H[0];for(let Mt=1;Mt<=H.length;Mt++){let mt=Mt%H.length,ut=H[mt],ht=ut.x-rt.x,Ot=ut.y-rt.y,At=ht*ht+Ot*Ot,q=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(rt.x),Math.abs(rt.y)),qt=it*q*q;if(At<=qt){H.splice(mt,1),Mt--;continue}rt=ut}}P(w),C.forEach(P);let A=C.length,R=w;for(let H=0;H<A;H++){let tt=C[H];w=w.concat(tt)}function N(H,tt,it){return tt||ie("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(tt,it)}let D=w.length;function X(H,tt,it){let rt,Mt,mt,ut=H.x-tt.x,ht=H.y-tt.y,Ot=it.x-H.x,At=it.y-H.y,q=ut*ut+ht*ht,qt=ut*At-ht*Ot;if(Math.abs(qt)>Number.EPSILON){let Kt=Math.sqrt(q),Qt=Math.sqrt(Ot*Ot+At*At),xt=tt.x-ht/Kt,Gt=tt.y+ut/Kt,Tt=it.x-At/Qt,Bt=it.y+Ot/Qt,O=((Tt-xt)*At-(Bt-Gt)*Ot)/(ut*At-ht*Ot);rt=xt+ut*O-H.x,Mt=Gt+ht*O-H.y;let I=rt*rt+Mt*Mt;if(I<=2)return new Pt(rt,Mt);mt=Math.sqrt(I/2)}else{let Kt=!1;ut>Number.EPSILON?Ot>Number.EPSILON&&(Kt=!0):ut<-Number.EPSILON?Ot<-Number.EPSILON&&(Kt=!0):Math.sign(ht)===Math.sign(At)&&(Kt=!0),Kt?(rt=-ht,Mt=ut,mt=Math.sqrt(q)):(rt=ut,Mt=ht,mt=Math.sqrt(q/2))}return new Pt(rt/mt,Mt/mt)}let F=[];for(let H=0,tt=R.length,it=tt-1,rt=H+1;H<tt;H++,it++,rt++)it===tt&&(it=0),rt===tt&&(rt=0),F[H]=X(R[H],R[it],R[rt]);let V=[],B,G=F.concat();for(let H=0,tt=A;H<tt;H++){let it=C[H];B=[];for(let rt=0,Mt=it.length,mt=Mt-1,ut=rt+1;rt<Mt;rt++,mt++,ut++)mt===Mt&&(mt=0),ut===Mt&&(ut=0),B[rt]=X(it[rt],it[mt],it[ut]);V.push(B),G=G.concat(B)}let Z;if(m===0)Z=qi.triangulateShape(R,C);else{let H=[],tt=[];for(let it=0;it<m;it++){let rt=it/m,Mt=d*Math.cos(rt*Math.PI/2),mt=g*Math.sin(rt*Math.PI/2)+y;for(let ut=0,ht=R.length;ut<ht;ut++){let Ot=N(R[ut],F[ut],mt);J(Ot.x,Ot.y,-Mt),rt===0&&H.push(Ot)}for(let ut=0,ht=A;ut<ht;ut++){let Ot=C[ut];B=V[ut];let At=[];for(let q=0,qt=Ot.length;q<qt;q++){let Kt=N(Ot[q],B[q],mt);J(Kt.x,Kt.y,-Mt),rt===0&&At.push(Kt)}rt===0&&tt.push(At)}}Z=qi.triangulateShape(H,tt)}let k=Z.length,Q=g+y;for(let H=0;H<D;H++){let tt=f?N(w[H],G[H],Q):w[H];x?(_.copy(M.normals[0]).multiplyScalar(tt.x),T.copy(M.binormals[0]).multiplyScalar(tt.y),b.copy(S[0]).add(_).add(T),J(b.x,b.y,b.z)):J(tt.x,tt.y,0)}for(let H=1;H<=u;H++)for(let tt=0;tt<D;tt++){let it=f?N(w[tt],G[tt],Q):w[tt];x?(_.copy(M.normals[H]).multiplyScalar(it.x),T.copy(M.binormals[H]).multiplyScalar(it.y),b.copy(S[H]).add(_).add(T),J(b.x,b.y,b.z)):J(it.x,it.y,h/u*H)}for(let H=m-1;H>=0;H--){let tt=H/m,it=d*Math.cos(tt*Math.PI/2),rt=g*Math.sin(tt*Math.PI/2)+y;for(let Mt=0,mt=R.length;Mt<mt;Mt++){let ut=N(R[Mt],F[Mt],rt);J(ut.x,ut.y,h+it)}for(let Mt=0,mt=C.length;Mt<mt;Mt++){let ut=C[Mt];B=V[Mt];for(let ht=0,Ot=ut.length;ht<Ot;ht++){let At=N(ut[ht],B[ht],rt);x?J(At.x,At.y+S[u-1].y,S[u-1].x+it):J(At.x,At.y,h+it)}}}et(),ft();function et(){let H=s.length/3;if(f){let tt=0,it=D*tt;for(let rt=0;rt<k;rt++){let Mt=Z[rt];$(Mt[2]+it,Mt[1]+it,Mt[0]+it)}tt=u+m*2,it=D*tt;for(let rt=0;rt<k;rt++){let Mt=Z[rt];$(Mt[0]+it,Mt[1]+it,Mt[2]+it)}}else{for(let tt=0;tt<k;tt++){let it=Z[tt];$(it[2],it[1],it[0])}for(let tt=0;tt<k;tt++){let it=Z[tt];$(it[0]+D*u,it[1]+D*u,it[2]+D*u)}}i.addGroup(H,s.length/3-H,0)}function ft(){let H=s.length/3,tt=0;j(R,tt),tt+=R.length;for(let it=0,rt=C.length;it<rt;it++){let Mt=C[it];j(Mt,tt),tt+=Mt.length}i.addGroup(H,s.length/3-H,1)}function j(H,tt){let it=H.length;for(;--it>=0;){let rt=it,Mt=it-1;Mt<0&&(Mt=H.length-1);for(let mt=0,ut=u+m*2;mt<ut;mt++){let ht=D*mt,Ot=D*(mt+1),At=tt+rt+ht,q=tt+Mt+ht,qt=tt+Mt+Ot,Kt=tt+rt+Ot;ot(At,q,qt,Kt)}}}function J(H,tt,it){l.push(H),l.push(tt),l.push(it)}function $(H,tt,it){st(H),st(tt),st(it);let rt=s.length/3,Mt=v.generateTopUV(i,s,rt-3,rt-2,rt-1);pt(Mt[0]),pt(Mt[1]),pt(Mt[2])}function ot(H,tt,it,rt){st(H),st(tt),st(rt),st(tt),st(it),st(rt);let Mt=s.length/3,mt=v.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);pt(mt[0]),pt(mt[1]),pt(mt[3]),pt(mt[1]),pt(mt[2]),pt(mt[3])}function st(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function pt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return km(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ac[s.type]().fromJSON(s)),new n(i,t.options)}},Bm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-h),new Pt(f,1-g),new Pt(y,1-p)]:[new Pt(a,1-l),new Pt(u,1-h),new Pt(d,1-g),new Pt(m,1-p)]}};function km(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class n extends sa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Gn=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let S=0;S<c;S++){let x=S*h-r;g.push(x,-v,0),y.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,x=v+c*(p+1),M=v+1+c*(p+1),T=v+1+c*p;d.push(S,x,T),d.push(x,M,T)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ir=class n extends he{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new z,g=new Pt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,x=v+i+1,M=v+i+2,T=v+1;a.push(S,x,T),a.push(x,M,T)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bs=class n extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,f=new z,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,x=o+S*a,M=t*Math.cos(x),T=Math.sqrt(t*t-M*M),_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e,w=s+E*r;h.x=-T*Math.cos(w),h.y=M,h.z=T*Math.sin(w),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(E+_,1-S),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=u[p][v+1],x=u[p][v],M=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(S,x,T),(p!==i-1||l<Math.PI)&&d.push(x,M,T)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Lr=class n extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new z,d=new z,g=new z;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,x=(s+1)*y+m;l.push(p,v,x),l.push(v,S,x)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cu(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=os(n[e]);for(let s in i)t[s]=i[s]}return t}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function oh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var wf={clone:os,merge:en},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $i=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fa=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ei=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Ei{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:r=t,a=2*e-i;break;case Tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=t,l=2*i-e;break;case Tc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+v*o[c+M]+S*o[l+M]+x*o[h+M];return r}},ma=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},ga=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Ei{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],p=d*f+g*2,v=h[p],S=h[p+1],x=t*f+g*2,M=u[x],T=u[x+1],_=Wm(i,e,v,M,s);r[g]=Tf(_,y,S,T,m)}return r}};function Tf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Hm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Wm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Hm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oo(t.settings)&&(i.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let y=e[h+g];if(y!==e[f+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ko;var Ci=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=lr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};_a.prototype.ValueTypeName="color";var ya=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};ya.prototype.ValueTypeName="number";var va=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nr=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=lr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};Ma.prototype.ValueTypeName="vector";var ba=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new ba,Sa=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fr=class extends Ur{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new se,Iu=new z,Lu=new z,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fn,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new z,ko=new Je,qn=new z,Or=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,ko,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Bo,ko,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new z,Du=new Pt,Nu=new Pt,We=class extends Or{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pi=class extends Or{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends wa{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qi=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var As=-90,Es=1,ks=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(As,Es,t,e);s.layers=this.layers,this.add(s);let r=new We(As,Es,t,e);r.layers=this.layers,this.add(r);let o=new We(As,Es,t,e);o.layers=this.layers,this.add(o);let a=new We(As,Es,t,e);a.layers=this.layers,this.add(a);let l=new We(As,Es,t,e);l.layers=this.layers,this.add(l);let c=new We(As,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ta=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Xm=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",qm="[^"+ah.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",lh),Zm=/(WCOD+)?/.source.replace("WCOD",qm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),jm=new RegExp("^"+Ym+Zm+Jm+Km+"$"),$m=["material","materials","bones","map"],Ic=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Ic;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);var zs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var kr=class extends Kn{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ft(i),s=new Ft(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,g=-a;f<=e;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let y=f===r?i:s;y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3}let u=new he;u.setAttribute("position",new $t(l,3)),u.setAttribute("color",new $t(c,3));let h=new Vn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var zr=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ch(n,t,e,i){let s=Qm(i);switch(e){case Jc:return n*t;case Ni:return n*t/s.components*s.byteLength;case Ua:return n*t/s.components*s.byteLength;case Ui:return n*t*2/s.components*s.byteLength;case Fa:return n*t*2/s.components*s.byteLength;case Kc:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Oa:return n*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:case Va:return Math.max(n,16)*Math.max(t,8)/4;case Ba:case za:return Math.max(n,8)*Math.max(t,8)/2;case Ga:case Ha:case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Zr:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jr:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(n){switch(n){case dn:case Xc:return{byteLength:1,components:1};case Ws:case qc:case Wn:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case Hn:case La:case Cn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e0(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Q0=`uniform sampler2D dfgLUT;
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:o0,alphatest_pars_fragment:a0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:v0,color_fragment:M0,color_pars_fragment:b0,color_pars_vertex:S0,color_vertex:w0,common:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:E0,displacementmap_vertex:C0,emissivemap_fragment:R0,emissivemap_pars_fragment:P0,colorspace_fragment:I0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:N0,envmap_pars_fragment:U0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:k0,fog_fragment:z0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:$0,lights_physical_pars_fragment:Q0,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,lightprobes_pars_fragment:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:fg,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:_g,normal_fragment_begin:yg,normal_fragment_maps:vg,normal_pars_fragment:Mg,normal_pars_vertex:bg,normal_vertex:Sg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Cg,opaque_fragment:Rg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Lg,dithering_fragment:Dg,dithering_pars_fragment:Ng,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:zg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Hg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:Zg,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:$g,uv_vertex:Qg,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:_1,meshmatcap_vert:y1,meshmatcap_frag:v1,meshnormal_vert:M1,meshnormal_frag:b1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:A1,meshtoon_vert:E1,meshtoon_frag:C1,points_vert:R1,points_frag:P1,shadow_vert:I1,shadow_frag:L1,sprite_vert:D1,sprite_frag:N1},Vt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Qn={basic:{uniforms:en([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:en([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:en([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:en([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:en([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:en([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:en([Vt.points,Vt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:en([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:en([Vt.common,Vt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:en([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:en([Vt.sprite,Vt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:en([Vt.common,Vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:en([Vt.lights,Vt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Qn.physical={uniforms:en([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var pl={r:0,b:0,g:0},U1=new se,Jf=new re;Jf.set(-1,0,0,0,1,0,0,0,1);function F1(n,t,e,i,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=t.get(S,x)}return S}function g(v){let S=!1,x=d(v);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ce(new Us(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:os(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=de.getTransfer(x.colorSpace)!==ye,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ce(new Gn(2,2),new Ue({name:"BackgroundMaterial",uniforms:os(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(pl,oh(n)),e.buffers.color.setClear(pl.r,pl.g,pl.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:y,dispose:p}}function O1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,L,P,A,R){let N=!1,D=h(C,A,P,L);r!==D&&(r=D,c(r.object)),N=d(C,A,P,R),N&&g(C,A,P,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(C,L,P,A),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,L,P,A){let R=A.wireframe===!0,N=i[L.id];N===void 0&&(N={},i[L.id]=N);let D=C.isInstancedMesh===!0?C.id:0,X=N[D];X===void 0&&(X={},N[D]=X);let F=X[P.id];F===void 0&&(F={},X[P.id]=F);let V=F[R];return V===void 0&&(V=f(l()),F[R]=V),V}function f(C){let L=[],P=[],A=[];for(let R=0;R<e;R++)L[R]=0,P[R]=0,A[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:A,object:C,attributes:{},index:null}}function d(C,L,P,A){let R=r.attributes,N=L.attributes,D=0,X=P.getAttributes();for(let F in X)if(X[F].location>=0){let B=R[F],G=N[F];if(G===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function g(C,L,P,A){let R={},N=L.attributes,D=0,X=P.getAttributes();for(let F in X)if(X[F].location>=0){let B=N[F];B===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));let G={};G.attribute=B,B&&B.data&&(G.data=B.data),R[F]=G,D++}r.attributes=R,r.attributesNum=D,r.index=A}function y(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){p(C,0)}function p(C,L){let P=r.newAttributes,A=r.enabledAttributes,R=r.attributeDivisors;P[C]=1,A[C]===0&&(n.enableVertexAttribArray(C),A[C]=1),R[C]!==L&&(n.vertexAttribDivisor(C,L),R[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,A=L.length;P<A;P++)L[P]!==C[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function S(C,L,P,A,R,N,D){D===!0?n.vertexAttribIPointer(C,L,P,R,N):n.vertexAttribPointer(C,L,P,A,R,N)}function x(C,L,P,A){y();let R=A.attributes,N=P.getAttributes(),D=L.defaultAttributeValues;for(let X in N){let F=N[X];if(F.location>=0){let V=R[X];if(V===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let B=V.normalized,G=V.itemSize,Z=t.get(V);if(Z===void 0)continue;let k=Z.buffer,Q=Z.type,et=Z.bytesPerElement,ft=Q===n.INT||Q===n.UNSIGNED_INT||V.gpuType===La;if(V.isInterleavedBufferAttribute){let j=V.data,J=j.isInterleavedBuffer===!0?j.stride:j.itemSize,$=V.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)p(F.location+ot,j.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ot=0;ot<F.locationSize;ot++)m(F.location+ot);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ot=0;ot<F.locationSize;ot++)S(F.location+ot,G/F.locationSize,Q,B,J*et,($+G/F.locationSize*ot)*et,ft)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)p(F.location+j,V.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);n.bindBuffer(n.ARRAY_BUFFER,k);for(let j=0;j<F.locationSize;j++)S(F.location+j,G/F.locationSize,Q,B,G*et,G/F.locationSize*j*et,ft)}}else if(D!==void 0){let B=D[X];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(F.location,B);break;case 3:n.vertexAttrib3fv(F.location,B);break;case 4:n.vertexAttrib4fv(F.location,B);break;default:n.vertexAttrib1fv(F.location,B)}}}}v()}function M(){E();for(let C in i){let L=i[C];for(let P in L){let A=L[P];for(let R in A){let N=A[R];for(let D in N)u(N[D].object),delete N[D];delete A[R]}}delete i[C]}}function T(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let P in L){let A=L[P];for(let R in A){let N=A[R];for(let D in N)u(N[D].object),delete N[D];delete A[R]}}delete i[C.id]}function _(C){for(let L in i){let P=i[L];for(let A in P){let R=P[A];if(R[C.id]===void 0)continue;let N=R[C.id];for(let D in N)u(N[D].object),delete N[D];delete R[C.id]}}}function b(C){for(let L in i){let P=i[L],A=C.isInstancedMesh===!0?C.id:0,R=P[A];if(R!==void 0){for(let N in R){let D=R[N];for(let X in D)u(D[X].object),delete D[X];delete R[N]}delete P[A],Object.keys(P).length===0&&delete i[L]}}}function E(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function B1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Xn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Cn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:M,samples:T}}function z1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new vn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,S=v*4,x=p.clippingState||null;l.value=x,x=u(g,f,S,d);for(let M=0;M!==S;++M)x[M]=e[M];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==y;++S,x+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Qr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:es});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===wn&&(e.minFilter=Fe),new ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ef=256,V1=3,G1=20,Kf=256,jf=16,H1=3,W1=new z,X1=new Ft,gl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Ce(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=W1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(X1));let m=new ks(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ef,ih(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Hs?this._setSize(t.image.length===0?Ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cf(t,!1,!1),i=Math.log2(t)-V1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=Y1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-H1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Cf(n,t,e){return new Qr(n,{minFilter:wn,generateMipmaps:t,type:Wn,colorSpace:cr,depthBuffer:e})}function to(n,t,e){return new Ue({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:an,blending:es,depthTest:!1,depthWrite:!1})}function q1(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function Y1(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function Z1(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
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
	`)}function Rf(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ra||d===Pa)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Qr(g.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Ra||d===Pa,y=d===is||d===Hs;if(g||y){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new gl(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new gl(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ra?f.mapping=is:d===Pa&&(f.mapping=Hs),f}function l(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function K1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ir("WebGLRenderer: "+i+" extension not supported."),s}}}function j1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function h(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?xr:gr,x=new S(Math.ceil(v/3)*6,1),M=x.array;if(y!==null){let _=y.array;p=y.version;for(let b=0,E=0;b<v;b+=3){let w=_[b+0],C=_[b+1],L=_[b+2];M[E++]=w,M[E++]=C,M[E++]=C,M[E++]=L,M[E++]=L,M[E++]=w}}else{p=m.version;for(let _=0,b=0;_<v;_+=3){let E=_+0,w=_+1,C=_+2;M[b++]=E,M[b++]=w,M[b++]=w,M[b++]=C,M[b++]=C,M[b++]=E}}x.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,x)}function f(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function $1(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tx(n,t,e){let i=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*M*4*h),_=new fr(T,x,M,h);_.type=Cn,_.needsUpdate=!0;let b=S*4;for(let w=0;w<h;w++){let C=m[w],L=p[w],P=v[w],A=x*M*4*w;for(let R=0;R<C.count;R++){let N=R*b;d===!0&&(s.fromBufferAttribute(C,R),T[A+N+0]=s.x,T[A+N+1]=s.y,T[A+N+2]=s.z,T[A+N+3]=0),g===!0&&(s.fromBufferAttribute(L,R),T[A+N+4]=s.x,T[A+N+5]=s.y,T[A+N+6]=s.z,T[A+N+7]=0),y===!0&&(s.fromBufferAttribute(P,R),T[A+N+8]=s.x,T[A+N+9]=s.y,T[A+N+10]=s.z,T[A+N+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new Pt(x,M)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ex(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var nx={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function ix(n,t,e,i,s,r){let o=new rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new he;u.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $t([0,2,0,0,2,0],2));let h=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(u,h),d=new Pi(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,v=null,S=[],x=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),l!==null&&l.setSize(M,T);for(let _=0;_<S.length;_++){let b=S[_];b.setSize&&b.setSize(M,T)}},this.setEffects=function(M){S=M,x=S.length>0&&S[0].isRenderPass===!0;let T=o.width,_=o.height;S.length>0&&a===null&&(a=new rn(T,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(T,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new fi(T,_),r===!0&&(c.format=di,c.type=ss)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<S.length;E++){let w=S[E];w.setSize&&w.setSize(T,_),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(M,T){if(m||M.toneMapping===jn&&S.length===0)return!1;if(v=T,T!==null){let _=T.width,b=T.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return x===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=jn,!0},this.hasRenderPass=function(){return x},this.end=function(M,T){M.toneMapping=p,m=!0;let _=o,b=a;for(let E=0;E<S.length;E++){let w=S[E];w.enabled!==!1&&(w.render(M,b,_,T),w.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,h.defines={},de.getTransfer(g)===ye&&(h.defines.SRGB_TRANSFER="");let E=nx[y];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var $f=new un,Qf=new fi(1,1),td=new yr(1),ed=new fr,nd=new Qo,id=new _r,If=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _l(n,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),ke(e,i)}}function cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),ke(e,i)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),ke(e,i)}}function ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function yl(n){return n.version===0&&(n.compareFunction=Qc,n.needsUpdate=!0),n}function yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yl(Qf):r=$f,e.setTexture2D(t||r,s)}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nd,s)}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yl(td):r=id,e.setTextureCube(t||r,s)}function bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ed,s)}function Sx(n){switch(n){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(n,t){n.uniform1fv(this.addr,t)}function Tx(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function Ax(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function Ex(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function Cx(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Rx(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Px(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ix(n,t){n.uniform1iv(this.addr,t)}function Lx(n,t){n.uniform2iv(this.addr,t)}function Dx(n,t){n.uniform3iv(this.addr,t)}function Nx(n,t){n.uniform4iv(this.addr,t)}function Ux(n,t){n.uniform1uiv(this.addr,t)}function Fx(n,t){n.uniform2uiv(this.addr,t)}function Ox(n,t){n.uniform3uiv(this.addr,t)}function Bx(n,t){n.uniform4uiv(this.addr,t)}function kx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=yl(Qf):o=$f;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function zx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nd,r[o])}function Vx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yl(td):o=id;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Gx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ed,r[o])}function Hx(n){switch(n){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Ex;case 35674:return Cx;case 35675:return Rx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}var fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Ff(n,t){n.seq.push(t),n.map[t.id]=t}function Wx(n,t,e){let i=n.name,s=i.length;for(hh.lastIndex=0;;){let r=hh.exec(i),o=hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ff(e,c===void 0?new fh(a,n,t):new dh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new ph(a),Ff(e,h)),e=h}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Of(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xx=37297,qx=0;function Yx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bf=new re;function Zx(n){de._getMatrix(Bf,de.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case hr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yx(n.getShaderSource(t),a)}else return r}function Jx(n,t){let e=Zx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kx={[Oc]:"Linear",[Bc]:"Reinhard",[kc]:"Cineon",[zc]:"ACESFilmic",[Gc]:"AgX",[Hc]:"Neutral",[Vc]:"Custom"};function jx(n,t){let e=Kx[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new z;function $x(){de.getLuminanceCoefficients(ml);let n=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function t_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $r(n){return n!==""}function zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(n_,i_)}function i_(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mh(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(s_,r_)}function r_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var o_={[ts]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function a_(n){return o_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l_={[Hs]:"ENVMAP_MODE_REFRACTION"};function c_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h_={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function u_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h_[n.combine]||"ENVMAP_BLENDING_NONE"}function f_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=a_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c_(e),h=u_(e),f=Qx(e),d=t_(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($r).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($r).join(`
`),m.length>0&&(m+=`
`)):(y=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),m=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ce.tonemapping_pars_fragment:"",e.toneMapping!==jn?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),$x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=mh(o),o=zf(o,e),o=Vf(o,e),a=mh(a),a=zf(a,e),a=Vf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+y+o,S=p+m+a,x=Of(s,s.VERTEX_SHADER,v),M=Of(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",A=C.trim(),R=L.trim(),N=P.trim(),D=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,M);else{let F=kf(s,x,"vertex"),V=kf(s,M,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+A+`
`+F+`
`+V)}else A!==""?te("WebGLProgram: Program Info Log:",A):(R===""||N==="")&&(X=!1);X&&(w.diagnostics={runnable:D,programLog:A,vertexShader:{log:R,prefix:y},fragmentShader:{log:N,prefix:m}})}s.deleteShader(x),s.deleteShader(M),_=new Xs(s,g),b=e_(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,Xx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var d_=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xh(t),e.set(t,i)),i}},xh=class{constructor(t){this.id=d_++,this.code=t,this.usedTimes=0}};function p_(n){return n===Ui||n===Zr||n===Jr}function m_(n,t,e,i,s,r){let o=new dr,a=new gh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,E,w,C,L){let P=w.fog,A=C.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||R,N),X=f[_.type],F=i.precision;_.precision!==null&&(F=i.getMaxPrecision(_.precision),F!==_.precision&&te("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let V=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,B=V!==void 0?V.length:0,G=0;A.morphAttributes.position!==void 0&&(G=1),A.morphAttributes.normal!==void 0&&(G=2),A.morphAttributes.color!==void 0&&(G=3);let Z,k,Q,et;if(X){let Et=Qn[X];Z=Et.vertexShader,k=Et.fragmentShader}else{Z=_.vertexShader,k=_.fragmentShader;let Et=a.getVertexShaderStage(_),ne=a.getFragmentShaderStage(_);a.update(_,Et,ne),Q=Et.id,et=ne.id}let ft=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),J=C.isInstancedMesh===!0,$=C.isBatchedMesh===!0,ot=!!_.map,st=!!_.matcap,pt=!!D,H=pt&&D.isPMREMTexture===!0,tt=!!_.aoMap,it=!!_.lightMap,rt=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,mt=!!_.displacementMap,ut=!!_.emissiveMap,ht=!!_.metalnessMap,Ot=!!_.roughnessMap,At=_.anisotropy>0,q=_.clearcoat>0,qt=_.diffuseRoughness>0,Kt=_.dispersion>0,Qt=_.retroreflectivity>0,xt=_.iridescence>0,Gt=_.sheen>0,Tt=_.transmission>0,Bt=At&&!!_.anisotropyMap,O=q&&!!_.clearcoatMap,I=q&&!!_.clearcoatNormalMap,nt=q&&!!_.clearcoatRoughnessMap,bt=qt&&!!_.diffuseRoughnessMap,_t=xt&&!!_.iridescenceMap,It=xt&&!!_.iridescenceThicknessMap,Rt=Gt&&!!_.sheenColorMap,lt=Gt&&!!_.sheenRoughnessMap,yt=!!_.specularMap,Nt=!!_.specularColorMap,Y=!!_.specularIntensityMap,wt=Tt&&!!_.transmissionMap,gt=Tt&&!!_.thicknessMap,Ut=!!_.gradientMap,Dt=!!_.alphaMap,W=_.alphaTest>0,St=!!_.alphaHash,Lt=!!_.extensions,vt=jn;_.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(vt=n.toneMapping);let Ct=H?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Wt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:k,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:$,batchingColor:$&&C._colorsTexture!==null,instancing:J,instancingColor:J&&C.instanceColor!==null,instancingMorph:J&&C.morphTexture!==null,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ot,matcap:st,envMap:pt,envMapMode:pt&&D.mapping,envMapPMREM:H,envMapMaxLod:H?Ct.length-1:null,envMapSize:H?Ct[0].width:null,aoMap:tt,lightMap:it,bumpMap:rt,normalMap:Mt,displacementMap:mt,emissiveMap:ut,normalMapObjectSpace:Mt&&_.normalMapType===rf,normalMapTangentSpace:Mt&&_.normalMapType===Kr,packedNormalMap:Mt&&_.normalMapType===Kr&&p_(_.normalMap.format),metalnessMap:ht,roughnessMap:Ot,anisotropy:At,anisotropyMap:Bt,clearcoat:q,clearcoatMap:O,clearcoatNormalMap:I,clearcoatRoughnessMap:nt,diffuseRoughness:qt,diffuseRoughnessMap:bt,dispersion:Kt,retroreflection:Qt,iridescence:xt,iridescenceMap:_t,iridescenceThicknessMap:It,sheen:Gt,sheenColorMap:Rt,sheenRoughnessMap:lt,specularMap:yt,specularColorMap:Nt,specularIntensityMap:Y,transmission:Tt,transmissionMap:wt,thicknessMap:gt,gradientMap:Ut,opaque:_.transparent===!1&&_.blending===Gs&&_.alphaToCoverage===!1,alphaMap:Dt,alphaTest:W,alphaHash:St,combine:_.combine,mapUv:ot&&d(_.map.channel),aoMapUv:tt&&d(_.aoMap.channel),lightMapUv:it&&d(_.lightMap.channel),bumpMapUv:rt&&d(_.bumpMap.channel),normalMapUv:Mt&&d(_.normalMap.channel),displacementMapUv:mt&&d(_.displacementMap.channel),emissiveMapUv:ut&&d(_.emissiveMap.channel),metalnessMapUv:ht&&d(_.metalnessMap.channel),roughnessMapUv:Ot&&d(_.roughnessMap.channel),anisotropyMapUv:Bt&&d(_.anisotropyMap.channel),clearcoatMapUv:O&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:lt&&d(_.sheenRoughnessMap.channel),specularMapUv:yt&&d(_.specularMap.channel),specularColorMapUv:Nt&&d(_.specularColorMap.channel),specularIntensityMapUv:Y&&d(_.specularIntensityMap.channel),transmissionMapUv:wt&&d(_.transmissionMap.channel),thicknessMapUv:gt&&d(_.thicknessMap.channel),alphaMapUv:Dt&&d(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Mt||At),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(ot||Dt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:ot&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===ye,decodeVideoTextureEmissive:ut&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ee,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=f[_.type],E;if(b){let w=Qn[b];E=wf.clone(w.uniforms)}else E=_.uniforms;return E}function S(_,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new f_(n,b,_,s),c.push(E),u.set(b,E)),E}function x(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:T}}function g_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,y,m,p){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:p},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=p),t++,v}function l(f,d,g,y,m,p,v){v.reversedDepth===!0&&(m=-m);let S=a(f,d,g,y,m,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(f,d,g,y,m,p){let v=a(f,d,g,y,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,d){e.length>1&&e.sort(f||x_),i.length>1&&i.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function h(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function __(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xf,n.set(i,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function v_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M_=0;function b_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function S_(n){let t=new y_,e=v_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new se,o=new se;function a(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,v=0,S=0,x=0,M=0,T=0,_=0,b=0,E=0,w=0;c.sort(b_);for(let L=0,P=c.length;L<P;L++){let A=c[L],R=A.color,N=A.intensity,D=A.distance,X=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ui?X=A.shadow.map.texture:X=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=R.r*N,h+=R.g*N,f+=R.b*N;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],N);w++}else if(A.isSunLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,B=e.get(A);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=B,i.sunShadowMap[g]=X;let G=V.getViewportCount();for(let Z=0;Z<G;Z++)i.sunShadowMatrix[y+Z]=V.getMatrix(Z),i.sunShadowCascade[y+Z]=V._cascadeData[Z];y+=G,g++}i.sun[d]=F,d++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,B=e.get(A);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=A.shadow.matrix,M++}i.directional[m]=F,m++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(R).multiplyScalar(N),F.distance=D,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[v]=F;let V=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,V.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[v]=V.matrix,A.castShadow){let B=e.get(A);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=X,_++}v++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(R).multiplyScalar(N),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[S]=F,S++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let V=A.shadow,B=e.get(A);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=A.shadow.matrix,T++}i.point[p]=F,p++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(N),F.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[x]=F,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==x||C.numSunShadows!==g||C.numDirectionalShadows!==M||C.numPointShadows!==T||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=x,C.numSunShadows=g,C.numDirectionalShadows=M,C.numPointShadows=T,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=w,i.version=M_++)}function l(c,u){let h=0,f=0,d=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let x=c[v];if(x.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),h++}else if(x.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(x.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function qf(n){let t=new S_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(n),t.set(s,[a])):r>=o.length?(a=new qf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,E_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],C_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Yf=new se,jr=new z,uh=new z;function R_(n,t,e){let i=new fn,s=new Pt,r=new Pt,o=new we,a=new fa,l=new da,c={},u=e.maxTextureSize,h={[Di]:an,[an]:Di,[Ee]:Ee},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let p=this.type;this.render=function(T,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ou&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==this.type;P&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(R=>R.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,R=T.length;A<R;A++){let N=T[A],D=N.shadow;if(D===void 0){te("WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();s.multiply(X),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,D.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||P===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Vs){if(N.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new rn(s.x,s.y,{format:Ui,type:Wn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),D.map.texture.name=N.name+".shadowMap",D.map.depthTexture=new fi(s.x,s.y,Cn),D.map.depthTexture.name=N.name+".shadowMapDepth",D.map.depthTexture.format=ci,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Xe,D.map.depthTexture.magFilter=Xe}else N.isPointLight?(D.map=new Qr(s.x),D.map.depthTexture=new yr(s.x,Hn)):(D.map=new rn(s.x,s.y),D.map.depthTexture=new fi(s.x,s.y,Hn)),D.map.depthTexture.name=N.name+".shadowMap",D.map.depthTexture.format=ci,this.type===ts?(D.map.depthTexture.compareFunction=F?$c:jc,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Xe,D.map.depthTexture.magFilter=Xe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let V=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();N.isPointLight!==!0&&D.updateMatrices(N,b);let B=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let G=0;G<V;G++){let Z=D.getCamera(G);if(N.isPointLight){let k=D.camera,Q=D.matrix,et=N.distance||k.far;et!==k.far&&(k.far=et,k.updateProjectionMatrix()),jr.setFromMatrixPosition(N.matrixWorld),k.position.copy(jr),uh.copy(k.position),uh.add(E_[G]),k.up.copy(C_[G]),k.lookAt(uh),k.updateMatrixWorld(),Q.makeTranslation(-jr.x,-jr.y,-jr.z),Yf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Yf,k.coordinateSystem,k.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,G),n.clear();else{G===0&&(n.setRenderTarget(D.map),n.clear());let k=D.getViewport(G);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(o)}i=D.getFrustum(G),x(_,b,Z,N,B,this.type)}D.isPointLightShadow!==!0&&this.type===Vs&&v(D,b),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,C)};function v(T,_){let b=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new rn(s.x,s.y,{format:Ui,type:Wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,b,d,y,null)}function S(T,_,b,E){let w=null,C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)w=C;else if(w=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=w.uuid,P=_.uuid,A=c[L];A===void 0&&(A={},c[L]=A);let R=A[P];R===void 0&&(R=w.clone(),A[P]=R,_.addEventListener("dispose",M)),w=R}if(w.visible=_.visible,w.wireframe=_.wireframe,E===Vs?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:h[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=b}return w}function x(T,_,b,E,w,C){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===Vs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let A=t.update(T),R=T.material;if(Array.isArray(R)){let N=A.groups;for(let D=0,X=N.length;D<X;D++){let F=N[D],V=R[F.materialIndex];if(V&&V.visible){let B=S(T,V,E,C);T.onBeforeShadow(n,T,_,b,A,B,F),n.renderBufferDirect(b,null,A,B,T,F),T.onAfterShadow(n,T,_,b,A,B,F)}}}else if(R.visible){let N=S(T,R,E,C);T.onBeforeShadow(n,T,_,b,A,N,null),n.renderBufferDirect(b,null,A,N,T,null),T.onAfterShadow(n,T,_,b,A,N,null)}}let P=T.children;for(let A=0,R=P.length;A<R;A++)x(P[A],_,b,E,w,C)}function M(T){T.target.removeEventListener("dispose",M);for(let b in c){let E=c[b],w=T.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function P_(n,t){function e(){let Y=!1,wt=new we,gt=null,Ut=new we(0,0,0,0);return{setMask:function(Dt){gt!==Dt&&!Y&&(n.colorMask(Dt,Dt,Dt,Dt),gt=Dt)},setLocked:function(Dt){Y=Dt},setClear:function(Dt,W,St,Lt,vt){vt===!0&&(Dt*=Lt,W*=Lt,St*=Lt),wt.set(Dt,W,St,Lt),Ut.equals(wt)===!1&&(n.clearColor(Dt,W,St,Lt),Ut.copy(wt))},reset:function(){Y=!1,gt=null,Ut.set(-1,0,0,0)}}}function i(){let Y=!1,wt=!1,gt=null,Ut=null,Dt=null;return{setReversed:function(W){if(wt!==W){let St=t.get("EXT_clip_control");W?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),wt=W;let Lt=Dt;Dt=null,this.setClear(Lt)}},getReversed:function(){return wt},setTest:function(W){W?j(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(W){gt!==W&&!Y&&(n.depthMask(W),gt=W)},setFunc:function(W){if(wt&&(W=gf[W]),Ut!==W){switch(W){case Go:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Wo:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Xo:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case Yo:n.depthFunc(n.GREATER);break;case Zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=W}},setLocked:function(W){Y=W},setClear:function(W){Dt!==W&&(Dt=W,wt&&(W=1-W),n.clearDepth(W))},reset:function(){Y=!1,gt=null,Ut=null,Dt=null,wt=!1}}}function s(){let Y=!1,wt=null,gt=null,Ut=null,Dt=null,W=null,St=null,Lt=null,vt=null;return{setTest:function(Ct){Y||(Ct?j(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(Ct){wt!==Ct&&!Y&&(n.stencilMask(Ct),wt=Ct)},setFunc:function(Ct,Wt,Et){(gt!==Ct||Ut!==Wt||Dt!==Et)&&(n.stencilFunc(Ct,Wt,Et),gt=Ct,Ut=Wt,Dt=Et)},setOp:function(Ct,Wt,Et){(W!==Ct||St!==Wt||Lt!==Et)&&(n.stencilOp(Ct,Wt,Et),W=Ct,St=Wt,Lt=Et)},setLocked:function(Ct){Y=Ct},setClear:function(Ct){vt!==Ct&&(n.clearStencil(Ct),vt=Ct)},reset:function(){Y=!1,wt=null,gt=null,Ut=null,Dt=null,W=null,St=null,Lt=null,vt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],y=null,m=!1,p=null,v=null,S=null,x=null,M=null,T=null,_=null,b=new Ft(0,0,0),E=0,w=!1,C=null,L=null,P=null,A=null,R=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=X>=2);let V=null,B={},G=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),k=new we().fromArray(G),Q=new we().fromArray(Z);function et(Y,wt,gt,Ut){let Dt=new Uint8Array(4),W=n.createTexture();n.bindTexture(Y,W),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<gt;St++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(wt+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return W}let ft={};ft[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),ft[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ft[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Rs),rt(!1),Mt(Dc),j(n.CULL_FACE),tt(es);function j(Y){u[Y]!==!0&&(n.enable(Y),u[Y]=!0)}function J(Y){u[Y]!==!1&&(n.disable(Y),u[Y]=!1)}function $(Y,wt){return f[Y]!==wt?(n.bindFramebuffer(Y,wt),f[Y]=wt,Y===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=wt),Y===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function ot(Y,wt){let gt=g,Ut=!1;if(Y){gt=d.get(wt),gt===void 0&&(gt=[],d.set(wt,gt));let Dt=Y.textures;if(gt.length!==Dt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let W=0,St=Dt.length;W<St;W++)gt[W]=n.COLOR_ATTACHMENT0+W;gt.length=Dt.length,Ut=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(gt)}function st(Y){return y!==Y?(n.useProgram(Y),y=Y,!0):!1}let pt={[ns]:n.FUNC_ADD,[Bu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};pt[zu]=n.MIN,pt[Vu]=n.MAX;let H={[Gu]:n.ZERO,[Ea]:n.ONE,[Hu]:n.SRC_COLOR,[Fc]:n.SRC_ALPHA,[Ju]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[Xu]:n.DST_ALPHA,[Wu]:n.ONE_MINUS_SRC_COLOR,[Gr]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[Qu]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(Y,wt,gt,Ut,Dt,W,St,Lt,vt,Ct){if(Y===es){m===!0&&(J(n.BLEND),m=!1);return}if(m===!1&&(j(n.BLEND),m=!0),Y!==Aa){if(Y!==p||Ct!==w){if((v!==ns||M!==ns)&&(n.blendEquation(n.FUNC_ADD),v=ns,M=ns),Ct)switch(Y){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nc:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",Y);break}S=null,x=null,T=null,_=null,b.set(0,0,0),E=0,p=Y,w=Ct}return}Dt=Dt||wt,W=W||gt,St=St||Ut,(wt!==v||Dt!==M)&&(n.blendEquationSeparate(pt[wt],pt[Dt]),v=wt,M=Dt),(gt!==S||Ut!==x||W!==T||St!==_)&&(n.blendFuncSeparate(H[gt],H[Ut],H[W],H[St]),S=gt,x=Ut,T=W,_=St),(Lt.equals(b)===!1||vt!==E)&&(n.blendColor(Lt.r,Lt.g,Lt.b,vt),b.copy(Lt),E=vt),p=Y,w=!1}function it(Y,wt){Y.side===Ee?J(n.CULL_FACE):j(n.CULL_FACE);let gt=Y.side===an;wt&&(gt=!gt),rt(gt),Y.blending===Gs&&Y.transparent===!1?tt(es):tt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ut=Y.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ut(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(Y){C!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),C=Y)}function Mt(Y){Y!==Uu?(j(n.CULL_FACE),Y!==L&&(Y===Dc?n.cullFace(n.BACK):Y===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),L=Y}function mt(Y){Y!==P&&(D&&n.lineWidth(Y),P=Y)}function ut(Y,wt,gt){Y?(j(n.POLYGON_OFFSET_FILL),(A!==wt||R!==gt)&&(A=wt,R=gt,o.getReversed()&&(wt=-wt,gt=-gt),n.polygonOffset(wt,gt))):J(n.POLYGON_OFFSET_FILL)}function ht(Y){Y?j(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function Ot(Y){Y===void 0&&(Y=n.TEXTURE0+N-1),V!==Y&&(n.activeTexture(Y),V=Y)}function At(Y,wt,gt){gt===void 0&&(V===null?gt=n.TEXTURE0+N-1:gt=V);let Ut=B[gt];Ut===void 0&&(Ut={type:void 0,texture:void 0},B[gt]=Ut),(Ut.type!==Y||Ut.texture!==wt)&&(V!==gt&&(n.activeTexture(gt),V=gt),n.bindTexture(Y,wt||ft[Y]),Ut.type=Y,Ut.texture=wt)}function q(){let Y=B[V];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function Kt(){try{n.compressedTexImage3D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function Qt(){try{n.texSubImage2D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function xt(){try{n.texSubImage3D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function Bt(){try{n.texStorage2D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function O(){try{n.texStorage3D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function I(){try{n.texImage2D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function nt(){try{n.texImage3D(...arguments)}catch(Y){ie("WebGLState:",Y)}}function bt(Y){return h[Y]!==void 0?h[Y]:n.getParameter(Y)}function _t(Y,wt){h[Y]!==wt&&(n.pixelStorei(Y,wt),h[Y]=wt)}function It(Y){k.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),k.copy(Y))}function Rt(Y){Q.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function lt(Y,wt){let gt=c.get(wt);gt===void 0&&(gt=new WeakMap,c.set(wt,gt));let Ut=gt.get(Y);Ut===void 0&&(Ut=n.getUniformBlockIndex(wt,Y.name),n.uniformBlockBinding(wt,Ut,Ut),gt.set(Y,Ut))}function yt(Y,wt,gt){let Dt=c.get(wt).get(Y);l[Dt]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Dt,gt),l[Dt]=gt)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,B={},f={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,v=null,S=null,x=null,M=null,T=null,_=null,b=new Ft(0,0,0),E=0,w=!1,C=null,L=null,P=null,A=null,R=null,k.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:J,bindFramebuffer:$,drawBuffers:ot,useProgram:st,setBlending:tt,setMaterial:it,setFlipSided:rt,setCullFace:Mt,setLineWidth:mt,setPolygonOffset:ut,setScissorTest:ht,activeTexture:Ot,bindTexture:At,unbindTexture:q,compressedTexImage2D:qt,compressedTexImage3D:Kt,texImage2D:I,texImage3D:nt,pixelStorei:_t,getParameter:bt,updateUBOMapping:lt,uniformBlockBinding:yt,texStorage2D:Bt,texStorage3D:O,texSubImage2D:Qt,texSubImage3D:xt,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Tt,scissor:It,viewport:Rt,reset:Nt}}function I_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(O=>g.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,I){return m?new OffscreenCanvas(O,I):ur("canvas")}function v(O,I,nt){let bt=1,_t=Bt(O);if((_t.width>nt||_t.height>nt)&&(bt=nt/Math.max(_t.width,_t.height)),bt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let It=Math.floor(bt*_t.width),Rt=Math.floor(bt*_t.height);f===void 0&&(f=p(It,Rt));let lt=I?p(It,Rt):f;return lt.width=It,lt.height=Rt,lt.getContext("2d").drawImage(O,0,0,It,Rt),te("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+It+"x"+Rt+")."),lt}else return"data"in O&&te("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),O;return O}function S(O){return O.generateMipmaps}function x(O){n.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(O,I,nt,bt,_t,It=!1){if(O!==null){if(n[O]!==void 0)return n[O];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Rt;bt&&(Rt=t.get("EXT_texture_norm16"),Rt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=I;if(I===n.RED&&(nt===n.FLOAT&&(lt=n.R32F),nt===n.HALF_FLOAT&&(lt=n.R16F),nt===n.UNSIGNED_BYTE&&(lt=n.R8),nt===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.R16_EXT),nt===n.SHORT&&Rt&&(lt=Rt.R16_SNORM_EXT)),I===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(lt=n.R8UI),nt===n.UNSIGNED_SHORT&&(lt=n.R16UI),nt===n.UNSIGNED_INT&&(lt=n.R32UI),nt===n.BYTE&&(lt=n.R8I),nt===n.SHORT&&(lt=n.R16I),nt===n.INT&&(lt=n.R32I)),I===n.RG&&(nt===n.FLOAT&&(lt=n.RG32F),nt===n.HALF_FLOAT&&(lt=n.RG16F),nt===n.UNSIGNED_BYTE&&(lt=n.RG8),nt===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.RG16_EXT),nt===n.SHORT&&Rt&&(lt=Rt.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(lt=n.RG8UI),nt===n.UNSIGNED_SHORT&&(lt=n.RG16UI),nt===n.UNSIGNED_INT&&(lt=n.RG32UI),nt===n.BYTE&&(lt=n.RG8I),nt===n.SHORT&&(lt=n.RG16I),nt===n.INT&&(lt=n.RG32I)),I===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),nt===n.UNSIGNED_INT&&(lt=n.RGB32UI),nt===n.BYTE&&(lt=n.RGB8I),nt===n.SHORT&&(lt=n.RGB16I),nt===n.INT&&(lt=n.RGB32I)),I===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),nt===n.UNSIGNED_INT&&(lt=n.RGBA32UI),nt===n.BYTE&&(lt=n.RGBA8I),nt===n.SHORT&&(lt=n.RGBA16I),nt===n.INT&&(lt=n.RGBA32I)),I===n.RGB&&(nt===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.RGB16_EXT),nt===n.SHORT&&Rt&&(lt=Rt.RGB16_SNORM_EXT),nt===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),nt===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),I===n.RGBA){let yt=It?hr:de.getTransfer(_t);nt===n.FLOAT&&(lt=n.RGBA32F),nt===n.HALF_FLOAT&&(lt=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(lt=yt===ye?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.RGBA16_EXT),nt===n.SHORT&&Rt&&(lt=Rt.RGBA16_SNORM_EXT),nt===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(O,I){let nt;return O?I===null||I===Hn||I===ss?nt=n.DEPTH24_STENCIL8:I===Cn?nt=n.DEPTH32F_STENCIL8:I===Ws&&(nt=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Hn||I===ss?nt=n.DEPTH_COMPONENT24:I===Cn?nt=n.DEPTH_COMPONENT32F:I===Ws&&(nt=n.DEPTH_COMPONENT16),nt}function b(O,I){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Xe&&O.minFilter!==Fe?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function E(O){let I=new WeakRef(O);i.get(O).__ref=I,g.add(I),y.register(O,I,I)}function w(O){let I=i.get(O).__ref;I!==void 0&&(g.delete(I),y.unregister(I))}function C(O){P(O.target)}function L(O){A(O.target)}function P(O){O.removeEventListener("dispose",C),w(O),N(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&h.delete(O)}function A(O){O.removeEventListener("dispose",L),w(O),X(O)}function R(){for(let O of g){let I=O.deref();I!==void 0&&(I.isRenderTarget===!0?A(I):P(I))}g.clear(),h.clear()}function N(O){let I=i.get(O);if(I.__webglInit===void 0)return;let nt=O.source,bt=d.get(nt);if(bt){let _t=bt[I.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&D(O),Object.keys(bt).length===0&&d.delete(nt)}i.remove(O)}function D(O){let I=i.get(O);n.deleteTexture(I.__webglTexture);let nt=O.source,bt=d.get(nt);delete bt[I.__cacheKey],o.memory.textures--}function X(O){let I=i.get(O);I.__depthDisposeCallback&&I.__depthDisposeCallback();let nt=O.depthTexture;if(nt&&nt.renderTarget===O&&P(nt),O.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(I.__webglFramebuffer[_t]))for(let It=0;It<I.__webglFramebuffer[_t].length;It++)n.deleteFramebuffer(I.__webglFramebuffer[_t][It]);else n.deleteFramebuffer(I.__webglFramebuffer[_t]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[_t])}else{if(Array.isArray(I.__webglFramebuffer))for(let _t=0;_t<I.__webglFramebuffer.length;_t++)n.deleteFramebuffer(I.__webglFramebuffer[_t]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let _t=0;_t<I.__webglColorRenderbuffer.length;_t++)I.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[_t]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let bt=O.textures;for(let _t=0,It=bt.length;_t<It;_t++){let Rt=i.get(bt[_t]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(bt[_t])}i.remove(O)}let F=0;function V(){F=0}function B(){return F}function G(O){F=O}function Z(){let O=F;return O>=s.maxTextures&&te("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,O}function k(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.mipmapsAutoUpdate),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function Q(O,I){let nt=i.get(O);if(O.isVideoTexture&&Gt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){let bt=O.image;if(bt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{it(nt,O,I);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+I)}function et(O,I){let nt=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){it(nt,O,I);return}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+I)}function ft(O,I){let nt=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){it(nt,O,I);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+I)}function j(O,I){let nt=i.get(O);if(O.version>0&&nt.__version!==O.version){rt(nt,O,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+I)}let J={[Ai]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[Jo]:n.MIRRORED_REPEAT},$={[Xe]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Fe]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[wn]:n.LINEAR_MIPMAP_LINEAR},ot={[af]:n.NEVER,[Qc]:n.ALWAYS,[lf]:n.LESS,[jc]:n.LEQUAL,[cf]:n.EQUAL,[$c]:n.GEQUAL,[hf]:n.GREATER,[uf]:n.NOTEQUAL};function st(O,I){if(I.type===Cn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Fe||I.magFilter===Ia||I.magFilter===Hr||I.magFilter===wn||I.minFilter===Fe||I.minFilter===Ia||I.minFilter===Hr||I.minFilter===wn)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,J[I.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,J[I.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,J[I.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,$[I.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,$[I.minFilter]),I.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,ot[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Xe||I.minFilter!==Hr&&I.minFilter!==wn||I.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function pt(O,I){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",C),E(I));let bt=I.source,_t=d.get(bt);_t===void 0&&(_t={},d.set(bt,_t));let It=k(I);if(It!==O.__cacheKey){_t[It]===void 0&&(_t[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),_t[It].usedTimes++;let Rt=_t[O.__cacheKey];Rt!==void 0&&(_t[O.__cacheKey].usedTimes--,Rt.usedTimes===0&&D(I)),O.__cacheKey=It,O.__webglTexture=_t[It].texture}return nt}function H(O,I,nt){return Math.floor(Math.floor(O/nt)/I)}function tt(O,I,nt,bt){let It=O.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,nt,bt,I.data);else{It.sort((Y,wt)=>Y.start-wt.start);let Rt=0;for(let Y=1;Y<It.length;Y++){let wt=It[Rt],gt=It[Y],Ut=wt.start+wt.count,Dt=H(gt.start,I.width,4),W=H(wt.start,I.width,4);gt.start<=Ut+1&&Dt===W&&H(gt.start+gt.count-1,I.width,4)===Dt?wt.count=Math.max(wt.count,gt.start+gt.count-wt.start):(++Rt,It[Rt]=gt)}It.length=Rt+1;let lt=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Y=0,wt=It.length;Y<wt;Y++){let gt=It[Y],Ut=Math.floor(gt.start/4),Dt=Math.ceil(gt.count/4),W=Ut%I.width,St=Math.floor(Ut/I.width),Lt=Dt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,W),e.pixelStorei(n.UNPACK_SKIP_ROWS,St),e.texSubImage2D(n.TEXTURE_2D,0,W,St,Lt,vt,nt,bt,I.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function it(O,I,nt){let bt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(bt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(bt=n.TEXTURE_3D);let _t=pt(O,I),It=I.source;e.bindTexture(bt,O.__webglTexture,n.TEXTURE0+nt);let Rt=i.get(It);if(It.version!==Rt.__version||_t===!0){if(e.activeTexture(n.TEXTURE0+nt),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let vt=de.getPrimaries(de.workingColorSpace),Ct=I.colorSpace===pi?null:de.getPrimaries(I.colorSpace),Wt=I.colorSpace===pi||vt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let yt=v(I.image,!1,s.maxTextureSize);yt=Tt(I,yt);let Nt=r.convert(I.format,I.colorSpace),Y=r.convert(I.type),wt=T(I.internalFormat,Nt,Y,I.normalized,I.colorSpace,I.isVideoTexture);st(bt,I);let gt,Ut=I.mipmaps,Dt=I.isVideoTexture!==!0,W=Rt.__version===void 0||_t===!0,St=It.dataReady,Lt=b(I,yt);if(I.isDepthTexture)wt=_(I.format===di,I.type),W&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,wt,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,wt,yt.width,yt.height,0,Nt,Y,null));else if(I.isDataTexture)if(Ut.length>0){Dt&&W&&e.texStorage2D(n.TEXTURE_2D,Lt,wt,Ut[0].width,Ut[0].height);for(let vt=0,Ct=Ut.length;vt<Ct;vt++)gt=Ut[vt],Dt?St&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,gt.width,gt.height,Nt,Y,gt.data):e.texImage2D(n.TEXTURE_2D,vt,wt,gt.width,gt.height,0,Nt,Y,gt.data);I.generateMipmaps=!1}else Dt?(W&&e.texStorage2D(n.TEXTURE_2D,Lt,wt,yt.width,yt.height),St&&tt(I,yt,Nt,Y)):e.texImage2D(n.TEXTURE_2D,0,wt,yt.width,yt.height,0,Nt,Y,yt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Dt&&W&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,wt,Ut[0].width,Ut[0].height,yt.depth);for(let vt=0,Ct=Ut.length;vt<Ct;vt++)if(gt=Ut[vt],I.format!==Xn)if(Nt!==null)if(Dt){if(St)if(I.layerUpdates.size>0){let Wt=ch(gt.width,gt.height,I.format,I.type);for(let Et of I.layerUpdates){let ne=gt.data.subarray(Et*Wt/gt.data.BYTES_PER_ELEMENT,(Et+1)*Wt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Et,gt.width,gt.height,1,Nt,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,gt.width,gt.height,yt.depth,Nt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,wt,gt.width,gt.height,yt.depth,0,gt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,gt.width,gt.height,yt.depth,Nt,Y,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,wt,gt.width,gt.height,yt.depth,0,Nt,Y,gt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Dt&&W&&e.texStorage2D(n.TEXTURE_2D,Lt,wt,Ut[0].width,Ut[0].height);for(let vt=0,Ct=Ut.length;vt<Ct;vt++)gt=Ut[vt],I.format!==Xn?Nt!==null?Dt?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,wt,gt.width,gt.height,0,gt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?St&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,gt.width,gt.height,Nt,Y,gt.data):e.texImage2D(n.TEXTURE_2D,vt,wt,gt.width,gt.height,0,Nt,Y,gt.data)}else if(I.isDataArrayTexture)if(Dt){if(W&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,wt,yt.width,yt.height,yt.depth),St)if(I.layerUpdates.size>0){let vt=ch(yt.width,yt.height,I.format,I.type);for(let Ct of I.layerUpdates){let Wt=yt.data.subarray(Ct*vt/yt.data.BYTES_PER_ELEMENT,(Ct+1)*vt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,yt.width,yt.height,1,Nt,Y,Wt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Nt,Y,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,yt.width,yt.height,yt.depth,0,Nt,Y,yt.data);else if(I.isData3DTexture)Dt?(W&&e.texStorage3D(n.TEXTURE_3D,Lt,wt,yt.width,yt.height,yt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Nt,Y,yt.data)):e.texImage3D(n.TEXTURE_3D,0,wt,yt.width,yt.height,yt.depth,0,Nt,Y,yt.data);else if(I.isFramebufferTexture){if(W)if(Dt)e.texStorage2D(n.TEXTURE_2D,Lt,wt,yt.width,yt.height);else{let vt=yt.width,Ct=yt.height;for(let Wt=0;Wt<Lt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,wt,vt,Ct,0,Nt,Y,null),vt>>=1,Ct>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let vt=n.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),yt.parentNode!==vt){vt.appendChild(yt),h.add(I),vt.onpaint=Ct=>{let Wt=Ct.changedElements;for(let Et of h)Wt.includes(Et.image)&&(Et.needsUpdate=!0)},vt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,yt);else{let Wt=n.RGBA,Et=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,Et,ne,yt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Dt&&W){let vt=Bt(Ut[0]);e.texStorage2D(n.TEXTURE_2D,Lt,wt,vt.width,vt.height)}for(let vt=0,Ct=Ut.length;vt<Ct;vt++)gt=Ut[vt],Dt?St&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Nt,Y,gt):e.texImage2D(n.TEXTURE_2D,vt,wt,Nt,Y,gt);I.generateMipmaps=!1}else if(Dt){if(W){let vt=Bt(yt);e.texStorage2D(n.TEXTURE_2D,Lt,wt,vt.width,vt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Y,yt)}else e.texImage2D(n.TEXTURE_2D,0,wt,Nt,Y,yt);S(I)&&I.mipmapsAutoUpdate===!0&&x(bt),Rt.__version=It.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function rt(O,I,nt){if(I.image.length!==6)return;let bt=pt(O,I),_t=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+nt);let It=i.get(_t);if(_t.version!==It.__version||bt===!0){e.activeTexture(n.TEXTURE0+nt);let Rt=de.getPrimaries(de.workingColorSpace),lt=I.colorSpace===pi?null:de.getPrimaries(I.colorSpace),yt=I.colorSpace===pi||Rt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Nt=I.isCompressedTexture||I.image[0].isCompressedTexture,Y=I.image[0]&&I.image[0].isDataTexture,wt=[];for(let Et=0;Et<6;Et++)!Nt&&!Y?wt[Et]=v(I.image[Et],!0,s.maxCubemapSize):wt[Et]=Y?I.image[Et].image:I.image[Et],wt[Et]=Tt(I,wt[Et]);let gt=wt[0],Ut=r.convert(I.format,I.colorSpace),Dt=r.convert(I.type),W=T(I.internalFormat,Ut,Dt,I.normalized,I.colorSpace),St=I.isVideoTexture!==!0,Lt=It.__version===void 0||bt===!0,vt=_t.dataReady,Ct=b(I,gt);st(n.TEXTURE_CUBE_MAP,I);let Wt;if(I.isDepthTexture){if(W=_(I.format===di,I.type),Lt)if(St)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,W,gt.width,gt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,W,gt.width,gt.height,0,Ut,Dt,null)}else if(Nt){St&&Lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,W,gt.width,gt.height);for(let Et=0;Et<6;Et++){Wt=wt[Et].mipmaps;for(let ne=0;ne<Wt.length;ne++){let Xt=Wt[ne];I.format!==Xn?Ut!==null?St?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,0,0,Xt.width,Xt.height,Ut,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,W,Xt.width,Xt.height,0,Xt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,0,0,Xt.width,Xt.height,Ut,Dt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,W,Xt.width,Xt.height,0,Ut,Dt,Xt.data)}}}else{if(Wt=I.mipmaps,St&&Lt){Wt.length>0&&Ct++;let Et=Bt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,W,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Y){St?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,wt[Et].width,wt[Et].height,Ut,Dt,wt[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,W,wt[Et].width,wt[Et].height,0,Ut,Dt,wt[Et].data);for(let ne=0;ne<Wt.length;ne++){let ve=Wt[ne].image[Et].image;St?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,0,0,ve.width,ve.height,Ut,Dt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,W,ve.width,ve.height,0,Ut,Dt,ve.data)}}else{St?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Ut,Dt,wt[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,W,Ut,Dt,wt[Et]);for(let ne=0;ne<Wt.length;ne++){let Xt=Wt[ne];St?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,0,0,Ut,Dt,Xt.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,W,Ut,Dt,Xt.image[Et])}}}S(I)&&I.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),It.__version=_t.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function Mt(O,I,nt,bt,_t,It){let Rt=r.convert(nt.format,nt.colorSpace),lt=r.convert(nt.type),yt=T(nt.internalFormat,Rt,lt,nt.normalized,nt.colorSpace),Nt=i.get(I),Y=i.get(nt);if(Y.__renderTarget=I,!Nt.__hasExternalTextures){let wt=Math.max(1,I.width>>It),gt=Math.max(1,I.height>>It);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,It,yt,wt,gt,I.depth,0,Rt,lt,null):e.texImage2D(_t,It,yt,wt,gt,0,Rt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),xt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,_t,Y.__webglTexture,0,Qt(I)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,bt,_t,Y.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(O,I,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,O),I.depthBuffer){let bt=I.depthTexture,_t=bt&&bt.isDepthTexture?bt.type:null,It=_(I.stencilBuffer,_t),Rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(I),It,I.width,I.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(I),It,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,It,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,O)}else{let bt=I.textures;for(let _t=0;_t<bt.length;_t++){let It=bt[_t],Rt=r.convert(It.format,It.colorSpace),lt=r.convert(It.type),yt=T(It.internalFormat,Rt,lt,It.normalized,It.colorSpace);xt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(I),yt,I.width,I.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(I),yt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,yt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(O,I,nt){let bt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=i.get(I.depthTexture);_t.__renderTarget=I;let It=bt?I.depthTexture.image[0]:I.depthTexture.image;(!_t.__webglTexture||It.width!==I.width||It.height!==I.height)&&(It.width=I.width,It.height=I.height,I.depthTexture.needsUpdate=!0),bt?j(I.depthTexture,0):Q(I.depthTexture,0);let Rt=_t.__webglTexture,lt=Qt(I),yt=bt?n.TEXTURE_CUBE_MAP_POSITIVE_X+nt:n.TEXTURE_2D,Nt=I.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===ci)xt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,yt,Rt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,yt,Rt,0);else if(I.depthTexture.format===di)xt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,yt,Rt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,yt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(O){let I=i.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let bt=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),bt){let _t=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,bt.removeEventListener("dispose",_t)};bt.addEventListener("dispose",_t),I.__depthDisposeCallback=_t}I.__boundDepthTexture=bt}if(O.depthTexture&&!I.__autoAllocateDepthBuffer)if(nt)for(let bt=0;bt<6;bt++)ut(I.__webglFramebuffer[bt],O,bt);else O.texture.mipmaps.length>0?ut(I.__webglFramebuffer[0],O,0):ut(I.__webglFramebuffer,O,0);else if(nt){I.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[bt]),I.__webglDepthbuffer[bt]===void 0)I.__webglDepthbuffer[bt]=n.createRenderbuffer(),mt(I.__webglDepthbuffer[bt],O,!1);else{let _t=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=I.__webglDepthbuffer[bt];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,It)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),mt(I.__webglDepthbuffer,O,!1);else{let _t=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(O,I,nt){let bt=i.get(O);I!==void 0&&Mt(bt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&ht(O)}function At(O){let I=O.texture,nt=i.get(O),bt=i.get(I);O.addEventListener("dispose",L),E(O);let _t=O.textures,It=O.isWebGLCubeRenderTarget===!0,Rt=_t.length>1;if(Rt||(bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture()),bt.__version=I.version,o.memory.textures++),It){nt.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(I.mipmaps.length>0){nt.__webglFramebuffer[lt]=[];for(let yt=0;yt<I.mipmaps.length;yt++)nt.__webglFramebuffer[lt][yt]=n.createFramebuffer()}else nt.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(I.mipmaps.length>0){nt.__webglFramebuffer=[];for(let lt=0;lt<I.mipmaps.length;lt++)nt.__webglFramebuffer[lt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let lt=0,yt=_t.length;lt<yt;lt++){let Nt=i.get(_t[lt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&xt(O)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let lt=0;lt<_t.length;lt++){let yt=_t[lt];nt.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[lt]);let Nt=r.convert(yt.format,yt.colorSpace),Y=r.convert(yt.type),wt=T(yt.internalFormat,Nt,Y,yt.normalized,yt.colorSpace,O.isXRRenderTarget===!0),gt=Qt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,wt,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),st(n.TEXTURE_CUBE_MAP,I);for(let lt=0;lt<6;lt++)if(I.mipmaps.length>0)for(let yt=0;yt<I.mipmaps.length;yt++)Mt(nt.__webglFramebuffer[lt][yt],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt);else Mt(nt.__webglFramebuffer[lt],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);S(I)?x(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let lt=0,yt=_t.length;lt<yt;lt++){let Nt=_t[lt],Y=i.get(Nt),wt=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(wt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,Y.__webglTexture),st(wt,Nt),Mt(nt.__webglFramebuffer,O,Nt,n.COLOR_ATTACHMENT0+lt,wt,0),S(Nt)&&x(wt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(lt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,bt.__webglTexture),st(lt,I),I.mipmaps.length>0)for(let yt=0;yt<I.mipmaps.length;yt++)Mt(nt.__webglFramebuffer[yt],O,I,n.COLOR_ATTACHMENT0,lt,yt);else Mt(nt.__webglFramebuffer,O,I,n.COLOR_ATTACHMENT0,lt,0);S(I)?x(lt):I.mipmaps.length>0&&n.texParameteri(lt,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&ht(O)}function q(O){let I=O.textures;for(let nt=0,bt=I.length;nt<bt;nt++){let _t=I[nt];if(S(_t)&&_t.mipmapsAutoUpdate===!0){let It=M(O),Rt=i.get(_t).__webglTexture;e.bindTexture(It,Rt),x(It),e.unbindTexture()}}}let qt=[];function Kt(O){if(O.samples>0){if(xt(O)===!1){let I=O.textures,nt=O.width,bt=O.height,_t=n.COLOR_BUFFER_BIT,It=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(O),lt=I.length>1;if(lt)for(let Nt=0;Nt<I.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Nt=0;Nt<I.length;Nt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Nt]);let Y=i.get(I[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,nt,bt,0,0,nt,bt,_t,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+Nt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&qt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Nt=0;Nt<I.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Nt]);let Y=i.get(I[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Y,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let I=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Qt(O){return Math.min(s.maxSamples,O.samples)}function xt(O){let I=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Gt(O){let I=o.render.frame;u.get(O)!==I&&(u.set(O,I),O.update())}function Tt(O,I){let nt=O.colorSpace,bt=O.format,_t=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==cr&&nt!==pi&&(de.getTransfer(nt)===ye?(bt!==Xn||_t!==dn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",nt)),I}function Bt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=V,this.getTextureUnits=B,this.setTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=et,this.setTexture3D=ft,this.setTextureCube=j,this.rebindTextures=Ot,this.setupRenderTarget=At,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xt,this.dispose=R}function L_(n,t){function e(i,s=pi){let r,o=de.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xc)return n.BYTE;if(i===qc)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===La)return n.INT;if(i===Hn)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Jc)return n.ALPHA;if(i===Kc)return n.RGB;if(i===Xn)return n.RGBA;if(i===ci)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Ni)return n.RED;if(i===Ua)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===Fa)return n.RG_INTEGER;if(i===Oa)return n.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ba||i===ka||i===za||i===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Ha||i===Wa||i===Xa||i===qa||i===Zr||i===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Ha)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xa)return r.COMPRESSED_R11_EAC;if(i===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zr)return r.COMPRESSED_RG11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Za||i===Ja||i===Ka||i===ja||i===$a||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$a)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===fl||i===Jr||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends kn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new _h,p={},v=e.getContextAttributes(),S=null,x=null,M=[],T=[],_=new Pt,b=null,E=null,w=new We;w.viewport=new we;let C=new We;C.viewport=new we;let L=[w,C],P=new Ta,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=M[k];return Q===void 0&&(Q=new Ns,M[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=M[k];return Q===void 0&&(Q=new Ns,M[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=M[k];return Q===void 0&&(Q=new Ns,M[k]=Q),Q.getHandSpace()};function N(k){let Q=T.indexOf(k.inputSource);if(Q===-1)return;let et=M[Q];et!==void 0&&(et.update(k.inputSource,k.frame,c||o),et.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let k=0;k<M.length;k++){let Q=T[k];Q!==null&&(T[k]=null,M[k].disconnect(Q))}A=null,R=null,m.reset();for(let k in p)delete p[k];if(t.setRenderTarget(S),d=null,f=null,h=null,s=null,x=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){let k=E.camera;k.fov=E.fov,k.zoom=E.zoom,k.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,ft=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?di:ci,ft=v.stencil?ss:Hn);let J={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(J),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new rn(f.textureWidth,f.textureHeight,{format:Xn,type:dn,depthTexture:new fi(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new rn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let Q=0;Q<k.removed.length;Q++){let et=k.removed[Q],ft=T.indexOf(et);ft>=0&&(T[ft]=null,M[ft].disconnect(et))}for(let Q=0;Q<k.added.length;Q++){let et=k.added[Q],ft=T.indexOf(et);if(ft===-1){for(let J=0;J<M.length;J++)if(J>=T.length){T.push(et),ft=J;break}else if(T[J]===null){T[J]=et,ft=J;break}if(ft===-1)break}let j=M[ft];j&&j.connect(et)}}function F(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,et=k.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(et=m.depthFar)),P.near=C.near=w.near=Q,P.far=C.far=w.far=et,(A!==P.near||R!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,R=P.far),P.layers.mask=k.layers.mask|6,w.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let ft=k.parent,j=P.cameras;F(P,ft);for(let J=0;J<j.length;J++)F(j[J],ft);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&k.isPerspectiveCamera&&(E={camera:k,fov:k.fov,zoom:k.zoom}),V(k,P,ft)};function V(k,Q,et){et===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(et.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ls*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(k){return p[k]};let B=null;function G(k,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){let et=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ft=!1;et.length!==P.cameras.length&&(P.cameras.length=0,ft=!0);for(let ot=0;ot<et.length;ot++){let st=et[ot],pt=null;if(d!==null)pt=d.getViewport(st);else{let tt=h.getViewSubImage(f,st);pt=tt.viewport,ot===0&&(t.setRenderTargetTextures(x,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(x))}let H=L[ot];H===void 0&&(H=new We,H.layers.enable(ot),H.viewport=new we,L[ot]=H),H.matrix.fromArray(st.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(st.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(pt.x,pt.y,pt.width,pt.height),ot===0&&(P.matrix.copy(H.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ft===!0&&P.cameras.push(H)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let ot=h.getDepthInformation(et[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if(j&&j.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let ot=0;ot<et.length;ot++){let st=et[ot].camera;if(st){let pt=p[st];pt||(pt=new vr,p[st]=pt);let H=h.getCameraImage(st);pt.sourceTexture=H}}}}for(let et=0;et<M.length;et++){let ft=T[et],j=M[et];ft!==null&&j!==void 0&&j.update(ft,Q,c||o)}B&&B(k,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Z=new Zf;Z.setAnimationLoop(G),this.setAnimationLoop=function(k){B=k},this.dispose=function(){}}},U_=new se,sd=new re;sd.set(-1,0,0,0,1,0,0,0,1);function F_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,oh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,x=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O_(n,t,e,i){let s={},r={};function o(v,S){let x=S.program;i.uniformBlockBinding(v,x,s[v.id])}function a(v,S){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let M=S.program;i.updateUBOMapping(v,M);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=n.createBuffer(),x=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],x=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,_=x.length;T<_;T++){let b=x[T];if(Array.isArray(b))for(let E=0,w=b.length;E<w;E++)u(b[E],T,E,M);else u(b,T,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,x,M){if(f(v,S,x,M)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){let w=_[E],C=y(w,!0);h(w,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function h(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function f(v,S,x,M){let T=v.value,_=S+"_"+x;if(Array.isArray(T)){M[_]===void 0&&(M[_]=[]);let b=M[_],E=!1;for(let w=0;w<T.length;w++)d(T[w],b,w)===!0&&(E=!0);return E}return d(T,M,_)}function d(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let M=S[x];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let S=v.uniforms,x=0,M=16;for(let _=0,b=S.length;_<b;_++){let E=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,C=E.length;w<C;w++){let L=E[w],P=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(S[_])||Array.isArray(L.value),R=x;for(let D=0,X=P.length;D<X;D++){let F=P[D],V=y(F,A),B=x%M,G=B%V.boundary,Z=B+G;x+=G,Z!==0&&M-Z<V.storage&&(x+=M-Z),D===0&&(R=x),x+=V.storage}let N=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new N((x-R)/Float32Array.BYTES_PER_ELEMENT),L.__offset=R}}let T=x%M;return T>0&&(x+=M-T),v.__size=x,v.__cache={},this}function y(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):te("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function k_(){return $n===null&&($n=new hi(B_,16,16,Ui,Wn),$n.name="DFG_LUT",$n.minFilter=Fe,$n.magFilter=Fe,$n.wrapS=Yn,$n.wrapT=Yn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var xl=class{constructor(t={}){let{canvas:e=df(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=dn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=d,m=new Set([Oa,Fa,Ua]),p=new Set([dn,Hn,Ws,ss,Da,Na]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,T=null,_=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,L=null,P=null,A=null,R=null;this._outputColorSpace=yn;let N=0,D=0,X=null,F=-1,V=null,B=new we,G=new we,Z=null,k=new Ft(0),Q=0,et=e.width,ft=e.height,j=1,J=null,$=null,ot=new we(0,0,et,ft),st=new we(0,0,et,ft),pt=!1,H=new fn,tt=new ta,it=!1,rt=!1,Mt=new se,mt=new z,ut=new we,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function At(){return X===null?j:1}let q=i;function qt(U,K){return e.getContext(U,K)}let Kt,Qt,xt,Gt,Tt,Bt,O,I,nt,bt,_t,It,Rt,lt,yt,Nt,Y,wt,gt,Ut,Dt,W,St;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),q===null){let K="webgl2";if(q=qt(K,U),q===null)throw qt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(U){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ie("WebGLRenderer: "+U.message),U}function Lt(){Kt=new K1(q),Kt.init(),Dt=new L_(q,Kt),Qt=new k1(q,Kt,t,Dt),xt=new P_(q,Kt),Qt.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),P=q.createFramebuffer(),A=q.createFramebuffer(),R=q.createFramebuffer(),Gt=new Q1(q),Tt=new g_,Bt=new I_(q,Kt,xt,Tt,Qt,Dt,Gt),O=new J1(w),I=new e0(q),W=new O1(q,I),nt=new j1(q,I,Gt,W),bt=new ex(q,nt,I,W,Gt),wt=new tx(q,Qt,Bt),yt=new z1(Tt),_t=new m_(w,O,Kt,Qt,W,yt),It=new F_(w,Tt),Rt=new __,lt=new w_(Kt),Y=new F1(w,O,xt,bt,g,l),Nt=new R_(w,bt,Qt),St=new O_(q,Gt,Qt,xt),gt=new B1(q,Kt,Gt),Ut=new $1(q,Kt,Gt),Gt.programs=_t.programs,w.capabilities=Qt,w.extensions=Kt,w.properties=Tt,w.renderLists=Rt,w.shadowMap=Nt,w.state=xt,w.info=Gt}y!==dn&&(E=new ix(y,e.width,e.height,a,s,r));let vt=new yh(w,q);this.xr=vt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let U=Kt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Kt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(U){U!==void 0&&(j=U,this.setSize(et,ft,!1))},this.getSize=function(U){return U.set(et,ft)},this.setSize=function(U,K,dt=!0){if(vt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}et=U,ft=K,e.width=Math.floor(U*j),e.height=Math.floor(K*j),dt===!0&&(e.style.width=U+"px",e.style.height=K+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(et*j,ft*j).floor()},this.setDrawingBufferSize=function(U,K,dt){et=U,ft=K,j=dt,e.width=Math.floor(U*dt),e.height=Math.floor(K*dt),this.setViewport(0,0,U,K)},this.setEffects=function(U){if(y===dn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let K=0;K<U.length;K++)if(U[K].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(B)},this.getViewport=function(U){return U.copy(ot)},this.setViewport=function(U,K,dt,at){U.isVector4?ot.set(U.x,U.y,U.z,U.w):ot.set(U,K,dt,at),xt.viewport(B.copy(ot).multiplyScalar(At()).round())},this.getScissor=function(U){return U.copy(st)},this.setScissor=function(U,K,dt,at){U.isVector4?st.set(U.x,U.y,U.z,U.w):st.set(U,K,dt,at),xt.scissor(G.copy(st).multiplyScalar(At()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(U){xt.setScissorTest(pt=U)},this.setOpaqueSort=function(U){J=U},this.setTransparentSort=function(U){$=U},this.getClearColor=function(U){return U.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,dt=!0){let at=0;if(U){let ct=!1;if(X!==null){let zt=X.texture.format;ct=m.has(zt)}if(ct){let zt=X.texture.type,Yt=p.has(zt),kt=Y.getClearColor(),Ht=Y.getClearAlpha(),jt=kt.r,ae=kt.g,ue=kt.b;Yt?(v[0]=jt,v[1]=ae,v[2]=ue,v[3]=Ht,q.clearBufferuiv(q.COLOR,0,v)):(S[0]=jt,S[1]=ae,S[2]=ue,S[3]=Ht,q.clearBufferiv(q.COLOR,0,S))}else at|=q.COLOR_BUFFER_BIT}K&&(at|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(at|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&q.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),L=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Y.dispose(),Rt.dispose(),lt.dispose(),Bt.dispose(),Tt.dispose(),O.dispose(),bt.dispose(),nt.dispose(),W.dispose(),St.dispose(),_t.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",oe),vt.removeEventListener("sessionend",Me),Te.stop()};function Ct(U){U.preventDefault(),eh("WebGLRenderer: Context Lost."),C=!0}function Wt(){eh("WebGLRenderer: Context Restored."),C=!1;let U=Gt.autoReset,K=Nt.enabled,dt=Nt.autoUpdate,at=Nt.needsUpdate,ct=Nt.type;Lt(),Gt.autoReset=U,Nt.enabled=K,Nt.autoUpdate=dt,Nt.needsUpdate=at,Nt.type=ct}function Et(U){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ne(U){let K=U.target;K.removeEventListener("dispose",ne),Xt(K)}function Xt(U){ve(U),Tt.remove(U)}function ve(U){let K=Tt.get(U).programs;K!==void 0&&(K.forEach(function(dt){_t.releaseProgram(dt)}),U.isShaderMaterial&&_t.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,dt,at,ct,zt){K===null&&(K=ht);let Yt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,kt=Dn(U,K,dt,at,ct);xt.setMaterial(at,Yt);let Ht=dt.index,jt=1;if(at.wireframe===!0){if(Ht=nt.getWireframeAttribute(dt),Ht===void 0)return;jt=2}let ae=dt.drawRange,ue=dt.attributes.position,Zt=ae.start*jt,fe=(ae.start+ae.count)*jt;zt!==null&&(Zt=Math.max(Zt,zt.start*jt),fe=Math.min(fe,(zt.start+zt.count)*jt)),Ht!==null?(Zt=Math.max(Zt,0),fe=Math.min(fe,Ht.count)):ue!=null&&(Zt=Math.max(Zt,0),fe=Math.min(fe,ue.count));let Le=fe-Zt;if(Le<0||Le===1/0)return;W.setup(ct,at,kt,dt,Ht);let Se,be=gt;if(Ht!==null&&(Se=I.get(Ht),be=Ut,be.setIndex(Se)),ct.isMesh)at.wireframe===!0?(xt.setLineWidth(at.wireframeLinewidth*At()),be.setMode(q.LINES)):be.setMode(q.TRIANGLES);else if(ct.isLine){let je=at.linewidth;je===void 0&&(je=1),xt.setLineWidth(je*At()),ct.isLineSegments?be.setMode(q.LINES):ct.isLineLoop?be.setMode(q.LINE_LOOP):be.setMode(q.LINE_STRIP)}else ct.isPoints?be.setMode(q.POINTS):ct.isSprite&&be.setMode(q.TRIANGLES);if(ct.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))be.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let je=ct._multiDrawStarts,Jt=ct._multiDrawCounts,sn=ct._multiDrawCount,xe=Ht?I.get(Ht).bytesPerElement:1,zi=Tt.get(at).currentProgram.getUniforms();for(let $e=0;$e<sn;$e++)zi.setValue(q,"_gl_DrawID",$e),be.render(je[$e]/xe,Jt[$e])}else if(ct.isInstancedMesh)be.renderInstances(Zt,Le,ct.count);else if(dt.isInstancedBufferGeometry){let je=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Jt=Math.min(dt.instanceCount,je);be.renderInstances(Zt,Le,Jt)}else be.render(Zt,Le)};function gn(U,K,dt,at){L!==null&&U.isNodeMaterial&&L.setObject(at,U),it===!0&&yt.setState(U,dt,!1),U.transparent===!0&&U.side===Ee&&U.forceSinglePass===!1?(U.side=an,U.needsUpdate=!0,nn(U,K,at),U.side=Di,U.needsUpdate=!0,nn(U,K,at),U.side=Ee):nn(U,K,at)}this.compile=function(U,K,dt=null){dt===null&&(dt=U),L!==null&&L.renderStart(U,K,dt),T=lt.get(dt),T.init(K),b.push(T),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(K.layers)&&(T.pushLight(ct),ct.castShadow&&T.pushShadow(ct))}),U!==dt&&U.traverseVisible(function(ct){ct.isLight&&ct.layers.test(K.layers)&&(T.pushLight(ct),ct.castShadow&&T.pushShadow(ct))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),rt=this.localClippingEnabled,it=yt.init(this.clippingPlanes,rt),it===!0&&yt.setGlobalState(this.clippingPlanes,K),L!==null&&Nt.render(T.state.shadowsArray,dt,K);let at=new Set;return U.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let zt=ct.material;if(zt)if(Array.isArray(zt))for(let Yt=0;Yt<zt.length;Yt++){let kt=zt[Yt];gn(kt,dt,K,ct),at.add(kt)}else gn(zt,dt,K,ct),at.add(zt)}),T=b.pop(),L!==null&&L.renderEnd(),at},this.compileAsync=function(U,K,dt=null){let at=this.compile(U,K,dt);return new Promise(ct=>{function zt(){if(at.forEach(function(Yt){let Ht=Tt.get(Yt).currentProgram;(Ht===void 0||Ht.isReady())&&at.delete(Yt)}),at.size===0){ct(U);return}setTimeout(zt,10)}Kt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let ei=null;function ee(U){ei&&ei(U)}function oe(){Te.stop()}function Me(){Te.start()}let Te=new Zf;Te.setAnimationLoop(ee),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(U){ei=U,vt.setAnimationLoop(U),U===null?Te.stop():Te.start()},vt.addEventListener("sessionstart",oe),vt.addEventListener("sessionend",Me),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(U,K);let dt=vt.enabled===!0&&vt.isPresenting===!0,at=E!==null&&(X===null||dt)&&E.begin(w,X);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(K),K=vt.getCamera()),U.isScene===!0&&U.onBeforeRender(w,U,K,X),T=lt.get(U,b.length),T.init(K),T.state.textureUnits=Bt.getTextureUnits(),b.push(T),Mt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?tt.setFromArrayCamera(K):H.setFromProjectionMatrix(Mt,En,K.reversedDepth),rt=this.localClippingEnabled,it=yt.init(this.clippingPlanes,rt),M=Rt.get(U,_.length),M.init(),_.push(M),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Yt=w.xr.getDepthSensingMesh();Yt!==null&&pe(Yt,K,-1/0,w.sortObjects)}pe(U,K,0,w.sortObjects),M.finish(),L!==null&&L.updateLights(T.state.lightsArray),w.sortObjects===!0&&M.sort(J,$),Ot=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ot&&Y.addToRenderList(M,U),this.info.autoReset===!0&&this.info.reset(),it===!0&&yt.beginShadows();let ct=T.state.shadowsArray;if(Nt.render(ct,U,K),it===!0&&yt.endShadows(),(at&&E.hasRenderPass())===!1){let Yt=M.opaque,kt=M.transmissive;if(T.setupLights(),K.isArrayCamera){let Ht=K.cameras;if(kt.length>0)for(let jt=0,ae=Ht.length;jt<ae;jt++){let ue=Ht[jt];Ln(Yt,kt,U,ue)}Ot&&Y.render(U);for(let jt=0,ae=Ht.length;jt<ae;jt++){let ue=Ht[jt];Tn(M,U,ue,ue.viewport)}}else kt.length>0&&Ln(Yt,kt,U,K),Ot&&Y.render(U),Tn(M,U,K)}X!==null&&D===0&&(Bt.updateMultisampleRenderTarget(X),Bt.updateRenderTargetMipmap(X)),at&&E.end(w),U.isScene===!0&&U.onAfterRender(w,U,K),W.resetDefaultState(),F=-1,V=null,b.pop(),b.length>0?(T=b[b.length-1],Bt.setTextureUnits(T.state.textureUnits),it===!0&&yt.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,L!==null&&L.renderEnd()};function pe(U,K,dt,at){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)dt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)T.pushLight(U),U.castShadow&&T.pushShadow(U);else if(U.isSprite){let Yt=K.isArrayCamera?tt:H;if(!U.frustumCulled||U.intersectsFrustum(Yt)){at&&ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Mt);let kt=bt.update(U),Ht=U.material;Ht.visible&&M.push(U,kt,Ht,dt,ut.z,null,K)}}else if(U.isMesh||U.isLine||U.isPoints){let Yt=K.isArrayCamera?tt:H;if(!U.frustumCulled||U.intersectsFrustum(Yt)){let kt=bt.update(U),Ht=U.material;if(at&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ut.copy(U.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ut.copy(kt.boundingSphere.center)),ut.applyMatrix4(U.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ht)){let jt=kt.groups;for(let ae=0,ue=jt.length;ae<ue;ae++){let Zt=jt[ae],fe=Ht[Zt.materialIndex];fe&&fe.visible&&M.push(U,kt,fe,dt,ut.z,Zt,K)}}else Ht.visible&&M.push(U,kt,Ht,dt,ut.z,null,K)}}}let zt=U.children;for(let Yt=0,kt=zt.length;Yt<kt;Yt++)pe(zt[Yt],K,dt,at)}function Tn(U,K,dt,at){let{opaque:ct,transmissive:zt,transparent:Yt}=U;T.setupLightsView(dt),it===!0&&yt.setGlobalState(w.clippingPlanes,dt),at&&xt.viewport(B.copy(at)),ct.length>0&&cn(ct,K,dt),zt.length>0&&cn(zt,K,dt),Yt.length>0&&cn(Yt,K,dt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ln(U,K,dt,at){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[at.id]===void 0){let Zt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[at.id]=new rn(1,1,{generateMipmaps:!0,type:Zt?Wn:dn,minFilter:wn,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let zt=T.state.transmissionRenderTarget[at.id],Yt=at.viewport||B;zt.setSize(Yt.z*w.transmissionResolutionScale,Yt.w*w.transmissionResolutionScale);let kt=w.getRenderTarget(),Ht=w.getActiveCubeFace(),jt=w.getActiveMipmapLevel();w.setRenderTarget(zt),w.getClearColor(k),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),Ot&&Y.render(dt);let ae=w.toneMapping;w.toneMapping=jn;let ue=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),T.setupLightsView(at),it===!0&&yt.setGlobalState(w.clippingPlanes,at),cn(U,dt,at),Bt.updateMultisampleRenderTarget(zt),Bt.updateRenderTargetMipmap(zt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let fe=0,Le=K.length;fe<Le;fe++){let Se=K[fe],{object:be,geometry:je,material:Jt,group:sn}=Se;if(Jt.side===Ee&&be.layers.test(at.layers)){let xe=Jt.side;Jt.side=an,Jt.needsUpdate=!0,Ke(be,dt,at,je,Jt,sn),Jt.side=xe,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(Bt.updateMultisampleRenderTarget(zt),Bt.updateRenderTargetMipmap(zt))}w.setRenderTarget(kt,Ht,jt),w.setClearColor(k,Q),ue!==void 0&&(at.viewport=ue),w.toneMapping=ae}function cn(U,K,dt){let at=K.isScene===!0?K.overrideMaterial:null;for(let ct=0,zt=U.length;ct<zt;ct++){let Yt=U[ct],{object:kt,geometry:Ht,group:jt}=Yt,ae=Yt.material;ae.allowOverride===!0&&at!==null&&(ae=at),kt.layers.test(dt.layers)&&Ke(kt,K,dt,Ht,ae,jt)}}function Ke(U,K,dt,at,ct,zt){L!==null&&ct.isNodeMaterial&&L.setObject(U,ct),U.onBeforeRender(w,K,dt,at,ct,zt),U.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ct.onBeforeRender(w,K,dt,at,U,zt),ct.transparent===!0&&ct.side===Ee&&ct.forceSinglePass===!1?(ct.side=an,ct.needsUpdate=!0,w.renderBufferDirect(dt,K,at,ct,U,zt),ct.side=Di,ct.needsUpdate=!0,w.renderBufferDirect(dt,K,at,ct,U,zt),ct.side=Ee):w.renderBufferDirect(dt,K,at,ct,U,zt),U.onAfterRender(w,K,dt,at,ct,zt)}function hn(U){let K=0;for(let dt of U)dt.texture!==null&&K++;return K}function nn(U,K,dt){K.isScene!==!0&&(K=ht);let at=Tt.get(U),ct=T.state.lights,zt=T.state.shadowsArray,Yt=ct.state.version,kt=_t.getParameters(U,ct.state,zt,K,dt,T.state.lightProbeGridArray),Ht=_t.getProgramCacheKey(kt),jt=at.programs;at.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?K.environment:null,at.fog=K.fog;let ae=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;at.envMap=O.get(U.envMap||at.environment,ae),at.envMapRotation=at.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,jt===void 0&&(U.addEventListener("dispose",ne),jt=new Map,at.programs=jt,at.programVariants=new Map);let ue=jt.get(Ht);if(ue!==void 0){if(at.currentProgram===ue&&at.lightsStateVersion===Yt)return _i(U,kt),ue}else kt.uniforms=_t.getUniforms(U),L!==null&&U.isNodeMaterial&&L.build(U,dt,kt),U.onBeforeCompile(kt,w),ue=_t.acquireProgram(kt,Ht),jt.set(Ht,ue),at.uniforms=kt.uniforms;let Zt=at.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Zt.clippingPlanes=yt.uniform),_i(U,kt),at.needsLights=jl(U),at.lightsStateVersion=Yt,at.needsLights&&(Zt.ambientLightColor.value=ct.state.ambient,Zt.lightProbe.value=ct.state.probe,Zt.sunLights.value=ct.state.sun,Zt.sunLightShadows.value=ct.state.sunShadow,Zt.directionalLights.value=ct.state.directional,Zt.directionalLightShadows.value=ct.state.directionalShadow,Zt.spotLights.value=ct.state.spot,Zt.spotLightShadows.value=ct.state.spotShadow,Zt.rectAreaLights.value=ct.state.rectArea,Zt.ltc_1.value=ct.state.rectAreaLTC1,Zt.ltc_2.value=ct.state.rectAreaLTC2,Zt.pointLights.value=ct.state.point,Zt.pointLightShadows.value=ct.state.pointShadow,Zt.hemisphereLights.value=ct.state.hemi,Zt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Zt.sunShadowCascade.value=ct.state.sunShadowCascade,Zt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Zt.spotLightMatrix.value=ct.state.spotLightMatrix,Zt.spotLightMap.value=ct.state.spotLightMap,Zt.pointShadowMatrix.value=ct.state.pointShadowMatrix),at.numLightProbeGrids=hn(T.state.lightProbeGridArray),at.currentProgram=ue,at.uniformsList=null,ue}function Kl(U,K,dt,at,ct){let zt=Tt.get(U),Yt=zt.currentProgram.id+","+at+","+ct,kt=zt.programVariants.get(Yt);return kt===void 0?(kt=nn(U,K,dt),zt.programVariants.set(Yt,kt)):(zt.currentProgram=kt,zt.uniformsList=null,zt.outputColorSpace=at,zt.toneMapping=ct),kt}function xi(U){if(U.uniformsList===null){let K=U.currentProgram.getUniforms();U.uniformsList=Xs.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function _i(U,K){let dt=Tt.get(U);dt.outputColorSpace=K.outputColorSpace,dt.batching=K.batching,dt.batchingColor=K.batchingColor,dt.instancing=K.instancing,dt.instancingColor=K.instancingColor,dt.instancingMorph=K.instancingMorph,dt.skinning=K.skinning,dt.morphTargets=K.morphTargets,dt.morphNormals=K.morphNormals,dt.morphColors=K.morphColors,dt.morphTargetsCount=K.morphTargetsCount,dt.numClippingPlanes=K.numClippingPlanes,dt.numIntersection=K.numClipIntersection,dt.vertexAlphas=K.vertexAlphas,dt.vertexTangents=K.vertexTangents,dt.toneMapping=K.toneMapping}function Dn(U,K,dt,at,ct){K.isScene!==!0&&(K=ht),Bt.resetTextureUnits();let zt=K.fog,Yt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?K.environment:null,kt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:de.workingColorSpace,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,jt=O.get(at.envMap||Yt,Ht),ae=at.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ue=!!dt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zt=!!dt.morphAttributes.position,fe=!!dt.morphAttributes.normal,Le=!!dt.morphAttributes.color,Se=jn;at.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Se=w.toneMapping);let be=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,je=be!==void 0?be.length:0,Jt=Tt.get(at),sn=T.state.lights;if(it===!0&&(rt===!0||U!==V)){let Re=U===V&&at.id===F;yt.setState(at,U,Re)}let xe=!1,zi=!1;at.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==sn.state.version||ct.isBatchedMesh&&Jt.batching===!1||!ct.isBatchedMesh&&Jt.batching===!0||ct.isBatchedMesh&&Jt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Jt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Jt.instancing===!1||!ct.isInstancedMesh&&Jt.instancing===!0||ct.isSkinnedMesh&&Jt.skinning===!1||!ct.isSkinnedMesh&&Jt.skinning===!0||ct.isInstancedMesh&&Jt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Jt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Jt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Jt.instancingMorph===!1&&ct.morphTexture!==null||Jt.envMap!==jt||at.fog===!0&&Jt.fog!==zt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==yt.numPlanes||Jt.numIntersection!==yt.numIntersection)||Jt.vertexAlphas!==ae||Jt.vertexTangents!==ue||Jt.morphTargets!==Zt||Jt.morphNormals!==fe||Jt.morphColors!==Le||Jt.morphTargetsCount!==je||Jt.numLightProbeGrids!==hn(T.state.lightProbeGridArray)?xe=!0:(Jt.outputColorSpace!==kt||Jt.toneMapping!==Se)&&(zi=!0):(xe=!0,Jt.__version=at.version);let $e=Jt.currentProgram;(xe===!0||zi===!0)&&($e=zi===!0?Kl(at,K,ct,kt,Se):nn(at,K,ct),L&&at.isNodeMaterial&&L.onUpdateProgram(at,$e,Jt));let po=!1,yi=!1,Vi=!1,ge=$e.getUniforms(),Ze=Jt.uniforms;if(xt.useProgram($e.program)&&(po=!0,yi=!0,Vi=!0),at.id!==F&&(F=at.id,yi=!0),po||V!==U){xt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ge.setValue(q,"projectionMatrix",U.projectionMatrix),ge.setValue(q,"viewMatrix",U.matrixWorldInverse);let Ge=ge.map.cameraPosition;Ge!==void 0&&Ge.setValue(q,mt.setFromMatrixPosition(U.matrixWorld)),Qt.logarithmicDepthBuffer&&ge.setValue(q,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ge.setValue(q,"isOrthographic",U.isOrthographicCamera===!0),V!==U&&(V=U,yi=!0,Vi=!0)}if(Jt.needsLights&&(sn.state.sunShadowMap.length>0&&ge.setValue(q,"sunShadowMap",sn.state.sunShadowMap,Bt),sn.state.directionalShadowMap.length>0&&ge.setValue(q,"directionalShadowMap",sn.state.directionalShadowMap,Bt),sn.state.spotShadowMap.length>0&&ge.setValue(q,"spotShadowMap",sn.state.spotShadowMap,Bt),sn.state.pointShadowMap.length>0&&ge.setValue(q,"pointShadowMap",sn.state.pointShadowMap,Bt)),ct.isSkinnedMesh){ge.setOptional(q,ct,"bindMatrix"),ge.setOptional(q,ct,"bindMatrixInverse");let Re=ct.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ge.setValue(q,"boneTexture",Re.boneTexture,Bt))}ct.isBatchedMesh&&(ge.setOptional(q,ct,"batchingTexture"),ge.setValue(q,"batchingTexture",ct._matricesTexture,Bt),ge.setOptional(q,ct,"batchingIdTexture"),ge.setValue(q,"batchingIdTexture",ct._indirectTexture,Bt),ge.setOptional(q,ct,"batchingColorTexture"),ct._colorsTexture!==null&&ge.setValue(q,"batchingColorTexture",ct._colorsTexture,Bt));let Nn=dt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&wt.update(ct,dt,$e),(yi||Jt.receiveShadow!==ct.receiveShadow)&&(Jt.receiveShadow=ct.receiveShadow,ge.setValue(q,"receiveShadow",ct.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&K.environment!==null&&(Ze.envMapIntensity.value=K.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=k_()),yi){if(ge.setValue(q,"toneMappingExposure",w.toneMappingExposure),Jt.needsLights&&Zs(Ze,Vi),zt&&at.fog===!0&&It.refreshFogUniforms(Ze,zt),It.refreshMaterialUniforms(Ze,at,j,ft,T.state.transmissionRenderTarget[U.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Re=x,Ge=0;for(let ni of T.state.lightProbeGridArray)ni.texture!==null&&(Re.textures[Ge]=ni.texture,Re.min[Ge]=ni.boundingBox.min,Re.max[Ge]=ni.boundingBox.max,Re.resolution[Ge]=ni.resolution,Ge++);for(let ni in Re)Re[ni].length=Ge;Ze.probesSH.value=Re.textures,Ze.probesMin.value=Re.min,Ze.probesMax.value=Re.max,Ze.probesResolution.value=Re.resolution}Xs.upload(q,xi(Jt),Ze,Bt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Xs.upload(q,xi(Jt),Ze,Bt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ge.setValue(q,"center",ct.center),ge.setValue(q,"modelViewMatrix",ct.modelViewMatrix),ge.setValue(q,"normalMatrix",ct.normalMatrix),ge.setValue(q,"modelMatrix",ct.matrixWorld),at.uniformsGroups!==void 0){let Re=at.uniformsGroups;for(let Ge=0,ni=Re.length;Ge<ni;Ge++){let $h=Re[Ge];St.update($h,$e),St.bind($h,$e)}}return $e}function Zs(U,K){U.ambientLightColor.needsUpdate=K,U.lightProbe.needsUpdate=K,U.sunLights.needsUpdate=K,U.sunLightShadows.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function jl(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(U,K,dt){let at=Tt.get(U);at.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Tt.get(U.texture).__webglTexture=K,Tt.get(U.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:dt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){let dt=Tt.get(U);dt.__webglFramebuffer=K,dt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(U,K=0,dt=0){X=U,N=K,D=dt;let at=null,ct=!1,zt=!1;if(U){let kt=Tt.get(U);if(kt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(q.FRAMEBUFFER,kt.__webglFramebuffer),B.copy(U.viewport),G.copy(U.scissor),Z=U.scissorTest,xt.viewport(B),xt.scissor(G),xt.setScissorTest(Z),F=-1;return}else if(kt.__webglFramebuffer===void 0)Bt.setupRenderTarget(U);else if(kt.__hasExternalTextures)Bt.rebindTextures(U,Tt.get(U.texture).__webglTexture,Tt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ae=U.depthTexture;if(kt.__boundDepthTexture!==ae){if(ae!==null&&Tt.has(ae)&&(U.width!==ae.image.width||U.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(U)}}let Ht=U.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(zt=!0);let jt=Tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(jt[K])?at=jt[K][dt]:at=jt[K],ct=!0):U.samples>0&&Bt.useMultisampledRTT(U)===!1?at=Tt.get(U).__webglMultisampledFramebuffer:Array.isArray(jt)?at=jt[dt]:at=jt,B.copy(U.viewport),G.copy(U.scissor),Z=U.scissorTest}else B.copy(ot).multiplyScalar(j).floor(),G.copy(st).multiplyScalar(j).floor(),Z=pt;if(dt!==0&&(at=P),xt.bindFramebuffer(q.FRAMEBUFFER,at)&&xt.drawBuffers(U,at),xt.viewport(B),xt.scissor(G),xt.setScissorTest(Z),ct){let kt=Tt.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,kt.__webglTexture,dt)}else if(zt){let kt=K;for(let Ht=0;Ht<U.textures.length;Ht++){let jt=Tt.get(U.textures[Ht]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ht,jt.__webglTexture,dt,kt)}}else if(U!==null&&dt!==0){let kt=Tt.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,kt.__webglTexture,dt)}F=-1};function ds(U){let K=Tt.get(U);return(K.__readFormat!==U.format||K.__readType!==U.type)&&(K.__readFormat=U.format,K.__readType=U.type,K.__formatReadable=Qt.textureFormatReadable(U.format),K.__typeReadable=Qt.textureTypeReadable(U.type)),K}this.readRenderTargetPixels=function(U,K,dt,at,ct,zt,Yt,kt=0){if(!(U&&U.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){xt.bindFramebuffer(q.FRAMEBUFFER,Ht);try{let jt=U.textures[kt],ae=jt.format,ue=jt.type;U.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+kt);let Zt=ds(jt);if(Zt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-at&&dt>=0&&dt<=U.height-ct&&q.readPixels(K,dt,at,ct,Dt.convert(ae),Dt.convert(ue),zt)}finally{let jt=X!==null?Tt.get(X).__webglFramebuffer:null;xt.bindFramebuffer(q.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(U,K,dt,at,ct,zt,Yt,kt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(K>=0&&K<=U.width-at&&dt>=0&&dt<=U.height-ct){xt.bindFramebuffer(q.FRAMEBUFFER,Ht);let jt=U.textures[kt],ae=jt.format,ue=jt.type;U.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+kt);let Zt=ds(jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,fe),q.bufferData(q.PIXEL_PACK_BUFFER,zt.byteLength,q.STREAM_READ),q.readPixels(K,dt,at,ct,Dt.convert(ae),Dt.convert(ue),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Le=X!==null?Tt.get(X).__webglFramebuffer:null;xt.bindFramebuffer(q.FRAMEBUFFER,Le);let Se=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await mf(q,Se,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,fe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,zt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(fe),q.deleteSync(Se),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,dt=0){let at=Math.pow(2,-dt),ct=Math.floor(U.image.width*at),zt=Math.floor(U.image.height*at),Yt=K!==null?K.x:0,kt=K!==null?K.y:0;Bt.setTexture2D(U,0),q.copyTexSubImage2D(q.TEXTURE_2D,dt,0,0,Yt,kt,ct,zt),xt.unbindTexture()},this.copyTextureToTexture=function(U,K,dt=null,at=null,ct=0,zt=0){let Yt,kt,Ht,jt,ae,ue,Zt,fe,Le,Se=U.isCompressedTexture?U.mipmaps[zt]:U.image;if(dt!==null)Yt=dt.max.x-dt.min.x,kt=dt.max.y-dt.min.y,Ht=dt.isBox3?dt.max.z-dt.min.z:1,jt=dt.min.x,ae=dt.min.y,ue=dt.isBox3?dt.min.z:0;else{let ge=Math.pow(2,-ct);Yt=Math.floor(Se.width*ge),kt=Math.floor(Se.height*ge),U.isDataArrayTexture?Ht=Se.depth:U.isData3DTexture?Ht=Math.floor(Se.depth*ge):Ht=1,jt=0,ae=0,ue=0}at!==null?(Zt=at.x,fe=at.y,Le=at.z):(Zt=0,fe=0,Le=0);let be=Dt.convert(K.format),je=Dt.convert(K.type),Jt;K.isData3DTexture?(Bt.setTexture3D(K,0),Jt=q.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Bt.setTexture2DArray(K,0),Jt=q.TEXTURE_2D_ARRAY):(Bt.setTexture2D(K,0),Jt=q.TEXTURE_2D),xt.activeTexture(q.TEXTURE0),xt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),xt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),xt.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);let sn=xt.getParameter(q.UNPACK_ROW_LENGTH),xe=xt.getParameter(q.UNPACK_IMAGE_HEIGHT),zi=xt.getParameter(q.UNPACK_SKIP_PIXELS),$e=xt.getParameter(q.UNPACK_SKIP_ROWS),po=xt.getParameter(q.UNPACK_SKIP_IMAGES);xt.pixelStorei(q.UNPACK_ROW_LENGTH,Se.width),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Se.height),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,jt),xt.pixelStorei(q.UNPACK_SKIP_ROWS,ae),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,ue);let yi=U.isDataArrayTexture||U.isData3DTexture,Vi=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){let ge=Tt.get(U),Ze=Tt.get(K),Nn=Tt.get(ge.__renderTarget),Re=Tt.get(Ze.__renderTarget);xt.bindFramebuffer(q.READ_FRAMEBUFFER,Nn.__webglFramebuffer),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ge=0;Ge<Ht;Ge++)yi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,ct,ue+Ge),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Tt.get(K).__webglTexture,zt,Le+Ge)),q.blitFramebuffer(jt,ae,jt+Yt,ae+kt,Zt,fe,Zt+Yt,fe+kt,q.DEPTH_BUFFER_BIT,q.NEAREST);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ct!==0||U.isRenderTargetTexture||Tt.has(U)){let ge=Tt.get(U),Ze=Tt.get(K);xt.bindFramebuffer(q.READ_FRAMEBUFFER,A),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,R);for(let Nn=0;Nn<Ht;Nn++)yi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ge.__webglTexture,ct,ue+Nn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ge.__webglTexture,ct),Vi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ze.__webglTexture,zt,Le+Nn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ze.__webglTexture,zt),ct!==0?q.blitFramebuffer(jt,ae,jt+Yt,ae+kt,Zt,fe,Zt+Yt,fe+kt,q.COLOR_BUFFER_BIT,q.NEAREST):Vi?q.copyTexSubImage3D(Jt,zt,Zt,fe,Le+Nn,jt,ae,Yt,kt):q.copyTexSubImage2D(Jt,zt,Zt,fe,jt,ae,Yt,kt);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Vi?U.isDataTexture||U.isData3DTexture?q.texSubImage3D(Jt,zt,Zt,fe,Le,Yt,kt,Ht,be,je,Se.data):K.isCompressedArrayTexture?q.compressedTexSubImage3D(Jt,zt,Zt,fe,Le,Yt,kt,Ht,be,Se.data):q.texSubImage3D(Jt,zt,Zt,fe,Le,Yt,kt,Ht,be,je,Se):U.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,zt,Zt,fe,Yt,kt,be,je,Se.data):U.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,zt,Zt,fe,Se.width,Se.height,be,Se.data):q.texSubImage2D(q.TEXTURE_2D,zt,Zt,fe,Yt,kt,be,je,Se);xt.pixelStorei(q.UNPACK_ROW_LENGTH,sn),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xe),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,zi),xt.pixelStorei(q.UNPACK_SKIP_ROWS,$e),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,po),zt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&q.generateMipmap(Jt),xt.unbindTexture()},this.initRenderTarget=function(U){Tt.get(U).__webglFramebuffer===void 0&&Bt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Bt.setTextureCube(U,0):U.isData3DTexture?Bt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Bt.setTexture2DArray(U,0):Bt.setTexture2D(U,0),xt.unbindTexture()},this.resetState=function(){N=0,D=0,X=null,xt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var eo=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],z_={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function vl(n,t){return z_[t]?.[n]??"#8b989d"}var no=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function V_(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var CS=Float32Array.from({length:65536},(n,t)=>V_(t));var io=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],G_=eo[0];function rd(){let n=[],t=[],e=new z,i=new Je;function s(f,d,g,y="hull"){n.push(...f,...d,...g),t.push(y)}function r(f,d,g,y,m){s(f,d,g,m),s(f,g,y,m)}function o(f,d="hull"){let g=f[0].length;for(let y=1;y<f.length;y++)for(let m=0;m<g;m++){let p=(m+1)%g;r(f[y-1][m],f[y-1][p],f[y][p],f[y][m],typeof d=="function"?d(m,y):d)}for(let y of[f[0],f.at(-1)])for(let m=2;m<g;m++)s(y[0],y[m-1],y[m],typeof d=="function"?d(0,0):d)}function a(f,d,g,y,m,p,v="steel",S=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,T])=>[f+M*y*.5*(x?S:1),d+x*m,g+T*p*.5*(x?S:1)])),v)}function l(f,d,g,y="ink",m=4){e.set(...d).sub(new z(...f)).normalize(),i.setFromUnitVectors(new z(0,1,0),e),o([f,d].map(p=>Array.from({length:m},(v,S)=>{let x=(S+.5)*Math.PI*2/m;return new z(Math.cos(x)*g,0,Math.sin(x)*g).applyQuaternion(i).add(new z(...p)).toArray()})),y)}function c(f,d,g,y,m,p,v="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([S,x])=>Array.from({length:10},(M,T)=>{let _=T*Math.PI/5;return[f+y*x*Math.cos(_),d+m*x*Math.sin(_),g+S*p]})),v)}function u(f,d,g,y){a(f,d,g,.18*y,.13*y,1.4*y,"white"),a(f,d+.06*y,g-.14*y,1.4*y,.055*y,.28*y,"light"),a(f,d+.09*y,g+.55*y,.64*y,.06*y,.14*y,"mark"),a(f,d+.12*y,g-.27*y,.12*y,.035*y,.27*y,"ink")}function h(f=G_){let d=new he,g=[],y=new Ft;for(let m of t){let p=io.indexOf(m);y.set(p<0?m:f[p]);for(let v=0;v<3;v++)g.push(y.r,y.g,y.b)}return d.setAttribute("position",new $t(n,3)),d.setAttribute("color",new $t(g,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:u,geometry:h}}var DS=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Ie=[-1,1];function Fi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var pn=(n,t)=>n-(t-1)/2,od={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function H_(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(u,h,f,d,g,y)=>n.quad(t(u-d,f,h-g),t(u+d,f,h-g),t(u+d,f,h+g),t(u-d,f,h+g),y);for(let u=0;u<s;u++){let h=pn(u%r,r)*a,f=pn(Math.floor(u/r),o)*l;c(h,f,.163,.43*a,.42*l,"light"),s<=12&&(c(h,f,.166,.34*a,.32*l,"facet"),c(h,f-.31*l,.168,.19*a,.049*l,"steel"))}}function W_(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,u=(f,d,g)=>t(f,c+.54*g+d,g-.54*d),h=f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>u(d*o*r*1.12,g*l*a*1.22,f));n.skin([h(-.42),h(.4),h(.49)],(f,d)=>d?d===2?"steel":f===2?"hull":"facet":"light");for(let f=0;f<i;f++){let d=pn(f%r,r)*o*2.15,g=pn(Math.floor(f/r),l)*a*2.36,y=(m,p)=>u(d+m*o*.76,g+p*a*.78,.496);n.quad(y(-1,-1),y(1,-1),y(1,1),y(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=pn(l%r,r)*o*2.15,u=.43+Math.floor(l/r)*a*2.36,h=(f,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,y])=>t(c+g*o*d,u+.54*f+y*a*d,f-.54*y*a*d));n.skin([h(-.42,.9),h(-.36,1),h(.41,1),h(.49,1),h(.49,.72)],(f,d)=>d?d===1?"steel":d===2?f===2?"hull":"facet":"light":"ink")}}function X_(n,t,e,i,s){let r=(a,l,c,u)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,u-.12],[.61*l,u],[-.61*l,u],[-.86*l,u-.12],[-l,c+.19]].map(([h,f])=>t(h,a,f));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=pn(a,i)*o*2.24,c=(h,f,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,y])=>t(l+g*o*f,.33+.12*h+y*d,h));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(h,f)=>f?h===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(h,f)=>f?f===1?"steel":f===3?"ink":h===2?"light":"facet":"ink");let u=(h,f)=>t(l+h*o*(.83-.32*f),.33+.12*(.52+.79*f)+.082-.027*f,.52+.79*f);n.quad(u(-.26,0),u(.26,0),u(.26,1),u(-.26,1),"glass")}}function Oi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:u}=t,h=(x,M,T)=>[e+r*(a*x+o*T),i+M*r,s+r*(a*T-o*x)],f=(x,M,T,_,b,E,w,C=1)=>n.box(...h(x,M,T),r*(o?E:_),r*b,r*(o?_:E),w,C),d=(x,M,T,_,b=5)=>n.tube(h(...x),h(...M),r*T,_,b),g=Math.min(8,c),y=(x,M)=>pn(x,M)*Math.min(.242,.728/M),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){f(0,0,0,.95,.025,.85,"steel");for(let x of Ie)f(.32*x,.024,0,.04,.013,.63,"white");f(0,.024,-.3,.65,.012,.046,"light");return}if(f(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){f(0,.11,0,.29,.16,.7,"steel");for(let x of Ie)f(.12*x,.26,.12,.07,.08,1.28,"light");f(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(f(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),f(0,.54,0,1.05,.28,.15,"light",.88),f(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(f(0,.1,0,.51,.24,1.18,"white",1.17),f(0,.34,0,.43,.02,.93,"deck")):(f(0,.11,0,.94,.46,.68,"facet",.92),f(0,.57,0,.88,.065,.64,"light"),f(0,.636,0,.26,.014,.63,od[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&f(0,.637,0,.62,.015,.23,od[l]));return}if(l==="computer")return H_(n,h,f,c);if(l==="radar")return W_(n,h,f,g,u);if(t.railgun)return X_(n,h,f,g,u);if(!u&&c>8){f(0,.11,0,.94,.29,.78,"facet",.9),f(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),M=Math.ceil(Math.sqrt(x)),T=Math.ceil(x/M);for(let _=0;_<x;_++){let b=pn(_%M,M)*.79/M,E=pn(Math.floor(_/M),T)*.65/T,w=.53/M,C=.43/T;n.quad(h(b-w/2,.438,E-C/2),h(b+w/2,.438,E-C/2),h(b+w/2,.438,E+C/2),h(b-w/2,.438,E+C/2),"light")}return}if(l==="inertial"){f(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,g),M=Math.min(4,x);for(let T=0;T<x;T++){let _=pn(T%M,M)*.81/M,b=.36+.15*Math.floor(T/M);d([_,b,-.4],[_,b+.24,.45],.072,"light",4),d([_,b+.24,.45],[_,b+.27,.55],.074,"facet",4)}return}if(l==="underwater"){f(0,.11,0,.9,.15,.59,"steel");let x=Math.min(g,4);for(let M=0;M<g;M++){let T=pn(M%x,x)*.78/x,_=.29+.19*Math.floor(M/x);d([T,_,-.5],[T,_,.49],.096,"light",6),d([T,_,.49],[T,_,.54],.075,"ink",6)}return}let v=(x,M,T)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([_,b])=>h(_*M,x,b*T)),S=m?.49:.37;if(n.skin([v(.1,.47,.38),v(.28,.46,.37),v(S,.4,.3)],(x,M)=>M?x===4?"ink":M===2?"hull":"facet":"light"),f(0,S+.002,-.12,.48,.015,.062,"facet"),u){f(0,S+.025,.14,.78,.11,.46,"steel");for(let x of Ie)d([.2*x,S,.18],[.2*x,S+.24,.9],.06,"ink");return}for(let x=0;x<g;x++){let M=y(x,g),T=m?.31:.2,_=Math.min(.054,.24/g),b=p?1.42:m?1.19:.96,E=w=>[M,T+w*(m?.3:.094),.2+(b-.2)*w];d(E(0),E(.31),_*1.24,"steel"),d(E(.3),E(1),_,p?"light":m?"facet":"ink",6),d(E(.83),E(.93),_*1.21,p?"glass":"white",5)}}var as=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],q_={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},vh={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function Y_(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",u=q_[s],h=as.map((f,d)=>{let g=e*u[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),y=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let m=d===0?.48:d===1?.27:d===2?.095:0;return[[-g,i+y,f],[g,i+y,f],[g*1.035,i-.1,f+m*.23],[g*1.09,.092,f+m*.78],[g*.83,.015,f+m],[g*.6,-.15,f*.96+m],[-g*.6,-.15,f*.96+m],[-g*.83,.015,f+m],[-g*1.09,.092,f+m*.78],[-g*1.035,i-.1,f+m*.23]]}return[[-g,i+y,f],[g,i+y,f],[g*.97,i-.1,f],[g*.85,.092,f],[g*.73,.015,f],[g*.5,-.15,f*.96],[-g*.5,-.15,f*.96],[-g*.73,.015,f],[-g*.85,.092,f],[-g*.97,i-.1,f]]});n.skin(h,(f,d)=>d?f===0?o?"facet":"deck":f===1||f===9?"hull":f===3||f===7?"ink":f===2||f===8?a?"steel":"facet":"steel":"facet");for(let f=0;f<h.length-1;f++)for(let d of[0,1]){let[g,y,m]=h[f][d],[p,v,S]=h[f+1][d];n.quad([g,y+.005,m],[p,v+.005,S],[p*.955,v+.005,S],[g*.955,y+.005,m],"hull");let x=d?1:-1,M=(T,_)=>{let b=T[d?3:8],E=T[d?4:7];return[b[0]+(E[0]-b[0])*_+x*.003,.092-.077*_,b[2]+(E[2]-b[2])*_]};n.quad(M(h[f],.02),M(h[f+1],.02),M(h[f+1],.24),M(h[f],.24),"facet")}if(!c)for(let f of[2,3,5,6,7]){let[d,g,y]=h[f][1],m=d*.92;n.quad([-m,g+.004,y],[m,g+.004,y],[m,g+.004,y+.012],[-m,g+.004,y+.012],"facet")}for(let f of Ie){let d=f>0?1:0,g=(m,p)=>{let v=m+.056*p;return[(h[2][d][0]*(1-v)+h[3][d][0]*v)*(o?1.09-.055*p:.85+.12*p)+f*.009,.092+(i-.192)*p,as[2]+v*(as[3]-as[2])]};if(t.domain!=="land")for(let[m,p]of[[.037,.146],[.191,.235]])n.quad(g(m,.05),g(p,.05),g(p,.98),g(m,.98),"mark");let y=(m,p)=>[(h[7][d][0]*(1-m)+h[8][d][0]*m)*(1+(o?.035:-.03)*p)+f*.004,i-.1*p,as[7]+m*(as[8]-as[7])];for(let m of[.13,.32,.51,.7])n.quad(y(m,.28),y(m+.064,.28),y(m+.064,.64),y(m,.64),"steel");if(a&&!o){let m=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([p,v])=>[[v,.12],[v+.073,.19],[v+.078,i-.14],[v,i-.11]].map(([S,x])=>[S*e*f,x,p]));n.skin(m,(p,v)=>p===2?"light":v===2?"steel":"facet")}}}function ad(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ie)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ie){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function Mh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function Z_(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,g)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([y,m])=>[e+y*a*g,i+d*l,-.15+m*.58*g]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,g)=>g?g===1?"steel":g===4?"glass":g===5?"light":d%2?"hull":"facet":"light");let u=c(.75,.895),h=c(.83,.915);for(let d=0;d<8;d++){let g=(y,m)=>y[d].map((p,v)=>p+(y[(d+1)%8][v]-p)*m);for(let y of[.31,.67])n.quad(g(u,y),g(u,y+.048),g(h,y+.048),g(h,y),"steel")}for(let d of Ie)for(let g of Ie)Mh(n,(y,m,p)=>{let v=.94-.077*m;return[e+d*(a*(.655+.31*y)*v+p),i+(.445+m*.195)*l,-.15+g*(.58*(.655-.31*y)*v+p)]});let f=i+.92*l;n.box(e,f,-.15,a,.39,.49,"hull",.5),n.box(e,f+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,f+.45,-.15],[e,f+.68,-.15],.026,"ink"),n.box(e,f+.49,-.15,a*1.48,.026,.056,"light");for(let d of Ie)n.box(e+d*a*.6,f+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,f,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,f+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Ie)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");Fi(t.bridge,4).forEach((d,g)=>{let y=g%2?1:-1,m=i+.23,p=.05+Math.floor(g/2)*.4;n.box(e+y*a*.93,m-.072,p,a*.61,.072,.35,"steel"),Oi(n,d,e+y*a*.99,m,p,r?.205:.306,y,0)})}function J_(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",u=s==="combat",h=o?.793:0,f=o?-.23:-.32;if(t.modern)return Z_(n,t,h,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,g=o?.99:1,y=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(M,T,_,b,E,w=1)=>n.box(h,e+M*y,f,d*T,b*y,g*_,E,w);n.box(h,e,0,d*1.26,.19,1.45,"facet",.91),n.box(h,e+.18,0,d*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let M=-1;M<=1;M++)n.box(h+M*.294*d,e+.92*y,f,.225*d,.039*y,.628,"glass");for(let M of Ie)n.box(h+M*.504*d,e+.92*y,f-.108,.018,.036*y,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let M of Ie)n.tube([h+M*.32,e+.43,f-.29],[h+M*.32,e+.93,f-.19],.034,"steel"),n.box(h+M*.37,e+.55,f-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*y,v=p+(a?.8:.43+r*.046),S=u?.25:.06;if(n.tube([h,p,f],[h,v,f+S],.038,"ink"),!l){for(let M of Ie)n.tube([h+d*M*.28,p-.08,f+.065],[h,v-.12,f+S-.02],.018,"light");n.box(h,v-.12,f+S-.02,a?1.22:.76,.041,.061,"steel"),n.box(h,v-.081,f+S-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(h,v+.15,f+.05,.3,.17,.289,"white"),n.box(h,v-.4,f,.91,.06,.14,"light")):n.box(h,v+.05,f+S,.05,.11,.055,"light")}if(l)for(let M of Ie){let T=[i*M*.62,e+.95,1];n.tube([.28*M,e,.34],T,.059,"hull"),n.tube([.28*M,e+.53,.34],T,.018,"ink"),n.tube(T,[T[0],e+.49,1],.015,"steel"),n.box(.28*M,e,.34,.15,.58,.22,"steel")}else{let M=(c||r===5&&!o)&&!a?2:1;for(let T=0;T<M;T++){let _=M===1?.36:.174+.354*T,b=o?.14:M===1?.2:.166;n.tube([h,e+.18,_],[h,e+.67,_+.079],b,"hull",7),n.tube([h,e+.54,_+.056],[h,e+.621,_+.071],b+.009,"facet",7),n.tube([h,e+.65,_+.079],[h,e+.758,_+.093],b+.017,"ink",7)}}Fi(t.bridge,4).forEach((M,T)=>{let _=T%2?1:-1;Oi(n,M,h+_*d*.487,e+.235,.094+Math.floor(T/2)*.36,o?.205:.306,_,0)})}function ld(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,u,h,f,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[c].filter(M=>!o||!["parking-stand","preparation-area","runway"].includes(M.kind)),y=c==="mid"||c==="mid2",m=c==="tail",p=Fi(g,y?4:6),v=p.length,S=y?Math.min(2,v):m?Math.min(3,v):Math.ceil(v/3);if(!v)continue;let x=Math.ceil(v/S);p.forEach((M,T)=>{let _=Math.floor(T/S),b=Math.min(v-_*S,S),E=T%S,w=y||m||o||a||M.kind==="computer"?0:(M.railgun?.32:.25)*_,C=x===1?(f+h)*.5:f-_*(f-h)/(x-1),L=m?e*1.29:y?e*1.58:s==="recon"&&u<0?e*1.025:1.54*e,P=Math.min(a&&!o?e*.96/S:1/0,d*(s==="combat"?.84:1),L/S,x===1?1:(f-h)/(x-1)*1.07),A=pn(E,b)*P*(o?1.26:1.07),R=u*C;w&&n.box(A,i,R,.8*P,w,.61*P,"facet",.9),Oi(n,M,A,i+w,R,P,0,u)})}let l=Fi(t.beam,10);for(let[c,u]of l.entries()){let h=c%2?1:-1,f=Math.ceil((l.length-c%2)/2),d=pn(Math.floor(c/2),f)*Math.min(.79,3.16/Math.max(1,f-1)),g=h*(o?1.11:e*(s==="recon"?.8:.94)),y=o?.345:a?.235:.354;n.box(g,i-.16,d,.39,.16,.487,"facet",1.06),n.box(g,i-.061,d,.421,.06,.51,"hull"),Oi(n,u,g,i,d,y,h,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let u=o?-.53+.78*(c%2):c%2?-.37:.37,h=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(u,i,h,.44,.01,.48,"shadow");let f=i+(o?.018:.2),d=o?.37:.235;n.box(u,f,h,.18*d,.13*d,1.4*d,"hull"),n.box(u,f+.06*d,h-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(u,f+.09*d,h+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(u,f+.12*d,h-.27*d,.12*d,.035*d,.27*d,"ink")}}function K_(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let u=Math.PI*c/6;return[Math.cos(u)*e*a,i+Math.sin(u)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ie){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ie)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Ie){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])Mh(n,(l,c,u)=>[o*(.48+u),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=Fi(o,3);l.forEach((c,u)=>Oi(n,c,pn(u,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])Fi(o,4).forEach((c,u)=>Oi(n,c,u%2?.47:-.47,-.33,a+(u>=2?.44:0),.3,u%2?1:-1,0));Fi(t.bridge,2).forEach((o,a)=>Oi(n,o,0,i+e,a*.44,.39))}function j_(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(vh[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,u=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,p])=>Array.from({length:10},(v,S)=>{let x=S*Math.PI/5;return[r*p*Math.cos(x),a+o*p*Math.sin(x),m]}));n.skin(u,(m,p)=>p?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let h=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(h.map(([m,p])=>[[-p*r,l,m],[p*r,l,m],[p*r*1.17,a+.13,m],[-p*r*1.17,a+.13,m]]),(m,p)=>p&&m===0?"steel":"facet");for(let m of Ie){let p=(S,x)=>[m*(r*(1-.191*x)+.003),a+o*.588*x,S+.065*x];for(let[S,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(p(S,.15),p(x,.15),p(x,.99),p(S,.99),"mark");for(let[S,x]of[[-2.95,.43],[3.05,.45]]){let M=m*(r+x);n.quad([0,a,S-.14],[M,a+.041,S+.08],[M,a+.041,S+.29],[0,a,S+.31],"facet"),n.quad([0,a,S-.14],[M,a+.041,S+.08],[M,a+.055,S+.115],[0,a,S-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let v=m*r*.72;n.tube([v,a-.082,2.6],[v,a-.12,3.83],.049,"steel",5);for(let S=0;S<3;S++){let x=(T,_,b)=>[v+Math.sin(T)*_,a-.12+Math.cos(T)*_,b],M=S*2*Math.PI/3;n.quad(x(M,.02,3.8),x(M+.38,.142,3.76),x(M+.93,.146,3.8),x(M+1.1,.024,3.84),"facet")}}for(let m of Ie){let p=m<0?t.fore:[...t.aft,...t.tail],v=Math.min(8,p.reduce((S,x)=>S+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let S=0;S<v;S++){let x=(S%2?1:-1)*r*(m<0?.23:.28),M=m<0?-4.006:3.86,T=a+(.5*(Math.ceil(v/2)-1)-Math.floor(S/2))*.073;n.tube([x,T,M-m*.22],[x,T,M],.041,"facet",6),n.tube([x,T,M],[x,T,M+m*.009],.032,"ink",6)}}let f=s?ad(n,l,t):l,d=s?.793:0,g=(m,p,v,S)=>[[-.43,v],[.43,v],[1,v+.18],[1,S-.28],[.24,S],[-.24,S],[-1,S-.28],[-1,v+.18]].map(([x,M])=>[d+x*p,f+m,M]);if(n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,p)=>p?p===1?"facet":p===2?m<=2||m===7?"glass":"ink":"hull":"steel"),t.modern)for(let m of Ie)for(let p of[-.29,.12])Mh(n,(v,S,x)=>[d+m*(r*(.518-.04*S)+x),f+.21+.16*S,p+.178*v]);for(let m of[-.24,.021]){let p=f+(m<0?1.04:.93);n.tube([d,f+.55,m],[d,p,m],.034,"steel"),n.box(d,p-.048,m-.038,.068,.056,.144,"light")}Fi(t.bridge,4).forEach((m,p)=>Oi(n,m,d+(p%2?1:-1)*r*.29,f+.58,p<2?-.48:.21,r*.54));let y=m=>m.filter(p=>p.kind!=="underwater");ld(n,{...t,fore:y(t.fore),aft:y(t.aft),tail:y(t.tail)},s?vh.carrier:r,f)}function $_(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Ie)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,u,h=0)=>[r+e*h,u,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([u,h])=>o(u,h,c));n.skin([l(-.497),l(0)],(c,u)=>u&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let u=(h,f,d)=>o(c*.548+Math.cos(h*Math.PI/4)*f,.27+Math.sin(h*Math.PI/4)*f,d);for(let h=0;h<8;h++)n.quad(u(h,.223,.003),u(h+1,.223,.003),u(h+1,.168,.025),u(h,.168,.025),"steel"),n.tri(u(h,.168,.025),u(h+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let u=c*.159;n.quad(o(u-.033,.013,.002),o(u+.033,.013,.002),o(u+.033,.068,.002),o(u-.033,.068,.002),"steel")}for(let c of Ie)for(let[u,h,f,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(y,m,p)=>o(c*(y+.005),m,p);n.quad(g(u,h,-.488),g(f,d,-.488),g(f,d,.01),g(u,h,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(u,h)=>o(u+.082*h,.4+.208*h,.039-.01*h);for(let[u,h]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(u,0),c(h,0),c(h,1),c(u,1),"mark")}}}function cd(n,t){if(!t)return;if(t.domain==="air")return K_(n,t);if(t.domain==="submarine")return j_(n,t);let e=t.domain==="land",i=n.positions.length,s=vh[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(Y_(n,t,s,r),t.hull==="carrier"&&(r=ad(n,r,t)),J_(n,t,r,s),ld(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;$_(n,s)}}var so=[-1,1];function hd(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:u,defense:h,stores:f,pods:d,bay:g}=t,y=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,v=a==="carrier"||a==="drone",S=!!t.stealth,x=!l&&!S&&t.forwardSwept,M=Math.min(16,t.engines),T=l?2.55+(c-4)*.048:p?.94:S?1.25+c*.034:(v?1.43:1.67)+c*.044,_=l?.32:p?.265:S?.302:.184+.014*c;function b(A,R,N,D){o(N.map(([X,F,V,B=0])=>[[A-F,R+B,X],[A-F*.56,R+B+V,X],[A+F*.56,R+B+V,X],[A+F,R+B,X],[A+F*.64,R+B-V,X],[A-F*.64,R+B-V,X]]),D)}let E=(A,R)=>R?A<=2?"hull":A===4?"steel":"facet":"steel";l?b(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],E):S&&p?b(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],E):S?b(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,_,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],E):p?b(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],E):b(0,0,[[-1.38,.026,.038],[-1.06,_*.78,.14],[-.62,_,.2],[.06,_,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],E),y?(b(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):b(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(R,N)=>N?R<=2?"glass":"steel":"ink");let w=p?.96:l?.958:v?.9:.88,C=S&&l?[[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],[.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:x?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[w,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:S&&p?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:S?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.4,.026,.068],[.62,-.145,.548,.023,.047],[w,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:v?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function L(A){let R=Math.max(1,C.findIndex(F=>F[0]>=A)),N=C[R-1],D=C[R],X=(A-N[0])/(D[0]-N[0]);return N.map((F,V)=>F+(D[V]-F)*X)}for(let A of so){let R=function([F,V,B,G,Z]){let k=A*T*F,Q=B-V;return[[k,G,V],[k,G+Z*.75,V+Q*.115],[k,G+Z,V+Q*.43],[k,G+Z*.37,B-Q*.17],[k,G,B],[k,G-Z*.72,V+Q*.55],[k,G-Z*.49,V+Q*.12]]},N=w-(p?.075:l?.041:.047),D=[...C,L(N),...p&&!x?[L(w)]:[]].sort((F,V)=>F[0]-V[0]),X=D.map(R);if(o(X,(F,V)=>{if(!V)return"steel";let B=D[V][0];return B>N&&B<=w?"mark":B>w&&F===0?"light":S?["facet","steel","hull","steel","facet","steel","facet"][F]:["light","hull","hull","facet","facet","steel","steel"][F]}),!p)for(let F=1;F<X.length;F++){if(D[F-1][0]<(l?.42:.41)||D[F][0]>N)continue;let V=(Z,k)=>{let Q=Z[3],et=Z[4];return[Q[0],Q[1]+.002+k*(et[1]-Q[1]),Q[2]+k*(et[2]-Q[2])]},B=X[F-1],G=X[F];i(V(B,0),V(G,0),V(G,.055),V(B,.055),"steel")}if(S&&!l&&!p){let F=[A*.114,.06,.614],V=[A*.671,.079,1.057],B=[A*.589,.071,1.319],G=[A*.112,.065,1.136];e(F,V,G,"facet"),e(V,B,G,"steel");let Z=[A*.29,-.047,-.734],k=[A*.39,.055,-.41];i([A*.063,.022,-1.21],Z,k,[A*.09,.034,-.61],"facet"),i(Z,[A*.398,.06,-.443],[A*.33,-.099,-.4],[A*.148,-.11,-.629],"ink")}else if(!l){x&&!p&&(i([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.53,.08,-.61],[A*.09,.057,-.58],"hull"),e([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.17,.098,-.77],"light"));let F=p?.39:v?.59:.705;i([0,.1,.73],[A*F,.148,1.04],[A*F,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*F,.149,1.04],[A*F*.56,.169,1.003],"facet")}if(m){let F=A*.51;b(F,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],V=>V===1?"hull":"steel"),r([F,-.39,-.52],[F*.72,-.01,-.34],.03,"steel"),r([F,-.39,.23],[F*.74,0,.13],.03,"steel")}}if(S&&!l)for(let A of so){let R=(X,F)=>[A*((p?.031:.181)+X*.63),(p?.223:.076)+X,F+(p?.34:0)],N=R(.337,.884),D=R(.337,1.14);e(R(0,.34),N,D,"steel"),e(R(0,.34),D,R(0,1.041),"facet"),i(N,R(.382,.958),R(.382,1.153),D,"mark")}else if(!l){let A=p?1.69:1.31,R=p?.19:.077,N=v?.11:.014;for(let D of v?so:[1]){let X=(G,Z)=>[D*(N+G*(v?.36:0)),R+G,Z],V=X(.421,A-.61+.322468085106383),B=X(.421,A+.028-.421*.078/.47);i(X(0,A-.61),V,B,X(0,A+.028),"hull"),i(V,X(.47,A-.25),X(.47,A-.05),B,"mark")}}for(let A=0;A<M;A++){let R=Math.floor(M/2),N=M%2===1&&A===M-1;if(S){let et=N?0:(l?.136:p?.235:.195)+(A>>1)*(l?.072:p?.285:.183),[,ft,j,J,$]=L(et),ot=(A%2?-1:1)*et*T,st=N?.139:l?.087:p?.115:.114,pt=N?l?.153:p?.245:.033:J+$*.71,H=N?p?-.37:l?-.12:.11:ft+(j-ft)*.124,tt=N?l?.875:p?.513:1.294:j+(l?.036:p?.174:et<.24?.541:.138);b(ot,pt,[[H,st*.84,st*.48],[H+.074,st,st*.8],[tt-.138,st*.86,st*.58],[tt,st*.8,st*.32]],(it,rt)=>rt?rt===1?"facet":it===1?"steel":"facet":"ink"),s(ot,pt-st*.11,tt+.002,st*1.27,st*.22,.01,"tip");continue}let D=N?0:(l?.18:.246)+(A>>1)*(l?.51:.37)/Math.max(1,R-1),[,X,,F,V]=L(D),B=(A%2?-1:1)*D*T,G=l?Math.min(.118,.745/Math.max(1,R)):N?.145:.122,Z=N?l?.08:p?-.08:x?.32:-1.32:X-.12,k=N&&l?.221:N&&p?.301:N?0:l?F+V+G*.42:F+.022,Q=x&&!p?N?.96:.6-D*.7-Z:G*(l?5.6:3.95);b(B,k,[[Z,G*.84,G*.83],[Z+.045,G,G],[Z+Q*.62,G,G*.88],[Z+Q,G*.67,G*.59]],(et,ft)=>ft?ft===1?"light":et===1?"facet":et<3?"steel":"ink":"ink"),b(B,k,[[Z-.009,G*.57,G*.56],[Z-.004,G*.57,G*.56]],"ink"),s(B,k-G*.22,Z+Q,G*.72,G*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let R=A*Math.PI/2+.33,N=(D,X)=>[Math.cos(R)*D-Math.sin(R)*X,.555,-.1+Math.sin(R)*D+Math.cos(R)*X];i(N(0,-.056),N(1.39,-.04),N(1.39,.045),N(0,.056),"steel"),i(N(1.39,-.04),N(1.55,-.04),N(1.55,.045),N(1.39,.045),"mark")}}for(let[A,R]of u.entries()){let N=A===0&&u.length%2===1,D=A-u.length%2,X=N?0:(l?.285:.42)+Math.floor(D/2)*(l?.165:.119),F=(D%2?-1:1)*X*T,[,V,,B,G]=L(X),Z=N?l?-1.31:p?-1.18:-1.38:V,k=N?-.066:B-G*.4;s(F,k-.04,Z-.045,.14,.082,.254,"steel",.82);for(let Q=0;Q<R;Q++){let et=F+(Q-(R-1)*.5)*.033;r([et,k,Z-.126],[et,k,Z-.365],.016,"steel"),r([et,k,Z-.33],[et,k,Z-.373],.019,"light")}}for(let[A,R]of h.entries()){let N=A===0,D=N?0:A%2?1:-1,X=D*_*.97,F=N?p?.305:.183:.058,V=N?l?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(X,F-.066,V,.158,.14,.16,"facet",.74),s(X,F+.07,V,.095,.015,.09,"light");for(let B=0;B<R;B++){let G=(B-(R-1)*.5)*.033,Z=[X+(N?G:0),F+.033,V+(N?0:G)],k=[X+D*.325+(N?G:0),F+.127,V+(N?.36:.156)+(N?0:G)];r(Z,k,.016,"steel"),r(Z.map((Q,et)=>Q*.12+k[et]*.88),k,.019,"light")}}if(g){let A=l?.226:.146,R=l?-.226:p?-.341:-.243;s(0,R,-.114,A*2,.124,1.154,"ink");for(let N of so){s(N*A,R-.005,-.114,.05,.099,1.166,"steel");let D=N*(g==="closed"?.006:A*.76),X=R-(g==="closed"?.009:A*1.04);i([N*A,R,-.691],[D,X,-.691],[D,X,.462],[N*A,R,.462],g==="closed"?"facet":"hull"),g==="open"&&s(N*A*.78,R-.013,-.106,.016,.012,.876,"tip")}}let P=[...f,...d];for(let A=0;A<P.length;A++){let R=P[A],N=!g&&P.length%2===1&&A===0,D=A-(g?0:P.length%2),X=D%2?-1:1,F=N?0:(l?.233:.281)+Math.floor(D/2)*.139,V=F*T*X,[,B,G,Z]=L(F),k=N?-.126:B+(G-B)*.42,Q=N?p?-.52:-.366:Z-(p?.244:.223),et=R==="torpedo"?.485:R==="tank"?.383:R==="pod"?.251:.285;if(r([V,Z,k],[V,Q,k],.027,"steel"),b(V,Q,[[k-et,.019,.019],[k-et*.67,.067,.067],[k+et*.61,.06,.06],[k+et,.03,.03]],(ft,j)=>j===1&&R==="pod"?"glass":j===1&&ft===1?"tip":R==="tank"?"hull":R==="pod"?"steel":"facet"),R!=="pod"&&R!=="tank")for(let ft of so)e([V,Q,k+et],[V+ft*.109,Q,k+et],[V,Q,k+et*.44],"steel")}}function ud(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,u,h,f,d]}=t,g=[-1,1];function y(M,T,_){for(let b of g)for(let E of[-.41,.29,.59])i([M+b*.23,.135,T+E],[M+b*.4,.135,T+E],.143,"ink",6);e(M,.17,T,.72,.18,1.54,"steel"),e(M,.32,T-.44,.71,.41,.55,"hull",.87),e(M,.49,T-.45,.72,.137,.54,"ink",.89),e(M,.625,T-.45,.68,.062,.51,"hull"),e(M-.148,.687,T-.45,.092,.012,.47,"mark");for(let b of g)e(M+.25*b,.33,T-.72,.105,.08,.024,"glass");if(_==="supply"){e(M,.33,T+.29,.69,.44,.92,"deck",.82);for(let b of g)e(M,.34,T+.28+.28*b,.71,.46,.075,"steel",.85)}else if(_==="command"||_==="signal")e(M,.33,T+.29,.68,.39,.87,"facet"),e(M,.7,T+.29,.71,.056,.87,"light"),e(M,.75,T+.29,.15,.24,.15,"ink"),i([M-.25,.56,T+.42],[M-.25,1.56,T+.52],.018,"steel"),i([M-.25,1.54,T+.52],[M-.25,1.59,T+.52],.032,"tip"),e(M,1,T+.29,.8,.17,.11,"facet",.87),_==="signal"&&i([M,1.06,T+.29],[M,1.25,T+.24],.41,"light",8);else if(_==="medic")e(M,.32,T+.23,.75,.54,1,"white",.95),e(M,.861,T+.23,.18,.017,.59,"tip"),e(M,.862,T+.23,.55,.017,.18,"tip");else if(_==="drone"){e(M,.35,T+.28,.71,.11,.9,"steel");for(let b of g)for(let E of g)i([M,1.33,T+.25],[M+b*.45,1.37,T+.25+E*.36],.04,"hull"),e(M+b*.45,1.4,T+.25+E*.36,.48,.02,.054,"ink");e(M,1.3,T+.25,.34,.18,.46,"light",.55)}else{let b=_==="sam";e(M,.32,T+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let w=[M+E*.209,.57,T+.64],C=[M+E*.209,b?1.54:1.02,T-(b?.015:.37)];i(w,C,.137,"hull",4),i(C,[C[0],C[1]+.06,C[2]-.06],.119,E?"steel":"light",4)}}}function m(M,T,_){let b=_==="heavy"?1.33:_==="cruiser"?.88:1,E=_==="spg",w=b*.5;for(let A of g){s([.65,1.08].map(R=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([N,D])=>[M+R*A*w,D,T+N])),R=>R===4?"facet":"ink");for(let R=-1;R<=1;R++)e(M+A*w*.88,.245,T+.51*R,w*.49,.19,.49,R?"steel":"facet",.88);e(M+A*w*1.117,.26,T,.013,.116,.209,"mark")}e(M,.21,T,w*2,.325,1.71,"facet",.84),e(M,.48,T,w*1.76,.079,1.61,"hull",.95);for(let A of g)e(M+A*w*.65,.49,T-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(M,.56,T+.46+.09*A,w*.94,.014,.059,"ink");let C=E?.26:-.065;e(M,.55,T+C,w*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,R])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([N,D])=>[M+N*w*R*.89,A,T+C+D*R*(E?.57:.49)])),(A,R)=>R===2?"light":A===0?"steel":"hull"),e(M+.095,.92,T+C,.29,.1,.23,"steel",.87),e(M+.095,1.02,T+C,.24,.025,.14,"facet");let L=E?-1.67:-1.46,P=E?1.38:.9;i([M,.74,T+C-.24],[M,P,T+L],.065,"steel",6),i([M,P-(E?.07:.016),T+L+.13],[M,P,T+L],.092,"ink",6),i([M,P,T+L],[M,P+.004,T+L-.038],.079,"shadow",6),e(M-w*.42,.892,T+C+.05,.087,.043,.34,"mark",.96)}function p(M,T){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([b,E,w,C,L,P,A])=>[[-w,E],[w,E],[L,C],[L,P-.09],[A,P],[-A,P],[-L,P-.09],[-L,C]].map(([R,N])=>[M+R,N,T+b])),b=>b===4?"hull":b===3||b===5?"light":"facet"),e(M,.594,T-1.12,.69,.06,.063,"hull",.84);for(let b of g){let E=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(w=>E.map(([C,L])=>[M+w*b,L,T+C])),"ink");for(let w=-3;w<=3;w++){let C=T+w*.252,L=Math.abs(w)===3?.253:.15,P=A=>[M+b*.493,L+.11*Math.sin(A*Math.PI/4),C+.11*Math.cos(A*Math.PI/4)];for(let A=0;A<8;A++)r(P(A),P(A+1),[M+b*.515,L,C],"steel")}e(M+b*.493,.33,T,.079,.085,1.69,"hull"),e(M+b*.52,.424,T-.3,.012,.118,.186,"mark"),e(M+b*.35,.56,T-.91,.093,.048,.066,"glass"),i([M+b*.389,.408,T+.96],[M+b*.389,.408,T+1.03],.082,"ink",6),e(M+b*.166,.666,T+.397,.314,.034,.71,"facet",.93),e(M+b*.166,.698,T+.397,.27,.019,.645,"hull"),e(M+b*.079,.717,T+.397,.033,.021,.164,"steel")}e(M,.218,T+.99,.574,.395,.042,"ink"),e(M,.235,T+1.01,.535,.353,.036,"hull",.96),e(M,.242,T+1.03,.594,.055,.058,"steel"),e(M,.497,T+1.045,.19,.031,.027,"steel"),i([M+.18,.66,T-.297],[M+.18,.739,T-.297],.208,"ink",8),e(M+.18,.724,T-.297,.39,.176,.409,"hull",.68),e(M+.18,.9,T-.238,.21,.033,.129,"light"),i([M+.18,.815,T-.43],[M+.18,.895,T-.953],.034,"steel",6),i([M-.231,.66,T-.452],[M-.231,.748,T-.452],.142,"steel",8),e(M-.231,.731,T-.452,.193,.04,.16,"light",.89),e(M-.231,.694,T-.579,.149,.037,.036,"glass");for(let b=0;b<3;b++)e(M-.222,.67,T-.241+.076*b,.265,.013,.039,"ink")}function v(M,T,_){for(let b of g)i([M+.23*b,.17,T],[M+.44*b,.17,T],.189,"ink",7),i([M,.32,T],[M+b*.54,.04,T+.78],.074,"steel");if(e(M,.27,T,.62,.15,.56,"facet",.85),e(M,.41,T-.12,.74,.42,.095,"hull",.65),_)for(let b of g)i([M+b*.16,.44,T],[M+b*.16,1.29,T-.74],.064,"mark");else i([M,.47,T],[M,.86,T-1.13],.078,"ink",6)}function S(M,T,_){for(let b=-1;b<=1;b++){let E=M+b*.32,w=T+Math.abs(b)*.21;for(let C of g)i([E+C*.075,.01,w+.06*C],[E+C*.043,.29,w],.055,"ink");if(e(E,.27,w,.21,.31,.168,"hull",.83),e(E,.52,w,.235,.055,.2,"mark"),e(E,.56,w,.148,.15,.15,"ink"),e(E,.66,w,.193,.1,.208,_==="engineer"?"light":"steel",.7),_==="engineer"){e(E,.303,w+.13,.201,.252,.134,"deck",.88),e(E,.383,w+.13,.21,.046,.15,"steel"),i([E-.095,.5,w],[E-.122,.293,w-.044],.05,"facet"),i([E+.095,.5,w],[E+.125,.372,w],.05,"facet"),i([E+.125,.372,w],[E+.15,.369,w-.12],.047,"hull"),i([E+.15,.116,w-.188],[E+.15,.698,w-.035],.025,"deck"),b?(e(E+.15,.058,w-.19,.13,.153,.042,"steel",.7),e(E+.15,.672,w-.035,.112,.033,.04,"steel")):i([E+.15,.73,w-.203],[E+.15,.659,w+.128],.045,"steel");continue}i([E+.109,.371,w+.15],[E+.11,.51,w-.427],.027,"steel"),(_==="mountain"||_==="assault")&&e(E,.32,w+.13,.204,.32,.118,"deck"),_==="sof"&&e(E,.6,w-.072,.142,.052,.04,"glass")}}function x(M,T){if(["tank","heavy","cruiser","spg"].includes(o))m(M,T,o);else if(o==="marine")p(M,T);else if(["at","artillery"].includes(o))v(M,T,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))y(M,T,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let _ of g){e(M+_*.31,.28,T,.31,.33,.82,"deck"),e(M+_*.31,.57,T-.32,.205,.35,.31,"steel"),e(M+_*.31,.61,T,.23,.42,.26,"hull");for(let b of g)e(M+_*.31,0,T+b*.26,.166,.32,.088,"ink")}else S(M,T,o)}if(l)for(let M=0;M<a;M++)x([0,-1.46,1.46][M],M?-.96:-1.82);c&&v(-2.29,.94,!1),f&&y(0,.38,"command"),u&&y(-1.02,1.92,"ssm"),h&&y(1.82,1.22,"sam"),d&&y(.38,2.28,"supply")}var fd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],Q_=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function dd(n,t,e=0){let i=eo[e].map(no);if(n==="army")for(let s=0;s<3;s++)i[s]=no(fd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=no(n==="army"&&s<3?fd[1][s]:eo[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*Q_[s]))}return i[7]=no(vl(e,t)),i}var pd=n=>vl(0,n)??"#8b989d";function ty({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var ey={navy:cd,air:hd,army:ud,ballistic:ty};function Ml(n){let t=rd(),e=ey[n.branch];if(!e)return;e(t,n);let i=dd(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(io.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new mr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function bh(n,t=!1){let e=new $i({vertexColors:!0,flatShading:!0,side:Ee,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}var ny=n=>n.branch==="army"?["side","top","angle"]:["side","top"],iy={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};function sy(n,t){let e=Ml(n.plan);if(!e)return null;try{let i=e.getAttribute("position").array,s=e.getAttribute("paintRole").array,r={};for(let o of ny(n.plan)){let a=ry(i,s,n,o);if(!a)return null;let{width:l,height:c,pixels:u}=a;r[o]={width:l,height:c,faces:i.length/9,src:t(l,c,u)}}return r}finally{e.dispose()}}function ry(n,t,e,i){let s=new Float64Array(n.length);if(!s.length)return null;let r=e.plan.branch==="navy",o=e.length,a=1/0,l=-1/0,c=1/0,u=-1/0,h=i==="angle"?Math.PI*35/180:0,f=i==="angle"?Math.PI*27/180:0,d=Math.cos(h),g=Math.sin(h),y=Math.cos(f),m=Math.sin(f);for(let _=0;_<s.length;_+=3){let b=n[_]*(r?1:o),E=n[_+1]*(r?Math.sqrt(o):o),w=n[_+2]*o,C=w*d-b*g,L=-b*d-w*g,P=i==="top"?-b:-E*y+L*m,A=i==="top"?E:L*y+E*m;s[_]=C,s[_+1]=P,s[_+2]=A,a=Math.min(a,C),l=Math.max(l,C),c=Math.min(c,P),u=Math.max(u,P)}if(!(l>a&&u>c))return null;let p=Math.min(1056/(l-a),(r?440:558)/(u-c)),v=Math.ceil((l-a)*p)+10,S=Math.ceil((u-c)*p)+10,x=new Float32Array(v*S).fill(-1/0),M=new Uint8Array(v*S);for(let _=0;_<s.length;_+=3)s[_]=(s[_]-a)*p+4.5,s[_+1]=(s[_+1]-c)*p+4.5,s[_+2]*=p;for(let _=0;_<s.length;_+=9){let b=s[_],E=s[_+1],w=s[_+2],C=s[_+3],L=s[_+4],P=s[_+5],A=s[_+6],R=s[_+7],N=s[_+8],D=C-b,X=L-E,F=P-w,V=A-b,B=R-E,G=N-w,Z=D*B-V*X;if(Math.abs(Z)<1e-7)continue;let k=1/Z,Q=Math.ceil(Math.min(b,C,A)),et=Math.floor(Math.max(b,C,A)),ft=Math.ceil(Math.min(E,L,R)),j=Math.floor(Math.max(E,L,R)),J=(F*B-X*G)*k,$=(D*G-F*V)*k,ot=(.43*J+.72*$+.52)/Math.hypot(1,J,$),st=Math.min(244,Math.max(52,Math.round(43+(iy[io[t[_/3]]]??.58)*160+51*ot)));for(let pt=ft;pt<=j;pt++)for(let H=Q;H<=et;H++){let tt=((H-b)*B-(pt-E)*V)*k,it=(D*(pt-E)-X*(H-b))*k;if(tt<-1e-5||it<-1e-5||tt+it>1.00001)continue;let rt=pt*v+H,Mt=w+tt*F+it*G;Mt<x[rt]-1e-5||(x[rt]=Mt,M[rt]=st)}}let T=new Uint8ClampedArray(v*S*4);for(let _=v;_<M.length-v;_++){if(!M[_])continue;let b=x[_],E=!M[_-1]||!M[_+1]||!M[_-v]||!M[_+v],w=b-Math.min(x[_-1],x[_+1],x[_-v],x[_+v])>2.3,C=Math.abs(2*b-x[_-1]-x[_+1])+Math.abs(2*b-x[_-v]-x[_+v])>1.2,L=E?254:w?235:C?214:M[_],P=_*4;T[P]=Math.max(3,L-20),T[P+1]=L+7,T[P+2]=L+23,T[P+3]=255}return{width:v,height:S,pixels:T}}var Sh=Math.PI*2,oy=[16774316,16765529,16751150,16145444,14629908],ay=[3157298,4012352,5261386,6641755,7694699];function md(n,t,e,i){let s=t.point,r=t.form?.layout?.plan;if(!t.form?.ship||t.far||!r||t.extent<16){n.damage(s,t.size,e,t.heavy,t.fire,t.air?t.heading??0:null);return}let o=(t.heading||0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=t.form.length,u=Math.sqrt(c)*t.size,h=c*t.size,f=r.domain==="land"?.59:r.hull==="carrier"?.145:r.hull==="auxiliary"?.105:0,d=r.domain==="air"?.72:r.domain==="submarine"?.32:(.318+r.size*.043+f)*.47,g=t.flood?.18:0,y=h*(.37*Math.cos(g)+d*Math.sin(g)),m=s.x-a*y,p=s.y+u*(d*Math.cos(g)-.37*Math.sin(g)),v=s.z+l*y,S=u*(.86+.14*Math.min(2,50/t.extent)),x=Math.sin(t.x*.71+t.y*.97)*.5+.5,M=Math.ceil((t.heavy?16:10)*i);for(let _=0;_<M&&!n.full;_++){let b=(x+e*(t.heavy?.32:.54)+_/M)%1,E=.036+b*.095,w=b*b*(t.heavy?1.12:.58),C=S*(.065+.142*b)*(1-b**5)*(t.heavy?1.45:.89),L=(t.fire?.41:.09)+b*(t.heavy?2.05:1.12),P=Sh*(x+.31*_+.17*b);n.puff(m+S*(E*Math.cos(P)+w),p+S*L,v+S*(E*Math.sin(P)+.3*w),C,ay[Math.min(4,Math.floor(b*3)+_%2)],1.28)}if(!t.fire)return;let T=Math.ceil(i*25);for(let _=0;_<T&&!n.full;_++){let b=(x+e*(1.07+.11*(_%4))+_/T)%1,E=Sh*(x+.382*_+.018*Math.sin(b*Sh)),w=(.073+.04*(_%3))*(1-.4*b),C=(1-b*.89)*(.086+.018*(_%3))*S,L=w*Math.cos(E),P=w*Math.sin(E);n.puff(m+S*(L*l-P*a+b*b*.14),p+S*(.092+b*(.53+.1*(_%3))),v+S*(L*a+P*l),C,oy[Math.min(4,Math.floor(b*5))],1.8+.52*Math.sin(_))}}var ly=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],ro=new Map;for(let n of ly)for(let[t,e]of n.options)ro.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function cy(){return{day:1,time:"12:00",weather:"clear"}}function hy(n){if(n===void 0)return cy();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!ro.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...py(n.climate)}}var xd=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function _d(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function yd(n){return hy({time:n,weather:"clear"}),_d(xd(n))}function wh(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=_d((xd(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function vd(n,t){let e=ro.get(wh(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var uy=["white","blue","yellow","orange","red"],fy=24;function dy(n){if(!n||typeof n!="object"||Array.isArray(n)||!ro.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function py(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>fy||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(dy)}}}function my(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||wh(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,u=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*u,dx:c,dy:u,left:r.duration-o})}return i}function gd(n){return n==="high-temperature"||n==="icing"?0:uy.indexOf(ro.get(n)?.level)}function Md(n,t,e=t,i=my(n)){let s=wh(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&gd(l.weather)>=gd(s)&&(s=l.weather)}return s}var bl=n=>globalThis.amaTranslate?.(n)??n,bd={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},gy='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Sd={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Sl=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function xy(n,t,e){let i=Sl(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Sd[o]??Sd[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+gy;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Th(n,t,e,i,s=!1){let r=xy(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=Sl(o+20,a+20),c=l.getContext("2d"),u=r.getContext("2d");u.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function h(f,d,g,y,m,p){u.fillStyle=f,u.fillRect(0,0,r.width,r.height),c.globalAlpha=y,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+d,10+g,o,a)}return h("#0c0619",0,1,1,"#090417",5),h("#140822",0,1,.9,"#100916",3),h("#d560bc",-1,0,.46,"#be86f0",9),h("#65a3db",1,0,.44,"#6daedc",4),h(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var _y=n=>String(n).padStart(2,"0"),Ah=(n,t,e)=>Math.max(t,Math.min(n,e));function wl(n,t=!1){let e=Sl(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let p=document.getElementById("gazeExit");if(p){let v=Th(bl("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),S=Th("<","#f3daff",0,2,!0),x=Sl(v.w+38,Math.max(26,v.h+18)),M=x.getContext("2d");M.drawImage(S.sprite,0,Math.round((x.height-14)/2)-10),M.drawImage(v.sprite,19,-1),p.replaceChildren(x)}}n.append(e);let r=[],o,a,l,c,u,h;function f(p,v,S=15,x=1,M=!1){let T=[p,v,S,x,M].join("|"),_=s.get(T);return _||(_=Th(p,v,S,x,M),s.size>=280&&s.delete(s.keys().next().value),s.set(T,_)),_}function d(p,v,S){i.drawImage(p.sprite,Math.round(v)-10,Math.round(S)-10)}function g(p,v,S,x,M){if(o=p,a=v,c=M,u=M*2,l=0,h=o<670||a<410,e.width!==o||e.height!==a?(e.width=o,e.height=a):i.clearRect(0,0,o,a),r.length=0,t||r.push([o-181,0,o,Math.max(70,a*.05+48)]),!S?.time||o<235||a<135)return;let T=Math.round(Ah(o*.04,16,70)),_=Math.round(Ah(a*.06,15,68)),b=Md({weather:S.base},x,x,S.fronts??[]),E=yd(S.time).label,w=vd(b).label,C="DAY "+_y(S.day??1),L=t||h,P=f(S.time,"#fff4ff",0,L?3:4,!0),A=f(C,"#eedaff",0,L?1.55:2,!0),R=f(bl(w)+"  /  "+bl(E),"#f6e8ff",15,L?1:1.2),N=_+A.h+(L?7:11);d(A,T,_),d(P,T,N),d(R,T-1,N+P.h+(L?4:10));let D=C+" "+S.time+" "+w+" "+E;e.dataset.weather!==D&&(e.dataset.weather=D),r.push([0,0,T+Math.max(P.w,R.w)+20,N+P.h+R.h+17])}function y(p,v,S,x,M=20,T=!1){if(!S||l>=c||p<0||v<0||p>o||v>a||u--<=0)return;let _=bd[x]??bd.unknown,b=Math.max(5,Math.min(32,Math.floor((o-28)/18)));S=bl(S);let E=S.length>b?Array.from(S).slice(0,b-1).join("")+"\u2026":S,w=f(E,_,16,t||h?1:1.17),C=t?12:16,L=T?[[p-w.w/2,a-49]]:[[p+C,v-M-w.h],[p-C-w.w,v-M-w.h],[p+C,v+M],[p-C-w.w,v+M],[p-w.w/2,v-M-w.h-20],[p-w.w/2,v+M+20]];for(let[P,A]of L){let R=Math.round(P),N=Math.round(A);if(!(R<8||N<9||R+w.w>o-7||N+w.h>a-8)&&!r.some(D=>R<D[2]+6&&R+w.w>D[0]-6&&N<D[3]+2&&N+w.h>D[1]-2)){if(r.push([R,N,R+w.w,N+w.h]),!t&&!T){let D=N>v,X=D?1:-1,F=Ah(p,R+2,R+w.w-2),V=D?N-2:N+w.h+1;i.fillStyle=_,i.globalAlpha=.6;let B=Math.max(1,Math.abs(V-v));for(let G=5;G<B;G++)i.fillRect(Math.round(p+(F-p)*G/B),Math.round(v+X*G),1,1);i.globalAlpha=1}d(w,R,N),l++;break}}}function m(){e.dataset.labels=String(l)}return{start:g,caption:y,finish:m,dispose(){s.clear(),e.remove()}}}var yy=2*Math.PI,Eh=n=>n-Math.floor(n),Pn=n=>Eh(Math.sin(n*47.175+6.198)*7153.791),vy=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function Ch(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Tl(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function My(n,t,e,i){Tl(n,t,e,i*5.5,"128,173,238",.38),Tl(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,yy),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=Pn(r),a=Pn(r+250);Tl(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+Pn(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function by(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+Pn(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=Eh(a);if(c>.36)continue;let u=c/.36,h=Math.sin(Math.PI*u),f=t*(.17+.8*Pn(l+83)-s*.03)-r*.18*u,d=e*(.025+Pn(l+89)*.32+.46*u),g=r*(.043+.084*Pn(l+55))*(.31+h),y=-g*(.29+Pn(l+67)*.26),m=n.createLinearGradient(f,d,f+g,d+y);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(f,d),n.lineTo(f+g,d+y),n.globalAlpha=h*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=h,n.lineWidth=1.1,n.stroke(),Tl(n,f,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(f-1,d-1,2.2,2)}n.globalAlpha=1}function Sy(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,u=c*8+r*4.5,h=u+.5*Math.sin(u*1.8+i*.29)+.16*Math.sin(4*u-i*.21)+i*.1,f=e*(.54-.14*r+.125*Math.sin(h)+.045*Math.cos(h*3+i*.24)+.036*Math.sin(u*3.7+i*.5)),d=.68+.12*Math.sin(u*62+i)+.14*Math.sin(u*183-i*.71)+.06*Math.sin(u*29+i*.34),g=e*(.58+.22*Math.sin(h*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(h*1.5)),n.setTransform(1,0,(l/t-.5)*g*.44,g,l,f),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function wd(n){let t,e,i="";function s(r,o,a,l,c,u){let h=r.weather;if(!vy(h)||!l||!c){t&&(t.hidden=!0),i="";return}let f=o.matrixWorld.elements,d=f[0]-f[2],g=Ch(r.solar,o),y=h==="aurora"?u==="low"?7:15:30,m=!r.motion||h==="full-moon"?0:Math.floor(a*y),p=[h,l,c,m,d.toFixed(3),g.toFixed(4),r.night.toFixed(3),u].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=h;let v=Math.min(1,(u==="low"?750:u==="high"?1920:1320)/l);l=Math.ceil(l*v),c=Math.ceil(c*v*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let S=e.createLinearGradient(0,0,0,c);S.addColorStop(0,"#060a21e0"),S.addColorStop(.35,"#10162e99"),S.addColorStop(.74,"#20254424"),S.addColorStop(1,"#21274700"),e.fillStyle=S,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let M=Pn(x+601),T=.55+1.2*Pn(x+150);e.globalAlpha=(1-M)*(.32+.62*Pn(x)),e.fillRect(l*Eh(Pn(x+66)-d*.09),c*M*.85,T,T)}e.globalAlpha=1,h==="full-moon"&&My(e,g*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),h==="aurora"&&Sy(e,l,c,m/y,d),h==="meteor-shower"&&by(e,l,c,m/y,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Al=`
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
`;function Ys(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var wy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Td=new Map;for(let n of wy)for(let[t,e]of n.options)Td.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var Ty=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Ay(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function oo(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Ay((Ty(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var Ey=["white","blue","yellow","orange","red"],El=24;function Cy(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||oo(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,u=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*u,dx:c,dy:u,left:r.duration-o})}return i}function ls(n){return n==="high-temperature"||n==="icing"?0:Ey.indexOf(Td.get(n)?.level)}function Ad(n,t,e=t,i=Cy(n)){let s=oo(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&ls(l.weather)>=ls(s)&&(s=l.weather)}return s}var Rh=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],Cl=(n,t,e)=>n+(t-n)*e;function Ry(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(Cl(n>>s&255,t>>s&255,e))<<s;return i}function Py(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=Rh.findIndex(h=>h[0]>e),s=Rh[i-1],r=Rh[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((h,f)=>(f<4?Ry:Cl)(h,r[f+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],u=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*u,c,-Math.sin(l)*u],night:Cl(s[7],r[7],o),dusk:Cl(s[8],r[8],o)}}var Iy={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},Ed=new Map(Object.entries(Iy).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function gi(n){return Ed.get(n)??Ed.get("clear")}function Rl(n){if(!n?.time)return n;let t=oo(n.base,n.time),e=i=>oo(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Ph(n,t){return n=Rl(n),n?.showEffects===!1?"clear":Ad({weather:n?.base??"clear"},t,t,n?.fronts??[])}function Pl(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=Rl(n),r=ls(t),o=s.filter(a=>a.radius>0&&ls(a.weather)>=r).sort((a,l)=>ls(a.weather)-ls(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Bi(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function Cd(n,t={x:0,y:0},e=0){let i=Ph(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=Py(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...gi(i),weather:i,bearing:r,flash:i==="thunderstorm"?Bi(e):0}}var cs=4200,ao=n=>n-Math.floor(n),lo=mi.clamp;function Il(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var Rd={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function Ly(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...gi(t.weather)}})}function Pd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?lo(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Ih(){let n=new qe,t=new fn,e=new se,i=[],s=[],r=0,o=0,a=0;function l(u,h=cs,f){if(r=lo(Math.floor(h),0,cs),i=[],s=[],!(!u||!r)){o=u.width/2,a=u.height/2,i=Ly(f??Pl(u));for(let d of i)!Rd[d.weather]||d.blockers.some(g=>Math.hypot(g.x-d.x,g.y-d.y)+d.radius<=g.radius)||s.push({...d,rate:Rd[d.weather],weight:0})}}function c(u,h,f,d,g,y){if(!s.length||!(f>0))return 0;y?.motion===!1&&(u=0);let m=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let p=Bi(u),v=0,S=0;for(let x of s){let M=x.global?1:Math.min(1,x.radius/f),T=x.global||Math.hypot(h.x-x.x,h.y-x.y)<=f+x.radius;x.weight=T?x.rate*Math.max(.025,M*M):0,v+=x.weight}for(let x of s){if(!x.weight||S>=r)continue;let M=x.weather,T=x.snow,_=M==="typhoon",b=Math.min(f,500),E=x.global?f:Math.min(x.radius,f),w=x.global?h.x:lo(h.x,x.x-x.radius+E,x.x+x.radius-E),C=x.global?h.y:lo(h.y,x.y-x.radius+E,x.y+x.radius-E),L=Math.min(160,f*.38);if(M==="thunderstorm"&&p>.16&&S+16<=r){let D=Math.floor(u/6),X=Math.min(E*.14,L*.18),F=w+Math.sin(D*7.7)*X,V=C+Math.cos(D*1.7)*X,B=F,G=V,Z=L;for(let k=1;k<=16;k++){let Q=F+Math.sin(k*3.91+D)*X*.17+Math.sin(k*.56)*X*.4,et=V+Math.cos(k*2.4+D)*X*.21,ft=L*(1-k/16);Math.abs(Q)<=o&&Math.abs(et)<=a&&Math.abs(B)<=o&&Math.abs(G)<=a&&Pd(x,B,G,Q,et)&&(g(B,Z,G,Q,ft,et,M,p,!0),S++),B=Q,G=et,Z=ft}}let P=Math.min(r-S,Math.ceil(r*x.weight/Math.max(1,v))),A=Math.max(.035,b*(T?.0014+.0014*x.wind:.011+x.wind*.009)),R=(T?.45:.18)+x.wind*(T?1.7:.64),N=u*(T?.1+x.wind*.08:.56+x.wind*.36);n.radius=A*(2+R);for(let D=0;D<P;D++){let X=Il(D+cs+1),F=ao(Il(D+1)+N*(.83+.34*X)),V=(1-F)*L,B=x.dx,G=x.dy,Z,k,Q=Il(D+2*cs+1),et=Il(D+3*cs+1),ft=(F-.5)*R*L;if(_){let st=w+(2*ao(Q-w/(2*E))-1)*E-x.x,pt=C+(2*ao(et-C/(2*E))-1)*E-x.y,H=Math.hypot(st,pt),tt=ft/(H+L*.12);if(H<.06*E)continue;let it=Math.sin(tt),rt=Math.cos(tt);Z=x.x+st*rt-pt*it,k=x.y+st*it+pt*rt,B=(x.y-k)/H,G=(Z-x.x)/H}else{let st=T?Math.sin(D+u*2.9)*A*3.7:0;Z=w+(2*ao(Q+(ft*B+st*G-w)/(2*E))-1)*E,k=C+(2*ao(et+(ft*G-st*B-C)/(2*E))-1)*E}if(Math.abs(Z)>o||Math.abs(k)>a||(n.center.set(Z,V,k),d&&!t.intersectsSphere(n)))continue;let j=m?lo(.5+((Z-h.x)*m[8]+(k-h.y)*m[10])/f,0,1):.5,J=A*(.44+.58*j+.54*X),$=Z-J*R*B,ot=k-J*R*G;Math.abs($)>o||Math.abs(ot)>a||!Pd(x,Z,k,$,ot)||(g(Z,V,k,$,V+J,ot,M,.25+.34*j+.4*X,!1),S++)}}return S}return{configure:l,paint:c,get fields(){return i}}}var co={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function Dy(){let n=new hi(Ys(),128,128,Ni);n.wrapS=n.wrapT=Ai,n.minFilter=wn,n.magFilter=Fe,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new Qi,e=new Gn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=El+1;function s(m){let p=new zn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new Pt},extent:{value:new Pt},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new Ft},flash:{value:0}},u=new Ue({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),h=new Ce(t,u);h.frustumCulled=!1,h.renderOrder=2;let f=new Ft,d=new Ft;function g(m,p,v){c.extent.value.set(m.width*.5,m.height*.5);let S=v<=640?1:v<=2400?2:3,x=0;for(let[M,T]of p.entries()){c.cuts.value.set([T.x,T.y,T.radius*T.radius],3*M);let _=co[T.weather];if(!_)continue;let[b,E,w,C]=_,L=C===4?1:S,P=1-(1-E)**(1/L);f.set(b);for(let A=0;A<L;A++){let R=.18+T.wind;r.setXYZW(x,T.x,T.y,T.radius,+!!T.global),o.setXYZW(x,T.dx*R,T.dy*R,T.first,T.last),a.setXYZW(x,f.r,f.g,f.b,P),l.setXYZW(x,w*(A+.23)/L,C,A,+!!T.global),x++}}t.instanceCount=x;for(let M of[r,o,a,l])M.needsUpdate=!0}function y(m,p,v,S){S?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,v),c.focus.value.set(p.x,p.y),c.flash.value=Bi(m),c.light.value.set(16777215).lerp(d.set(S?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(S?.night??0))}return{mesh:h,configure:g,paint:y,dispose(){u.dispose(),t.dispose(),n.dispose()}}}function Lh(n){let t=Ih(),e,i,s="",r=0,o=0,a=!1,l=new Ft(9816550),c=new Ft(16120319),u=new Ft(14085119);function h(){let m=new he;for(let p of["position","color"])m.setAttribute(p,new Ne(new Float32Array(cs*6),3).setUsage(Rn));e=new Kn(m,new Vn({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=Dy(),n.add(e,i.mesh)}function f(m,p=cs){let v=p+"|"+JSON.stringify(m);v!==s&&(s=v,t.configure(m,p),a=t.fields.some(S=>co[S.weather]),a&&(e||h(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(m,p,v,S,x,M,T,_,b){let{position:E,color:w}=e.geometry.attributes,C=2*r++;E.setXYZ(C,m,p,v),E.setXYZ(C+1,S,x,M);let L=b?u:T.includes("snow")||T==="blizzard"?c:l,P=b?_*1.8:_*(1-o*.53)*(L===c?1.32:1),A=L===l?P*.28:P;w.setXYZ(C,L.r*P,L.g*P,L.b*P),w.setXYZ(C+1,L.r*A,L.g*A,L.b*A)}function g(m,p,v,S,x){if(!a)return;o=x?.night??0,r=0,i.paint(m,p,v,x),t.paint(m,p,v,S,d,x);let M=e.geometry;if(e.visible=r>0,M.setDrawRange(0,r*2),r)for(let T of[M.attributes.position,M.attributes.color])T.clearUpdateRanges(),T.addUpdateRange(0,r*6),T.needsUpdate=!0}function y(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:f,paint:g,get count(){return r},active:()=>a,dispose:y}}function Dh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,u=e-s,h=c*c*(3-2*c),f=u*u*(3-2*u);return((n[a+r]*(1-h)+n[a+o]*h)*(1-f)+(n[l+r]*(1-h)+n[l+o]*h)*f)/255-.5}function Id(){let n=Ih(),t=new se,e=Ys(),i=new z,s=new z,r=new z,o=Array.from({length:5},()=>[]),a,l,c,u,h,f,d=0,g,y,m,p;function v(w,C,L,P,A,R){(w!==a||l!==R)&&(l=R,a=w,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=C,u=Math.max(1,L),f=A,h=f.motion===!1?0:P,p=Bi(h)}function S(w,C){let L=n.fields;for(let P=L.length-1;P>=0;P--){let A=L[P];if(A.global||(w-A.x)**2+(C-A.y)**2<=A.radius**2)return A}}function x(w,C,L,P,A){if(!(!n.fields.length||A===2))return i.set(2*(w+.5)/L-1,1-2*(C+.5)/P,A).applyMatrix4(t),S(i.x,i.z)}function M(w){if(w.global)return 1;let C=((i.x-w.x)**2+(i.z-w.y)**2)/(w.radius*w.radius);return 1-mi.smoothstep(C,.47,1)}function T(w,C,L,P,A,R){if(!n.fields.length)return;t.copy(A).invert();let N=A.elements;for(let D=0,X=Math.min(2600,Math.floor(L*P/300));D<X;D++){let F=D*6,V=Math.floor((R[F]*256+R[F+1])*L/65536),B=Math.floor((R[F+2]*256+R[F+3])*P/65536),G=x(V,B,L,P,C[B*L+V]);if(!G||G.wind<.2||R[F+4]>255*G.wind)continue;let Z=-G.dy,k=G.dx;G.weather==="typhoon"&&(Z=i.x-G.x,k=i.z-G.y);let Q=(Z*N[0]+k*N[8])*L,et=-(Z*N[1]+k*N[9])*P,ft=Math.hypot(Q,et)||1,j=Math.max(0,Math.sin(D*1.53+h*(.7+G.wind*2))),J=(69+52*(G.weather==="sea-tide"))*M(G)*j*G.wind*(1-f.night*.68);if(!(J<2))for(let $=0;$<2+G.wind*R[F+5]/34;$++){let ot=V+Math.round($*Q/ft),st=B+Math.round($*et/ft);if(ot<0||ot>=L||st<0||st>=P||C[st*L+ot]===2)break;let pt=(st*L+ot)*4;w[pt]+=J*.7,w[pt+1]+=J*.91,w[pt+2]+=J}}}function _(w,C,L){let P=Math.min(144,Math.ceil(C/9)),A=Math.min(88,Math.ceil(L/9));g||(g=document.createElement("canvas"),y=g.getContext("2d")),(!m||g.width!==P||g.height!==A)&&(g.width=P,g.height=A,m=y.createImageData(P,A));let R=m.data;R.fill(0);for(let N=0;N<A;N++)for(let D=0;D<P;D++){let X=Math.floor((D+.5)*C/P),F=Math.floor((N+.5)*L/A),V=x(X,F,C,L,w[F*C+X]);if(!V||!co[V.weather])continue;let[B,G,Z,k]=co[V.weather],Q=(i.x-V.x)/u,et=(i.z-V.y)/u,ft=(Q*V.dx+et*V.dy)*8-h*(.18+V.wind*.7),j=(Q*V.dy-et*V.dx)*5,J=Dh(e,ft,j),$=1+.54*J+.31*Dh(e,ft*3.3,j*2.4+J)+.15*Dh(e,j*6,ft*7)+(k===3?.18*Math.sin(Math.atan2(et,Q)*4-Math.hypot(Q,et)*44-h*2):0),ot=Math.max(.18,1-i.y/(Z*u+1)),st=k===2?p:0,pt=1-.64*f.night+.45*st,H=(N*P+D)*4;R[H]=(B>>16)*pt,R[H+1]=(B>>8&255)*(pt-.1*f.dusk),R[H+2]=(B&255)*(pt+.13*f.night-.19*f.dusk),R[H+3]=255*M(V)*Math.min(.86,(G*$+st*.2)*Math.min(1,ot))}y.putImageData(m,0,0)}function b(w,C,L,P,A){d=0;for(let R of o)R.length=0;n.fields.length&&(t.copy(P).invert(),_(w,C,L),n.paint(h,c,u,A,(R,N,D,X,F,V,B,G,Z)=>{if(s.set(R,N,D).applyMatrix4(P),r.set(X,F,V).applyMatrix4(P),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let k=(1+s.x)*C/2,Q=(1-s.y)*L/2;if(k<0||k>=C||Q<0||Q>=L||s.z>w[Math.floor(Q)*C+Math.floor(k)]+1e-6)return;let et=Z?4:(gi(B).snow?2:0)+(G>.58?1:0);o[et].push(k,Q,(1+r.x)*C/2,(1-r.y)*L/2),d++},f))}function E(w,C,L){if(n.fields.length){w.save(),w.drawImage(g,0,0,C,L),w.lineCap="round";for(let P=0;P<o.length;P++){let A=o[P];if(A.length){w.beginPath();for(let R=0;R<A.length;R+=4)w.moveTo(A[R],A[R+1]),w.lineTo(A[R+2],A[R+3]);P===4&&(w.strokeStyle="#8cbffa",w.lineWidth=7,w.globalAlpha=.34*p,w.stroke()),w.strokeStyle=P<2?"#c1dbf2":"#f4faff",w.lineWidth=[.8,1,1.4,2,1.8][P],w.globalAlpha=P===4?p:[.24,.48,.54,.84][P]*(1-.37*f.night),w.stroke()}}w.restore()}}return{set:v,waves:T,prepare:b,draw:E,at:S,sample:x,get count(){return d},get flash(){return p}}}var Ny=n=>Math.min(1,Math.max(0,n)),Uy=[4185343,12255231,3179007,8385279],Fy=[16744992,16768116,16732180,16757281],Ld=(n,t)=>t||n==="ray"||n==="computer",Ll=n=>1-Math.exp(-Math.max(0,n+.009)*17);function Dd(n,t,e,i,s,r){if(t<0||t>.96||s<1)return;let o=e?Uy:Fy;for(let a=0;a<s;a++){let l=a+n*31,c=(a/3|0)+n*17,u=.5+.5*Math.sin(l*4.33+1),h=.5+.5*Math.cos(l*3.11+1),f=a%3===0,d=a%6===1,g=d?.84+.116*h:f?.26+.14*u:.37+.25*h,y=t/g;if(y>=1)continue;let m=c*2.399963+.27*Math.sin(c*8.25)+(f?0:.41*(h-.5)),p=i?.94*Math.sin(l*8.17+.27):Math.min(.985,.23+.64*Math.sin(c*8.17+.27)+(f?0:(u-.5)*.29)),v=Math.sqrt(1-p*p),S=Math.cos(m)*v,x=Math.sin(m)*v,T=(f?6.3+9.3*u:d?8.4+10*h:4.1+9.9*u)*(d?.4*(1-Math.exp(-t*10))+.6*y:.63*(1-Math.exp(-t*13))+.37*y),_=T*(1-(d?.085+.33*Math.exp(-t*13):(f?.94:.42)*(1-y*y)*(1-.78*y))),b=(f?.85+.42*h:d?.27:.24+.22*u)*(1-.68*y),E=(d?.93:f?1.34:1.08)*(1-y*y)*(1-.45*y);r(S*_,p*_,x*_,S*T,p*T,x*T,b,o[a%4],E)}}function Nd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,u=Math.hypot(l,c);if(u<.4||a<.004)return;let h=-c/u,f=l/u;function d(g,y,m){let p=l*.16,v=c*.16,S=h*g,x=f*g;n.globalAlpha=Ny(y),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+S,e+v+x),n.lineTo(i,s),n.lineTo(t+p-S,e+v-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var Fd=n=>Math.max(0,Math.min(1,n)),ki=n=>(n=Fd(n),n*n*(3-2*n)),Ud={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function Od(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function Bd(n,t,e,i,s){if(!n||t<=0||t>=Ud[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,u=a?2304825:o?9747666:10389875;for(let h=0;h<l;h++){let f=h*2.399963+e*.92,d=.5+.5*Math.sin(f*6.2),g=.5+.5*Math.cos(f*2.86),y=.025+h%3*.076+d*.06,m=t-y;if(m<=0)continue;let p=Ud[n]*(h%3===1?.75:.87+.13*g)-y,v=ki(m/.24)*(1-ki((m/p-.28)/.72));if(v<.004)continue;let S=1-Math.exp(-m*1.56),x=f+m*(h%2?-.56:.66),M=.32+S*(.98+1.56*d)+m*.54,T=M*Math.cos(x),_=M*Math.sin(x);if(r){s(T,.4+m*(4+3*g),_,.32+.37*d,8642047,.58*v,f);continue}let b=h%3!==1,E=a?1.8+S*(b?3+3*g:1.5)+m*(b?1.6:.92):o?1.1+S*(2+g*3)-m*.66:.9+m*(1.25+g),w=m*(a?2.92:1.9)*(.77+.41*g),C=(.64+S*(1.15+1.39*d)+m*.64)*(a?1.19:1),L=h%4===2,P=L?c:a&&h%4===3?5464177:u,A=(L?.32:a?.68:.43)*v;s(T+w,E+Math.sin(x)*S*.63,_+w*.27,C,P,A,f+m*.31)}}var ho=new Map;function Oy(n){let t=document.createElement("canvas"),e=64;t.width=t.height=e;let i=t.getContext("2d"),s=i.createImageData(e,e),r=s.data,o=(c,u)=>{let h=Math.imul(c+71,374761393)+Math.imul(u+13,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},a=(c,u,h)=>c+(u-c)*h,l=(c,u)=>{let h=Math.floor(c),f=Math.floor(u),d=ki(c-h),g=ki(u-f);return a(a(o(h,f),o(h+1,f),d),a(o(h,f+1),o(h+1,f+1),d),g)};for(let c=0;c<e;c++)for(let u=0;u<e;u++){let h=(u+.5)/e*2-1,f=(c+.5)/e*2-1,d=Math.hypot(h,f),g=.54*l(h*3,f*3)+.28*l(h*6,f*6)+.18*l(h*13,f*13),y=(1-ki((d-.15+.78*(g-.5))/.7))*(1-ki((d-.85)/.15)),m=.7+.54*g,p=47*ki((.12-f)*1.44)*ki(d*2.1)*g*1.8,v=(c*e+u)*4;r[v]=(n>>16)*m+p,r[v+1]=(n>>8&255)*m+p,r[v+2]=(n&255)*m+p,r[v+3]=255*y*(.57+g*.52)}return i.putImageData(s,0,0),t}function Nh(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=ho.get(s);a||(ho.size>=16&&ho.delete(ho.keys().next().value),ho.set(s,a=Oy(s))),n.save(),n.globalAlpha=Fd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var kd=new z,me=new z,Dl=new z,Nl=new z,Uh=new z,zd=new z,By=new z(0,1,0),ky=new z(1,0,0),Fh=new Ft,Ul=n=>Math.max(0,Math.min(1,n));function Vd(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let u=1152,h=48;function f(y){y.applyMatrix4(e.matrixWorldInverse);let m=e.isPerspectiveCamera?-y.z:1;return m<=0||(y.applyMatrix4(e.projectionMatrix),Math.abs(y.z)>1)?0:(y.x=i*(1+y.x)*.5,y.y=s*(1-y.y)*.5,s*.5*e.projectionMatrix.elements[5]/m)}function d(y,m,p,v,S,x,M){n.beginPath(),n.moveTo(y,m),n.lineTo(p,v),n.strokeStyle=x,n.lineWidth=S,n.globalAlpha=Ul(M),n.stroke()}function g(y,m,p,v,S,x,M){let T=p-y,_=v-m,b=Math.hypot(T,_);if(b<.25)return;let E=-_*S/b,w=T*S/b,C=n.createLinearGradient(y-E,m-w,y+E,m+w);for(let L of[-.5,.5])C.addColorStop(.5+L,x+"00"),C.addColorStop(.5+L*.6,x+"0b"),C.addColorStop(.5+L*.39,x+"19"),C.addColorStop(.5+L*.29,"#ff380955"),C.addColorStop(.5+L*.18,"#ff4c0d89"),C.addColorStop(.5+L*.128,"#ff9c30ac"),C.addColorStop(.5+L*.095,"#ffc73fcc"),C.addColorStop(.5+L*.066,"#ffda7de0"),C.addColorStop(.5+L*.042,"#fffffc");n.lineCap="butt",d(y,m,p,v,S*2,C,M),d(y,m,p,v,Math.max(.7,S*.104),"#fffde8",M*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let y=0;y<c&&u;y++){let m=l.getY(y),p=l.getZ(y),v=l.getX(y);if(c>1152&&y%Math.ceil(c/960)&&m!==1&&m!==7)continue;Dl.fromBufferAttribute(r,y);let S=f(kd.copy(Dl));if(!S)continue;let x=Math.min(Math.max(i,s),v*S);if(x<.25)continue;let{x:M,y:T}=kd,_=m===0||m>=5&&m<=8;if(!_&&(M<-x||M>i+x||T<-x||T>s+x))continue;u--;let b="#"+Fh.fromBufferAttribute(a,y).getHexString();if(n.globalCompositeOperation=m===4?"source-over":"lighter",m===10){let E=n.createRadialGradient(M,T,0,M,T,x);E.addColorStop(0,"#fff1b8"),E.addColorStop(.16,b+"bb"),E.addColorStop(.35,b+"32"),E.addColorStop(1,b+"00"),n.globalAlpha=Ul(p),n.fillStyle=E,n.fillRect(M-x,T-x,2*x,2*x);continue}if(_){me.fromBufferAttribute(o,y).add(Dl);let E=f(me);if(!E)continue;if(m===7){let w=(x+Math.min(Math.max(i,s),v*E))*.5;h>0&&n.createLinearGradient?(h--,g(M,T,me.x,me.y,w,b,p)):(d(M,T,me.x,me.y,Math.max(1,w*.56),b,p*.36),d(M,T,me.x,me.y,Math.max(.9,w*.26),"#ffb93c",p*.54),d(M,T,me.x,me.y,Math.max(.7,w*.11),"#fffffc",p));continue}if(m===8){d(M,T,me.x,me.y,Math.max(1,x*.93),b,p*.21),d(M,T,me.x,me.y,Math.max(.8,x*.39),b,p*.58),d(M,T,me.x,me.y,Math.max(.6,x*.14),"#e7ffff",p);continue}if(m===6){d(M,T,me.x,me.y,Math.max(1,x*1.45),b,p*.21),d(M,T,me.x,me.y,Math.max(.65,x*.42),b,p*.54);continue}if(m===5&&n.fill){Nd(n,M,T,me.x,me.y,x,b,p);continue}d(M,T,me.x,me.y,Math.max(1,x*1.5),b,p*.14),d(M,T,me.x,me.y,Math.max(.75,x*.58),b,p*.55),d(M,T,me.x,me.y,Math.max(.54,x*.18),"#fffcf5",p*.87)}else if(m===3){Nl.fromBufferAttribute(o,y).normalize(),Uh.crossVectors(Nl,Math.abs(Nl.y)>.98?ky:By).normalize(),zd.crossVectors(Nl,Uh),n.beginPath();let E=!0;for(let w=0;w<=32;w++){let C=w*Math.PI/16;if(me.copy(Dl).addScaledVector(Uh,.91*v*Math.cos(C)).addScaledVector(zd,.91*v*Math.sin(C)),!f(me)){E=!0;continue}E?n.moveTo(me.x,me.y):n.lineTo(me.x,me.y),E=!1}n.globalAlpha=Ul(p*.72),n.strokeStyle=b,n.lineWidth=Math.max(.65,x*.028),n.stroke()}else if(m===2&&n.drawImage&&l.getW(y)!==0)Nh(n,M,T,x,Fh.getHex(),p,l.getW(y));else if(m===4&&n.drawImage)Nh(n,M,T,x,Fh.getHex(),p,l.getW(y));else{let E=m===4,w=m===1,C=n.createRadialGradient(M,T,0,M,T,x);C.addColorStop(0,E?b:"#fffef2"),C.addColorStop(w?.14:.34,b+(E?"9a":w?"c0":"cb")),C.addColorStop(.64,b+(E?"43":"15")),C.addColorStop(1,b+"00"),n.globalAlpha=Ul(p),n.fillStyle=C,n.fillRect(M-x,T-x,2*x,2*x),w&&x>3&&(d(M-x*.73,T,M+x*.73,T,.7,b,p*.28),d(M-x*.22,T,M+x*.22,T,.8,"#ffffff",p*.69))}}n.restore()}function Fl(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new xl({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return Hy(document.createElement("canvas"))}function Hd(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function zy(n,t,e,i){function s(r,o,a,l,c,u,h){if(u<=c)return;let f=(o.x-r.x)/(o.y-r.y),d=(o.z-r.z)/(o.y-r.y),g=(l.x-a.x)/(l.y-a.y),y=(l.z-a.z)/(l.y-a.y);for(let m=c;m<u;m++){let p=m+.5-r.y,v=m+.5-a.y,S=r.x+p*f,x=a.x+v*g,M=r.z+p*d,T=a.z+v*y;if(x<S){let C=S,L=M;S=x,x=C,M=T,T=L}let _=Math.max(0,Math.ceil(S-.5)),b=Math.min(n,Math.ceil(x-.5));if(_>=b)continue;let E=(T-M)/(x-S),w=M+(_+.5-S)*E;for(let C=m*n+_,L=m*n+b;C<L;C++,w+=E)w<i[C]&&w>=-1&&w<=1&&(i[C]=w,e[C]=h)}}return function(o,a,l,c){if(o.y>a.y){let d=o;o=a,a=d}if(a.y>l.y){let d=l;l=a,a=d}if(o.y>a.y){let d=o;o=a,a=d}let u=Math.max(0,Math.ceil(o.y-.5)),h=Math.ceil(a.y-.5),f=Math.min(t,Math.ceil(l.y-.5));u>=f||(h>u&&s(o,a,o,l,u,Math.min(h,f),c),h<f&&s(a,l,o,l,Math.max(h,u),f,c))}}var Vy=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Gd=new Ft,hs;function Oh(n){if(n<=0)return 0;if(n>=1)return 255;if(!hs){hs=new Uint8Array(16385);for(let e=0;e<hs.length;e++)hs[e]=Gd.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return hs[t]===hs[t+1]?hs[t]:Gd.setRGB(n,0,0).getHex()>>>16}function Bh(n,t){let e=Oh(n.r)<<16|Oh(n.g)<<8|Oh(n.b),i=Math.round(t*255);return Vy?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function Gy(n,t,e,i,s,r,o,a,l=0,c){let u=Math.min(2048,Math.floor(e*i/350)),h=Math.min(e*.34,i*.58);for(let f=0;f<u;f++){let d=f*5,g=s[d]*i/256+s[d+1]*i/65536|0,y=(s[d+2]+s[d+3]-255)/255,m=r+h*y|0;if(m+6<0||m>=e)continue;let p=c?.(m,g,e,i,t[g*e+Math.max(0,m)]),v=1-Math.abs(y),S=s[d+4]/255,M=(.72+.28*Math.cos(l*(1+3*(p?.wind??.13))+f*1.61))*o*(1-.9*(p?.cover??0))*v*v*(1-.79*g/i)*(.17+.83*S*S);for(let T=Math.max(0,m),_=Math.min(e,m+1+S*5);T<_;T++){let b=g*e+T;t[b]!==2&&(n[b*4]+=M*a.r,n[b*4+1]+=M*a.g,n[b*4+2]+=M*a.b)}}}function Hy(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new se,i=new se,s=new se,r=new z,o=new z,a=new z,l=new z,c=new Ft,u=new Ft,h=new Ft,f=new re,d=new z(-.46,.82,.34).normalize(),g=[],y=new fn,m=new qe,p=1,v,S,x,M,T,_,b,E,w,C,L=!1,P=[];function A(B){let G=P.length===B.length;P.length=B.length;for(let Z=0;Z<B.length;Z++){let k=B[Z],Q=P[Z]??={},et=k.instanceMatrix?.version,ft=k.instanceColor?.version,j=k.count,J=k.material.opacity;(Q.mesh!==k||Q.matrix!==et||Q.color!==ft||Q.count!==j||Q.opacity!==J||!Q.world?.equals(k.matrixWorld))&&(G=!1,Q.mesh=k,Q.matrix=et,Q.color=ft,Q.count=j,Q.opacity=J,(Q.world??=new se).copy(k.matrixWorld))}return G}function R(B){return!B||v*S>21e5?(L=!1,null):(C??={vp:new se,color:new Uint32Array(v*S),water:new Float32Array(v*S),terrain:new Float32Array(v*S)},C)}function N(B,G,Z,k,Q){E!==Q&&(L=!1),E=Q,w=E.motion===!1?0:k,b??=Id(),b.set(B,G,Z,w,E,n.dataset.quality),d.fromArray(E.solar),d.y=Math.max(.12,d.y),d.normalize()}function D(B,G){C=null,L=!1,v=n.width=Math.max(1,Math.floor(B*p)),S=n.height=Math.max(1,Math.floor(G*p)),x=t.createImageData(v,S),T=new Uint32Array(x.data.buffer),M=new Float32Array(v*S),_=zy(v,S,T,M)}function X(B,G){let Z=s.elements,k=v*.5,Q=S*.5;if(Z[3]===0&&Z[7]===0&&Z[11]===0&&Z[15]===1&&G)for(let et=0,ft=0;ft<G.length;et++,ft+=3){let j=G[ft],J=G[ft+1],$=G[ft+2],ot=g[et]??=new z;ot.x=(1+(Z[0]*j+Z[4]*J+Z[8]*$+Z[12]))*k,ot.y=(1-(Z[1]*j+Z[5]*J+Z[9]*$+Z[13]))*Q,ot.z=Z[2]*j+Z[6]*J+Z[10]*$+Z[14]}else{let et=G?G.length/3:B.count;for(let ft=0;ft<et;ft++){let j=g[ft]??=new z;G?j.fromArray(G,ft*3):j.fromBufferAttribute(B,ft),j.applyMatrix4(s),j.x=(1+j.x)*k,j.y=(1-j.y)*Q}}}function F(B,G){B.save();for(let Z of G){let k=Z.geometry,Q=k.attributes.position,et=k.attributes.color;s.multiplyMatrices(e,Z.matrixWorld),B.globalAlpha=Z.material.opacity;for(let ft=k.drawRange.start,j=Math.min(Q.count,ft+k.drawRange.count,ft+8e3);ft+1<j;ft+=2)o.fromBufferAttribute(Q,ft).applyMatrix4(s),a.fromBufferAttribute(Q,ft+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(B.strokeStyle=(et?h.fromBufferAttribute(et,ft):Z.material.color).getStyle(),B.beginPath(),B.moveTo((1+o.x)*v/2,(1-o.y)*S/2),B.lineTo((1+a.x)*v/2,(1-a.y)*S/2),B.stroke())}B.restore()}function V(B,G,Z=!1){if(!x)return;B.updateMatrixWorld(),G.updateMatrixWorld(),e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L&&!C.vp.equals(e)&&(L=!1),y.setFromProjectionMatrix(e);let k=[],Q=[],et=[],ft=[],j=[],J=R(Z),$=!!J&&Z==="incident";J&&J.incident!==$&&(L=!1,J.incident=$),B.traverseVisible(H=>{if(H.isLineSegments&&et.push(H),!H.isMesh)return;let tt=H.geometry;$&&H.parent?.userData.chartDamage?j.push(H):H.userData.surface?k.push(H):tt.isInstancedBufferGeometry&&tt.attributes.style&&tt.attributes.origin?ft.push(tt):H.material.isShaderMaterial||Q.push(H)});let ot=k.find(H=>H.userData.surface==="water")?.material.uniforms;function st(H){let tt=H.geometry,it=H.material,rt=tt.attributes.position,Mt=tt.attributes.color;if(!rt||!rt.count||!it.visible)return;let mt=H.userData.surface==="water",ut=tt.attributes.paintRole,ht=ut&&it.userData.appearance.value,Ot=E?.dusk??ht?.x??0,At=E?.night??ht?.y??0,q=new z,qt=tt.index?.array,Kt=tt.drawRange.start,Qt=Math.min(Kt+tt.drawRange.count,qt?.length??rt.count),xt=!rt.isInterleavedBufferAttribute&&rt.itemSize===3&&!rt.normalized&&!rt.isFloat16BufferAttribute?rt.array:null,Gt=!mt&&it.isMeshBasicMaterial&&!ut;tt.boundingSphere||tt.computeBoundingSphere();for(let Tt=0,Bt=H.isInstancedMesh?H.count:1;Tt<Bt;Tt++){if(H.isInstancedMesh){if(H.getMatrixAt(Tt,i),i.premultiply(H.matrixWorld),!y.intersectsSphere(m.copy(tt.boundingSphere).applyMatrix4(i)))continue}else i.copy(H.matrixWorld);!Gt&&!mt&&f.getNormalMatrix(i);let O=Gt?null:b?.at(i.elements[12],i.elements[14]);ut&&q.setFromMatrixPosition(i).sub(G.position).normalize(),s.multiplyMatrices(e,i),X(rt,xt),H.instanceColor?H.getColorAt(Tt,u):u.copy(it.color??ot.sea.value);for(let I=Kt;I+2<Qt;I+=3){let nt=qt?qt[I]:I,bt=qt?qt[I+1]:I+1,_t=qt?qt[I+2]:I+2,It=g[nt],Rt=g[bt],lt=g[_t];if(Math.max(It.z,Rt.z,lt.z)>1)continue;let yt=Math.min(It.y,Rt.y,lt.y),Nt=Math.max(It.y,Rt.y,lt.y);if(Nt<=.5||yt>=S||Math.ceil(yt-.5)===Math.ceil(Nt-.5))continue;let Y=Math.min(It.x,Rt.x,lt.x),wt=Math.max(It.x,Rt.x,lt.x);if(wt<=.5||Y>=v||Math.ceil(Y-.5)===Math.ceil(wt-.5))continue;if(h.copy(u),Gt){Mt&&it.vertexColors&&h.multiply(c.fromBufferAttribute(Mt,nt)),_(It,Rt,lt,Bh(h,it.opacity));continue}let gt=b&&H.userData.surface?b.at((rt.getX(nt)+rt.getX(bt)+rt.getX(_t))/3,(rt.getZ(nt)+rt.getZ(bt)+rt.getZ(_t))/3):O,Ut=b?gt?.cover??0:ht?.z??0,Dt=gt?.weather==="thunderstorm"?b.flash:0;if(mt){let W=rt.getY(nt)>0||rt.getY(bt)>0||rt.getY(_t)>0;if(h.multiplyScalar(ot.tint.value*(W?1.65:1)*(1-.32*Ut)),gt?.weather==="aurora"){let Lt=.5+.38*Math.sin((It.x+Rt.x+lt.x)/v*2.7+w*.12);h.g+=Lt*.044,h.b+=Lt*.032}Dt&&h.lerp(ot.haze.value,.34*Dt);let St=Math.min(1,Math.max(0,1-(It.y+Rt.y+lt.y)/(3*S)));h.lerp(ot.haze.value,(.17+.17*Ut)*St**3)}else{if(ut){let W=ut.getX(nt);W!==7&&h.fromBufferAttribute(Mt,nt),o.fromBufferAttribute(rt,nt),a.fromBufferAttribute(rt,bt),l.fromBufferAttribute(rt,_t),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(f),r.dot(q)>0&&r.negate();let St=.46+.31*r.y,Lt=Math.max(0,r.dot(d))*(1-.49*Ut),vt=.061*Math.pow(1+r.dot(q),3),Ct=1-At*.65+Dt*.42,Wt=Ot*(1-Ut*.63);W!==7?(h.r=(h.r*(St*.92+Lt*(1+.56*Wt))+vt)*Ct,h.g=(h.g*(St+Lt*(1-.32*Wt))+vt)*Ct,h.b=(h.b*(St*1.13+Lt*(1-.71*Wt))+vt)*Ct,W===6&&(h.r+=.094,h.g+=.049,h.b+=.04)):h.multiplyScalar(1-At*.37)}else Mt&&it.vertexColors&&h.multiply(c.fromBufferAttribute(Mt,nt));if(!ut&&!it.isMeshBasicMaterial)if(o.fromBufferAttribute(rt,nt),a.fromBufferAttribute(rt,bt),l.fromBufferAttribute(rt,_t),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(f),E){let W=(.21+.4*Math.max(0,r.y))*(1-.8*At)*(1-.23*Ut)+Dt*.48,St=.56*E.palette[4]*Math.max(0,r.dot(d))*(1-.69*Ut);h.r*=W*(.92-.19*At)+St*(1+.42*Ot),h.g*=W+St*(1-.32*Ot),h.b*=W*(1.13+.38*At)+St*(1-.66*Ot)}else h.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}_(It,Rt,lt,Bh(h,mt?ot.alpha.value:it.opacity))}}}function pt(H){if(!ot?.windField||ot.alpha.value<=0)return;let tt=r.copy(ot.solar.value).transformDirection(G.matrixWorldInverse),it=E?.weather==="full-moon",rt=v*(it?Ch(E.solar,G):.5+Math.max(-.47,Math.min(.47,.285*tt.x/Math.max(.46,-tt.z)))),Mt=it?225:186*(1-.58*(E?.night??0))*(.21+.79*mi.smoothstep(-tt.z,-.36,.65)),mt=ot.windField.value.image.data;b?.waves(x.data,H,v,S,e,mt),Gy(x.data,H,v,S,mt,rt,Mt,ot.lightTint.value,w,b?.sample)}if(J&&Z==="replay"&&!A(Q)&&(L=!1),J&&L)T.set(J.color),$&&M.set(J.hulls),pt(J.water),b?.prepare(J.terrain,v,S,e,G);else{if(ot){let H=ot.high.value,tt=ot.haze.value;for(let it=0;it<64;it++)T.fill(Bh(h.copy(H).lerp(tt,Math.min(1,it/28)),1),Math.floor(it*S/64)*v,Math.floor((it+1)*S/64)*v)}else T.fill(0);M.fill(2);for(let H of k)H.userData.surface==="water"&&st(H);J?J.water.set(M):pt(M);for(let H of k)H.userData.surface!=="water"&&st(H);J&&J.terrain.set(M),b?.prepare(M,v,S,e,G),M.fill(2);for(let H of Q)st(H);if(J){for(let H=0;H<M.length;H++)(M[H]!==2||J.terrain[H]!==J.water[H])&&(J.water[H]=2);$&&(J.hulls??=new Float32Array(M.length)).set(M),J.vp.copy(e),J.color.set(T),L=!0,pt(J.water)}}for(let H of j)st(H);if(t.putImageData(x,0,0),b?.draw(t,v,S),J&&Z==="replay"&&et.length){if(!J.lines){let it=document.createElement("canvas");it.width=v,it.height=S,J.lines={vp:new se,layer:it,ctx:it.getContext("2d")}}let H=J.lines,tt="";for(let it of et){let rt=it.geometry.drawRange;tt+=it.id+":"+it.material.opacity+":"+rt.start+":"+rt.count+"/"}(H.id!==tt||!H.vp.equals(e))&&(H.ctx.clearRect(0,0,v,S),F(H.ctx,et),H.vp.copy(e),H.id=tt),t.drawImage(H.layer,0,0)}else F(t,et);for(let H of ft)Vd(t,H,G,v,S)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(B){p=Math.min(B,1)},getPixelRatio(){return p},setSize:D,setClimate:N,get weatherCount(){return b?.count??0},render:V,forceContextLoss(){},resetReplay(){P.length=0,C=b=E=null,L=!1},dispose(){P.length=0,n.width=n.height=0,x=T=M=_=b=E=C=null,g.length=0}}}var ti=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function Wd(n){return Object.hasOwn(ti,n)?ti[n]:ti.standard}function Xd(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function qd(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:u,up:h,down:f}=t,d=u*o,g=[],y=[],m=[];for(let x of n){let M=x.z*r,T=x.x-e.x,_=x.y-e.y,b=(T*c-_*l)*d,E=((T*l+_*c)*f-M*h)*d,w=Math.max(1,x.form?.length??1)*x.size*d,C=w*3+3;if(Math.abs(b)>i/2+C||Math.abs(E)>s/2+C)continue;let L=(x.selected?1e6:0)+w/(1+Math.abs(b)/i+Math.abs(E)/s),P={...x,px:b,py:E,worldY:M,lod:"far",extent:w,far:!0,rank:L};if(x.wreck){m.push(P);continue}g.push(P),x.form&&!x.symbol?.shadow&&(x.selected||w*2.8>=a.midPx)&&y.push(P)}y.sort((x,M)=>M.rank-x.rank);let p=0,v=0;for(let x of y){if(p>=a.detail&&v>=a.medium)break;let M=x.form.kind==="city";if(p<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!M||a.shadow===2))x.lod="near",p++;else if(v<a.medium&&(!M||a.shadow>0))x.lod="medium",v++;else continue;x.far=!1}let S=0;if(m.length){let x=new Set;m.sort((M,T)=>T.rank-M.rank);for(let M of m){let T=Math.floor(M.px/10)+":"+Math.floor(M.py/10);!M.selected&&(S>=a.wrecks||x.has(T))||(x.add(T),g.push(M),S++)}}return{visible:g,detailed:p,medium:v,wrecks:S,culled:n.length-g.length}}function Yd(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,u)=>l[Math.round(u*(i-1)/(r||1))])})}function Zd(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let u=n.keys().next().value;for(let h of n.get(u))h.dispose();n.delete(u)}return c}return{get:s,clear:i,get hits(){return e}}}var Ol=El+1;function Jd(n){let t=new Float32Array(4*Ol),e=new Float32Array(4*Ol);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=Pl(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=gi(o.weather),u=o.bearing*Math.PI/180,h=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,h],a*4),e.set([l,c,Math.sin(u),-Math.cos(u)],a*4)})}}var kh=`
uniform int zoneCount;
uniform vec4 zoneArea[${Ol}],zoneSea[${Ol}];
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
}`;var Wy=0;function Kd(n,t,e,i,s){let r=t.uniforms,o=Jd(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new Pt},r.night={value:0};let a=new hi(Ys(),128,128,Ni);a.wrapS=a.wrapT=Ai,a.minFilter=wn,a.magFilter=Fe,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let Z of["high","haze","lightTint","sea"])r[Z]={value:new Ft};r.solar={value:new z},r.cover={value:0},r.range={value:1},r.focus={value:new z};let l=new Ce(new Gn(2,2),new Ue({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new pr;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let u=document.createElement("div");u.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(u);let h=u.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),f=document.createElement("canvas");f.width=f.height=96;let d=f.getContext("2d"),g=d.createImageData(96,96);for(let Z=0;Z<g.data.length;Z+=4){let k=(Math.sin(Z*91.13)*43133.46%1+1)*127;g.data.set([k,k,k,255],Z)}d.putImageData(g,0,0);let y=document.createElement("div");y.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+f.toDataURL()+")",c.append(y),s.append(c);let m=y.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),v=!0,S=new Ft(6648966),x=s.querySelector("canvas"),M="ama-rx-"+ ++Wy,T="http://www.w3.org/2000/svg",_=document.createElementNS(T,"svg");_.setAttribute("width","0"),_.setAttribute("height","0"),_.style.cssText="position:absolute;pointer-events:none",_.setAttribute("aria-hidden","true"),s.append(_);function b(Z,k,Q){let et=document.createElementNS(T,k);for(let[ft,j]of Object.entries(Q))et.setAttribute(ft,j);return Z.append(et),et}let E=b(_,"filter",{id:M,x:0,y:0,width:1,height:1}),w=b(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),C=b(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});b(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),b(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let L=b(E,"feOffset",{in:"signal",result:"lag"});b(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),b(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),b(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let P=0,A=0,R=0,N="";function D(){if(!x||!v||!R||N==="low"||document.hidden){P=0;return}let Z=++A;C.setAttribute("y",18+Z*31%62+"%"),w.setAttribute("dx",R*(N==="high"?7:4)*(Z%2?1:-1)),L.setAttribute("dx",R*(N==="high"?1.8:1)),x.style.filter="url(#"+M+")",P=setTimeout(()=>{x.style.filter="",P=setTimeout(D,3800+Z*1571%4200)},N==="high"?112:78)}function X(Z,k,Q){let et=Math.min(1,Math.max(0,Number(Z)||0)),ft=!!(et&&k&&!document.hidden);if(!(N===Q&&R===et&&v===ft&&(!ft||N==="low"||P))){if(N=Q,R=et,c.hidden=!R,c.style.opacity=String(R),v!==ft){v=ft;for(let j of[m,p,h])ft?j.play():(j.pause(),j.currentTime=0)}m.playbackRate=N==="low"?.35:N==="high"?1.2:.85,ft&&N!=="low"?P||(P=setTimeout(D,2600)):P&&(clearTimeout(P),P=0,x&&(x.style.filter=""))}}let F=new Ft(12168663),V=new Ft(6837355);function B(Z,k,Q,et=!0,ft=!0,j="standard"){X(et,ft,j),o(Z);let J=Cd(Z,k),{palette:$,cover:ot,fog:st,storm:pt,snow:H,night:tt,dusk:it,wind:rt,bearing:Mt}=J,mt=Mt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((ut,ht)=>r[ut].value.set($[ht])),S.set(8556701).multiplyScalar(1-.89*tt-.26*it),r.haze.value.lerp(S,ot*.86),r.high.value.lerp(S,ot*.55),r.solar.value.fromArray(J.solar),r.cover.value=ot,r.night.value=tt,r.skyFlow.value.set(Math.sin(mt),-Math.cos(mt)).multiplyScalar(.008+rt*.087),r.focus.value.set(k.x,0,k.y),r.range.value=Math.max(Q,1),n.fog.color.copy(r.haze.value),n.fog.density=(st?1.32:.25+ot*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(F,it),i.groundColor.set(6452611).lerp(V,it),J.key=e.intensity=$[4]*(1-ot*.78),J.fill=i.intensity=$[4]*(H?1.29:pt?.67:1.01),J.motion=ft,J}function G(Z,k){r.flash.value=Z.motion?Bi(k):0,r.stormLight.value=Z.flash=Z.weather==="thunderstorm"?r.flash.value:0,e.intensity=Z.key+.81*Z.flash,i.intensity=Z.fill+1.02*Z.flash,r.clock.value=k*.8}return{set:B,tick:G,dispose(){clearTimeout(P),_.remove(),x&&(x.style.filter=""),m.cancel(),p.cancel(),h.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function jd(n,t,e){let i=n[0]?.length??0,s=n.length*i,r=s<=65535?Uint16Array:Uint32Array;function o(c){let u=new Uint32Array(s),h=[],f=[],d=[];function g(y){if(!u[y]){let m=n[Math.floor(y/i)][y%i];h.push(m.x,c?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),c&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),f.push(e.r,e.g,e.b)),u[y]=h.length/3}d.push(u[y]-1)}return{vertex:g,finish:()=>({position:new Float32Array(h),colors:new Float32Array(f),indices:new r(d)})}}let a=o(!0),l=o(!1);for(let c=1;c<n.length;c++)for(let u=1;u<i;u++){let h=c*i+u,f=h-i-1,d=n[c-1][u-1].z<=0&&n[c][u].z<=0,g=d&&n[c-1][u].z<=0?l:a,y=d&&n[c][u-1].z<=0?l:a;g.vertex(f),g.vertex(h),g.vertex(f+1),y.vertex(f),y.vertex(h-1),y.vertex(h)}return[a.finish(),l.finish()]}var $d={type:"change"},Vh={type:"start"},tp={type:"end"},Bl=new Zi,Qd=new vn,Xy=Math.cos(70*mi.DEG2RAD),ze=new z,mn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6,kl=class extends zr{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Je,this._lastTargetPosition=new z,this._quat=new Je().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zs,this._sphericalDelta=new zs,this._scale=1,this._panOffset=new z,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new z,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yy.bind(this),this._onPointerDown=qy.bind(this),this._onPointerUp=Zy.bind(this),this._onContextMenu=ev.bind(this),this._onMouseWheel=jy.bind(this),this._onKeyDown=$y.bind(this),this._onTouchStart=Qy.bind(this),this._onTouchMove=tv.bind(this),this._onMouseDown=Jy.bind(this),this._onMouseMove=Ky.bind(this),this._interceptControlDown=nv.bind(this),this._interceptControlUp=iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($d),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ze.copy(e).sub(this.target),ze.applyQuaternion(this._quat),this._spherical.setFromVector3(ze),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ze.setFromSpherical(this._spherical),ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bl.origin.copy(this.object.position),Bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bl.direction))<Xy?this.object.lookAt(this.target):(Qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bl.intersectPlane(Qd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent($d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ze.setFromMatrixColumn(e,0),ze.multiplyScalar(-t),this._panOffset.add(ze)}_panUp(t,e){this.screenSpacePanning===!0?ze.setFromMatrixColumn(e,1):(ze.setFromMatrixColumn(e,0),ze.crossVectors(this.object.up,ze)),ze.multiplyScalar(t),this._panOffset.add(ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ze.copy(s).sub(this.target);let r=ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function qy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Yy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Zy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tp),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Jy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_e.DOLLY;break;case Ii.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}break;case Ii.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Vh)}function Ky(n){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function jy(n){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(n.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(tp))}function $y(n){this.enabled!==!1&&this._handleKeyDown(n)}function Qy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Li.ROTATE:if(this.enableRotate===!1){this.state=_e.NONE;break}this._handleTouchStartRotate(n),this.state=_e.TOUCH_ROTATE;break;case Li.PAN:if(this.enablePan===!1){this.state=_e.NONE;break}this._handleTouchStartPan(n),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_e.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Vh)}function tv(n){switch(this._trackPointer(n),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_e.NONE}}function ev(n){this.enabled!==!1&&n.preventDefault()}function nv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ep=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function np(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+ep(t)}function ip(n,t={}){let e=np(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function zl(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=np(n,t),a=r?.22:.09,l=2370362,c=4739172,u=7107715,h=10066845,f=13882052,d=8939605,g=12015424,y=13208387,m=4553360,p=16761992,v=[],S=[],x=new Ft;function M(A,R,N,D,X=1){v.push(...A,...R,...N),x.set(D),i?D===p&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*X);for(let F=0;F<3;F++)S.push(x.r,x.g,x.b)}function T(A,R,N,D,X,F){M(A,R,N,X,F),M(A,N,D,X,F)}function _(A,R,N,D,X){return[[A-N/2,X,R-D/2],[A-N/2,X,R+D/2],[A+N/2,X,R+D/2],[A+N/2,X,R-D/2]]}function b(A,R,N,D,X,F){T(..._(A,R,N,D,X),F)}function E(A,R,N){for(let D=2;D<R.length;D++)M(R[0],R[D-1],R[D],N);if(!s){for(let D=0;D<R.length;D++){let X=(D+1)%R.length;T(A[D],A[X],R[X],R[D],N,D%2?.44:.7)}if(i)for(let D=2;D<A.length;D++)M(A[0],A[D],A[D-1],N)}}function w(A,R,N,D,X,F,V=a,B=1){if(s&&V>=a)return b(A,R,N*B,D*B,a+.02+(V+X)*.025,F);E(_(A,R,N,D,V),_(A,R,N*B,D*B,V+X),F)}function C(A,R,N,D,X=a,F=i?10:6){let V=B=>Array.from({length:F},(G,Z)=>{let k=Z*2*Math.PI/F;return[A+Math.sin(k)*N,B,R+Math.cos(k)*N]});if(E(V(X),V(X+D),h),i){E(V(X+D),V(X+D+.045),g);let B=V(X+D+.045);for(let G=0;G<F;G++)M(B[G],B[(G+1)%F],[A,X+D+N*.46,R],f)}}function L(A,R,N,D,X,F){if(w(A,R,N,D,X,h),s)return;let[V,B,G,Z]=_(A,R,N*1.06,D*1.04,a+X),k=[A,a+X+N*.31,V[2]],Q=[A,a+X+N*.31,B[2]];T(V,B,Q,k,F,.67),T(k,Q,G,Z,F),M(V,k,Z,h),M(B,G,Q,h),i&&(w(A,R-D/2,N*.38,.025,X*.73,l),w(A+N/2,R,.025,D*.67,.06,p,a+X*.51))}if(r&&w(0,0,3.6,3.6,.135,h,0),w(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let A of[-1.68,1.68])for(let R of[-1.68,1.68])r?w(A,R,.22,.22,.15,u,.135):b(A,R,.17,.08,a+.01,y);if(n==="city")if(o==="town"){for(let A of[-.9,0,.9])for(let R of[-.69,.69])s&&R>0&&A===0||L(A,R,.61,.82,A===0?.53:.33,R<0==(A===0)?d:g);i&&w(.18,.89,.11,.15,.29,u,a+.58)}else if(o==="metro"){let A=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let R=0;R<9;R++){if(s&&R%2)continue;let N=(R%3-1)*.87,D=(Math.floor(R/3)-1)*.87,X=A[R];if(w(N,D,.64,.67,X,R%3?u:h),i){for(let F=.22;F<X-.08;F+=.28)w(N,D,.654,.684,.073,F>.62?m:l,a+F);w(N,D,.39,.4,.1,h,a+X)}}}else{for(let A of[-1,1])if(w(A*1,0,.28,2,.51,u),w(A*.63,-1,.74,.28,.51,u),!s)for(let R of[-1,1])w(A*1,R,.56,.56,.86,h,a,.85),i&&(w(A*1,R,.59,.59,.13,u,a+.86),w(A*1,R,.37,.37,.07,l,a+.99));if(w(0,1,1.9,.28,.51,u),w(0,0,.88,.85,1.15,h),i){w(0,-1,.64,.34,.12,h,a+.42),w(0,0,.98,.95,.14,u,a+1.15);for(let A of[-1,1])for(let R of[-.38,.38])w(A*.39,R,.19,.19,.15,h,a+1.29)}}else if(n==="port")if(b(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let A of[-.79,.79])L(A,.69,.72,1.01,.47,d),w(A,-.58,.32,1.3,.13,h);s||w(0,-.71,.55,1.54,.14,u),w(0,.35,.55,.62,1.07,h),i&&(w(0,.35,.57,.63,.13,p,a+.82),w(0,.35,.73,.78,.4,m,a+1.07,.19))}else if(o==="supply"){for(let A of[-.7,.7])w(A,-.72,.48,1.58,.13,u),s?w(A,.61,.83,.85,.7,f):(C(A,.64,.44,.71),w(A,-.66,.09,1.51,.12,y,a+.13),i&&w(A,-1.34,.25,.14,.26,y,a+.13));if(s)w(0,0,.41,.48,.91,h);else for(let A of[.29,.99])C(0,A,.21,.42)}else{for(let A of[-.83,.83])w(A,-.61,.55,1.37,.12,u),w(A,-.23,.22,.23,.99,y,a+.12),s||(w(A,-.51,.16,1.61,.13,y,a+1.11),i&&(w(A,.18,.33,.35,.22,l,a+1.12),w(A,-1.16,.03,.03,.49,l,a+.62),w(A,-1.16,.1,.12,.08,y,a+.56)));if(s)w(0,.69,2.2,.8,.4,h);else for(let A=0;A<3;A++)for(let R=0;R<2;R++){let N=(A-1)*.8,D=.43+R*.47;w(N,D,.71,.39,.29,[m,g,y][(A+R)%3]),i&&A!==R&&w(N,D,.71,.39,.28,[y,u,m][A],a+.29)}}else if(o==="airship"){if(s)w(0,.33,1.64,1.91,1.19,h);else{let A=i?10:4,R=(N,D=0)=>[[-.84-D,a,N],...Array.from({length:A+1},(X,F)=>{let V=F*Math.PI/A;return[-(.84+D)*Math.cos(V),a+.48+(.71+D)*Math.sin(V),N]}),[.84+D,a,N]];if(E(R(1.27),R(-.65),u),i){for(let N of[-.62,0,.62,1.22]){let D=R(N,.012),X=R(N+.042,.012);for(let F=0;F<=A+1;F++)T(D[F],X[F],X[F+1],D[F+1],h)}w(0,-.657,1.22,.04,.72,l),w(0,-.68,.037,.035,.72,h)}}w(0,-1.18,.32,.32,1.32,h,a,.32),w(0,-1.18,.34,.32,.12,y,a+1.32)}else{if(o==="anchorage"){b(0,-.52,1.72,1.95,a+.009,m);for(let A of[-.44,.44])if(w(A,-.31,.29,2.21,.105,h),i){w(A,.79,.49,.33,.13,d);for(let R of[-1.24,-.88,-.52])b(A,R,.19,.05,a+.114,f)}if(!s)for(let A of[-.58,0,.58])w(A,-1.45,.12,.12,.18,g)}else{let A=ep(t);for(let R=0;R<A;R++){let N=(R-(A-1)/2)*.56;if(w(N,0,.445,3.11,.04,i?l:h),i){for(let D=-3;D<=3;D++)b(N,D*.35,.042,.17,a+.05,f);for(let D of[-1.34,1.34])for(let X of[-.1,0,.1])b(N+X,D,.056,.21,a+.05,f)}}}if(w(-1.12,-.83,.27,.28,.67,h,a,.7),w(-1.12,-.83,.42,.41,.15,i?p:f,a+.67),i){w(-1.12,-.83,.46,.46,.06,u,a+.82);for(let A of[.05,.83])L(-1.1,A,.37,.64,.26,u)}}if(i){let A=0;for(let R of["repair","supply","control"])for(let N=0;N<Math.min(6,t[R]);N++,A++){let D=A%2?1.485:-1.485,X=1.32-Math.floor(A/2)*.33;R==="supply"?C(D,X,.124,.29,a,6):w(D,X,.245,.265,R==="repair"?.29:.56,R==="repair"?d:h,a,.83)}for(let R=0;R<Math.min(5,t.deck);R++){let N=n==="airport"?1.13:(R-2)*.44,D=n==="airport"?-1.16+R*.55:1.45;w(N,D,.056,.35,.04,f),w(N,D-.044,.335,.074,.03,h,a+.04),w(N,D+.127,.14,.043,.04,u,a+.04)}}let P=new he;return P.setAttribute("position",new $t(v,3)),P.setAttribute("color",new $t(S,3)),i&&P.computeVertexNormals(),P}function Gh(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function Hh(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function sp(n,t={}){if(["port","airport","city"].includes(n))return zl(n,t);let e=t?.plan??Gh(n,t)??Hh(n,t);if(e&&!n.startsWith("star")){let _=Ml(e);if(_)return t?.plan||_.deleteAttribute("paintRole"),_}let i=[],s=[],r=new Ft,o=new z,a=new Je,l=2237750,c=5462119,u=9736596,h=9139044,f=16760692,d=1646122;function g(_,b,E,w){i.push(..._,...b,...E),r.set(w),w===f&&r.multiplyScalar(3.5);for(let C=0;C<3;C++)s.push(r.r,r.g,r.b)}function y(_,b,E,w,C){g(_,b,E,C),g(_,E,w,C)}function m(_,b){let E=_[0].length;for(let w=1;w<_.length;w++)for(let C=0;C<E;C++){let L=(C+1)%E;y(_[w-1][C],_[w-1][L],_[w][L],_[w][C],typeof b=="function"?b(C,w):b)}for(let w of[_[0],_.at(-1)])for(let C=2;C<E;C++)g(w[0],w[C-1],w[C],typeof b=="function"?b(0,0):b)}function p(_,b,E,w,C,L,P=c,A=1){m([0,1].map(R=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,D])=>[_+N*w*.5*(R?A:1),b+R*C,E+D*L*.5*(R?A:1)])),P)}function v(_,b,E,w=l,C=4){o.set(...b).sub(new z(..._)).normalize(),a.setFromUnitVectors(new z(0,1,0),o),m([_,b].map(L=>Array.from({length:C},(P,A)=>{let R=(A+.5)*Math.PI*2/C;return new z(Math.cos(R)*E,0,Math.sin(R)*E).applyQuaternion(a).add(new z(...L)).toArray()})),w)}function S(_,b,E,w,C,L,P){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([A,R])=>Array.from({length:10},(N,D)=>{let X=D*Math.PI/5;return[_+w*R*Math.cos(X),b+C*R*Math.sin(X),E+A*L]})),P)}function x(_,b,E,w){p(_,b,E,.18*w,.13*w,1.4*w,c),p(_,b+.06,E-.14*w,1.4*w,.055*w,.28*w,u),p(_,b+.09*w,E+.55*w,.64*w,.06*w,.14*w,c)}function M(_,b,E,w,C,L,P=0){L===1&&b>.24&&p(_,.23,E,.38,b-.23,.16,l),p(_,b,E,.45*L,.095*L,.18*L,l),p(_,b+.086*L,E,.44*L,.187*L,.19*L,c,.79),p(_,b+.27*L,E,.33*L,.016*L,.14*L,u);for(let A=0;A<C;A++){let R=(A-(C-1)/2)*.085*L;v([_+(P?0:R),b+.176*L,E+(P?R*.47:0)],[_+(P?P*.48*L:R),b+.31*L,E+(P?R*.47:.405*L*w)],.028*L,d)}}if(n==="skyship"){S(0,.62,0,.74,.73,1.4,_=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][_]);for(let _ of[-1,1])g([0,.62,.83],[0,.62+_*1.04,1.36],[0,.62,1.29],c),g([0,.62,.83],[_*1.06,.62,1.36],[0,.62,1.29],u),S(_*.65,.18,.45,.134,.114,.35,c),v([_*.65,.18,.77],[_*.65,.18,.86],.18,l,6);for(let _ of[-.43,.43])for(let b of[-1,1])v([b*.17,-.2,_],[b*.49,.17,_],.023,u);for(let _ of[-.36,.36])for(let b=0;b<10;b++){let E=w=>[.745*Math.cos(w*Math.PI/5),.62+.736*Math.sin(w*Math.PI/5),_];v(E(b),E(b+1),.013,c)}p(0,-.29,0,.43,.28,1.32,c,.78),p(0,-.18,0,.45,.04,1.22,f);for(let[_,b]of[[t.fore,-1],[t.aft,1]])_?.forEach((E,w)=>M(0,-.42,b*(.26+w*.17),b,E,.48))}else if(["wing","rotor"].includes(n)){let _=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;S(0,0,0,.195,.19,1.36,c),S(0,.16,-.48,.123,.096,.38,l);for(let E of[-1,1])y([0,0,-.58],[_*E,.095,-.2],[_*E,.1,.07],[0,0,.13],u),y([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(S(E*.45,-.44,-.14,.083,.105,.83,c),v([E*.45,-.4,0],[E*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&S(0,-.19,0,.21,.14,1.28,l);let b=t.engines||1;for(let E=0;E<b;E++){let w=(E-(b-1)/2)*_*1.54/Math.max(b,2),C=w===0?-1.12:-.41;v([w,0,C-.24],[w,0,C+.22],.146,c,7),v([w,0,C-.26],[w,0,C-.23],.136,d,7)}if(n==="rotor"){v([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])v([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,d)}t.stores?.forEach((E,w)=>{let C=t.stores.length===1?0:(w%2?1:-1)*(.43+.26*Math.floor(w/2));v([C,0,-.1],[C,-.31,-.1],.035),S(C,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?u:l)})}else if(["armor","column","battery"].includes(n)){let _=t.type??"infantry";for(let b=0;b<(t.rank??3);b++){let E=[0,-.78,.78][b],w=[-.65,.23,.23][b];if(["infantry","mountain","assault","sof","cavalry"].includes(_))for(let C=-1;C<=1;C++)p(E+C*.198,0,w,.115,.32,.12,l,.7),p(E+C*.198,.33,w,.098,.1,.097,u);else{let C=_==="heavy";p(E,0,w,C?.79:.58,C?.4:.286,.96,c,.83);for(let L of[-1,1])p(E+L*.27,0,w,.14,.16,1,d);if(["ssm","sam"].includes(_))for(let L=-1;L<=1;L++)v([E+L*.17,.34,w+.31],[E+L*.17,1,w-.53],.078,u);else if(_==="signal")v([E,.26,w],[E,1.38,w],.025);else if(_==="medic"){p(E,.27,w,.49,.25,.72,u);for(let L of[0,1])p(E,.53,w,L?.37:.1,.02,L?.1:.37,12203311)}else["motor","transport"].includes(_)?p(E,.28,w+.11,.53,.31,.63,h,.79):(_==="spg"&&p(E,.28,w+.1,.52,.21,.56,l,.8),M(E,_==="spg"?.47:C?.4:.28,w,-1,1,C?1.26:1))}}if(t.rank!==0){for(let b=0;b<t.rear;b++)v([-.5+.49*b,.14,1.18],[-.5+.49*b,.61,.62],.105,c);for(let b=0;b<t.aid;b++)p(1.23,.01,-.75+b*.54,.35,.34,.43,h,.46);for(let b=0;b<t.front;b++)p(-.6+b*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&v([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let _=Number(n.slice(4));for(let b=0;b<2;b++){let E=w=>{let C=w*Math.PI/_+b*Math.PI/_,L=(w%2?.76:1.66)*(1-b*.21);return[L*Math.sin(C),.65+b*.45+L*.31*Math.sin(C+b*3),-L*Math.cos(C)]};for(let w=0;w<2*_;w++)v(E(w),E(w+1),.052,b?f:u)}for(let b=0;b<_;b++)p(1.94*Math.sin(b*6.28/_),.75+.43*Math.sin(b),1.94*Math.cos(b*6.28/_),.11,.21,.11,u,.12)}else{let _=n==="carrier"||t.runway>0,b=_?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(E.map(([P,A,R])=>[[-A*b,R,P],[A*b,R,P],[A*b*.86,-.055,P],[-A*b*.86,-.055,P]]),P=>P===0?h:l),_?p(0,.26,0,1.63,.058,2.75,h):p(0,.23,0,b*1.46,.108,1.21,c);let w=_?.63:0,C=n==="armored"?4:2;for(let P=0;P<C;P++)p(w,.334+P*.125,-.24,.33-P*.037,.13,.21,c,.82),p(w,.447+P*.125,-.24,.39-P*.04,.023,.22,u);let L=.35+C*.125;v([w,.32,.53],[w,.91,.53],.016,l),v([w,L+.27,-.24],[w,.9,.53],.007,d),v([w-.21,.83,.53],[w+.21,.83,.53],.012,l);for(let P of[-1,1])v([P*b*.65,.25,-.49],[w,L+.05,-.24],.009,c);p(w,L,-.24,.32,.033,.14,f),v([w,L,-.24],[w,L+.375,-.24],.021);for(let P=0;P<(t.bridge||1);P++)p(w,L+.093+P*.078,-.24,.34-P*.04,.015,.018,d);for(let P=0;P<(n==="armored"?2:1);P++){let A=.078+P*.219;v([w,.31,A],[w,.731,A+.04],.086,c,8),v([w,.704,A+.04],[w,.77,A+.04],.093,d,8)}for(let[P,A]of[["fore",-1],["aft",1]])(t[P]??[]).forEach((R,N)=>M(0,.24+N*.105,A*(1.04-N*.245),A,R,1));t.mid?.forEach((P,A)=>M(-b*.61,.35,-.43+A*.31,-1,P,.51)),t.mid2?.forEach((P,A)=>M(b*.61,.35,-.26+A*.31,1,P,.51)),t.beam?.forEach((P,A)=>M((A%2?1:-1)*b,.23,-.51+Math.floor(A/2)*.32,0,P,.54,A%2?1:-1)),t.tail?.forEach((P,A)=>M((A-1)*.16,.26,1.23,1,P,.37));for(let P=0;P<t.catapult;P++)v([0,.29,1.08],[P?-.63:.63,.4,1.34],.048,u);for(let P=0;P<Math.min(t.deck,_?6:2);P++)x(P%2?-.29:.24,.41,_?-.97+Math.floor(P/2)*.74:1.19,.22);for(let P of[-1,1])for(let A=1;A<E.length;A++){let[R,N,D]=E[A-1],[X,F,V]=E[A];v([b*N*P,D,R],[b*F*P,V,X],.009,u),v([.9*b*N*P,.02,R],[.9*b*F*P,.02,X],.012,u)}for(let P of[-1,1])for(let A=-3;A<=3;A++)p(b*P,.145,A*.185,.017,.02,.021,A%3?d:f)}let T=new he;return T.setAttribute("position",new $t(i,3)),T.setAttribute("color",new $t(s,3)),T.computeVertexNormals(),T}function rp(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.stealth?t.wing?"stealth-flying-wing":n==="rotor"?"stealth-rotor":"stealth-wing":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function op(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(u,h,f,d){i.push(...u,...h,...f);for(let g=0;g<3;g++)s.push(d,d,d)}function o(u,h,f,d=.8,g=.6){let y=u.length,m=u.reduce(([x,M],[T,_])=>[x+T/y,M+_/y],[0,0]),p=u.map(([x,M])=>[x,h,M]),v=u.map(([x,M])=>[m[0]+(x-m[0])*d,h+f,m[1]+(M-m[1])*d]),S=[m[0],h+f+.022,m[1]];for(let x=0;x<y;x++){let M=(x+1)%y,T=g*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([m[0],h,m[1]],p[x],p[M],.07),r(p[x],p[M],v[x],T),r(v[x],p[M],v[M],T)),r(v[x],v[M],S,g*(t?1:x%2?.48:.68)),!t&&f>.12){let _=[v[x][0],v[x][1]-.022,v[x][2]],b=[v[M][0],v[M][1]-.022,v[M][2]];r(_,b,v[x],.98),r(v[x],b,v[M],.98)}}}let a=(u,h,f,d,g,y,m=.62)=>o([[u-f,h-d],[u+f,h-d],[u+f,h+d],[u-f,h+d]],g,y,.82,m),l=(u,h,f=!1)=>Array.from({length:u},(d,g)=>{let y=g*2*Math.PI/u,m=f&&g%2?h*.46:h;return[Math.sin(y)*m,-Math.cos(y)*m]});if(n==="ballistic"){let u=l(t?3:8,t?.33:.23);for(let h=0;h<u.length;h++){let f=u[h],d=u[(h+1)%u.length],g=h%2?.58:.88;r([0,0,-1.8],[...f,-1.1],[...d,-1.1],1),r([...f,-1.1],[...d,-1.1],[...d,1.8],g),r([...f,-1.1],[...d,1.8],[...f,1.8],g),h>=2&&r([...u[0],1.8],[...u[h-1],1.8],[...f,1.8],.16)}for(let[h,f]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[h*.6,f*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let u=n==="subdeck",h=u?.36:.26,f=e?.89:.75,d=[[0,-1.4],[h*f,-1.28],[h,-.89],[h,.52],[0,1.4],[-h,.52],[-h,-.89],[-h*f,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let g of[-1,1])r([0,0,-1.17],[g*.55,.02,-.95],[0,0,-.85],.81);u&&a(0,0,.66,1.35,.13,.07,.75),(!u||!t)&&a(u?.43:0,0,e?.15:.125,e?.32:.26,u?.2:.13,.27,.98),t||a(u?.43:0,-.09,.023,.026,u?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let u of[-1,1]){let h=u*.54;if(t)r([h-.17,.26,-1.06],[h+.17,.26,-1.06],[h+.17,.26,1.06],.45),r([h-.17,.26,-1.06],[h+.17,.26,1.06],[h-.17,.26,1.06],.45);else for(let f of[-.55,.55])a(h,f,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="stealth-flying-wing"){if(o([[0,-1.31],[2.53,.88],[2.53,1.08],[2.18,.77],[1.9,.92],[1.45,.59],[1.09,.86],[.57,.52],[0,.81],[-.57,.52],[-1.09,.86],[-1.45,.59],[-1.9,.92],[-2.18,.77],[-2.53,1.08],[-2.53,.88]],.01,.13,1,.87),!t)for(let u of[-1,1])a(u*.46,-.05,.12,.49,.12,.069,.77)}else if(n==="stealth-wing"||n==="stealth-rotor"){let u=n==="stealth-rotor",h=u?.94:1.33;o([[0,u?-1.2:-1.44],[.28,-.22],[0,u?1.53:1.23],[-.28,-.22]],-.065,.205,1,.86);for(let f of[-1,1])o([[f*.13,u?-.44:-.94],[f*h,u?.05:.4],[f*h,u?.24:.64],[f*.13,u?.13:.56]],0,.075,1,.81),r([f*.12,.08,.53],[f*.42,.47,1.15],[f*.14,.08,1.08],.64),u?r([0,.46,-.2],[f*1.54,.46,-.1],[0,.46,0],.97):r([0,.07,.55],[f*.67,.12,1.17],[0,.07,1.22],.86);t||a(0,-.47,.119,.29,.128,.12,.93)}else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let u of[-1,1])a(u*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let u=n==="forward-rotor",h=u?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let f of[-1,1])o([[f*.12,-.29],[f*h,-.98],[f*h,-.64],[f*.12,.67]],0,.068,1,.86),r([0,.07,.79],[f*.62,.12,1.17],[0,.07,1.3],.68),u?r([0,.35,-.14],[f*1.58,.35,-.18],[f*1.58,.35,-.09],.98):r([0,.05,-.93],[f*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let u of[-1,1])a(u*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let u of[-.5,0,.5])a(u,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let u=0;u<6;u++)a(u%3-1,u<3?-.6:.6,.37,.41,.16,.48+u*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let u=-1;u<=1;u++)a(u,1,.24,1,.16,.32,.93)}else{let u=n==="carrier",h=u?.94:n==="armored"?.85:n==="recon"?.5:.7,f=u?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let g=0;g<9;g++){let y=-1.4+g*.31,m=d*(h+.08)*Math.min(1,(y+1.57)*1.9);r([m,0,y],[m*1.15,.003,y+.28],[m*.8,0,y+.23],.034),r([m,.007,y],[m*1.09,.007,y+.16],[m,.007,y+.198],.66+.46*Math.sin(g*7))}if(o([[-f,-1.4],[f,-1.4],[h,-.68],[h,1.09],[h*.66,1.4],[-h*.66,1.4],[-h,1.09],[-h,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=u?.63:0,g=u?.18:h*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([y,m])=>[d+y*g,m]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,m])=>[d+y*g*.47,m*.15]),.73,n==="recon"?.5:.32,.36,.81),u&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let y of[-.74,.86])a(0,y,.25,.19,.32,.115,.88)}else if(!t){if(u&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(u?.62:0,.12,u?.14:h*.56,.42,.31,.35,.78),a(u?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new he;return c.setAttribute("position",new $t(i,3)),c.setAttribute("color",new $t(s,3)),c}function sv(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new Pt(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new Ji(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function ap(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Lr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of sv(o.d))if(a.closed&&o.fill==="currentColor")e.push(new Ki(a));else for(let l=1;l<a.length;l++){let c=a[l-1],u=a[l],h=new Pt(c.y-u.y,u.x-c.x).normalize().multiplyScalar(.85);e.push(new Ki([c.clone().add(h),u.clone().add(h),u.clone().sub(h),c.clone().sub(h)]))}let i=new Rr(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new z),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function rv(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:u,itemSize:h})=>({data:u instanceof Float32Array?new Uint32Array(u.buffer,u.byteOffset,u.length):u,itemSize:h})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(u,h){for(let{data:f,itemSize:d}of o)for(let g=0;g<d;g++)if(f[u*d+g]!==f[h*d+g])return!1;return!0}for(let u=0,h=0;u<e;u++,h+=3){let f=Math.imul(a[h],73856093)^Math.imul(a[h+1],19349663)^Math.imul(a[h+2],83492791),d=r.get(f)??-1,g=d;for(;g>=0&&!c(u,i[g]);)g=l[g];g<0&&(g=i.length,l[g]=d,r.set(f,g),i.push(u)),s.push(g)}if(i.length===e)return n;for(let[u,h]of Object.entries(n.attributes)){let{array:f,itemSize:d}=h,g=new f.constructor(i.length*d);for(let y=0,m=0;y<i.length;y++)for(let p=0;p<d;p++)g[m++]=f[i[y]*d+p];n.setAttribute(u,new Ne(g,d,h.normalized))}return n.setIndex(s),n}var ov={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},Xh=new z;function Wh(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(Xh.setScalar(i)).setPosition(t)}function qh(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function Vl(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),qh(i,t);return}}function lp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),qh(n.instanceColor,t))}function Gl(n,t){let e=new Map,i=new se,s=new se,r=new Mn({transparent:!0,depthTest:!1,side:Ee});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new $i({vertexColors:!0,flatShading:!0,side:Ee}),u=c.clone();u.transparent=!0,u.forceSinglePass=!0;let h={value:new z},f=bh(h),d=bh(h,!0),g=new Ft("#ff635c"),y=new Ft(16777215),m,p=.21,v=.26,S=new Mn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Ee});S.forceSinglePass=!0;let x=[],M=[],T=[],_,b,E;function w(A,R,N,D,X=6){let F=e.get(A);if(F&&e.delete(A),!F||F.instanceMatrix.count<R){let V=F?.geometry??rv(N());F&&(n.remove(F),F.dispose());let B=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,R))));(D===f||D===d)&&V.setAttribute("amaCover",new zn(new Float32Array(B),1).setUsage(Rn)),F=new ui(V,D,B),F.instanceMatrix.setUsage(Rn),F.frustumCulled=!1,F.renderOrder=X,n.add(F)}return F.visible=!0,F.count=R,e.set(A,F),M.push(F),F}let C,L;function P(A,R=0,N=null){N!==C&&(C=N,L=N?new WeakMap:null),E=R;for(let X of M)X.visible=!1;M.length=0,x.length=A.length;let D=new Map;for(let[X,F]of A.entries()){let V=F.status==="sunk"&&F.beforeStatus!=="sunk",B=F.symbol?.shadow||["classified","shadow"].includes(F.observationLevel),G=B?null:F.form,Z=B?{shadow:!0}:F.symbol,k=F.lod??(F.far?"far":"near");if(G&&!G.layout?.plan){let st=Hh(G.kind,G.layout)??(k==="near"?Gh(G.kind,G.layout,1+2*(G.length-1)):null);st&&(G={...G,layout:{...G.layout,plan:st}})}let Q=G?.layout?.plan,et=k==="near"?G?.kind:rp(G?.kind,Q),ft=k!=="near"&&ip(et,G?.layout),j;if(et&&k!=="near")j=k+":"+Number(V)+":"+(ft||et);else{let st=k==="near"?Q??G?.layout:null,pt=st??Z,H=L?.get(pt);H&&H.shape===et&&H.fade===V&&H.lod===k?j=H.key:(j=JSON.stringify([et??Z,V,k,st]),L&&pt&&typeof pt=="object"&&!B&&L.set(pt,{key:j,shape:et,fade:V,lod:k}))}let J=D.get(j);J||(J={symbol:Z,count:0,fade:V,form:G,lod:k,shape:et,facility:ft},D.set(j,J)),J.count++;let $=x[X]??={tint:new Ft},ot=$.tint.set(F.color??(F.side==="ally"?6864383:F.side==="enemy"?16751461:F.side==="neutral"?16769876:12041679));B?ot.set(12041679):Q&&k==="near"?ot.set(pd(F.side)):G&&k==="near"?ot.lerp(y,.72):Q&&k==="medium"&&ot.lerp(y,.54),$.group=J,$.heading=F.heading,$.form=G}for(let[X,F]of D){let{form:V,lod:B,fade:G}=F,Z=V&&B==="near",k=Z&&V.layout?.plan?G?d:f:Z?G?u:c:V?G?l:a:G?o:r;F.mesh=w(X,F.count,()=>Z?sp(V.kind,V.layout):F.facility?zl(V.kind,V.layout,B):V?op(F.shape,B==="far"):ap(F.symbol),k),F.mesh.castShadow=F.mesh.receiveShadow=!!Z&&R===2}for(_=w("wrecks",A.length,()=>ap(ov),r),_.count=0,b=R?w("shades",A.length,()=>new Mr(1,10).rotateX(-Math.PI/2),S,1):null,b&&(b.count=0);e.size>M.length+12;){let[X,F]=e.entries().next().value;e.delete(X),n.remove(F),F.geometry.dispose(),F.dispose()}}return P(t),{configure:P,lighting(A,R=0,N,D){m=D;let X=N?.night??+(A==="night");if(h.value.set(N?.dusk??+(A==="dusk"),X,R),S.opacity=.32*(1-.71*R)*(1-.48*X),N){let[F,V,B]=N.solar,G=.55-.34*V;p=-F*G,v=-B*G}},get models(){return M.reduce((A,R)=>A+(R.geometry.userData.fieldModel?R.count:0),0)},begin(A=1){T.length=0,d.opacity=u.opacity=l.opacity=o.opacity=A;for(let R of M)R.count=0},set(A,R,N,D=0,X=!1){if(!(N>0))return;if(X){let et=_.count++;Vl(_,et,Wh(i,R,0,N)),lp(_,et,g);return}let{group:F,heading:V,form:B,tint:G}=x[A],Z=F.mesh,k=Z.count++;if(Wh(i,R,V,N),B){let{length:et,ship:ft}=B;i.scale(Xh.set(ft?1:et,ft?Math.sqrt(et):et,et))}D&&i.multiply(s.makeRotationX(D)),Vl(Z,k,i),lp(Z,k,G);let Q=Z.geometry.attributes.amaCover;if(Q){let et=m?.fronts?.length?gi(Ph(m,{x:R.x,y:R.z})).cover:h.value.z;Q.getX(k)!==Math.fround(et)&&(Q.setX(k,et),qh(Q,k))}B?.kind.startsWith("star")&&F.lod==="near"&&T.push({mesh:Z,index:k,base:i.clone(),y:R.y}),b&&B&&F.lod!=="far"&&R.y>=0&&!["skyship","wing","rotor","ballistic"].includes(B.kind)&&!B.kind.startsWith("star")&&(E===1||R.y===0)&&(Wh(i,R,V,N),i.scale(Xh.set(B.ship?.92:B.length,1,B.length*1.5)),i.elements[12]+=N*p,i.elements[13]+=.02,i.elements[14]+=N*v,Vl(b,b.count++,i))},animate(A){for(let R of T)i.copy(R.base).multiply(s.makeRotationY(A*.36)),i.elements[13]=R.y+Math.sin(A*1.31)*.25,Vl(R.mesh,R.index,i)},get moving(){return T.length>0},finish(){for(let A of M)A.visible=A.count>0},dispose(){for(let A of e.values())n.remove(A),A.geometry.dispose(),A.dispose();e.clear(),x.length=M.length=T.length=0,C=L=null,f.dispose(),d.dispose(),c.dispose(),u.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),S.dispose()}}}function Hl(n,t){let e=new Pr(1),i=new Mn({transparent:!0,opacity:.9,depthTest:!1}),s=new ui(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Oe,o=new Ft;s.instanceMatrix.setUsage(Rn);let a=1,l=s.instanceMatrix.count;function c(h){!h||!s.count||(h.clearUpdateRanges(),h.addUpdateRange(0,h.itemSize*s.count),h.needsUpdate=!0)}function u(h,f,d,g,y,m=1){g<=0||s.count>=l||(r.position.set(h,f,d),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(y)))}return{begin(h=1,f=s.instanceMatrix.count){s.count=0,a=h,l=Math.min(s.instanceMatrix.count,f)},get count(){return s.count},get full(){return s.count>=l},damage(h,f,d,g,y,m=null){if(s.count>=l||!g&&!y)return;let p=(m??0)*Math.PI/180,v=Math.ceil(5*a),S=Math.ceil(9*a);if(g)for(let x=0;x<v;x++){let M=(d*.45+x/v)%1;u(h.x+(m==null?M*3:-Math.sin(p)*M*10)*f,h.y+(.7+M*(m==null?9:1.6))*f,h.z+(m==null?0:Math.cos(p)*M*10*f),f*(.6+1.35*M)*(1-M**8),x%2?2567219:3752010)}if(y)for(let x=0;x<S;x++){let M=(d*1.7+x/S)%1;u(h.x+Math.cos(x*17+M)*f*.75,h.y+(.6+M*2.9)*f,h.z+Math.sin(x*7)*f*.74,f*(1-M)*.7,M<.32?16772228:M<.62?16747798:15221012,2.3)}},launch(h,f,d,g){if(d<0||d>=.32||s.count>=l)return;let y=d/.32;!g&&y<.3&&u(h.x,h.y+f*.8,h.z,2.2*f*(1-y/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let v=y*(.5+p/(m*1.5));u(h.x+Math.cos(p*2.4)*f*v*2,h.y+f*v*4,h.z+Math.sin(p*2.4)*f*v*2,f*(1-y)*(g?.38:.52+y),g?10022399:9934488)}},puff:u,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var uo=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function Yh(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var cp={direct:"#ff8426",lobbed:"#ffa223",inertial:"#ffb354",ray:"#aa76ff",radar:"#ff3432",computer:"#37e9ab"};function up(n){return n.hotRay&&n.id==="ray"?"#ffaf42":n.railgun&&n.id==="direct"&&!n.underwater?"#74dfff":n.underwater?"#00ceff":n.large?"#ff5421":cp[n.id]??cp.direct}var Xl=[.28,.57,.8],ql=[.23],Wl=[0,...Xl,1],Zh=[0,.063,-.038,.024,0],hp=n=>n<.12?n*n/.24:n-.06;function av(n){let t=0;for(;t<3&&n>Wl[t+1];)t++;let e=(n-Wl[t])/(Wl[t+1]-Wl[t]),i=e<.5?hp(e)/.88:1-hp(1-e)/.88;return Zh[t]+(Zh[t+1]-Zh[t])*i}function lv(n,t,e,i,s){let r=ql[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,u=t.z-n.z,h=Math.hypot(s,u),f=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,g=n.z+u*l;if(e.airLaunch||e.underwater){let y=(e.releaseSide||1)*h*.205*c;return{x:f+(s?(n.y-t.y)/s:1)*y,y:d+(s?(t.x-n.x)/s:0)*y,z:g}}return{x:f,y:d,z:g+(.265*h+Math.max(0,u)*.85)*c}}function fp(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,u;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=av(i),l=.025*a;break;case"computer":if(u=lv(n,t,e,i,o),!e.underwater)return u;break}let h=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let f=Math.min(n.z,t.z,0)-Math.min(6,o*.035);h=f+(n.z-f)*Math.max(0,1-4*i)**2+(t.z-f)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(h=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(h+=Math.min(3,o*.012)*a)}return{x:u?.x??n.x+s*i-r*c,y:u?.y??n.y+r*i+s*c,z:h}}var cv=n=>Math.max(0,Math.min(1,n)),In=.596;function us(n,t){if(t?.kind==="ray")return n<In?0:1;let e=cv((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function dp(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,u=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(h,f=new z){if(h<=0)return f.copy(n);if(h>=1)return f.copy(t);if(o){let g=e.reentry?h*(2-h):h*h;return f.lerpVectors(n,t,g).setY(n.y+(t.y-n.y)*(e.reentry?h*h:h*(2-h)))}let d=fp(i,s,r,h);if(f.set(d.x,d.z,d.y),!e.underwater){let g=(e.deflection||0)*4*h*(1-h);return e.kind==="lobbed"&&(f.y+=a*.059*g,f.z+=(t.x-n.x)*g*.023),e.kind==="radar"&&(f.z+=(t.x-n.x)*g*.042,f.x-=(t.z-n.z)*g*.042,f.y+=a*.018*g),f}if(h<l)f.y=n.y*(1-(h/l)**2);else if(h>c)f.y=t.y*((h-c)/(1-c))**2;else{let g=(h-l)/(c-l);f.y=u+(Math.min(0,n.y)-u)*Math.max(0,1-4*g)**2+(Math.min(0,t.y)-u)*Math.max(0,4*g-3)**2,r.id==="lobbed"&&(f.y=Math.min(0,f.y+Math.min(3,a*.012)*4*g*(1-g))),r.id==="inertial"&&(f.y=Math.min(0,n.y)*(1-g*g)+Math.min(0,t.y)*g*g-Math.min(3,.021*a)*4*g*(1-g))}return f}}}var hv=[0,.006,.012,.021];function pp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let u=c-(o.kind==="ray"?In:.04);if(u<0||u>=.11||o.reentry||a.y<0||!s(a,0))continue;let h=hv[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,h*(1-u/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function Jh(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}function uv(n){if(n.length<=48)return n;let t=new on;for(let r of n)t.expandByPoint(r.a).expandByPoint(r.b),r.heading=new z().subVectors(r.b,r.a).normalize(),r.distance=1/0;let e=t.max.distanceToSquared(t.min),i=[],s=n[0];for(;s&&i.length<36;){let r=s;i.push(r),s=null;let o=e*.08**2;for(let a of n){if(a.group===r.group){let l=Math.max(r.a.distanceToSquared(a.a),r.b.distanceToSquared(a.b)),c=r.heading.distanceToSquared(a.heading);a.distance=Math.min(a.distance,l+c*e*.08)}a.distance>o&&(s=a,o=a.distance)}}return i}function fv(n){if(n.kind!=="ray")return-1;if(!n.timing)return uo(In);let{start:t,arrival:e}=n.timing;return t+(e-t)*(In-.085)/.615}function mp(n,t,e,i){let s=new Map;for(let{a:x,b:M,i:T,shot:_}of n){if(_.ram||_.skipFlash||i.has(_.actorId)||i.has(_.targetId)||_.pendingImpact&&!(_.large&&_.kind==="inertial"))continue;let b=[_.kind,!!_.large,!!_.underwater,!!_.reentry,!!_.pendingImpact,!!_.hotRay,!!_.railgun,_.releaseSide||0].join(":"),E=[x.x,x.y,x.z,M.x,M.y,M.z,b,_.deflection||0].join(":"),w=fv(_);s.has(E)&&s.get(E).at<=w||s.set(E,{index:T*(e+1)*3,shot:_,a:x,b:M,group:b,at:w})}if(!s.size)return null;let r=[],o=[],a=new Ft;function l(x){let M=r.length/3,T=[],_=Math.min(e,Math.max(1,Math.floor(4e3/x.length)));x.sort((b,E)=>b.at-E.at);for(let{index:b,shot:E,at:w}of x){let C=r.length/3-M;if(C/2+_>4e3)break;E.kind==="ray"&&T.push({at:w,count:C}),a.set(up({...E,id:E.kind}));for(let L=0;L<_;L++){let P=b+3*Math.round(e*L/_),A=b+3*Math.round(e*(L+1)/_);E.underwater&&L%2&&L<_-1||(r.push(t[P],t[P+1],t[P+2],t[A],t[A+1],t[A+2]),o.push(a.r,a.g,a.b,a.r,a.g,a.b))}}return{start:M,count:r.length/3-M,beams:T}}let c=Array.from(s.values()),u=uv(c),h=l(u),f=u===c?h:l(c),d=new he;d.setAttribute("position",new $t(r,3)),d.setAttribute("color",new $t(o,3));let g=new Vn({vertexColors:!0,transparent:!0,opacity:.22,depthTest:!1,depthWrite:!1}),y=new Kn(d,g);y.renderOrder=4,y.name="replay-flight-guides",y.layers.set(1);let m=.22*Math.min(1,Math.sqrt(18/s.size)),p=Math.min(.12,.22*Math.sqrt(18/Math.sqrt(u.length*s.size))),v=!1;function S(x,M,T=1,_=uo(x)){v=M||T<(v?.68:.56);let b=v?f:h;g.opacity=M?Math.min(.045,m):b===f?m:p;let{beams:E,start:w,count:C}=b,L=0,P=E.length;for(;L<P;){let A=L+P>>1;E[A].at<=_?L=A+1:P=A}d.setDrawRange(w,E[L]?.count??C)}return S(0,!1),{layer:y,update:S}}var ln=n=>Math.min(1,Math.max(0,n));var dv=.9610000000000001;function gp(n,t,e){return(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar")&&!t&&!e&&n.hits>0&&!n.underwater&&!n.ram&&!n.blast&&!n.large&&!n.pendingImpact&&n.cue!=="shatter"&&n.cue!=="equipment"}function xp(n,t,e,i,s,r,o,a){return function(c,u,h){let{i:f,b:d,shot:g}=c,y=g.kind==="lobbed",m=y||g.kind==="radar",p=a(g),v=p?1.55:m?2.55:2.06;if(u<0||u>=v)return;let S=h*(p?.41:m?.79:.635),x=u/(p?.68:m?1.07:1),M=1-Math.exp(-16*x),T=1-Math.exp(-9*x),_=ln((v-u)/(v*.78))**1.78,b=ln(1-x/.14),E=ln(1-x/(y?.42:m?.63:.52)),w=ln(1-u/(p?.59:1.08)),C=(.28+2*M+1.19*T+1.56*x)*(y?1.19:1),L=f*2.41+(y?.9:m?.42:0),P=(f%2?-1:1)*(.9*x+.51*x*x);if(x<.26&&n(1,d,null,S*(7.45+M*6.17),16757329,2.3*b*b+.91*ln(1-x/.26)),E>0&&(t.set(d.x,d.y+.39*S*C,d.z),n(2,t,null,S*(2.86+4.21*M),16735514,.93*E**1.94,1.3+f+.63*x)),x<.45&&(n(3,d,i,S*(.45+8.28*M+6.2*x),16762742,.54*ln(1-x/.45)**1.92,L),n(3,d,s,S*(.3+6.84*M+5.2*x),16771794,.5*ln(1-x/.345)**1.72,L+.31)),!o())return;let A=ln((x-.032)*6.2),R=ln((x-.155)*2.75),N=.46*w**1.57,D=(.12+.57*R)*_,X=Math.ceil((p?8:14)*Math.min(1,r.density+.3));for(let B=0;A>0&&B<X&&o();B++){let G=B%3===0,Z=G?N:D;if(!Z)continue;let k=L+B*2.399963,Q=.5+.5*Math.sin(B*17.07+f*.49),et=G?(2.73+Q*3.52)*T+1.89*x:(1.05+2.1*Q)*M+1.11*x,ft=G?.63*T+.68*x:C*(.45+.73*Q)+.62*x,j=k+(G?.09:-.23)*x;t.set(d.x+S*(P*(G?.2:1)+Math.cos(j)*et),d.y+S*ft,d.z+S*(Math.sin(j)*et+.35*x));let J=S*(G?.51+1.97*M+.68*x:.6+3.37*M+1.75*x)*(.83+.41*Q);n(4,t,null,J,B%3===1?3357006:B%3===2?4739688:8025217,Z*A,L+B*4.2+x*.68)}if(x>.27){let B=ln((x-.27)*2.6)*_;for(let G=0;G<(p?2:4)&&o();G++){let Z=L+G*2.399963+.48*x,k=(1.45+1.61*x)*T;t.set(d.x+S*(P+Math.cos(Z)*k),d.y+S*C*(.89+.12*G),d.z+S*Math.sin(Z)*k),n(4,t,null,S*(2.54+1.61*x),G===3?10593724:3159371,B*(G===3?.39:.59),G*1.7+L+.45*x)}}if(!o())return;if(E>0){t.set(d.x+S*P,d.y+S*.49*C,d.z),n(2,t,null,S*(6+8.28*M),16731405,.325*E**1.25,.82+L);let B=p?4:m?7:6;for(let G=0;G<B&&o();G++){let Z=x-.017*G;if(Z<=0)break;let k=L+G*2.399963,Q=G%3===1,et=.5+.5*Math.cos(4.65*G+f),ft=1-Math.exp(-18*Z),j=k+(.19*T+.38*x)*(G%2?-1:1),J=(G===0?.31:2.21+et*1.45)*ft+1.29*x,$=(Q?.94+et*.31:G%3===2?.12:.39)*C+.35*ft,ot=(y?.42:m?.63:.52)*(Q?1.07:.75+.29*et),st=ln(1-Z/ot),pt=ln(Z/.044)*ln(E*6),H=(.69+2.93*ft+.47*Z)*(.76+.51*et)*(1-.39*(1-st));t.set(d.x+S*(Math.cos(j)*J+P),d.y+S*$,d.z+S*(Math.sin(j)*J+.28*x)),n(2,t,null,S*H,G%2?16751125:16734481,(G%3===2?1.21:1.51)*pt*st**1.46,L+1.75*G+.82*Z)}}if(x<=0||x>=dv||!o())return;let F=x<.74?Math.ceil((p?21:m?65:54)*r.density):0;for(let B=0;B<F&&o();B++){let G=Math.floor(B/3),Z=B%3,k=f*73+B,Q=.5+.5*Math.sin(34.11*k+1.72),et=.5+.5*Math.sin(5.863*k+.3),ft=Z===2,j=Z===0,J=j?.006*(G%6):ft?.058+et*.096:.013+et*.042,$=x-J,ot=j?.247+.153*et:ft?.359+.227*Q:.318+.151*Q;if($<=0||$>=ot)continue;let st=$/ot,pt=L+G*2.399963+.24*Math.sin(G*3.241)+(j?0:.55*(et-.5)),H=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(G*4.198+.46)+(j?0:.54*(Q-.5)))),tt=Math.sqrt(1-H*H),it=Math.cos(pt)*tt,rt=Math.sin(pt)*tt,mt=(j?9.44+Q*6.09:ft?7.46+Q*7.11:8.01+Q*5.18)*(p?.9:1)*(.69*(1-Math.exp(-$*16.8))+.31*st),ht=mt*(1-(j?.79:ft?.29:.49)*(1-.74*st)*(1-st**1.38)),Ot=(j?.46+.37*et:ft?.19+.18*et:.23+.19*et)*(1-.63*st),At=(j?1.44:ft?.92:1.22)*ln($/.022)*(1-st**2)*(1-.39*st),q=Z===1?16746019:G%4===0?16738119:G%4===2?16767847:16756276,qt=S*.4*T;t.set(d.x+it*ht*S,d.y+H*ht*S+qt,d.z+rt*ht*S),e.set(d.x+it*mt*S,d.y+H*mt*S+qt,d.z+rt*mt*S),n(5,t,e,S*Ot,q,At)}if(x<=.071)return;let V=p?8:m?23:19;for(let B=0;B<V&&o();B++){let G=x-(.071+B%6*.038);if(G<=0)continue;let Z=.5+.5*Math.sin(B*17.24+f*35.1+1.9),k=.38+Z*.32;if(G>=k)continue;let Q=.5+.5*Math.cos(B*71.36+f*25.33),et=(1.89+4.57*Q)*(1-Math.exp(-G*9))+(2.89+4.22*Q)*G,ft=L+B*2.39996+.28,j=(.73+4.52*Z)*(1-Math.exp(-G*8))+(1.47+3.93*Z)*G-2.91*G*G;t.set(d.x+S*Math.cos(ft)*et,d.y+S*j,d.z+S*Math.sin(ft)*et),n(10,t,null,S*(.23+.185*Q),B%3?16761942:16749129,ln(G/.058)*(1-(G/k)**2)*(1.26+.25*Z))}}}var pv=`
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
 }`,mv=`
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
     amp=(.55*exp(-wave*30.)+.45*(1.-smoothstep(.003,.024,wave)))*(.66+.34*noise(p*8.+v.w));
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
 }`,v3=Math.PI*2,Ve=n=>Math.min(1,Math.max(0,n));var gv={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205},Yl=n=>n.hotRay===!0&&n.kind==="ray"&&!n.skipFlash&&!n.underwater,Zl=n=>n.railgun===!0&&n.kind==="direct"&&!n.skipFlash&&!n.underwater,Kh=n=>n.burst3===!0&&!n.skipFlash&&!n.large&&!n.ram&&!n.reentry&&(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar"||n.kind==="computer"),fo=.044,xv=.615/(.615-2*fo);function _p(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=new Qi;r.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);function o(j,J){let $=new zn(new Float32Array(s*J),J);return $.setUsage(Rn),r.setAttribute(j,$),$}let a=o("origin",3),l=o("delta",3),c=o("hue",3),u=o("style",4),h=new Ue({vertexShader:pv,fragmentShader:mv,uniforms:{mirrorPass:{value:!1}},transparent:!0,side:Ee,depthTest:!1,depthWrite:!1,blending:Aa,blendSrc:Ea,blendDst:Gr});h.forceSinglePass=!0;let f=new Ce(r,h);f.onBeforeRender=(j,J,$)=>{h.uniforms.mirrorPass.value=!!$.userData.reflection,h.uniformsNeedUpdate=!0},f.frustumCulled=!1,f.renderOrder=12,f.visible=!1,f.name="replay-attack-batch",n.add(f);let d=new Ft,g=new z(0,1,0),y=new z,m=new z,p=new z,v=new z,S=new z,x=new z(.23,.91,.34).normalize(),M=new Set,T=new Set,_=new Set,b=new Map,E=0,w=s,C=1,L=xp(P,p,v,g,x,t,()=>E<w,Kh);function P(j,J,$,ot,st,pt,H=0){pt*=i*C,!(E>=w||pt<.004||ot<=0)&&(a.setXYZ(E,J.x,J.y,J.z),j===0||j>=5&&j<=8?l.setXYZ(E,$.x-J.x,$.y-J.y,$.z-J.z):j===3&&l.setXYZ(E,$.x,$.y,$.z),d.set(st),c.setXYZ(E,d.r,d.g,d.b),u.setXYZW(E,ot,j,pt,H),E++)}let A=new z,R=new z;function N(){y.normalize(),m.crossVectors(y,g),m.lengthSq()<.001?m.set(1,0,0):m.normalize(),A.crossVectors(m,y).normalize()}function D(j,J,$){let ot=Ve((J-.04)/.22);if(ot>=1)return;let st=1-Ve((J-.085)/.175),pt=1-Math.exp(-12*ot);S.copy(j.a),P(1,S,null,$*5.8,3181311,st*st*1.54),R.copy(S).addScaledVector(y,$*(1.2+pt*7.4)),P(5,S,R,$*.98,8973311,1.54*st*st),p.copy(S).addScaledVector(y,$*(.55+ot*6)),P(3,p,y,$*(.48+pt*1.2+ot*.88),6545151,st*.97,j.i);let H=Math.min(8,Math.floor((w-E)/2));if(!(H<3))for(let tt of[-1,1]){p.copy(S);for(let it=1;it<=H;it++){let rt=it/H,Mt=j.i*7+tt*it*4.3+ot*19,mt=$*pt*Math.sin(Math.PI*rt);v.copy(S).lerp(R,rt),v.addScaledVector(A,tt*mt*(1.12+.69*Math.cos(Mt))),v.addScaledVector(m,mt*(1.1*Math.sin(Mt*1.7)+tt*.64)),P(8,p,v,$*.39,3317247,st*1.12),p.copy(v)}}}function X(j,J,$,ot,st){let pt=J-.065;if(pt<0||pt>=3*fo||j.shot.underwater&&j.a.y>0)return;let H=pt%fo/fo,tt=1-Ve(H*1.26)**2;!tt||j.curve.getPoint(.025,y).sub(j.a).lengthSq()<1e-9||(y.normalize(),S.copy(j.a),st||(S.y+=$*.28),p.copy(S).addScaledVector(y,$*(1.3+H*1.28)),P(1,S,null,$*(st?1.4:2.3),ot,(st?.47:1.27)*tt),P(st?6:5,S,p,$*.54,st?9031642:ot,tt))}function F(j,J,$,ot,st){let{a:pt,curve:H,i:tt,shot:it}=j;if(it.reentry||it.kind==="ray"||it.underwater&&pt.y>0||H.getPoint(.04,y).sub(pt).lengthSq()<1e-9)return;N();let rt=Ve((J-.04)/.27),Mt=1-rt;if(st){P(3,pt,y,$*(.3+rt*3.4),6735572,Mt*.35,tt);for(let At=0;At<12&&E<w;At++){let q=At*2.4+tt;p.copy(pt).addScaledVector(y,$*rt*(At*.32+.35)).addScaledVector(m,$*.56*Math.sin(q)),p.y+=$*(.45*Math.cos(q)+rt*rt),P(1,p,null,$*(.26+At*.044),9031642,.27*Mt)}return}if(Zl(it)){D(j,J,$);return}let mt=it.kind==="lobbed"||it.kind==="direct",ut=(1-Ve((J-.072)/(mt?.13:.18)))**2;if(!ut)return;let ht=$*(it.kind==="direct"?.84:mt?1:.61);S.copy(pt),S.y+=$*.54;let Ot=1-Math.exp(-.45-16*rt);if(P(1,S,null,ht*(mt?9.2:6),ot,ut*(mt?2.32:1.35)),p.copy(S).addScaledVector(y,ht*(mt?9.6:5)*Ot),P(5,S,p,1.65*ht,ot,1.65*ut),mt){R.copy(S).addScaledVector(y,ht*(.8+rt*9)),P(3,R,y,ht*(.28+Ot*2.7+rt*4.2),16766614,.76*ut,tt);for(let At of[-1,1])v.copy(S).addScaledVector(m,At*ht*(2+Ot*4)).addScaledVector(y,ht*.68),P(5,S,v,ht*1.24,16747310,ut*1.24);for(let At=0;At<14&&E<w;At++){let q=At*2.4+tt;p.copy(S).addScaledVector(y,ht*Ot*(3+6*(.5+.5*Math.sin(At*49)))),p.addScaledVector(m,ht*Ot*Math.cos(q)*3).addScaledVector(A,ht*Ot*Math.sin(q)*2.6),v.copy(S).lerp(p,.18+.63*rt),P(5,v,p,ht*(At%4?.19:.52),At%3?ot:16767878,ut)}}for(let At=0;At<6&&E<w;At++)p.copy(S).addScaledVector(y,ht*Ot*(1.7+At*.84)),p.addScaledVector(m,(At%2?-1:1)*ht*(.28+.19*At)),p.y+=ht*.58*Math.sin(At*7.5),P(2,p,null,ht*(2.1-At*.17),ot,ut*.91,tt+At*.72+rt)}function V(j,J,$,ot){let st=(J-.04)/.6;if(st>=1||ot||j.shot.kind==="ray"||j.shot.reentry||j.shot.underwater||Zl(j.shot))return;let pt=.57*Ve(st*6.8)*(1-st**2),H=Math.ceil(7*t.density);j.curve.getPoint(.04,y).sub(j.a),N();for(let tt=0;tt<H&&E<w;tt++){let it=j.i+tt*2.39996,rt=Math.sqrt(st)*(1+tt/H)*$*2;p.copy(j.a).addScaledVector(y,rt*(.35+.8*Math.sin(it*4))),p.addScaledVector(m,rt*Math.cos(it)),p.x+=rt*.38,p.y+=st*$*(1.2+3.6*tt/H),P(4,p,null,$*(1.15+Math.sqrt(st)*2.9),tt%2?9474455:6448756,pt,it+st*.9)}}function B(j,J,$){let ot=Od(j.shot,j.b.y),st=Math.min(w-E,Math.ceil(16*t.density));Bd(ot,J,j.i,st,(pt,H,tt,it,rt,Mt,mt)=>{p.set(j.b.x+pt*$,j.b.y+H*$,j.b.z+tt*$),P(ot==="bubbles"?1:4,p,null,it*$*1.24,rt,ot==="bubbles"?Mt*.48:Mt,mt)})}function G(j,J,$,ot,st){let{a:pt,b:H,shot:tt}=j,it=J-In,rt=Yl(tt);if(it<0){if(st||tt.skipFlash)return;let mt=Ve((J-.19)/(In-.19));if(!mt||(y.subVectors(H,pt),!y.lengthSq()))return;N(),S.copy(pt),rt||(S.y+=$*.55),P(1,S,null,$*(1.16+7.7*mt),ot,mt*mt*1.65),P(3,S,y,$*(.56+6.75*(1-mt)),rt?16763992:13153279,mt*1.08,j.i),P(3,S,g,$*(.8+5.42*(1-mt)),rt?16732693:9860348,mt*.81,j.i+.32);for(let ut=0;ut<18&&E<w;ut++){let ht=ut*2.4+j.i,Ot=(mt*1.32+ut/18)%1;p.copy(S).addScaledVector(m,$*Math.cos(ht)*7.3).addScaledVector(A,$*Math.sin(ht)*7.3),p.addScaledVector(y,$*2.4*Math.sin(ht*4.1)),v.copy(p).lerp(S,.3+.7*Ot),p.lerp(S,Ot),P(5,p,v,$*(.18+.37*mt),ot,1.3*mt*Math.sin(Ot*Math.PI))}return}if(rt){let mt=it/(.7-In),ut=1-.55*mt*mt;if(P(7,pt,H,$*(st?1.6:2.7+1.2*ut),16721417,ut*(st?.31:1.42)),st)return;if(P(1,pt,null,$*9.5,ot,1.64*ut),P(1,H,null,$*6.9,ot,1.32*ut),P(1,pt,null,$*3.7,16763992,1.36*ut),P(1,H,null,$*2.9,16763992,ut),!tt.timing?.mass&&mt<.78&&y.subVectors(H,pt).lengthSq()){N();for(let ht=0;ht<9&&E<w;ht++){let Ot=ht*2.4+j.i,At=$*(2.1+mt*3);p.copy(pt).addScaledVector(y,$*(3+mt*6+2*Math.cos(Ot*3.7))),p.addScaledVector(m,At*Math.cos(Ot)).addScaledVector(A,At*Math.sin(Ot)),v.copy(pt).lerp(p,.18+mt),P(5,v,p,$*.22,ht%2?16751651:16767601,.95*(1-mt/.78))}}return}let Mt=Math.exp(-it*12.4);P(0,pt,H,$*(.62+Mt*1.19),ot,(st?.28:1.76)*Mt),!st&&(P(0,pt,H,$*4.8,ot,.46*Mt),P(1,pt,null,$*5.9,ot,1.52*Mt),P(1,H,null,$*4.2,ot,1.13*Mt))}function Z(j,J,$,ot){let{curve:st,i:pt,shot:H}=j,tt=st.entry||0,it=ot?3:Math.ceil(t.density*19),rt=Math.min(J-tt,.34);if(rt<.001)return;P(1,S,null,$*1.42,8440791,ot?.19:.46);for(let mt of[-1,1]){p.copy(S);for(let ut=1;ut<=it&&E<w;ut++){let ht=ut/it,Ot=J-rt*ht;st.getPoint(Ot,v),y.subVectors(S,v),y.y=0,N();let At=pt+mt*3+Ot*126;v.addScaledVector(m,mt*$*(.1+ht*.77+.09*Math.cos(At))),v.y+=$*ht*(.3+.18*Math.cos(At*2)),P(6,p,v,$*(.2+.42*ht),8175047,(ot?.18:.51)*(1-ht*.94),At),p.copy(v),!ot&&ut%2&&(v.addScaledVector(m,$*.43*Math.sin(At)),v.y+=$*ht*(.55+.4*Math.sin(At)),P(1,v,null,$*(.26+.17*Math.cos(At)),9557471,.41*(1-ht)))}}let Mt=J-tt;if(!ot&&tt>0&&Mt<.26){st.getPoint(tt,R);let mt=Mt/.26;P(3,R,g,$*(.42+mt**.6*4.8),9687521,.66*(1-mt),pt);for(let ut=0;ut<14&&E<w;ut++){let ht=ut*2.4+pt;v.set(R.x+$*mt*2*Math.cos(ht),$*(2+1.85*Math.sin(ut*8))*4*mt*(1-mt),R.z+$*mt*2*Math.sin(ht)),p.copy(v).lerp(R,.46),P(6,p,v,.33*$,11920879,.57*(1-mt),ut)}}if(!ot&&(H.kind==="radar"||H.kind==="computer"))for(let mt of H.kind==="radar"?Xl:ql){let ut=(J-mt)/.16;mt<=tt||ut<0||ut>=1||(st.getPoint(mt,p),P(3,p,g,$*(.48+ut*1.42),9689821,.32*(1-ut),pt))}!ot&&H.kind==="radar"&&P(3,S,g,$*(.5+2*(J*4%1)),8837861,.25*(1-J*4%1),pt)}function k(j,J,$,ot,st){let{shot:pt,curve:H}=j,tt=pt.kind==="radar"||pt.kind==="computer",it=w;for(let rt=0;rt<3&&E<it;rt++){let Mt=.085+(J-.085-rt*fo)*xv;if(Mt<=.085)break;if(Mt>=.7)continue;let mt=us(Mt,pt),ut=pt.underwater&&mt>=(H.entry||0)&&mt<=(H.exit??1),ht=pt.underwater,Ot=ht?9887467:ot;if(H.getPoint(mt,S),w=it,P(1,S,null,$*(ht?.72:1.05),Ot,st?.29:ht?.68:1.33),w=it-(2-rt),!st&&E<w){let At=Math.min(mt,ut?.054:tt?.035:.029);H.getPoint(mt-At,p),P(ht?6:0,S,p,$*(ut?.22:.32),Ot,ht?.61:1.28),ht||P(5,S,p,$*.24,tt?ot:16770740,.94)}}w=it}function Q(j,J,$,ot,st){if(J<=0)return;let{shot:pt,curve:H,i:tt}=j;if(H.getPoint(J,S),pt.underwater&&J>=(H.entry||0)&&J<=(H.exit??1)){Z(j,J,$,st);return}if(pt.underwater){H.getPoint(Math.max(0,J-.029),p),P(6,p,S,$*.24,13361384,.78),P(1,S,null,$*.96,12376558,st?.26:.65);return}if(pt.large&&(pt.pendingImpact||pt.reentry)){H.getPoint(Math.max(0,J-.008),y).sub(S).normalize();let At=pt.reentry?Ve((J-.25)*1.5):Ve((.9-J)*3);if(p.copy(S).addScaledVector(y,(pt.reentry?-1:1)*$*.96),P(1,p,null,$*(1+3.4*At),pt.reentry?16730140:16756826,At*(st?.28:1.31)),st)return;if(pt.reentry){N();for(let q of[-1,1])v.copy(p).addScaledVector(y,$*3.42).addScaledVector(m,q*$*.67),P(5,p,v,$*.42,16739121,At)}else{v.copy(p).addScaledVector(y,$*(1.4+4*At)),P(5,p,v,$*.95,16749110,1.46*At);for(let q=0;q<15&&E<w;q++){let qt=(q+1)/15,Kt=J-qt*.19;if(Kt<0)break;H.getPoint(Kt,v),v.x+=$*qt*.6*Math.cos(Kt*82),P(4,v,null,$*(.5+qt*1.45),8947336,.46*At*(1-qt),Kt*86)}}return}if(pt.kind==="inertial"){P(1,S,null,$*2.82,16726093,st?.42:1.52),st||P(1,S,null,$*1.1,16766412,1);return}let rt=pt.kind==="radar",Mt=pt.kind==="computer",mt=rt||Mt,ut=Math.min(J,rt?.2:Mt?.115:pt.kind==="direct"?.15:.092),ht=$*(mt?.59:pt.kind==="direct"?.78:.98),Ot=st?1:mt?8:4;P(1,S,null,$*(mt?2.24:2.7),ot,st?.27:1.48),p.copy(S);for(let At=1;At<=Ot&&E<w;At++)H.getPoint(J-ut*At/Ot,v),P(0,p,v,ht*(1-.34*At/Ot),ot,(st?.33:1.47)*(1-.86*(At-1)/Ot)),p.copy(v);if(!st){if(!mt){P(5,S,p,$*.64,Zl(pt)?14023423:16766582,1.1);return}if(rt){for(let At=1;At<=12&&E<w&&!(J<=.022*At);At++)H.getPoint(J-.022*At,p),p.y+=$*.09*At,P(4,p,null,$*(.38+At*.066),9802643,.26*(1-At/13),J*30-At);if(!pt.pendingImpact&&J>.36){let At=(J-.36)/.64;P(3,j.b,g,$*(1.26+6*(1-At)**2),16741719,.68*Math.sin(Math.PI*At),tt)}}for(let At of rt?Xl:ql){let q=(J-At)/.16;if(!(q<-.45||q>1)){H.getPoint(At,R),H.getPoint(At+.03,y).sub(R),N();for(let qt of[-1,1])p.copy(R).addScaledVector(m,qt*$*(.55+Math.abs(q))),v.copy(p).addScaledVector(m,qt*$*1.6),P(0,p,v,$*.42,ot,1.1*(1-Math.abs(q)))}}}}function et(j,J,$,ot,st,pt,H){let{b:tt,i:it,shot:rt}=j,Mt=1-J,mt=ot||!st&&Math.abs(tt.y)<.01,ut=Yl(rt)&&!ot,ht=!ut&&Ld(rt.kind,ot),Ot=st&&!rt.blast&&(rt.cue==="shatter"||rt.cue==="equipment"),At=mt?7199487:st?ht?5758207:16746011:13809311,q=!rt.timing||rt.timing.mass&&(rt.large||!H)?1-Ve((J-.09)/.31):e>6?1-Ve((J-.021)/.069):1-Ve((J-.034)/.117);if(pt){P(1,tt,null,$*(st?2:1.3),At,.33*Mt);return}if(Ot){j.curve.getPoint(.96,y).sub(tt),y.y=0,y.lengthSq()<1e-4&&y.set(0,0,1),y.normalize(),m.crossVectors(y,g).normalize();for(let xt=0;xt<15&&E<w;xt++){let Gt=Ve(J/(.24+.36*(xt*31%17)/17)),Tt=(3+5*(xt%7)/7)*(.63*Ll(J)+.37*Gt)*$;p.copy(tt).addScaledVector(y,-Tt).addScaledVector(m,Tt*.57*Math.cos(xt*7)),p.y+=$*(.3+(1.5+1.2*Math.sin(xt*11))*Ll(J)-.29*Gt*Gt),v.copy(tt).lerp(p,.24+.66*Gt),P(5,v,p,$*(xt%3?.22:.44),ht?8646399:xt%3?16762480:14021887,(1-Gt)*1.3)}return}let qt=st&&!ot&&rt.kind==="inertial",Kt=Ll(J);if(qt&&rt.large)for(let xt=0;xt<2&&E<w;xt++){let Gt=J-xt*.075;if(Gt<0||Gt>.85)continue;let Tt=$*((1-Math.exp(-4.2*Gt))*22+Gt*4);P(3,tt,g,Tt,xt?16764061:16743485,(1-Gt/.85)**2*(xt?.61:1.08),it+xt),P(3,tt,g,Tt*.936,16772044,(1-Gt/.85)**3*.42,it+xt)}if(st){let xt=Ve(1-J/.16);P(1,tt,null,$*(5+7*Kt+J*2),At,q*(1.26+xt*1.26))}if(rt.blast||(P(3,tt,g,$*(st?Kt*8+J*4:.42+Math.sqrt(J)*7.2),At,st?.54*Ve(1-J/.48)**2:.62*Mt*Mt,it),st&&P(3,tt,x,$*(Kt*5.6+J*5.1),ht?13565951:16766873,.48*Ve(1-J/.36)**2,it+.38)),st){let xt=Math.min(Math.ceil((qt?94:ot?39:ht?83:65)*t.density),Math.floor((w-E)*.65)),Gt=$*(qt?rt.large?1.59:1.34:ot?.68:1);Dd(it,J*1.058,ht,ot,xt,(Tt,Bt,O,I,nt,bt,_t,It,Rt)=>{p.set(tt.x+Tt*Gt,tt.y+Bt*Gt,tt.z+O*Gt),v.set(tt.x+I*Gt,tt.y+nt*Gt,tt.z+bt*Gt),P(5,p,v,$*_t*(qt?1.25:1),It,Rt*(qt?1.22:1))})}if(st&&!ht&&!ut&&J<.77){let xt=$*(Kh(rt)?.74:qt?1.28:1);for(let Gt=0;Gt<8&&E<w;Gt++){let Tt=it*1.61+Gt*2.39996,Bt=.5+.5*Math.sin(Tt*4.9),O=(J-Gt%4*.023)/(.4+.29*Bt);if(O<=0||O>=1)continue;let I=1-Math.exp(-7*O),nt=xt*I,bt=(1.15+2.9*Bt)*nt;p.set(tt.x+bt*Math.cos(Tt),tt.y+nt*(.31+O*(3.2+4.6*Bt)),tt.z+bt*Math.sin(Tt));let _t=(1-O*O)*(1-.38*O);P(2,p,null,xt*(1.38+2.59*I+.92*O)*(1.16-.48*Bt),O>.56?14891788:Gt%3?16733971:16756285,_t*(Gt%2?.67:.88),it+Gt+O*.63)}}if(rt.timing&&mt&&!st&&!ot&&J<.65)for(let xt=0;xt<7&&E<w;xt++){let Gt=xt*2.4+it,Tt=.65+.32*Math.sin(Gt*1.9),Bt=J/.65,O=17*$*Tt*Bt*(1-Bt),I=$*Bt*(.6+xt%3*.68);p.set(tt.x+I*Math.cos(Gt),tt.y+O,tt.z+I*Math.sin(Gt)),v.copy(tt).lerp(p,Bt*.87),P(5,p,v,$*(.25+.39*Bt),xt%2?10142683:15268607,(1-Bt)*.91)}let Qt=Math.ceil((st?27:14)*t.density);for(let xt=0;xt<Qt&&E<w;xt++){let Gt=it*1.84+xt*2.39996,Tt=.5+.5*Math.sin(xt*93.1+it),Bt=st&&!mt,O=.32+.43*Tt;if(Bt&&J>=O)continue;let I=(mt?3.3:st?17.2:4.2)*(.41+.85*Tt)*$,nt=(mt?11.7:st?8.1:3.4)*$*(.47+.55*Math.cos(xt*4.14+it)),bt=Math.min(J,Bt?.022+.034*Tt:.018+.094*Tt),_t=(ot?1.1:mt?9.6:Bt?1.12:6.3)*$,It=(Rt,lt)=>{let yt=I*(qt?.93*(1-Math.exp(-4.6*lt))+.49*lt:Bt?lt*(1-.13*lt):lt*(1-.31*lt));Rt.set(tt.x+yt*Math.cos(Gt),tt.y+nt*lt-_t*lt*lt,tt.z+yt*Math.sin(Gt))};It(p,J),It(v,Math.max(0,J-bt)),!(mt&&!ot&&p.y<0)&&P(0,p,v,$*(mt?.51:xt%4?.37:.66),mt?12120063:xt%4?At:ht?14024703:16772564,Bt?1.37*(1-(J/O)**2):Mt*(mt?.61:1.63))}}function ft(j,J,$,ot,st,pt=1/0,H=0){E=0,M.clear(),T.clear(),_.clear(),b.clear();let tt=0,it=0,rt=j.some(ut=>ut.shot.timing?.mass);if(rt)for(let ut of j){let ht=ut.time??J;ut.weight=ht<.7?ht<.18?6:2:ht<.76?ut.shot.hits||ut.shot.blast?14:4:ht<.9?3:ht<1?1.5:.65,it+=ut.weight}for(let ut of j){if((ut.time??J)<.7){tt++;continue}if(ut.shot.pendingImpact)continue;let ht=ut.shot.timing?ut:ut.b,Ot=b.get(ht);(!Ot||ut.shot.hits>Ot.shot.hits)&&b.set(ht,ut)}let Mt=(s-j.length)/Math.max(1,it),mt=Math.max(1,Math.floor(s/Math.max(1,tt+b.size)));for(let ut of j){if(E>=s||!i)break;let{shot:ht,a:Ot,b:At,time:q=J}=ut;if(q<.04||q>=1&&(!Number.isFinite(pt)||st))continue;let qt=rt?Math.max(1,1+Math.floor(Mt*ut.weight)):mt,Kt=Ve((q-.7)/.3),Qt=us(q,ht),xt=q<.7?ht.underwater&&Ot.y<=0:At.y<0||ht.underwater&&At.y===0,Gt=ut.overlap??1,Tt=q>=.7&&xt?.41:1;C=Tt*Gt;let Bt=Zl(ht),O=q<.7&&Kh(ht),I=xt?3464447:Yl(ht)?16732693:Bt?5885951:ht.large?16736807:gv[ht.kind]??16749101,nt=ht.timing?.mass&&!ht.large,bt=ht.timing?.mass?$*(nt?1.24*(1-.28*H)*(.7+.3*Gt):1.49):$*(ht.timing?e<=6?1.4:1.08:(ht.large?1.49:1.24)*(j.length<=6?1.3:1)),_t=At,It=ht.hits>0||!!ht.blast,Rt=E;w=Math.min(s,Rt+qt);let lt=O?_:Bt?T:M;if(!st&&q<.64&&!ht.skipFlash&&ht.kind!=="ray"&&(ht.timing||!lt.has(Ot))&&ot(Ot,9*bt)){lt.add(Ot);let Y=w;O?(w=Qt===0?Y:Y-3,X(ut,q,bt,I,xt)):(w=Rt+Math.floor(qt*.18),(!ht.timing||ht.timing.mass||ht.slot===0&&ht.kind==="lobbed")&&V(ut,q,bt,xt),w=Qt===0?Y:Math.min(Y-1,Rt+Math.floor(qt*.44)),F(ut,q,bt*(ht.timing&&!ht.timing.mass?ht.slot>0?.56:.87:1),I,xt)),w=Y}if(q<.7){ht.kind==="ray"?G(ut,q,bt,I,st):O?k(ut,q,bt,I,st):Q(ut,Qt,bt,I,st);continue}let yt=ht.timing?ut:_t;if(b.get(yt)!==ut||!ot(_t,(ht.large?25:12)*bt))continue;b.delete(yt),ht.timing&&e>6&&(C*=ht.timing.mass?1-H*.5:.48);let Nt=ht.timing?(q-.7)*1.058/.3:Kt*1.058+(q>=1?pt:0);if(gp(ht,xt,st)){L(ut,Nt,bt);continue}if(w=Math.min(s,Rt+(rt&&q>=1?qt:Math.floor(qt*.24))),st||B(ut,Nt,bt*.8),ht.timing?.mass?C=Tt*Gt*(1-H*.66*Ve((Kt-.065)/.32)):ht.timing&&e>6&&(C=1-.66*Ve((Kt-.065)/.32)),!(q>=1)&&(w=Math.min(s,Rt+qt),et(ut,Kt,bt,xt,It,st,H),ht.kind==="ray"&&Kt<.18&&!st)){let Y=(1-Kt/.18)**2;Yl(ht)?P(7,Ot,At,bt*(1+2.24*Y),16721417,.64*Y):P(0,Ot,At,bt*.64,I,.41*Y)}}if(r.instanceCount=E,f.visible=E>0,E)for(let ut of[a,l,c,u])ut.clearUpdateRanges(),ut.addUpdateRange(0,E*ut.itemSize),ut.needsUpdate=!0}return{paint:ft,get count(){return E}}}function yp(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",u=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",h=Math.floor(a.x/i),f=Math.floor(a.z/i),d;for(let g=h-1;g<=h+1&&!d;g++)for(let y=f-1;y<=f+1&&!d;y++){let m=e.get(u+g+","+y);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(d=m)}d?r.sharedImpact=d:e.set(u+h+","+f,r)}}function vp(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function Mp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function bp(n,t,e,i=1/0){let s=t.filter(p=>p.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(p,v)=>{let S=new Mn({transparent:!0,depthTest:!1,depthWrite:!1,side:Ee,blending:Vr}),x=new ui(p,S,r);return x.count=0,x.instanceMatrix.setUsage(Rn),x.frustumCulled=!1,x.renderOrder=v,n.add(x),x},a=o(new Ir(.94,1,64).rotateX(-Math.PI/2),10),l=o(new Bs(1,20,12),9),c=o(new Bs(1,12,8),11),u=new se,h=new qe,f=[5696255,2528767,11270911].map(p=>new Ft(p)),d=[16764800,16751680,16772522].map(p=>new Ft(p)),g=(p,v,S,x,M)=>{p.setMatrixAt(v,u.makeScale(x,x,x).setPosition(S)),p.setColorAt(v,M)},y=s.some(p=>p.shot.timing?.mass),m=new Ft;return(p,v,S,x=!1)=>{let M=1-p;a.material.opacity=M**.55,l.material.opacity=.19*M,c.material.opacity=Math.max(0,1-p*2.7),y&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let T=0,_=p;if(!x&&(y||p>0&&p<1))for(let{shot:b,b:E}of s){let w=y&&b.timing?(S-b.timing.arrival)/1058:_;if(b.pendingImpact||!(w>0&&w<1))continue;let C=b.blast.radius*Math.sqrt(Math.min(1,w*1.35)),L=Math.max(e*.012,b.blast.radius*.26)*(1+w);if(v&&!v.intersectsSphere(h.set(E,Math.max(C,L))))continue;let P=b.underwater||b.blast.center.z<0?f:d;if(y){let A=1-w;g(a,T,E,C,m.copy(P[0]).multiplyScalar(A**.55)),g(l,T,E,C,m.copy(P[1]).multiplyScalar(.19*A));let R=Math.max(0,1-w*2.7);g(c,T,E,R?L:0,m.copy(P[2]).multiplyScalar(R))}else g(a,T,E,C,P[0]),g(l,T,E,C,P[1]),g(c,T,E,L,P[2]);if(++T===r)break}for(let b of[a,l,c])b.count=T,b.visible=T>0&&b.material.opacity>0,b.visible&&(b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0)}}function Sp({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,strength:u=.7,profile:h=ti.standard}){let f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),d=new Set(o.filter(W=>W.symbol?.shadow||["shadow","classified"].includes(W.observationLevel)).map(W=>W.id)),g=new Map(o.map(W=>[W.id,new z(W.x,W.z,W.y)])),y=new on().setFromPoints([...g.values()]),m=({x:W,y:St,z:Lt})=>new z(W,Lt,St);for(let{blast:W}of a)if(W){let St=m(W.center);y.expandByPoint(St.clone().addScalar(W.radius)),y.expandByPoint(St.clone().subScalar(W.radius))}let p=Math.max(6,y.getSize(new z).length()),v=new Bn;n.add(v);let S=[],x=[],M=[],T=[],_=new Map;function b(W,St,Lt){S.push(W.x,W.y,W.z,St.x,St.y,St.z),x.push(Lt.r,Lt.g,Lt.b,Lt.r,Lt.g,Lt.b)}let E=o.some(W=>W.form&&!W.projectileState&&W.beforeLayout&&JSON.stringify(W.form.layout)!==JSON.stringify(W.beforeLayout)),w=E?o.map(W=>W.form&&!W.projectileState&&W.beforeLayout?{...W,form:{...W.form,layout:W.beforeLayout}}:W):o,C=0,L=!0,P=0,A=1/0,R=Gl(v,[]),N=Hl(v,h.puffs),D=p*.013,X=a.some(W=>W.timing?.mass),F=new Map,V=vp(),B=1,G=1,Z=0;o.forEach(W=>{let St=g.get(W.id),Lt=!W.symbol?.shadow&&!["shadow","classified"].includes(W.observationLevel),vt=W.surface??0;if(Lt&&!W.projectileState&&St.y!==vt){let Wt=new z(St.x,vt,St.z);b(St,Wt,new Ft(8302525)),y.expandByPoint(Wt)}let Ct={p:St.clone(),origin:St,u:W,known:Lt,visible:!1,index:M.length,priority:0};M.push(Ct),F.set(W.id,Ct)});let k=new Map,Q=new Map,et=a.map((W,St)=>{let Lt=g.get(W.actorId),vt=W.blast?m(W.blast.center):g.get(W.targetId);if(W.blast&&!W.reentry){let Xt=new Ft(16763761),ve=p*.018;for(let gn of[new z(ve,0,0),new z(0,ve,0),new z(0,0,ve)])b(vt.clone().sub(gn),vt.clone().add(gn),Xt)}if(d.has(W.actorId)&&(W={...W,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),W.kind==="computer"&&F.get(W.actorId)?.u.branch==="air"){let Xt=-(Q.get(W.actorId)??-1);Q.set(W.actorId,Xt),W={...W,airLaunch:!0,releaseSide:Xt}}if(d.has(W.targetId)&&!W.blast&&(W={...W,pendingImpact:!0}),!W.hits&&!W.blast&&!W.ram&&!W.pendingImpact&&Math.abs(vt.y)<.01){let Xt=Number.isFinite(W.spread)?W:vt;if(!k.has(Xt)){let ve=new z(Lt.z-vt.z,0,vt.x-Lt.x);ve.lengthSq()||(ve.x=1),k.set(Xt,vt.clone().addScaledVector(ve.normalize(),p*(Number.isFinite(W.spread)?.095*W.spread:.079)))}vt=k.get(Xt)}let Ct=dp(Lt,vt,W),Wt=new on,Et=new z;for(let Xt=0;Xt<=h.segments;Xt++)Ct.getPoint(Xt/h.segments,Et),Wt.expandByPoint(Et),T.push(Et.x,Et.y,Et.z);y.union(Wt);let ne={curve:Ct,shot:W,a:Lt,b:vt,i:St,box:Wt.expandByScalar(p*.1)};return W.large&&(W.pendingImpact||W.reentry)&&_.set(W.reentry?W.actorId:W.targetId,ne),ne});for(let W of M)W.known&&W.u.projectileState&&(W.leg=_.get(W.u.id));X&&yp(et,D);let ft=mp(et,T,h.segments,d),j=t.layers.isEnabled(1);ft&&(t.layers.enable(1),v.add(ft.layer));let J=new Map;for(let{shot:W}of et)W.timing&&W.hits>0&&!W.pendingImpact&&J.set(W.targetId,Math.max(J.get(W.targetId)??0,W.timing.arrival));for(let{shot:W}of et)!W.timing&&W.hits>0&&J.has(W.targetId)&&J.set(W.targetId,Math.max(J.get(W.targetId),1242));let $=new Map;if(X){for(let W of o)Number.isFinite(W.replayHitMs)&&J.set(W.id,W.replayHitMs);for(let{shot:W}of et)if(W.timing?.mass&&!W.skipFlash){let{start:St,arrival:Lt}=W.timing,vt=W.kind==="ray"?St+(In-.085)*(Lt-St)/.615:St;$.set(W.actorId,Math.max($.get(W.actorId)??0,vt))}for(let W of o)["sunk","destroyed","rebuilding"].includes(W.status)&&$.has(W.id)&&J.set(W.id,Math.max(J.get(W.id)??1242,$.get(W.id)))}let ot=bp(v,et,p,h.waves);function st(W,St){let Lt=new he;return Lt.setAttribute("position",new $t(W,3)),Lt.setAttribute("color",new $t(St,3)),Lt}let pt=new Kn(st(S,x),new Vn({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));pt.renderOrder=5,v.add(pt);let H=Math.min(1,Math.max(0,u))/.7,tt=_p(v,h,et.length,H),it=y.getCenter(new z),rt=y.getBoundingSphere(new qe).radius,Mt=et.length===1&&_.size===1?M.find(W=>W.leg):null,mt=new z,ut=new z,ht=!1;function Ot(){ht=!1}e.addEventListener?.("start",Ot);function At(){if(!Mt||!ht||f?.matches)return;let{curve:W,shot:St}=Mt.leg,Lt=us(P,St);W.getPoint(Lt,ut);let vt=St.reentry?1-Lt*Lt:Lt*(2-Lt),Ct=vt*vt*(3-2*vt);ut.y+=p*(St.reentry?-.082*Math.sin(Math.PI*Lt):.105*(1-vt));let Wt=p*((St.reentry?1.26:.91)*(1-Ct)+.51*Ct);e.target.copy(ut),t.position.copy(ut).addScaledVector(mt,Wt/Math.min(1,t.aspect)),t.lookAt(ut)}function q(){qt=null,pt.material.opacity=.34,ft?.update(P,!1);let W=new z(.5,.65,1).normalize();if(o.length===2){let Xt=M[1].origin.clone().sub(M[0].origin);Xt.y=0,Xt.lengthSq()>.01&&(Xt.normalize(),W.set(-Xt.z,0,Xt.x),W.z<0&&W.negate(),W.addScaledVector(Xt,-.32),W.y=.61,W.normalize())}let St=new z().crossVectors(t.up,W).normalize(),Lt=new z().crossVectors(W,St),vt=Math.tan(t.fov*Math.PI/360),Ct=new z,Wt=Math.max(1.2,p*(o.length===2?.151:.105)),Et=Math.max(6,rt*1.26);function ne(Xt,ve,gn){Ct.set(Xt,ve,gn).sub(it),Et=Math.max(Et,Ct.dot(W)+Math.max((Math.abs(Ct.dot(St))+Wt)/(.89*vt*t.aspect),(Math.abs(Ct.dot(Lt))+Wt)/(.85*vt)))}for(let Xt=0;Xt<S.length;Xt+=3)ne(S[Xt],S[Xt+1],S[Xt+2]);for(let Xt=0;Xt<T.length;Xt+=3)ne(T[Xt],T[Xt+1],T[Xt+2]);for(let{origin:Xt}of M)ne(Xt.x,Xt.y,Xt.z);if(a.some(Xt=>Xt.blast)&&(Et=Math.max(Et,1.12*rt/Math.sin(Math.atan(vt*Math.min(1,t.aspect))))),B=Et,e.target.copy(it),t.position.copy(it).addScaledVector(W,Et),e.minDistance=.8,e.maxDistance=Math.max(Et*5,200),t.far=Math.max(1e4,Et*12),t.updateProjectionMatrix(),Mt){ht=!0;let{a:Xt,b:ve}=Mt.leg;mt.set(Xt.z-ve.z,0,ve.x-Xt.x),mt.z<0&&mt.negate(),mt.lengthSq()||(mt.z=1),mt.normalize(),mt.y=.88,mt.normalize(),At()}e.update(),r()}let qt=null;function Kt(W){let St=M.find(ve=>ve.u.id===W);if(!St?.known||!St.u.form?.layout?.plan)return;let{p:Lt,u:vt}=St;Ot(),qt=W,pt.material.opacity=.06,ft?.update(P,!0);let Ct=D*Math.max(1,vt.form.length),Wt=2.1-(vt.heading||0)*Math.PI/180,Et=new z(Math.sin(Wt),.68,Math.cos(Wt)).normalize(),ne=St.leg?St.leg.shot.reentry?66:23:vt.branch==="army"?4.9:3.65,Xt=Math.max(1.2,Ct*ne/Math.min(1,t.aspect*.73));e.target.copy(Lt),vt.branch!=="air"&&(e.target.y+=D*.34),t.position.copy(e.target).addScaledVector(Et,Xt),e.update(),r()}q();let Qt=new z,xt=new z,Gt=0,Tt=new se,Bt=new se,O=new qe,I=new fn,nt=new z,bt=[],_t=[],It={point:new z,tile(W){return nt.copy(W).applyMatrix4(Bt),Math.floor((1+nt.x)*i.clientWidth/112)+4096*Math.floor((1-nt.y)*i.clientHeight/112)}},Rt;function lt(W,St){return I.intersectsSphere(O.set(W,St))}let yt=[];if(X&&E)for(let[W,St]of o.entries()){if(!St.beforeLayout||!St.form||JSON.stringify(St.form.layout)===JSON.stringify(St.beforeLayout))continue;let Lt=St.branch==="air"?$.get(St.id)??568:J.get(St.id)??1242;yt.push({i:W,at:Lt})}let Nt=yt.length?w.slice():null;function Y(){let W=Nt??(C===2?o:w),St=[],Lt=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,vt=W.map((Et,ne)=>{!X&&C===1&&Et.branch==="air"&&(Et=o[ne]);let Xt={...Et,lod:"far"},ve=M[ne].p,gn=D*Math.max(1,Et.form?.length??1);if(!Et.form||Et.symbol?.shadow||!lt(ve,gn*3))return Xt;nt.copy(ve).applyMatrix4(t.matrixWorldInverse);let ei=2.8*gn*Lt/Math.max(.1,-nt.z);return ei>=h.midPx&&St.push({v:Xt,extent:ei}),Xt});St.sort((Et,ne)=>ne.extent-Et.extent);let Ct=0,Wt=0;for(let{v:Et,extent:ne}of St){let Xt=Et.form.kind==="city";Ct<h.detail&&ne>=h.nearPx&&(!Xt||h.shadow===2)?(Et.lod="near",Ct++):Wt<h.medium&&(!Xt||h.shadow>0)&&(Et.lod="medium",Wt++)}R.configure(vt,h.shadow),L=!1;for(let[Et,ne]of vt.entries())M[Et].far=ne.lod==="far"}function wt(W,St=!0,Lt=1/0){P=W,A=Lt,Z=uo(W,Lt),G=t.position.distanceTo(e.target)/B,ft?.update(W,qt!==null,G,Z);for(let ee of M)ee.priority=ee.u.id===qt?100:0;for(let ee of M)if(ee.leg){let{curve:oe,shot:Me}=ee.leg,Te=Me.timing?Yh(Z,Me):W,pe=us(Te,Me);ee.legTime=Te,ee.hidden=Me.reentry?Te>=.7:pe<=0,oe.getPoint(pe,Qt),qt===ee.u.id&&(xt.subVectors(Qt,ee.p),t.position.add(xt),e.target.add(xt)),ee.p.copy(Qt),oe.getPoint(Math.min(1,pe+.002),xt).sub(oe.getPoint(Math.max(0,pe-.002),Qt)),ee.pitch=Math.atan2(xt.y,Math.hypot(xt.x,xt.z))}At(),t.updateMatrixWorld();let vt=Tt;Bt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),vt.equals(Bt)||(L=!0,vt.copy(Bt)),I.setFromProjectionMatrix(Bt);let Ct=!!f?.matches,Wt=Math.max(0,(W-.7)/.3);ot(Ct||!H?0:Wt,I,Z,Ct||!H);let Et=Math.min(1,Wt/.91),ne=W>=.7?2:W>=.32?1:0;if(X)for(let{i:ee,at:oe}of yt){let Me=Z>=oe?o[ee]:w[ee];Nt[ee]!==Me&&(Nt[ee]=Me,L=!0)}else E&&C!==ne&&(C=ne,L=!0);L&&Y(),R.begin(X?1:1-Et*Et*(3-2*Et)),N.begin(h.density);let Xt=0;for(let[ee,oe]of M.entries()){let{p:Me,origin:Te,u:pe,known:Tn}=oe;if(oe.hidden){oe.visible=!1;continue}oe.leg||Me.copy(Te);let Ln=J.get(pe.id),cn=Ln===void 0?W<.7:Z<Ln,Ke=Ln===void 0?Et:Math.min(1,Math.max(0,(Z-Ln)/963)),hn=Ke*Ke*(3-2*Ke),nn=Tn?cn?pe.beforeStatus:pe.status:void 0,Kl=Tn&&(cn?pe.beforeFire:pe.fire),xi=D,_i=0,Dn=!1,Zs=nn==="sunk"&&pe.navalKind==="air";if(oe.leg)_i=oe.pitch,xi*=1.46;else if(nn==="destroyed"&&pe.projectileState){oe.visible=!1;continue}else if(nn==="destroyed"&&pe.branch!=="air"||nn==="rebuilding")xi*=1-hn,Dn=Ke>=1,Dn&&(xi=D);else if(nn==="sunk"&&pe.navalKind==="land")Dn=!0;else if(nn==="sunk"&&!Zs)Dn=Ke>=1||pe.beforeStatus==="sunk",Dn||(Me.y-=hn*D*5,xi*=1-hn*.35,_i=-.9*hn);else if(Zs||nn==="destroyed"&&pe.branch==="air"){let ds=pe.surface??0,U=(K,dt)=>{K.copy(Te),K.y+=(ds-Te.y)*dt*dt};if(U(Me,Ke),_i=-1.25*Ke,lt(Me,D*12))for(let K=1;K<=10;K++){let dt=Ke-K*.054;if(dt<0)break;U(Qt,dt),N.puff(Qt.x,Qt.y,Qt.z,D*(.34+K*.055)*(1-(X?Ke:Wt)),K%2?3422528:5329753)}Ke>=1&&(Dn=!0,_i=0)}else if(Me.y>=0&&lt(Me,D*12)){let ds=oe.far?Math.floor(W*6*h.farHz)/h.farHz:W*6;N.damage(Me,D,ds,nn==="heavy",Kl,pe.branch==="air"?pe.heading??0:null)}if(oe.visible=lt(Me,D*3*Math.max(1,pe.form?.length??1)),!oe.visible)continue;(!Dn||Xt++<h.wrecks)&&R.set(ee,Me,xi,_i,Dn);let jl=Zs||pe.branch==="air"?"\u589C\u843D":nn==="sunk"&&pe.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";oe.caption=!oe.leg||oe.legTime>=.7||oe.legTime<.085||qt===pe.id,oe.text=Tn?pe.name+"  \xB7  "+(Dn?jl:Me.y===Te.y?pe.level:(Me.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(Me.y).toFixed(1)):pe.name}R.finish(),R.animate(W*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(R.models)&&(s.domElement.dataset.fieldModels=R.models),bt.length=0;function ve(ee,oe){let Me=F.get(ee);Me?.known&&oe>Me.priority&&(Me.priority=oe)}let gn=X&&qt===null&&G>.56,ei=gn?Math.min(1,(G-.56)/.34):0;for(let ee of et){if(!I.intersectsBox(ee.box))continue;let oe=ee.time=ee.shot.timing?Yh(Z,ee.shot):P;oe<.04||oe>=1&&(Ct||!Number.isFinite(Lt))||oe>=.7&&(ee.shot.pendingImpact||!lt(ee.b,p*(ee.shot.large?.68:.18)))||oe>1.57||(oe<.7&&(ee.progress=us(oe,ee.shot)),!(oe<.7&&ee.shot.kind!=="ray"&&!lt(ee.curve.getPoint(ee.progress,Qt),p*.23)&&(oe>=.47||!lt(ee.a,p*.13)))&&(oe<.7&&!ee.shot.skipFlash&&ve(ee.shot.actorId,oe<.3?5:2),!ee.shot.pendingImpact&&oe>=.38&&oe<.88&&ve(ee.shot.targetId,oe<.7?3:ee.shot.hits?8:4),!(gn&&oe>=.7&&ee.sharedImpact&&lt(ee.sharedImpact.b,0))&&bt.push(ee)))}if(X&&V(bt,It,ei),tt.paint(bt,W,D,lt,Ct,Lt,ei),Gt=pp(W,bt,H,Ct,lt),l){let ee=0;if(!Ct&&H)for(let{a:oe,b:Me,shot:Te,time:pe}of bt){let Tn=pe<.7,Ln=Tn?Te.kind==="ray"?Math.max(0,1-Math.abs(pe-In)*12):Math.max(0,1-Math.max(0,pe-.08)/.14):Math.max(0,1-(pe-.7)/(Te.timing?.045:.13));if(!Ln||Tn&&Te.reentry)continue;let cn=Tn?oe:Me;if(Te.underwater||Math.abs(cn.y)>.02||!lt(cn,D*10)||(Tn?Te.skipFlash:!Te.hits&&!Te.blast||Te.pendingImpact))continue;let Ke=!1;for(let hn=0;hn<ee;hn++)if(l[hn].x===cn.x&&l[hn].y===cn.z){l[hn].w=Math.max(l[hn].w,Ln*H),Ke=!0;break}if(!Ke&&(l[ee++].set(cn.x,cn.z,D*(Tn?9:13),Ln*H),ee>=l.length))break}for(;ee<l.length;ee++)l[ee].w=0}N.finish(),St&&r()}function gt(){let W=i.clientWidth,St=i.clientHeight;Rt??=wl(i,!0);let Lt=Mp(M.length,h.labels,W,St,G);Rt.start(W,St,c,{x:e.target.x,y:e.target.z},Lt),_t.length=0;for(let Ct of M)!Ct.visible||!Ct.caption||(Qt.copy(Ct.p).project(t),!(Math.abs(Qt.x)>1||Math.abs(Qt.y)>1||Math.abs(Qt.z)>1)&&(Ct.px=(1+Qt.x)*W/2,Ct.py=(1-Qt.y)*St/2,Ct.rank=Ct.priority*2+1-Qt.z,_t.push(Ct)));(M.length>18||qt!==null)&&_t.sort((Ct,Wt)=>Wt.rank-Ct.rank||Ct.index-Wt.index);let vt=M.length<=8?Math.min(71,St*.125):24;for(let Ct of _t){let Wt=M.length>18&&G>.68&&Ct.priority<8?Ct.u.name:Ct.text;Rt.caption(Ct.px,Ct.py,Wt,Ct.known?Ct.u.side:"unknown",vt,qt===Ct.u.id)}Rt.finish()}function Ut(){wt(P,!1,A)}function Dt(W){let St=X&&Number.isFinite(Z)&&Z>2300?1+(Z-2300)*.3/1058:P,Lt=s?.domElement;return X&&s?.software&&Lt?.style?(Jh(t,St,Gt,()=>{let vt=t.projectionMatrix.elements,Ct=Gt?-vt[8]*i.clientWidth*.5+"px "+vt[9]*i.clientHeight*.5+"px":"";Lt.style.translate!==Ct&&(Lt.style.translate=Ct)}),W()):Jh(t,St,Gt,W)}return{paint:wt,names:gt,home:q,inspect:Kt,refresh:Ut,draw:Dt,lighting:R.lighting,dispose(){ft&&!j&&t.layers.disable(1),e.removeEventListener?.("start",Ot),N.dispose(),R.dispose(),e.dispose(),Rt?.dispose(),v.traverse(W=>{W.geometry?.dispose(),W.material?.dispose(),W.isInstancedMesh&&W.dispose()}),n.remove(v)}}}var jh=new WeakMap;function wp(n,t,e,i,s,r){let o=n&&jh.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(jh.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(jh.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var Jl=40,fs=236,Tp=22,_v=.055,yv=n=>Math.max(0,Math.min(n,1));function vv(n){return n=yv(n),n*n*(3-2*n)}function Mv(n){let t=vv(n),e=fs*Math.pow(Tp/fs,t);return{x:Jl*(1-e/fs)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Ap(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Ep(){let n=[],t=[],e=new Ft;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let u=0;u<3;u++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,u){i(o,a,l,u),i(o,l,c,u)}function r(){let o=new he;return o.setAttribute("position",new $t(n,3)),o.setAttribute("color",new $t(t,3)),new Ce(o,new Mn({vertexColors:!0,side:Ee}))}return{tri:i,quad:s,mesh:r}}function bv(n){let t=Ep(),e=Ap(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=fs-r,a=Jl*(o/fs)+Math.sin(2*Math.PI*Math.log(r/fs)/Math.log(Tp/fs))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),u=.04+(.06+.095*e())*l,h=e(),f=h<.37?8885164:h<.7?11318728:12634841,d=[],g=(e()-.5)*.08;for(let y=0;y<7;y++){let m=y*2*Math.PI/7,p=l*(.56+.44*e()),v=p*Math.cos(m);d.push([c+v,u+g*v,r+p*Math.sin(m)*.68])}for(let y=0;y<7;y++){let m=d[y],p=d[(y+1)%7],v=[m[0],0,m[2]],S=[p[0],0,p[2]];t.tri([c,u,r],m,p,f),t.quad(m,p,S,v,i[y%3]);let x=[v[0]-.14,0,v[2]+u*.81];t.quad(v,S,[S[0]-.14,0,S[2]+u*.81],x,2568521),y<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function Sv(){let n=Ep(),t=2371652,e=1186861,i=6186877,s=Ap(1401);function r(c,u,h,f=8,d=t){for(let g=0;g<f;g++){let y=(g-.5)*Math.PI*2/f,m=(g+.5)*Math.PI*2/f,p=[u*Math.cos(y),c,u*Math.sin(y)],v=[u*Math.cos(m),c,u*Math.sin(m)],S=[p[0],c+h,p[2]],x=[v[0],c+h,v[2]];n.quad(p,v,x,S,g%3===0?i:g%3===1?d:e),n.tri([0,c+h,0],S,x,10265523)}}function o(c,u,h,f=t){let d=new z(...c),g=new z(...u),y=g.clone().sub(d).normalize(),p=(Math.abs(y.y)>.95?new z(1,0,0):new z(0,1,0)).cross(y).normalize().multiplyScalar(h),v=y.cross(p).normalize().multiplyScalar(h),S=p;for(let x of[v,p.clone().negate(),v.clone().negate(),p])n.quad(d.clone().add(S).toArray(),d.clone().add(x).toArray(),g.clone().add(x).toArray(),g.clone().add(S).toArray(),f),S=x}function a(c,u,h,f,d){for(let g=0;g<d;g++){let y=(m,p)=>{let v=Math.PI*(.5+m)/2,S=(g+p)/d,x=h+(f-h)*S;return[Math.cos(v)*x,c+S*u,Math.sin(v)*x]};for(let m=0;m<4;m++){let p=y(m,0),v=y(m+1,0);o(p,y(m,1),.076,m<2?e:t),o(p,v,.044),o(p,y(m+1,1),.03),o(v,y(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let u=c*2*Math.PI/17,h=Math.cos(u),f=Math.sin(u);o([1.32*h,5.32,1.32*f],[1.32*h,5.42,1.32*f],.061,s()<.77?16765850:e),o([1.78*h,4.7,1.78*f],[1.78*h,4.99,1.78*f],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let u=11.53-c*.49,h=.38+c*.19;o([-h,u,0],[h,u,0],.034);for(let f of[-1,1])o([f*h,u,0],[f*h,u+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,u,h,f]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(g,y)=>{let m=g*Math.PI/7,p=h*y*Math.cos(m),v=h*y*Math.sin(m),S=h*y*y*.35;return[c+f*(.71*S-.47*p-.51*v),u+.5*S+.86*p,.31+.5*S-.32*p+.79*v]};for(let g=0;g<14;g++)n.tri(d(g,.54),d(g+1,.54),d(0,0),t),n.quad(d(g,.54),d(g+1,.54),d(g+1,1),d(g,1),g%3===1?i:t),g%5===0&&o(d(g,1),[c+f*h*.81,u+h*.58,.31+h*.56],.015);o([0,u-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=Jl,l}function wv(n){let t=new Gn(1500,1500);t.rotateX(-Math.PI/2);let e=new Ue({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Al}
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
    }`}),i=new Ce(t,e);return i.position.y=-_v,i}function Tv(n="standard",t=!1){let e=Fl({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new We(47,16/9,.09,850),r=new Yi,o={value:0},a=n==="low"||e.software,l=bv(a?280:n==="high"?720:510),c=Sv();r.add(l,c),e.software||r.add(wv(o));let u=e.software?null:e.getContext(),h,f=new z;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,p){if(h){if(u.clientWaitSync(h,0,0)===u.TIMEOUT_EXPIRED)return null;u.deleteSync(h),h=null}let v=Mv(m);return s.position.set(v.x,v.y,v.z),o.value=p,e.render(r,s),u&&i.isConnected&&(h=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0)),f.set(Jl,13,0).project(s),{x:(f.x+1)*.5,y:(1-f.y)*.5}}function y(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();h&&u.deleteSync(h),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:d,dispose:y,canvas:i,software:!!e.software}}function Cp(n,t=!1){let e=Fl({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new Yi,r=new Br(16773331,2);r.position.set(-5,8,3);let o=new Fr(14085631,6452611,1.7);s.add(r,o);let a=new Dr({vertexColors:!0,flatShading:!0,roughness:.88,side:Ee}),l=new Ce(new he,a),c=new We,u=new Pi,h=new rn(512,288),f=Array.from({length:4},()=>new we(0,0,1,0)),d=new Ue({uniforms:{flashes:{value:f},glare:{value:1},refl:{value:h.texture},reflecting:{value:!1},resolution:{value:new Pt},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Al}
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
  }`,side:Ee}),g=new Ce(new he,d);g.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",g.userData.surface="water",s.add(l,g);let y=Kd(s,d,r,o,n),m=wd(n);a.onBeforeCompile=C=>{for(let L of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])C.uniforms[L]=d.uniforms[L];C.vertexShader=`varying vec3 groundPoint;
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
   #include <opaque_fragment>`)};let p=Zd(),v=new z,S=new z,x=ti.standard;s.add(r.target),e.shadowMap.type=ts,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function M(C){x=Wd(C),e.software&&(x=Hd(x));let L=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==L&&e.setPixelRatio(L),h.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}M();function T(C,L=!0,P=C,A="grid"){let R=p.get(P,JSON.stringify([x.name,A,L]),x.terrainSlots,()=>jd(Yd(typeof C=="function"?C():C,x.terrain),L,new Ft).map((N,D)=>{let X=new he;return X.setAttribute("position",new Ne(N.position,3)),X.setIndex(new Ne(N.indices,1)),D===0&&X.setAttribute("color",new Ne(N.colors,3)),X}));for(let[N,D]of[l,g].entries())D.geometry=R[N],D.visible=D.geometry.index.count>0;i.dataset.terrainHits=p.hits}let _=-1/0;function b(C,L=!0,P=!1){let A=L&&x.reflection>0&&(C.isPerspectiveCamera||x.shadow===2)&&C.position.y>0&&g.visible;if(d.uniforms.reflecting.value=!!A,r.castShadow){let N=d.uniforms.range.value,D=r.shadow.camera;S.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(N*2).add(r.target.position),Object.assign(D,{left:-N,right:N,top:N,bottom:-N,near:.1,far:4*N}),D.updateProjectionMatrix(),e.shadowMap.needsUpdate=!P}d.uniforms.resolution.value.set(i.width,i.height);let R=d.uniforms.clock.value;if(A&&(!P||R<_||R-_>=.8/x.farHz)){_=R;let N=C.isPerspectiveCamera?c:u;N.copy(C,!1),N.layers.disable(1),N.userData.reflection=!0,N.position.y*=-1,C.getWorldDirection(v),v.y*=-1,N.lookAt(v.add(N.position)),g.visible=!1,e.setRenderTarget(h);try{e.render(s,N)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,C,P):e.render(s,C),r.castShadow&&r.position.copy(S)}function E(){i.style.visibility="hidden",i.style.translate="";for(let C of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[C];m.dispose();for(let C of f)C.w=0;_=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function w(){p.clear(),h.dispose(),m.dispose(),y.dispose(),r.shadow.dispose();for(let C of[l,g])C.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:b,target:h,world:y,stars:m,reflections:f,renderer:e,canvas:i,scene:s,ground:l,ocean:g,terrain:T,configure:M,resetReplay:E,dispose:w}}function Rp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:Rl(n)}function Pp(n,t,e,i,s,r,o,a,l=!1){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),l||n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function Ip(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function ew(n,t=!1,e=!1){let i=Cp(n,t),{scene:s,renderer:r,canvas:o,ground:a,ocean:l}=i,c=e?null:wl(n),u=new Pi(-1,1,1,-1,.1,1e5),h=new z,f=Gl(s,[]),d=Lh(s),g,y,m,p,v=ti.standard,S=[],x,M=[],T,_=!1,b=-1/0,E=!1,w=!1,C=1,L=Xd();function P(){cancelAnimationFrame(T),T=0}function A(D){if(!L.due(D)){T=requestAnimationFrame(A);return}R(D,w)}function R(D,X=!1){if(T=0,Pp(i,d,m,g,y,u,p,D/1e3,e),f.animate(D*.001),x&&(E||D-b>=1e3/v.farHz)){b=D,x.begin(C,v.puffs);for(let V of M){if(x.full)break;let B=V.far?Math.floor(D*v.farHz/1e3)/v.farHz:D/1e3;md(x,V,B,C)}x.finish()}i.render(u,!0,X);let F=String((x?.count??0)+d.count+(r.weatherCount??0));o.dataset.particles!==F&&(o.dataset.particles=F),_&&(T=requestAnimationFrame(A))}function N({weather:D,basis:X,center:F,width:V,height:B,zoom:G,vertical:Z,grid:k,colored:Q,items:et,opacity:ft,submerged:j,motion:J,crt:$,quality:ot,frameRate:st,terrainSource:pt,terrainKey:H,reveal:tt=1}){v=i.configure(ot),m=Rp(D),d.configure(m,v.weather),g=F,y=Math.hypot(V,B)/(G*X.k*X.down)/2,p=i.world.set(m,F,y,e?0:$,J,v.name),Ip(o,m,p),f.lighting(m?.period,p.cover,p,m),s.fog.density=0,k&&i.terrain(k,Q,H==null?k:pt,H),a.scale.y=Z,a.material.transparent=ft<1,a.material.opacity=ft,l.material.transparent=ft<1||j,l.material.opacity=ft,l.material.uniforms.tint.value=j?.38:Q?1:.55,l.material.uniforms.alpha.value=ft*(j?.54:1);let{c:it,s:rt,k:Mt,down:mt,up:ut}=X;(o.width!==Math.floor(V*r.getPixelRatio())||o.height!==Math.floor(B*r.getPixelRatio()))&&r.setSize(V,B,!1),u.right=V/(2*G*Mt),u.left=-u.right,u.top=B/(2*G*Mt),u.bottom=-u.top,u.position.set(F.x+rt*ut*5e4,mt*5e4,F.y+it*ut*5e4),u.lookAt(F.x,0,F.y),u.updateProjectionMatrix(),u.updateMatrixWorld(),et&&(S=et);let{visible:ht,detailed:Ot,medium:At,wrecks:q,culled:qt}=qd(S,{basis:X,center:F,width:V,height:B,vertical:Z,zoom:G},v);if(tt<.42)for(let Tt of ht)Tt.form=null,Tt.lod="far";if(c?.start(V,B,D,F,v.labels),c&&tt>.8)for(let Tt of ht)c.caption(V/2+Tt.px,B/2+Tt.py,Tt.name,Tt.side,Math.min(B*.26,Math.max(14,Tt.extent*.68+6)));c?.finish(),f.configure(ht,v.shadow,S),f.begin(),M=[],b=-1/0,ht.forEach((Tt,Bt)=>{h.set(Tt.x,Tt.worldY,Tt.y),f.set(Bt,h,Tt.size*(Tt.form?.kind?Math.min(1,.52+tt*.55):1),Tt.flood?.18:0,Tt.wreck),!Tt.wreck&&(Tt.heavy||Tt.fire)&&M.push({...Tt,point:h.clone()})}),f.finish(),E=M.some(Tt=>!Tt.far);let Kt=M.reduce((Tt,Bt)=>Tt+(Bt.form?.ship&&!Bt.far&&Bt.extent>=16?(Bt.heavy?16:10)+(Bt.fire?25:0):(Bt.heavy?5:0)+(Bt.fire?9:0)),0);if(C=Math.max(.01,Math.min(v.density,(v.puffs-M.length*2)/Math.max(1,Kt))),!x&&M.length){let Tt=new Bn;Tt.userData.chartDamage=!0,s.add(Tt),x=Hl(Tt,r.software?v.puffs:e?ti.standard.puffs:ti.high.puffs)}Object.assign(o.dataset,{fieldModels:f.models,units:S.length,visibleUnits:ht.length,detailed:Ot,medium:At,culled:qt,wrecks:q,smoke:M.filter(Tt=>Tt.heavy).length,fires:M.filter(Tt=>Tt.fire).length,flooding:ht.filter(Tt=>Tt.flood).length});let Qt=Tt=>Tt==="aurora"||Tt==="thunderstorm";w=!f.moving&&!Qt(m?.base)&&!m?.fronts?.some(Tt=>Qt(Tt.weather))&&(!M.length||r.software&&"incident"),_=J&&(!r.software&&l.visible||f.moving||M.length>0||d.active()||r.software&&(p.weather!=="clear"||m?.fronts?.length>0)),P();let Gt=document.timeline?.currentTime??performance.now();L.reset(st,Gt),R(Gt)}return{update:N,suspend:P,dispose(){c?.dispose(),d.dispose(),_=!1,P(),f.dispose(),x?.dispose(),i.dispose()}}}function nw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return wp(c,n,o,a,Cp,u=>Av(u,n,t,e,i,s,r,o,l))}function Av(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:u,canvas:h}=n,f=n.configure(a),d=Rp(r);n.terrain(e);let g=new We(42,1,.1,1e5),y=new kl(g,h),m=V=>V==="aurora"||V==="thunderstorm",p=u.software&&s.some(V=>V.timing?.mass)&&!m(d?.base)&&!d?.fronts?.some(V=>m(V.weather))?"replay":!1,v=Lh(c);v.configure(d,f.weather);let S=new kr(1e3,100,5806509,4884377);S.visible=!1,S.position.set(i[0].x,.05,i[0].y),c.add(S);let x=matchMedia("(prefers-reduced-motion: reduce)"),M,T,_=!1,b=!1,E=!1,w=0,C,L,P;function A(){!T&&!_&&(T=requestAnimationFrame(()=>{if(T=0,_)return;let V={x:y.target.x,y:y.target.z},B=g.position.distanceTo(y.target),G=!x.matches;(!C||V.x!==L.x||V.y!==L.y||B!==P||C.motion!==G)&&(C=n.world.set(d,V,B,o,G,f.name),P=B,L=V,Ip(h,d,C),M?.lighting(d?.period,C.cover,C,d)),(b||!E)&&(M?.refresh(),b=!1,E=!0),Pp(n,v,d,V,B,g,C,w*6),M.draw(()=>n.render(g,i.length<=f.medium,p)),M.names(),h.style.visibility&&(h.style.visibility=""),h.dataset.particles=v.count+(u.weatherCount??0)}))}function R(){b=!0,A()}function N(){if(_)return;let V=t.clientWidth||1,B=t.clientHeight||1;V===D&&B===X||(D=V,X=B,u.setSize(V,B,!1),g.aspect=V/B,g.updateProjectionMatrix(),R())}let D,X;N();let F=new ResizeObserver(N);F.observe(t),y.addEventListener("change",R);try{M=Sp({scene:c,camera:g,controls:y,view:t,renderer:u,schedule:A,units:i,shots:s,profile:f,strength:l,weather:r,reflections:u.software?null:n.reflections})}catch(V){throw F.disconnect(),cancelAnimationFrame(T),y.dispose(),v.dispose(),c.remove(S),S.dispose(),V}return{...M,paint(V,B){_||(w=V+(V>=1&&Number.isFinite(B)?B/6:0),b=!1,M.paint(V,!0,B))},grid(){S.visible=!S.visible,A()},dispose(){_=!0,F.disconnect(),cancelAnimationFrame(T),y.removeEventListener("change",R),c.remove(S),S.dispose(),v.dispose(),M.dispose()}}}export{ew as chart,Tv as makePassage,sy as makePlates,nw as play,Cp as stage};
