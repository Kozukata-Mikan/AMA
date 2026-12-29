/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,Wc=1,Yu=2;var ls=1,Zu=2,Js=3,ki=0,gn=1,Oe=2,cs=0,js=1,Jr=2,Xc=3,qc=4,Oa=5;var hs=100,Ju=101,ju=102,Ku=103,$u=104,Qu=200,Ba=201,tf=202,ef=203,Yc=204,jr=205,nf=206,sf=207,rf=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,Qo=0,ta=1,ea=2,Os=3,na=4,ia=5,sa=6,ra=7,ka=0,ff=1,df=2,ii=0,Zc=1,Jc=2,jc=3,Kc=4,$c=5,Qc=6,th=7;var eh=300,us=301,Ks=302,za=303,Va=304,Ii=1e3,ti=1001,oa=1002,sn=1003,pf=1004;var Kr=1005;var Ge=1006,Ga=1007;var xn=1008;var Mn=1009,nh=1010,ih=1011,$s=1012,Ha=1013,jn=1014,Fn=1015,Kn=1016,Wa=1017,Xa=1018,fs=1020,sh=35902,rh=35899,oh=1021,ah=1022,$n=1023,mi=1026,yi=1027,zi=1028,qa=1029,Vi=1030,Ya=1031;var Za=1033,$r=33776,Qr=33777,to=33778,eo=33779,Ja=35840,ja=35841,Ka=35842,$a=35843,Qa=36196,tl=37492,el=37496,nl=37488,il=37489,no=37490,sl=37491,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,yl=36492,vl=36494,Ml=36495,bl=36283,Sl=36284,io=36285,wl=36286;var gr=2300,aa=2301,Ko=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var mf=3200;var so=0,gf=1,vi="",En="srgb",xr="srgb-linear",_r="linear",Ce="srgb";var $o=7680;var xf=519,_f=512,yf=513,vf=514,lh=515,Mf=516,bf=517,ch=518,hh=519,Sf=35044,On=35048;var uh="300 es",Un=2e3,Bs=2001;function Hp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=yr("canvas");return n.style.display="block",n}var hu={},ks=null;function fh(...n){let t="THREE."+n.shift();ks?ks("log",t,...n):console.log(t,...n)}function Tf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=Tf(n);let t="THREE."+n.shift();if(ks)ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=Tf(n);let t="THREE."+n.shift();if(ks)ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ur(...n){let t=n.join(" ");t in hu||(hu[t]=!0,se(...n))}function Af(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ef={[Qo]:Qo,[ea]:sa,[na]:na,[Os]:ia,[ta]:ta,[sa]:ea,[ra]:ra,[ia]:Os},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,fr=Math.PI/180,zs=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function dh(n,t){return(n%t+t)%t}function Xp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qp(n,t,e){return n!==t?(e-n)/(t-n):0}function dr(n,t,e){return(1-e)*n+e*t}function Yp(n,t,e,i){return dr(n,t,1-Math.exp(-e*i))}function Zp(n,t=1){return t-Math.abs(dh(n,t*2)-t)}function Jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Kp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $p(n,t){return n+Math.random()*(t-n)}function Qp(n){return n*(.5-Math.random())}function tm(n){n!==void 0&&(uu=n);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(n){return n*fr}function nm(n){return n*zs}function im(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,t){if(t.constructor===Float32Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rf(n,t){if(t.constructor===Float32Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Mi={DEG2RAD:fr,RAD2DEG:zs,generateUUID:ds,clamp:xe,euclideanModulo:dh,mapLinear:Xp,inverseLerp:qp,lerp:dr,damp:Yp,pingpong:Zp,smoothstep:Jp,smootherstep:jp,randInt:Kp,randFloat:$p,randFloatSpread:Qp,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:ph,setQuaternionFromProperEuler:rm,normalize:Rf,denormalize:Cf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*b;m<0&&(u=-u,d=-d,g=-g,b=-b,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);p=Math.sin(p*M)/v,a=Math.sin(a*M)/v,l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+b*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+b*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new G,fu=new an,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],b=s[0],m=s[3],p=s[6],M=s[1],v=s[4],x=s[7],y=s[2],w=s[5],_=s[8];return r[0]=o*b+a*M+l*y,r[3]=o*m+a*v+l*w,r[6]=o*p+a*x+l*_,r[1]=c*b+h*M+f*y,r[4]=c*m+h*v+f*w,r[7]=c*p+h*x+f*_,r[2]=u*b+d*M+g*y,r[5]=u*m+d*v+g*w,r[8]=u*p+d*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*c-h*i)*b,t[2]=(a*i-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(i*l-c*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new de,du=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:t,whitePoint:i,transfer:_r,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}var ye=om();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=yr("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?la.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var lm=0,fc=new G,yn=class n extends qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ti,s=ti,r=Ge,o=xn,a=$n,l=Mn,c=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ds(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=eh;yn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(d+1)/2,y=(p+1)/2,w=(h+u)/4,_=(f+b)/4,S=(g+m)/4;return v>x&&v>y?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=_/i):x>y?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=S/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=_/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-b)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vr=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,b,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,b,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,b=c*f;e[0]=u+b*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ti.crossVectors(i,Tn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ti.crossVectors(i,Tn)),Ti.normalize(),Ao.crossVectors(Tn,Ti),s[0]=Ti.x,s[4]=Ao.x,s[8]=Tn.x,s[1]=Ti.y,s[5]=Ao.y,s[9]=Tn.y,s[2]=Ti.z,s[6]=Ao.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],b=i[6],m=i[10],p=i[14],M=i[3],v=i[7],x=i[11],y=i[15],w=s[0],_=s[4],S=s[8],E=s[12],T=s[1],R=s[5],P=s[9],D=s[13],A=s[2],L=s[6],O=s[10],I=s[14],H=s[3],U=s[7],z=s[11],V=s[15];return r[0]=o*w+a*T+l*A+c*H,r[4]=o*_+a*R+l*L+c*U,r[8]=o*S+a*P+l*O+c*z,r[12]=o*E+a*D+l*I+c*V,r[1]=h*w+f*T+u*A+d*H,r[5]=h*_+f*R+u*L+d*U,r[9]=h*S+f*P+u*O+d*z,r[13]=h*E+f*D+u*I+d*V,r[2]=g*w+b*T+m*A+p*H,r[6]=g*_+b*R+m*L+p*U,r[10]=g*S+b*P+m*O+p*z,r[14]=g*E+b*D+m*I+p*V,r[3]=M*w+v*T+x*A+y*H,r[7]=M*_+v*R+x*L+y*U,r[11]=M*S+v*P+x*O+y*z,r[15]=M*E+v*D+x*I+y*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],b=t[7],m=t[11],p=t[15],M=l*d-c*u,v=a*d-c*f,x=a*u-l*f,y=o*d-c*h,w=o*u-l*h,_=o*f-a*h;return e*(b*M-m*v+p*x)-i*(g*M-m*y+p*w)+s*(g*v-b*y+p*_)-r*(g*x-b*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],b=t[13],m=t[14],p=t[15],M=e*a-i*o,v=e*l-s*o,x=e*c-r*o,y=i*l-s*a,w=i*c-r*a,_=s*c-r*l,S=h*b-f*g,E=h*m-u*g,T=h*p-d*g,R=f*m-u*b,P=f*p-d*b,D=u*p-d*m,A=M*D-v*P+x*R+y*T-w*E+_*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return t[0]=(a*D-l*P+c*R)*L,t[1]=(s*P-i*D-r*R)*L,t[2]=(b*_-m*w+p*y)*L,t[3]=(u*w-f*_-d*y)*L,t[4]=(l*T-o*D-c*E)*L,t[5]=(e*D-s*T+r*E)*L,t[6]=(m*x-g*_-p*v)*L,t[7]=(h*_-u*x+d*v)*L,t[8]=(o*P-a*T+c*S)*L,t[9]=(i*T-e*P-r*S)*L,t[10]=(g*w-b*x+p*M)*L,t[11]=(f*x-h*w-d*M)*L,t[12]=(a*E-o*R-l*S)*L,t[13]=(e*R-i*E+s*S)*L,t[14]=(b*v-g*y-m*M)*L,t[15]=(h*y-f*v+u*M)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,b=o*h,m=o*f,p=a*f,M=l*c,v=l*h,x=l*f,y=i.x,w=i.y,_=i.z;return s[0]=(1-(b+p))*y,s[1]=(d+x)*y,s[2]=(g-v)*y,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+v)*_,s[9]=(m-M)*_,s[10]=(1-(u+b))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Bs)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Un,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===Un)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Bs)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new G,Gn=new fe,cm=new G(0,0,0),hm=new G(1,1,1),Ti=new G,Ao=new G,Tn=new G,mu=new fe,gu=new an,ei=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,xu=new G,ws=new an,ci=new fe,Eo=new G,ir=new G,fm=new G,dm=new an,_u=new G(1,0,0),yu=new G(0,1,0),vu=new G(0,0,1),Mu={type:"added"},pm={type:"removed"},Ts={type:"childadded",child:null},dc={type:"childremoved",child:null},Je=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new ei,i=new an,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new de}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Eo.copy(t):Eo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ir,Eo,this.up):ci.lookAt(Eo,ir,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ci),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new G(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Co={h:0,s:0,l:0};function pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=dh(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return ye.workingToColorSpace(fn.copy(this),t),Math.round(xe(fn.r*255,0,255))*65536+Math.round(xe(fn.g*255,0,255))*256+Math.round(xe(fn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=En){ye.workingToColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Co);let i=dr(Ai.h,Co.h,e),s=dr(Ai.s,Co.s,e),r=dr(Ai.l,Co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ot;Ot.NAMES=Pf;var br=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new G,hi=new G,mc=new G,ui=new G,As=new G,Es=new G,bu=new G,gc=new G,xc=new G,_c=new G,yc=new Ue,vc=new Ue,Mc=new Ue,Pi=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),hi.subVectors(i,e),mc.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(hi),l=Hn.dot(mc),c=hi.dot(hi),h=hi.dot(mc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),hi.subVectors(t,e),Hn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,i),Es.subVectors(r,i),gc.subVectors(t,i);let l=As.dot(gc),c=Es.dot(gc);if(l<=0&&c<=0)return e.copy(i);xc.subVectors(t,s);let h=As.dot(xc),f=Es.dot(xc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(As,o);_c.subVectors(t,r);let d=As.dot(_c),g=Es.dot(_c);if(g>=0&&d<=g)return e.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Es,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return bu.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(bu,a);let p=1/(m+b+u);return o=b*p,a=u*p,e.copy(i).addScaledVector(As,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Po.subVectors(this.max,sr),Cs.subVectors(t.a,sr),Rs.subVectors(t.b,sr),Ps.subVectors(t.c,sr),Ei.subVectors(Rs,Cs),Ci.subVectors(Ps,Rs),ji.subVectors(Cs,Ps);let e=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return!bc(e,Cs,Rs,Ps,Po)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,Cs,Rs,Ps,Po))?!1:(Io.crossVectors(Ei,Ci),e=[Io.x,Io.y,Io.z],bc(e,Cs,Rs,Ps,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new G,new G,new G,new G,new G,new G,new G,new G],Wn=new G,Ro=new Rn,Cs=new G,Rs=new G,Ps=new G,Ei=new G,Ci=new G,ji=new G,sr=new G,Po=new G,Io=new G,Ki=new G;function bc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ki.fromArray(n,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new G,Lo=new Pt,gm=0,Xe=class extends qn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sf,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var Sr=class extends Xe{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var wr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Tr=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},xm=new Rn,rr=new G,Sc=new G,rn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(Sc)),this.expandByPoint(rr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,Nn=new fe,wc=new Je,Is=new G,An=new Rn,or=new Rn,en=new G,Me=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(An.min,or.min),An.expandByPoint(en),en.addVectors(An.max,or.max),An.expandByPoint(en)):(An.expandByPoint(or.min),An.expandByPoint(or.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(t,c),en.add(Is)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new G,l[E]=new G;let h=new G,f=new G,u=new G,d=new Pt,g=new Pt,b=new Pt,m=new G,p=new G;function M(E,T,R){c[E]=c[T]=c[R]=1,h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,R),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),b.fromBufferAttribute(r,R),f.sub(h),u.sub(h),g.sub(d),b.sub(d);let P=1/(g.x*b.y-b.x*g.y);isFinite(P)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-g.y).multiplyScalar(P),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(P),a[E].add(m),a[T].add(m),a[R].add(m),l[E].add(p),l[T].add(p),l[R].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,T=v.length;E<T;++E){let R=v[E],P=R.start,D=R.count;for(let A=P,L=P+D;A<L;A+=3)M(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new G,y=new G,w=new G,_=new G;function S(E){w.fromBufferAttribute(s,E),_.copy(w);let T=a[E];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(_,T);let P=y.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,P)}for(let E=0,T=i.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Xe(u,h,f)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=new G,ym=new G,vm=new de,Cn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tc.subVectors(i,e).cross(ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vm.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,ni=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=js,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=jr,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new G,Ac=new G,Do=new G,No=new G,ns=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ac.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),No.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=No.dot(this.direction),l=-No.dot(Do),c=No.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(Do,u),d}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,b=e.y-o.y,m=e.z-o.z,p=i.x-o.x,M=i.y-o.y,v=i.z-o.z,x=Math.abs(l),y=Math.abs(c),w=Math.abs(h),_,S,E,T,R,P,D,A,L,O,I,H;if(x>=y&&x>=w?(E=l,P=f,L=g,H=p,l>=0?(_=c,S=h,T=u,R=d,D=b,A=m,O=M,I=v):(_=h,S=c,T=d,R=u,D=m,A=b,O=v,I=M)):y>=w?(E=c,P=u,L=b,H=M,c>=0?(_=h,S=l,T=d,R=f,D=m,A=g,O=v,I=p):(_=l,S=h,T=f,R=d,D=g,A=m,O=p,I=v)):(E=h,P=d,L=m,H=v,h>=0?(_=l,S=c,T=f,R=u,D=g,A=b,O=p,I=M):(_=c,S=l,T=u,R=f,D=b,A=g,O=M,I=p)),E===0)return null;let U=_/E,z=S/E,V=1/E,X=T-U*P,Y=R-z*P,B=D-U*L,J=A-z*L,Q=O-U*H,mt=I-z*H,ft=Q*J-mt*B,Rt=X*mt-Y*Q,Vt=B*Y-J*X;if(s){if(ft<0||Rt<0||Vt<0)return null}else if((ft<0||Rt<0||Vt<0)&&(ft>0||Rt>0||Vt>0))return null;let yt=ft+Rt+Vt;if(yt===0)return null;let It=V*(ft*P+Rt*L+Vt*H);return(yt>0?It<0:It>0)?null:this.at(It/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new fe,$i=new ns,Uo=new rn,wu=new G,Fo=new G,Oo=new G,Bo=new G,Ec=new G,ko=new G,Tu=new G,zo=new G,Be=class extends Je{constructor(t=new Me,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ec.fromBufferAttribute(f,t),o?ko.addScaledVector(Ec,h):ko.addScaledVector(Ec.sub(e),h))}e.add(ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Uo.containsPoint($i.origin)===!1&&($i.intersectSphere(Uo,wu)===null||$i.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,y=v;x<y;x+=3){let w=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);s=Vo(this,p,t,i,c,h,f,w,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Vo(this,o,t,i,c,h,f,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,y=v;x<y;x+=3){let w=x,_=x+1,S=x+2;s=Vo(this,p,t,i,c,h,f,w,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let M=m,v=m+1,x=m+2;s=Vo(this,o,t,i,c,h,f,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bm(n,t,e,i,s,r,o,a){let l;if(t.side===gn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;zo.copy(a),zo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:n}}function Vo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fo),n.getVertexPosition(l,Oo),n.getVertexPosition(c,Bo);let h=bm(n,t,e,i,Fo,Oo,Bo,Tu);if(h){let f=new G;Pi.getBarycoord(Tu,Fo,Oo,Bo,f),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,f,new Pt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,f,new Pt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new G,materialIndex:0};Pi.getNormal(Fo,Oo,Bo,u.normal),h.face=u,h.barycoord=f}return h}var Yn=class extends yn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=sn,h=sn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new fe,Au=new fe,Go=[],Eu=new Rn,Sm=new fe,ar=new Be,lr=new rn,gi=class extends Be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),Eu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),lr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Au.multiplyMatrices(i,Ls),ar.matrixWorld=Au,ar.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let l=Go[o];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(s*this.count),s,this.count,zi,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new rn,wm=new Pt(.5,.5),Ho=new G,vn=class{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],M=r[12],v=r[13],x=r[14],y=r[15];if(s[0].setComponents(c-o,d-h,p-g,y-M).normalize(),s[1].setComponents(c+o,d+h,p+g,y+M).normalize(),s[2].setComponents(c+a,d+f,p+b,y+v).normalize(),s[3].setComponents(c-a,d-f,p-b,y-v).normalize(),i)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,p-m,y-x).normalize();else if(s[4].setComponents(c-l,d-u,p-m,y-x).normalize(),e===Un)s[5].setComponents(c+l,d+u,p+m,y+x).normalize();else if(e===Bs)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=wm.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new fe,ua=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vn),i[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xi=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fa=new G,da=new G,Ru=new fe,cr=new ns,Wo=new rn,Cc=new G,Pu=new G,pa=class extends Je{constructor(t=new Me,e=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)fa.fromBufferAttribute(e,s-1),da.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=fa.distanceTo(da);t.setAttribute("lineDistance",new re(i,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;Ru.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=c){let p=h.getX(b),M=h.getX(b+1),v=Xo(this,t,cr,l,p,M,b);v&&e.push(v)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=Xo(this,t,cr,l,b,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=c){let p=Xo(this,t,cr,l,b,b+1,b);p&&e.push(p)}if(this.isLineLoop){let b=Xo(this,t,cr,l,g-1,d,g-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(fa.fromBufferAttribute(a,s),da.fromBufferAttribute(a,r),e.distanceSqToSegment(fa,da,Cc,Pu)>i)return;Cc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:Pu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Iu=new G,Lu=new G,Li=class extends pa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Iu.fromBufferAttribute(e,s),Lu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Iu.distanceTo(Lu);t.setAttribute("lineDistance",new re(i,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ar=class extends yn{constructor(t=[],e=us,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var _i=class extends yn{constructor(t,e,i=jn,s,r,o,a=sn,l=sn,c,h=mi,f=1){if(h!==mi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends _i{constructor(t,e=jn,i=us,s,r,o=sn,a=sn,l,c=mi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hs=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function g(b,m,p,M,v,x,y,w,_,S,E){let T=x/_,R=y/S,P=x/2,D=y/2,A=w/2,L=_+1,O=S+1,I=0,H=0,U=new G;for(let z=0;z<O;z++){let V=z*R-D;for(let X=0;X<L;X++){let Y=X*T-P;U[b]=Y*M,U[m]=V*v,U[p]=A,c.push(U.x,U.y,U.z),U[b]=0,U[m]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),f.push(X/_),f.push(1-z/S),I+=1}}for(let z=0;z<S;z++)for(let V=0;V<_;V++){let X=u+V+L*z,Y=u+V+L*(z+1),B=u+(V+1)+L*(z+1),J=u+(V+1)+L*z;l.push(X,Y,J),l.push(Y,B,J),H+=6}a.addGroup(d,H,E),d+=H,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ma=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new G,x=new G,y=new G;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],x),d(e[w+2],y),l(v,x,y,M)}function l(M,v,x,y){let w=y+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let E=M.clone().lerp(x,S/w),T=v.clone().lerp(x,S/w),R=w-S;for(let P=0;P<=R;P++)P===0&&S===w?_[S][P]=E:_[S][P]=E.clone().lerp(T,P/R)}for(let S=0;S<w;S++)for(let E=0;E<2*(w-S)-1;E++){let T=Math.floor(E/2);E%2===0?(u(_[S][T+1]),u(_[S+1][T]),u(_[S][T])):(u(_[S][T+1]),u(_[S+1][T+1]),u(_[S+1][T]))}}function c(M){let v=new G;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let M=new G;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=m(M)/2/Math.PI+.5,y=p(M)/Math.PI+.5;o.push(x,1-y)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let v=o[M+0],x=o[M+2],y=o[M+4],w=Math.max(v,x,y),_=Math.min(v,x,y);w>.9&&_<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,v){let x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let M=new G,v=new G,x=new G,y=new G,w=new Pt,_=new Pt,S=new Pt;for(let E=0,T=0;E<r.length;E+=9,T+=6){M.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),y.copy(M).add(v).add(x).divideScalar(3);let R=m(y);b(w,T+0,M,R),b(_,T+2,v,R),b(S,T+4,x,R)}}function b(M,v,x,y){y<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],o=[],a=new G,l=new fe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends In{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ga=class extends Ws{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Du=new G,Nu=new G,Rc=new gh,Pc=new gh,Ic=new gh,xa=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Rc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,b,m),Pc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,b,m),Ic.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Pc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Rc.calc(l),Pc.calc(l),Ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Tm(n,t){let e=1-n;return e*e*t}function Am(n,t){return 2*(1-n)*n*t}function Em(n,t){return n*n*t}function pr(n,t,e,i){return Tm(n,t)+Am(n,e)+Em(n,i)}function Cm(n,t){let e=1-n;return e*e*e*t}function Rm(n,t){let e=1-n;return 3*e*e*n*t}function Pm(n,t){return 3*(1-n)*n*n*t}function Im(n,t){return n*n*n*t}function mr(n,t,e,i,s){return Cm(n,t)+Rm(n,e)+Pm(n,i)+Im(n,s)}var Pr=class extends In{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends In{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y),mr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends In{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends In{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},is=class extends In{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends In{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y),pr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Uu(a,l.x,c.x,h.x,f.x),Uu(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:xa,CubicBezierCurve:Pr,CubicBezierCurve3:_a,EllipseCurve:Ws,LineCurve:Ir,LineCurve3:ya,QuadraticBezierCurve:is,QuadraticBezierCurve3:va,SplineCurve:Lr}),Ma=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Dr=class extends Ma{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ir(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new is(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Pr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Lr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ws(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ss=class extends Dr{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Dr().fromJSON(s))}return this}};function Lm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=If(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Om(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Nr(r,o,e,a,l,c,0),o}function If(n,t,e,i,s){let r;if(s===Zm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Fu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Fu(o/i|0,n[o],n[o+1],r);return r&&Xs(r,r.next)&&(Fr(r),r=r.next),r}function rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xs(e,e.next)||ze(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Nr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Gm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Nm(n,i,s,r):Dm(n)){t.push(l.i,n.i,c.i),Fr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Um(rs(n),t),Nr(n,t,e,i,s,r,2)):o===2&&Fm(n,t,e,i,s,r):Nr(rs(n),t,e,i,s,r,1);break}}}function Dm(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&hr(s,a,r,l,o,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),b=Math.max(a,l,c),m=Math.max(h,f,u),p=Bc(d,g,t,e,i),M=Bc(b,m,t,e,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hr(a,h,l,f,c,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&hr(a,h,l,f,c,u,x.x,x.y)&&ze(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hr(a,h,l,f,c,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&hr(a,h,l,f,c,u,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Um(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Xs(i,s)&&Df(i,e,e.next,s)&&Ur(i,s)&&Ur(s,i)&&(t.push(i.i,e.i,s.i),Fr(e),Fr(e.next),e=n=s),e=e.next}while(e!==n);return rs(e)}function Fm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let l=Nf(o,a);o=rs(o,o.next),l=rs(l,l.next),Nr(o,t,e,i,s,r,0),Nr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Om(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=If(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Wm(c))}s.sort(Bm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function Bm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function km(n,t){let e=zm(n,t);if(!e)return t;let i=Nf(e,n);return rs(i,i.next),rs(e,e.next)}function zm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Xs(n,e))return e;do{if(Xs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Lf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Ur(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Vm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Vm(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function Gm(n,t,e,i){let s=n;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hm(s)}function Hm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Wm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Lf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function hr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Lf(n,t,e,i,s,r,o,a)}function Xm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!qm(n,t)&&(Ur(n,t)&&Ur(t,n)&&Ym(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||Xs(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xs(n,t){return n.x===t.x&&n.y===t.y}function Df(n,t,e,i){let s=Yo(ze(n,t,e)),r=Yo(ze(n,t,i)),o=Yo(ze(e,i,n)),a=Yo(ze(e,i,t));return!!(s!==r&&o!==a||s===0&&qo(n,e,t)||r===0&&qo(n,i,t)||o===0&&qo(e,n,i)||a===0&&qo(e,t,i))}function qo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Yo(n){return n>0?1:n<0?-1:0}function qm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ur(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function Ym(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nf(n,t){let e=kc(n.i,n.x,n.y),i=kc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fu(n,t,e,i){let s=kc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var zc=class{static triangulate(t,e,i=2){return Lm(t,e,i)}},ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ou(t),Bu(i,t);let o=t.length;e.forEach(Ou);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bu(i,e[l]);let a=zc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ou(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Or=class n extends Me{constructor(t=new ss([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Jm,v,x=!1,y,w,_,S;if(p){v=p.getSpacedPoints(h),x=!0,u=!1;let lt=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,lt),w=new G,_=new G,S=new G}u||(m=0,d=0,g=0,b=0);let E=a.extractPoints(c),T=E.shape,R=E.holes;if(!ts.isClockWise(T)){T=T.reverse();for(let lt=0,At=R.length;lt<At;lt++){let Ct=R[lt];ts.isClockWise(Ct)&&(R[lt]=Ct.reverse())}}function D(lt){let Ct=10000000000000001e-36,pt=lt[0];for(let Tt=1;Tt<=lt.length;Tt++){let Bt=Tt%lt.length,Lt=lt[Bt],Xt=Lt.x-pt.x,ie=Lt.y-pt.y,oe=Xt*Xt+ie*ie,k=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(pt.x),Math.abs(pt.y)),gt=Ct*k*k;if(oe<=gt){lt.splice(Bt,1),Tt--;continue}pt=Lt}}D(T),R.forEach(D);let A=R.length,L=T;for(let lt=0;lt<A;lt++){let At=R[lt];T=T.concat(At)}function O(lt,At,Ct){return At||ue("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(At,Ct)}let I=T.length;function H(lt,At,Ct){let pt,Tt,Bt,Lt=lt.x-At.x,Xt=lt.y-At.y,ie=Ct.x-lt.x,oe=Ct.y-lt.y,k=Lt*Lt+Xt*Xt,gt=Lt*oe-Xt*ie;if(Math.abs(gt)>Number.EPSILON){let nt=Math.sqrt(k),vt=Math.sqrt(ie*ie+oe*oe),tt=At.x-Xt/nt,Mt=At.y+Lt/nt,ot=Ct.x-oe/vt,at=Ct.y+ie/vt,F=((ot-tt)*oe-(at-Mt)*ie)/(Lt*oe-Xt*ie);pt=tt+Lt*F-lt.x,Tt=Mt+Xt*F-lt.y;let C=pt*pt+Tt*Tt;if(C<=2)return new Pt(pt,Tt);Bt=Math.sqrt(C/2)}else{let nt=!1;Lt>Number.EPSILON?ie>Number.EPSILON&&(nt=!0):Lt<-Number.EPSILON?ie<-Number.EPSILON&&(nt=!0):Math.sign(Xt)===Math.sign(oe)&&(nt=!0),nt?(pt=-Xt,Tt=Lt,Bt=Math.sqrt(k)):(pt=Lt,Tt=Xt,Bt=Math.sqrt(k/2))}return new Pt(pt/Bt,Tt/Bt)}let U=[];for(let lt=0,At=L.length,Ct=At-1,pt=lt+1;lt<At;lt++,Ct++,pt++)Ct===At&&(Ct=0),pt===At&&(pt=0),U[lt]=H(L[lt],L[Ct],L[pt]);let z=[],V,X=U.concat();for(let lt=0,At=A;lt<At;lt++){let Ct=R[lt];V=[];for(let pt=0,Tt=Ct.length,Bt=Tt-1,Lt=pt+1;pt<Tt;pt++,Bt++,Lt++)Bt===Tt&&(Bt=0),Lt===Tt&&(Lt=0),V[pt]=H(Ct[pt],Ct[Bt],Ct[Lt]);z.push(V),X=X.concat(V)}let Y;if(m===0)Y=ts.triangulateShape(L,R);else{let lt=[],At=[];for(let Ct=0;Ct<m;Ct++){let pt=Ct/m,Tt=d*Math.cos(pt*Math.PI/2),Bt=g*Math.sin(pt*Math.PI/2)+b;for(let Lt=0,Xt=L.length;Lt<Xt;Lt++){let ie=O(L[Lt],U[Lt],Bt);Rt(ie.x,ie.y,-Tt),pt===0&&lt.push(ie)}for(let Lt=0,Xt=A;Lt<Xt;Lt++){let ie=R[Lt];V=z[Lt];let oe=[];for(let k=0,gt=ie.length;k<gt;k++){let nt=O(ie[k],V[k],Bt);Rt(nt.x,nt.y,-Tt),pt===0&&oe.push(nt)}pt===0&&At.push(oe)}}Y=ts.triangulateShape(lt,At)}let B=Y.length,J=g+b;for(let lt=0;lt<I;lt++){let At=u?O(T[lt],X[lt],J):T[lt];x?(_.copy(y.normals[0]).multiplyScalar(At.x),w.copy(y.binormals[0]).multiplyScalar(At.y),S.copy(v[0]).add(_).add(w),Rt(S.x,S.y,S.z)):Rt(At.x,At.y,0)}for(let lt=1;lt<=h;lt++)for(let At=0;At<I;At++){let Ct=u?O(T[At],X[At],J):T[At];x?(_.copy(y.normals[lt]).multiplyScalar(Ct.x),w.copy(y.binormals[lt]).multiplyScalar(Ct.y),S.copy(v[lt]).add(_).add(w),Rt(S.x,S.y,S.z)):Rt(Ct.x,Ct.y,f/h*lt)}for(let lt=m-1;lt>=0;lt--){let At=lt/m,Ct=d*Math.cos(At*Math.PI/2),pt=g*Math.sin(At*Math.PI/2)+b;for(let Tt=0,Bt=L.length;Tt<Bt;Tt++){let Lt=O(L[Tt],U[Tt],pt);Rt(Lt.x,Lt.y,f+Ct)}for(let Tt=0,Bt=R.length;Tt<Bt;Tt++){let Lt=R[Tt];V=z[Tt];for(let Xt=0,ie=Lt.length;Xt<ie;Xt++){let oe=O(Lt[Xt],V[Xt],pt);x?Rt(oe.x,oe.y+v[h-1].y,v[h-1].x+Ct):Rt(oe.x,oe.y,f+Ct)}}}Q(),mt();function Q(){let lt=s.length/3;if(u){let At=0,Ct=I*At;for(let pt=0;pt<B;pt++){let Tt=Y[pt];Vt(Tt[2]+Ct,Tt[1]+Ct,Tt[0]+Ct)}At=h+m*2,Ct=I*At;for(let pt=0;pt<B;pt++){let Tt=Y[pt];Vt(Tt[0]+Ct,Tt[1]+Ct,Tt[2]+Ct)}}else{for(let At=0;At<B;At++){let Ct=Y[At];Vt(Ct[2],Ct[1],Ct[0])}for(let At=0;At<B;At++){let Ct=Y[At];Vt(Ct[0]+I*h,Ct[1]+I*h,Ct[2]+I*h)}}i.addGroup(lt,s.length/3-lt,0)}function mt(){let lt=s.length/3,At=0;ft(L,At),At+=L.length;for(let Ct=0,pt=R.length;Ct<pt;Ct++){let Tt=R[Ct];ft(Tt,At),At+=Tt.length}i.addGroup(lt,s.length/3-lt,1)}function ft(lt,At){let Ct=lt.length;for(;--Ct>=0;){let pt=Ct,Tt=Ct-1;Tt<0&&(Tt=lt.length-1);for(let Bt=0,Lt=h+m*2;Bt<Lt;Bt++){let Xt=I*Bt,ie=I*(Bt+1),oe=At+pt+Xt,k=At+Tt+Xt,gt=At+Tt+ie,nt=At+pt+ie;yt(oe,k,gt,nt)}}}function Rt(lt,At,Ct){l.push(lt),l.push(At),l.push(Ct)}function Vt(lt,At,Ct){It(lt),It(At),It(Ct);let pt=s.length/3,Tt=M.generateTopUV(i,s,pt-3,pt-2,pt-1);zt(Tt[0]),zt(Tt[1]),zt(Tt[2])}function yt(lt,At,Ct,pt){It(lt),It(At),It(pt),It(At),It(Ct),It(pt);let Tt=s.length/3,Bt=M.generateSideWallUV(i,s,Tt-6,Tt-3,Tt-2,Tt-1);zt(Bt[0]),zt(Bt[1]),zt(Bt[3]),zt(Bt[1]),zt(Bt[2]),zt(Bt[3])}function It(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function zt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return jm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new n(i,t.options)}},Jm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],b=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-f),new Pt(u,1-g),new Pt(b,1-p)]:[new Pt(a,1-l),new Pt(h,1-f),new Pt(d,1-g),new Pt(m,1-p)]}};function jm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class n extends ma{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Jn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let v=0;v<c;v++){let x=v*f-r;g.push(x,-M,0),b.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,x=M+c*(p+1),y=M+1+c*(p+1),w=M+1+c*p;d.push(v,x,w),d.push(x,y,w)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},kr=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new G,g=new Pt;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let b=0;b<s;b++){let m=b*(i+1);for(let p=0;p<i;p++){let M=p+m,v=M,x=M+i+1,y=M+i+2,w=M+1;a.push(v,x,w),a.push(x,y,w)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qs=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new G,u=new G,d=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){let M=[],v=p/i,x=o+v*a,y=t*Math.cos(x),w=Math.sqrt(t*t-y*y),_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=s+E*r;f.x=-w*Math.cos(T),f.y=y,f.z=w*Math.sin(T),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(E+_,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let v=h[p][M+1],x=h[p][M],y=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(v,x,w),(p!==i-1||l<Math.PI)&&d.push(x,y,w)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new G,d=new G,g=new G;for(let b=0;b<=i;b++){let m=o+b/i*a;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let p=(s+1)*b+m-1,M=(s+1)*(b-1)+m-1,v=(s+1)*(b-1)+m,x=(s+1)*b+m;l.push(p,M,x),l.push(M,v,x)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ku(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function ku(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Km(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Uf={clone:ps,merge:dn},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vr=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var os=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sa=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Di=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Di{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-i;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,l=2*i-e;break;case Fc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),b=g*g,m=b*g,p=-u*m+2*u*b-u*g,M=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*b+.5*g,x=d*m-d*b;for(let y=0;y!==a;++y)r[y]=p*o[h+y]+M*o[c+y]+v*o[l+y]+x*o[f+y];return r}},Aa=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ea=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ca=class extends Di{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),b=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let b=o[c+g],m=o[l+g],p=d*u+g*2,M=f[p],v=f[p+1],x=t*u+g*2,y=h[x],w=h[x+1],_=e0(i,e,M,y,s);r[g]=Ff(_,b,v,w,m)}return r}};function Ff(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function t0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function e0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ff(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=t0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Zo(t.settings)&&(i.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Zo(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Zo(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let b=e[f+g];if(b!==e[u+g]||b!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=aa;var Ni=class extends Ln{constructor(t,e,i){super(t,e,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=gr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Ra.prototype.ValueTypeName="color";var Pa=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Pa.prototype.ValueTypeName="number";var Ia=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gr=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Ln{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=gr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Da,Na=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wr=class extends Hr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new fe,Gu=new G,Hu=new G,Ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vn,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new G,jo=new an,Qn=new G,Xr=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,jo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Jo,jo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new G,Wu=new Pt,Xu=new Pt,nn=class extends Xr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fi=class extends Xr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Ua{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var as=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ns=-90,Us=1,Ys=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ns,Us,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ns,Us,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ns,Us,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ns,Us,t,e);a.layers=this.layers,this.add(a);let l=new nn(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new nn(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fa=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",n0=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",i0="[^"+_h.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",yh),r0=/(WCOD+)?/.source.replace("WCOD",i0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),l0=new RegExp("^"+s0+r0+o0+a0+"$"),c0=["material","materials","bones","map"],Gc=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(t){let e=l0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Gc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var Zs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Yr=class extends Li{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ot(i),s=new Ot(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let b=u===r?i:s;b.toArray(c,d),d+=3,b.toArray(c,d),d+=3,b.toArray(c,d),d+=3,b.toArray(c,d),d+=3}let h=new Me;h.setAttribute("position",new re(l,3)),h.setAttribute("color",new re(c,3));let f=new xi({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Zr=class extends qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vh(n,t,e,i){let s=h0(i);switch(e){case oh:return n*t;case zi:return n*t/s.components*s.byteLength;case qa:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case Ya:return n*t*2/s.components*s.byteLength;case ah:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case Za:return n*t*4/s.components*s.byteLength;case $r:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:case $a:return Math.max(n,16)*Math.max(t,8)/4;case Ja:case Ka:return Math.max(n,8)*Math.max(t,8)/2;case Qa:case tl:case nl:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case el:case no:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yl:case vl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case io:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(n){switch(n){case Mn:case nh:return{byteLength:1,components:1};case $s:case ih:case Kn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case jn:case Ha:case Fn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function f0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let b=f[d];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform float backgroundBlurriness;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,M1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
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
}`,P1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,L1=`#define NORMAL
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
}`,D1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,U1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,O1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,k1=`#define TOON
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
}`,z1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,W1=`uniform float rotation;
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
}`,X1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:y0,aomap_pars_fragment:v0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:S0,beginnormal_vertex:w0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:E0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:N0,color_vertex:U0,common:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:k0,emissivemap_fragment:z0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:H0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sg,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:j0,fog_fragment:K0,fog_pars_fragment:$0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:_g,map_fragment:yg,map_pars_fragment:vg,map_particle_fragment:Mg,map_particle_pars_fragment:bg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:Eg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Rg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:kg,opaque_fragment:zg,packing:Vg,premultiplied_alpha_fragment:Gg,project_vertex:Hg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:jg,shadowmask_pars_fragment:Kg,skinbase_vertex:$g,skinning_pars_vertex:Qg,skinning_vertex:t1,skinnormal_vertex:e1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:s1,tonemapping_pars_fragment:r1,transmission_fragment:o1,transmission_pars_fragment:a1,uv_pars_fragment:l1,uv_pars_vertex:c1,uv_vertex:h1,worldpos_vertex:u1,background_vert:f1,background_frag:d1,backgroundCube_vert:p1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:x1,depth_vert:_1,depth_frag:y1,distance_vert:v1,distance_frag:M1,equirect_vert:b1,equirect_frag:S1,linedashed_vert:w1,linedashed_frag:T1,meshbasic_vert:A1,meshbasic_frag:E1,meshlambert_vert:C1,meshlambert_frag:R1,meshmatcap_vert:P1,meshmatcap_frag:I1,meshnormal_vert:L1,meshnormal_frag:D1,meshphong_vert:N1,meshphong_frag:U1,meshphysical_vert:F1,meshphysical_frag:O1,meshtoon_vert:B1,meshtoon_frag:k1,points_vert:z1,points_frag:V1,shadow_vert:G1,shadow_frag:H1,sprite_vert:W1,sprite_frag:X1},Ht={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ri={basic:{uniforms:dn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:dn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:dn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:dn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:dn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ot(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:dn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:dn([Ht.points,Ht.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:dn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:dn([Ht.common,Ht.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:dn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:dn([Ht.sprite,Ht.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:dn([Ht.common,Ht.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:dn([Ht.lights,Ht.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Tl={r:0,b:0,g:0},q1=new fe,od=new de;od.set(-1,0,0,0,1,0,0,0,1);function Y1(n,t,e,i,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let x=M.backgroundBlurriness>0;v=t.get(v,x)}return v}function g(M){let v=!1,x=d(M);x===null?m(o,a):x&&x.isColor&&(m(x,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(M,v){let x=d(v);x&&x.isCubeTexture?(c===void 0&&(c=new Be(new Hs(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:ps(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ce,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new Jn(2,2),new qe({name:"BackgroundMaterial",uniforms:ps(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(Tl,xh(n)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:b,dispose:p}}function Z1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(R,P,D,A,L){let O=!1,I=f(R,A,D,P);r!==I&&(r=I,c(r.object)),O=d(R,A,D,L),O&&g(R,A,D,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(R,P,D,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function f(R,P,D,A){let L=A.wireframe===!0,O=i[P.id];O===void 0&&(O={},i[P.id]=O);let I=R.isInstancedMesh===!0?R.id:0,H=O[I];H===void 0&&(H={},O[I]=H);let U=H[D.id];U===void 0&&(U={},H[D.id]=U);let z=U[L];return z===void 0&&(z=u(l()),U[L]=z),z}function u(R){let P=[],D=[],A=[];for(let L=0;L<e;L++)P[L]=0,D[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:A,object:R,attributes:{},index:null}}function d(R,P,D,A){let L=r.attributes,O=P.attributes,I=0,H=D.getAttributes();for(let U in H)if(H[U].location>=0){let V=L[U],X=O[U];if(X===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;I++}return r.attributesNum!==I||r.index!==A}function g(R,P,D,A){let L={},O=P.attributes,I=0,H=D.getAttributes();for(let U in H)if(H[U].location>=0){let V=O[U];V===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),L[U]=X,I++}r.attributes=L,r.attributesNum=I,r.index=A}function b(){let R=r.newAttributes;for(let P=0,D=R.length;P<D;P++)R[P]=0}function m(R){p(R,0)}function p(R,P){let D=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;D[R]=1,A[R]===0&&(n.enableVertexAttribArray(R),A[R]=1),L[R]!==P&&(n.vertexAttribDivisor(R,P),L[R]=P)}function M(){let R=r.newAttributes,P=r.enabledAttributes;for(let D=0,A=P.length;D<A;D++)P[D]!==R[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function v(R,P,D,A,L,O,I){I===!0?n.vertexAttribIPointer(R,P,D,L,O):n.vertexAttribPointer(R,P,D,A,L,O)}function x(R,P,D,A){b();let L=A.attributes,O=D.getAttributes(),I=P.defaultAttributeValues;for(let H in O){let U=O[H];if(U.location>=0){let z=L[H];if(z===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),z!==void 0){let V=z.normalized,X=z.itemSize,Y=t.get(z);if(Y===void 0)continue;let B=Y.buffer,J=Y.type,Q=Y.bytesPerElement,mt=J===n.INT||J===n.UNSIGNED_INT||z.gpuType===Ha;if(z.isInterleavedBufferAttribute){let ft=z.data,Rt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Vt=z.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let yt=0;yt<U.locationSize;yt++)p(U.location+yt,ft.meshPerAttribute);R.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let yt=0;yt<U.locationSize;yt++)m(U.location+yt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let yt=0;yt<U.locationSize;yt++)v(U.location+yt,X/U.locationSize,J,V,Rt*Q,(Vt+X/U.locationSize*yt)*Q,mt)}else{if(z.isInstancedBufferAttribute){for(let ft=0;ft<U.locationSize;ft++)p(U.location+ft,z.meshPerAttribute);R.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ft=0;ft<U.locationSize;ft++)m(U.location+ft);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ft=0;ft<U.locationSize;ft++)v(U.location+ft,X/U.locationSize,J,V,X*Q,X/U.locationSize*ft*Q,mt)}}else if(I!==void 0){let V=I[H];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}M()}function y(){E();for(let R in i){let P=i[R];for(let D in P){let A=P[D];for(let L in A){let O=A[L];for(let I in O)h(O[I].object),delete O[I];delete A[L]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let D in P){let A=P[D];for(let L in A){let O=A[L];for(let I in O)h(O[I].object),delete O[I];delete A[L]}}delete i[R.id]}function _(R){for(let P in i){let D=i[P];for(let A in D){let L=D[A];if(L[R.id]===void 0)continue;let O=L[R.id];for(let I in O)h(O[I].object),delete O[I];delete L[R.id]}}}function S(R){for(let P in i){let D=i[P],A=R.isInstancedMesh===!0?R.id:0,L=D[A];if(L!==void 0){for(let O in L){let I=L[O];for(let H in I)h(I[H].object),delete I[H];delete L[O]}delete D[A],Object.keys(D).length===0&&delete i[P]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function J1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function j1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==$n&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Fn&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,maxSamples:y,samples:w}}function K1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Cn,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,v=M*4,x=p.clippingState||null;l.value=x,x=h(g,u,v,d);for(let y=0;y!==v;++y)x[y]=e[y];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==b;++v,x+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var ao=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hs(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:cs});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===xn&&(e.minFilter=Ge),new Ys(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bf=256,$1=3,Q1=20,ad=256,ld=16,tx=3,ex=new G,nx=new Ot,El=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Be(new Hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ex}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(nx));let m=new Ys(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,ph(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Ks?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kf(t,!1,!1),i=Math.log2(t)-$1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===us||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ld);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function kf(n,t,e){return new ao(n,{minFilter:xn,generateMipmaps:t,type:Kn,colorSpace:xr,depthBuffer:e})}function lo(n,t,e){return new qe({name:n,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:gn,blending:cs,depthTest:!1,depthWrite:!1})}function ix(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function sx(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function rx(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q1}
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
	`)}function zf(){return lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(){return lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===za||d===Va)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new ao(g.height);return b.fromEquirectangularTexture(n,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===za||d===Va,b=d===us||d===Ks;if(g||b){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new El(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||b&&M&&l(M)?(i===null&&(i=new El(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===za?u.mapping=us:d===Va&&(u.mapping=Ks),u}function l(u){let d=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ax(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ur("WebGLRenderer: "+i+" extension not supported."),s}}}function lx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)t.update(b[m],n.ARRAY_BUFFER)}function f(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=b!==null?b.array.length:m.array.length/3-1,v=m.count>=65535?Tr:wr,x=new v(Math.ceil(M/3)*6,1),y=x.array;if(b!==null){let _=b.array;p=b.version;for(let S=0,E=0;S<M;S+=3){let T=_[S+0],R=_[S+1],P=_[S+2];y[E++]=T,y[E++]=R,y[E++]=R,y[E++]=P,y[E++]=P,y[E++]=T}}else{p=m.version;for(let _=0,S=0;_<M;_+=3){let E=_+0,T=_+1,R=_+2;y[S++]=E,y[S++]=T,y[S++]=T,y[S++]=R,y[S++]=R,y[S++]=E}}x.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,x)}function u(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function cx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];e.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,t,e){let i=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let x=a.attributes.position.count*v,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*y*4*f),_=new vr(w,x,y,f);_.type=Fn,_.needsUpdate=!0;let S=v*4;for(let T=0;T<f;T++){let R=m[T],P=p[T],D=M[T],A=x*y*4*T;for(let L=0;L<R.count;L++){let O=L*S;d===!0&&(s.fromBufferAttribute(R,L),w[A+O+0]=s.x,w[A+O+1]=s.y,w[A+O+2]=s.z,w[A+O+3]=0),g===!0&&(s.fromBufferAttribute(P,L),w[A+O+4]=s.x,w[A+O+5]=s.y,w[A+O+6]=s.z,w[A+O+7]=0),b===!0&&(s.fromBufferAttribute(D,L),w[A+O+8]=s.x,w[A+O+9]=s.y,w[A+O+10]=s.z,w[A+O+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Pt(x,y)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function fx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var dx={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function px(n,t,e,i,s,r){let o=new mn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let f=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,f),d=new Fi(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,M=null,v=[],x=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(y,w)}},this.setEffects=function(y){v=y,x=v.length>0&&v[0].isRenderPass===!0;let w=o.width,_=o.height;v.length>0&&a===null&&(a=new mn(w,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(w,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(E=>E.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new _i(w,_),r===!0&&(c.format=yi,c.type=fs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let E=0;E<v.length;E++){let T=v[E];T.setSize&&T.setSize(w,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(y,w){if(m||y.toneMapping===ii&&v.length===0)return!1;if(M=w,w!==null){let _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=ii,!0},this.hasRenderPass=function(){return x},this.end=function(y,w){y.toneMapping=p,m=!0;let _=o,S=a;for(let E=0;E<v.length;E++){let T=v[E];T.enabled!==!1&&(T.render(y,S,_,w),T.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(g!==y.outputColorSpace||b!==y.toneMapping){g=y.outputColorSpace,b=y.toneMapping,f.defines={},ye.getTransfer(g)===Ce&&(f.defines.SRGB_TRANSFER="");let E=dx[b];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(M),y.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var cd=new yn,hd=new _i(1,1),ud=new Er(1),fd=new vr,dd=new ha,pd=new Ar,Gf=[],Hf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function tr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rl(n,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),Ke(e,i)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),Ke(e,i)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),Ke(e,i)}}function bx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Ax(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function Pl(n){return n.version===0&&(n.compareFunction=hh,n.needsUpdate=!0),n}function Px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Pl(hd):r=cd,e.setTexture2D(t||r,s)}function Ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dd,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Pl(ud):r=pd,e.setTextureCube(t||r,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fd,s)}function Nx(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return _x;case 35674:return yx;case 35675:return vx;case 35676:return Mx;case 5124:case 35670:return bx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Ex;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(n,t){n.uniform1fv(this.addr,t)}function Fx(n,t){let e=tr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ox(n,t){let e=tr(t,this.size,3);n.uniform3fv(this.addr,e)}function Bx(n,t){let e=tr(t,this.size,4);n.uniform4fv(this.addr,e)}function kx(n,t){let e=tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zx(n,t){let e=tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vx(n,t){let e=tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Gx(n,t){n.uniform1iv(this.addr,t)}function Hx(n,t){n.uniform2iv(this.addr,t)}function Wx(n,t){n.uniform3iv(this.addr,t)}function Xx(n,t){n.uniform4iv(this.addr,t)}function qx(n,t){n.uniform1uiv(this.addr,t)}function Yx(n,t){n.uniform2uiv(this.addr,t)}function Zx(n,t){n.uniform3uiv(this.addr,t)}function Jx(n,t){n.uniform4uiv(this.addr,t)}function jx(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Pl(hd):o=cd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Kx(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dd,r[o])}function $x(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Pl(ud):o=pd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Qx(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fd,r[o])}function t_(n){switch(n){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Hx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Qx}}var Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Yf(n,t){n.seq.push(t),n.map[t.id]=t}function e_(n,t,e){let i=n.name,s=i.length;for(Mh.lastIndex=0;;){let r=Mh.exec(i),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yf(e,c===void 0?new Sh(a,n,t):new wh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Th(a),Yf(e,f)),e=f}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);e_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var n_=37297,i_=0;function s_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Jf=new de;function r_(n){ye._getMatrix(Jf,ye.workingColorSpace,n);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case _r:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function jf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+s_(n.getShaderSource(t),a)}else return r}function o_(n,t){let e=r_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a_={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[$c]:"Custom"};function l_(n,t){let e=a_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new G;function c_(){ye.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function u_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function oo(n){return n!==""}function Kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(d_,p_)}function p_(n,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(n){return n.replace(m_,g_)}function g_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var x_={[ls]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function __(n){return x_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[Ks]:"ENVMAP_MODE_REFRACTION"};function v_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M_={[ka]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function b_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":M_[n.combine]||"ENVMAP_BLENDING_NONE"}function S_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=__(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v_(e),f=b_(e),u=h_(e),d=u_(r),g=s.createProgram(),b,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(b=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?_e.tonemapping_pars_fragment:"",e.toneMapping!==ii?l_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,o_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=Ah(o),o=Kf(o,e),o=$f(o,e),a=Ah(a),a=Kf(a,e),a=$f(a,e),o=Qf(o),a=Qf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+b+o,v=p+m+a,x=Zf(s,s.VERTEX_SHADER,M),y=Zf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,x),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(y)||"",A=R.trim(),L=P.trim(),O=D.trim(),I=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,y);else{let U=jf(s,x,"vertex"),z=jf(s,y,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+U+`
`+z)}else A!==""?se("WebGLProgram: Program Info Log:",A):(L===""||O==="")&&(H=!1);H&&(T.diagnostics={runnable:I,programLog:A,vertexShader:{log:L,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(y),_=new Qs(s,g),S=f_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,n_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}var w_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ch(t),e.set(t,i)),i}},Ch=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function T_(n){return n===Vi||n===no||n===io}function A_(n,t,e,i,s,r){let o=new Mr,a=new Eh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,E,T,R,P){let D=T.fog,A=R.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=t.get(_.envMap||L,O),H=u[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&se("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,V=z!==void 0?z.length:0,X=0;A.morphAttributes.position!==void 0&&(X=1),A.morphAttributes.normal!==void 0&&(X=2),A.morphAttributes.color!==void 0&&(X=3);let Y,B,J,Q;if(H){let Nt=ri[H];Y=Nt.vertexShader,B=Nt.fragmentShader}else{Y=_.vertexShader,B=_.fragmentShader;let Nt=a.getVertexShaderStage(_),ae=a.getFragmentShaderStage(_);a.update(_,Nt,ae),J=Nt.id,Q=ae.id}let mt=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Rt=R.isInstancedMesh===!0,Vt=R.isBatchedMesh===!0,yt=!!_.map,It=!!_.matcap,zt=!!I,lt=zt&&I.isPMREMTexture===!0,At=!!_.aoMap,Ct=!!_.lightMap,pt=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,Bt=!!_.displacementMap,Lt=!!_.emissiveMap,Xt=!!_.metalnessMap,ie=!!_.roughnessMap,oe=_.anisotropy>0,k=_.clearcoat>0,gt=_.diffuseRoughness>0,nt=_.dispersion>0,vt=_.retroreflectivity>0,tt=_.iridescence>0,Mt=_.sheen>0,ot=_.transmission>0,at=oe&&!!_.anisotropyMap,F=k&&!!_.clearcoatMap,C=k&&!!_.clearcoatNormalMap,K=k&&!!_.clearcoatRoughnessMap,ht=gt&&!!_.diffuseRoughnessMap,q=tt&&!!_.iridescenceMap,Z=tt&&!!_.iridescenceThicknessMap,_t=Mt&&!!_.sheenColorMap,$=Mt&&!!_.sheenRoughnessMap,rt=!!_.specularMap,bt=!!_.specularColorMap,W=!!_.specularIntensityMap,st=ot&&!!_.transmissionMap,it=ot&&!!_.thicknessMap,xt=!!_.gradientMap,Et=!!_.alphaMap,St=_.alphaTest>0,Ft=!!_.alphaHash,Zt=!!_.extensions,wt=ii;_.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(wt=n.toneMapping);let Dt=lt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Jt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:B,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:Vt,batchingColor:Vt&&R._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&R.instanceColor!==null,instancingMorph:Rt&&R.morphTexture!==null,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:It,envMap:zt,envMapMode:zt&&I.mapping,envMapPMREM:lt,envMapMaxLod:lt?Dt.length-1:null,envMapSize:lt?Dt[0].width:null,aoMap:At,lightMap:Ct,bumpMap:pt,normalMap:Tt,displacementMap:Bt,emissiveMap:Lt,normalMapObjectSpace:Tt&&_.normalMapType===gf,normalMapTangentSpace:Tt&&_.normalMapType===so,packedNormalMap:Tt&&_.normalMapType===so&&T_(_.normalMap.format),metalnessMap:Xt,roughnessMap:ie,anisotropy:oe,anisotropyMap:at,clearcoat:k,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:gt,diffuseRoughnessMap:ht,dispersion:nt,retroreflection:vt,iridescence:tt,iridescenceMap:q,iridescenceThicknessMap:Z,sheen:Mt,sheenColorMap:_t,sheenRoughnessMap:$,specularMap:rt,specularColorMap:bt,specularIntensityMap:W,transmission:ot,transmissionMap:st,thicknessMap:it,gradientMap:xt,opaque:_.transparent===!1&&_.blending===js&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:St,alphaHash:Ft,combine:_.combine,mapUv:yt&&d(_.map.channel),aoMapUv:At&&d(_.aoMap.channel),lightMapUv:Ct&&d(_.lightMap.channel),bumpMapUv:pt&&d(_.bumpMap.channel),normalMapUv:Tt&&d(_.normalMap.channel),displacementMapUv:Bt&&d(_.displacementMap.channel),emissiveMapUv:Lt&&d(_.emissiveMap.channel),metalnessMapUv:Xt&&d(_.metalnessMap.channel),roughnessMapUv:ie&&d(_.roughnessMap.channel),anisotropyMapUv:at&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:bt&&d(_.specularColorMap.channel),specularIntensityMapUv:W&&d(_.specularIntensityMap.channel),transmissionMapUv:st&&d(_.transmissionMap.channel),thicknessMapUv:it&&d(_.thicknessMap.channel),alphaMapUv:Et&&d(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Tt||oe),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!A.attributes.uv&&(yt||Et),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Oe,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function b(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)S.push(E),S.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(S,_),p(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let S=u[_.type],E;if(S){let T=ri[S];E=Uf.clone(T.uniforms)}else E=_.uniforms;return E}function v(_,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new S_(n,S,_,s),c.push(E),h.set(S,E)),E}function x(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:M,acquireProgram:v,releaseProgram:x,releaseShaderCache:y,programs:c,dispose:w}}function E_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function C_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ed(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,b,m,p){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:p},n[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=o(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,d,g,b,m,p,M){M.reversedDepth===!0&&(m=-m);let v=a(u,d,g,b,m,p);g.transmission>0?i.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(u,d,g,b,m,p){let M=a(u,d,g,b,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||C_),i.length>1&&i.sort(d||ed),s.length>1&&s.sort(d||ed)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function R_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nd,n.set(i,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function P_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ot};break;case"SpotLight":e={position:new G,direction:new G,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var L_=0;function D_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N_(n){let t=new P_,e=I_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new fe,o=new fe;function a(c){let h=0,f=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,M=0,v=0,x=0,y=0,w=0,_=0,S=0,E=0,T=0;c.sort(D_);for(let P=0,D=c.length;P<D;P++){let A=c[P],L=A.color,O=A.intensity,I=A.distance,H=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Vi?H=A.shadow.map.texture:H=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=L.r*O,f+=L.g*O,u+=L.b*O;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],O);T++}else if(A.isSunLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,V=e.get(A);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=V,i.sunShadowMap[g]=H;let X=z.getViewportCount();for(let Y=0;Y<X;Y++)i.sunShadowMatrix[b+Y]=z.getMatrix(Y),i.sunShadowCascade[b+Y]=z._cascadeData[Y];b+=X,g++}i.sun[d]=U,d++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,V=e.get(A);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=A.shadow.matrix,y++}i.directional[m]=U,m++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(L).multiplyScalar(O),U.distance=I,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[M]=U;let z=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,z.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[M]=z.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.spotShadow[M]=V,i.spotShadowMap[M]=H,_++}M++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(L).multiplyScalar(O),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=U,v++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,V=e.get(A);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=A.shadow.matrix,w++}i.point[p]=U,p++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(O),U.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[x]=U,x++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==M||R.rectAreaLength!==v||R.hemiLength!==x||R.numSunShadows!==g||R.numDirectionalShadows!==y||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=v,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=M,R.rectAreaLength=v,R.hemiLength=x,R.numSunShadows=g,R.numDirectionalShadows=y,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=T,i.version=L_++)}function l(c,h){let f=0,u=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let x=c[M];if(x.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(x.isSpotLight){let y=i.spot[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let y=i.rectArea[b];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),b++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function id(n){let t=new N_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function U_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new id(n),t.set(s,[a])):r>=o.length?(a=new id(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`,B_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],k_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],sd=new fe,ro=new G,bh=new G;function z_(n,t,e){let i=new vn,s=new Pt,r=new Pt,o=new Ue,a=new Sa,l=new wa,c={},h=e.maxTextureSize,f={[ki]:gn,[gn]:ki,[Oe]:Oe},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Be(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let p=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Zu&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==this.type;D&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(L=>L.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,L=w.length;A<L;A++){let O=w[A],I=O.shadow;if(I===void 0){se("WebGLShadowMap:",O,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let H=I.getFrameExtents();s.multiply(H),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,I.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=U,I.map===null||D===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Js){if(O.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new mn(s.x,s.y,{format:Vi,type:Kn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),I.map.texture.name=O.name+".shadowMap",I.map.depthTexture=new _i(s.x,s.y,Fn),I.map.depthTexture.name=O.name+".shadowMapDepth",I.map.depthTexture.format=mi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=sn,I.map.depthTexture.magFilter=sn}else O.isPointLight?(I.map=new ao(s.x),I.map.depthTexture=new Er(s.x,jn)):(I.map=new mn(s.x,s.y),I.map.depthTexture=new _i(s.x,s.y,jn)),I.map.depthTexture.name=O.name+".shadowMap",I.map.depthTexture.format=mi,this.type===ls?(I.map.depthTexture.compareFunction=U?ch:lh,I.map.depthTexture.minFilter=Ge,I.map.depthTexture.magFilter=Ge):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=sn,I.map.depthTexture.magFilter=sn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();O.isPointLight!==!0&&I.updateMatrices(O,S);let V=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let X=0;X<z;X++){let Y=I.getCamera(X);if(O.isPointLight){let B=I.camera,J=I.matrix,Q=O.distance||B.far;Q!==B.far&&(B.far=Q,B.updateProjectionMatrix()),ro.setFromMatrixPosition(O.matrixWorld),B.position.copy(ro),bh.copy(B.position),bh.add(B_[X]),B.up.copy(k_[X]),B.lookAt(bh),B.updateMatrixWorld(),J.makeTranslation(-ro.x,-ro.y,-ro.z),sd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(sd,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,X),n.clear();else{X===0&&(n.setRenderTarget(I.map),n.clear());let B=I.getViewport(X);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(o)}i=I.getFrustum(X),x(_,S,Y,O,V,this.type)}I.isPointLightShadow!==!0&&this.type===Js&&M(I,S),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,T,R)};function M(w,_){let S=t.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Vi,type:Kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,u,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,d,b,null)}function v(w,_,S,E){let T=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=T.uuid,D=_.uuid,A=c[P];A===void 0&&(A={},c[P]=A);let L=A[D];L===void 0&&(L=T.clone(),A[D]=L,_.addEventListener("dispose",y)),T=L}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Js?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=S}return T}function x(w,_,S,E,T,R){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Js)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let A=t.update(w),L=w.material;if(Array.isArray(L)){let O=A.groups;for(let I=0,H=O.length;I<H;I++){let U=O[I],z=L[U.materialIndex];if(z&&z.visible){let V=v(w,z,E,R);w.onBeforeShadow(n,w,_,S,A,V,U),n.renderBufferDirect(S,null,A,V,w,U),w.onAfterShadow(n,w,_,S,A,V,U)}}}else if(L.visible){let O=v(w,L,E,R);w.onBeforeShadow(n,w,_,S,A,O,null),n.renderBufferDirect(S,null,A,O,w,null),w.onAfterShadow(n,w,_,S,A,O,null)}}let D=w.children;for(let A=0,L=D.length;A<L;A++)x(D[A],_,S,E,T,R)}function y(w){w.target.removeEventListener("dispose",y);for(let S in c){let E=c[S],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function V_(n,t){function e(){let W=!1,st=new Ue,it=null,xt=new Ue(0,0,0,0);return{setMask:function(Et){it!==Et&&!W&&(n.colorMask(Et,Et,Et,Et),it=Et)},setLocked:function(Et){W=Et},setClear:function(Et,St,Ft,Zt,wt){wt===!0&&(Et*=Zt,St*=Zt,Ft*=Zt),st.set(Et,St,Ft,Zt),xt.equals(st)===!1&&(n.clearColor(Et,St,Ft,Zt),xt.copy(st))},reset:function(){W=!1,it=null,xt.set(-1,0,0,0)}}}function i(){let W=!1,st=!1,it=null,xt=null,Et=null;return{setReversed:function(St){if(st!==St){let Ft=t.get("EXT_clip_control");St?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),st=St;let Zt=Et;Et=null,this.setClear(Zt)}},getReversed:function(){return st},setTest:function(St){St?ft(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(St){it!==St&&!W&&(n.depthMask(St),it=St)},setFunc:function(St){if(st&&(St=Ef[St]),xt!==St){switch(St){case Qo:n.depthFunc(n.NEVER);break;case ta:n.depthFunc(n.ALWAYS);break;case ea:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case na:n.depthFunc(n.EQUAL);break;case ia:n.depthFunc(n.GEQUAL);break;case sa:n.depthFunc(n.GREATER);break;case ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=St}},setLocked:function(St){W=St},setClear:function(St){Et!==St&&(Et=St,st&&(St=1-St),n.clearDepth(St))},reset:function(){W=!1,it=null,xt=null,Et=null,st=!1}}}function s(){let W=!1,st=null,it=null,xt=null,Et=null,St=null,Ft=null,Zt=null,wt=null;return{setTest:function(Dt){W||(Dt?ft(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(Dt){st!==Dt&&!W&&(n.stencilMask(Dt),st=Dt)},setFunc:function(Dt,Jt,Nt){(it!==Dt||xt!==Jt||Et!==Nt)&&(n.stencilFunc(Dt,Jt,Nt),it=Dt,xt=Jt,Et=Nt)},setOp:function(Dt,Jt,Nt){(St!==Dt||Ft!==Jt||Zt!==Nt)&&(n.stencilOp(Dt,Jt,Nt),St=Dt,Ft=Jt,Zt=Nt)},setLocked:function(Dt){W=Dt},setClear:function(Dt){wt!==Dt&&(n.clearStencil(Dt),wt=Dt)},reset:function(){W=!1,st=null,it=null,xt=null,Et=null,St=null,Ft=null,Zt=null,wt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],b=null,m=!1,p=null,M=null,v=null,x=null,y=null,w=null,_=null,S=new Ot(0,0,0),E=0,T=!1,R=null,P=null,D=null,A=null,L=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,H=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=H>=2);let z=null,V={},X=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),B=new Ue().fromArray(X),J=new Ue().fromArray(Y);function Q(W,st,it,xt){let Et=new Uint8Array(4),St=n.createTexture();n.bindTexture(W,St),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<it;Ft++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(st+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return St}let mt={};mt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(n.DEPTH_TEST),o.setFunc(Os),pt(!1),Tt(Wc),ft(n.CULL_FACE),At(cs);function ft(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function Rt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Vt(W,st){return u[W]!==st?(n.bindFramebuffer(W,st),u[W]=st,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function yt(W,st){let it=g,xt=!1;if(W){it=d.get(st),it===void 0&&(it=[],d.set(st,it));let Et=W.textures;if(it.length!==Et.length||it[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Ft=Et.length;St<Ft;St++)it[St]=n.COLOR_ATTACHMENT0+St;it.length=Et.length,xt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,xt=!0);xt&&n.drawBuffers(it)}function It(W){return b!==W?(n.useProgram(W),b=W,!0):!1}let zt={[hs]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};zt[Ku]=n.MIN,zt[$u]=n.MAX;let lt={[Qu]:n.ZERO,[Ba]:n.ONE,[tf]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[rf]:n.DST_COLOR,[nf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[jr]:n.ONE_MINUS_SRC_ALPHA,[of]:n.ONE_MINUS_DST_COLOR,[sf]:n.ONE_MINUS_DST_ALPHA,[lf]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function At(W,st,it,xt,Et,St,Ft,Zt,wt,Dt){if(W===cs){m===!0&&(Rt(n.BLEND),m=!1);return}if(m===!1&&(ft(n.BLEND),m=!0),W!==Oa){if(W!==p||Dt!==T){if((M!==hs||y!==hs)&&(n.blendEquation(n.FUNC_ADD),M=hs,y=hs),Dt)switch(W){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jr:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",W);break}else switch(W){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",W);break}v=null,x=null,w=null,_=null,S.set(0,0,0),E=0,p=W,T=Dt}return}Et=Et||st,St=St||it,Ft=Ft||xt,(st!==M||Et!==y)&&(n.blendEquationSeparate(zt[st],zt[Et]),M=st,y=Et),(it!==v||xt!==x||St!==w||Ft!==_)&&(n.blendFuncSeparate(lt[it],lt[xt],lt[St],lt[Ft]),v=it,x=xt,w=St,_=Ft),(Zt.equals(S)===!1||wt!==E)&&(n.blendColor(Zt.r,Zt.g,Zt.b,wt),S.copy(Zt),E=wt),p=W,T=!1}function Ct(W,st){W.side===Oe?Rt(n.CULL_FACE):ft(n.CULL_FACE);let it=W.side===gn;st&&(it=!it),pt(it),W.blending===js&&W.transparent===!1?At(cs):At(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let xt=W.stencilWrite;a.setTest(xt),xt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Lt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){R!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),R=W)}function Tt(W){W!==qu?(ft(n.CULL_FACE),W!==P&&(W===Wc?n.cullFace(n.BACK):W===Yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),P=W}function Bt(W){W!==D&&(I&&n.lineWidth(W),D=W)}function Lt(W,st,it){W?(ft(n.POLYGON_OFFSET_FILL),(A!==st||L!==it)&&(A=st,L=it,o.getReversed()&&(st=-st,it=-it),n.polygonOffset(st,it))):Rt(n.POLYGON_OFFSET_FILL)}function Xt(W){W?ft(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function ie(W){W===void 0&&(W=n.TEXTURE0+O-1),z!==W&&(n.activeTexture(W),z=W)}function oe(W,st,it){it===void 0&&(z===null?it=n.TEXTURE0+O-1:it=z);let xt=V[it];xt===void 0&&(xt={type:void 0,texture:void 0},V[it]=xt),(xt.type!==W||xt.texture!==st)&&(z!==it&&(n.activeTexture(it),z=it),n.bindTexture(W,st||mt[W]),xt.type=W,xt.texture=st)}function k(){let W=V[z];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function gt(){try{n.compressedTexImage2D(...arguments)}catch(W){ue("WebGLState:",W)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(W){ue("WebGLState:",W)}}function vt(){try{n.texSubImage2D(...arguments)}catch(W){ue("WebGLState:",W)}}function tt(){try{n.texSubImage3D(...arguments)}catch(W){ue("WebGLState:",W)}}function Mt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){ue("WebGLState:",W)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(W){ue("WebGLState:",W)}}function at(){try{n.texStorage2D(...arguments)}catch(W){ue("WebGLState:",W)}}function F(){try{n.texStorage3D(...arguments)}catch(W){ue("WebGLState:",W)}}function C(){try{n.texImage2D(...arguments)}catch(W){ue("WebGLState:",W)}}function K(){try{n.texImage3D(...arguments)}catch(W){ue("WebGLState:",W)}}function ht(W){return f[W]!==void 0?f[W]:n.getParameter(W)}function q(W,st){f[W]!==st&&(n.pixelStorei(W,st),f[W]=st)}function Z(W){B.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),B.copy(W))}function _t(W){J.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function $(W,st){let it=c.get(st);it===void 0&&(it=new WeakMap,c.set(st,it));let xt=it.get(W);xt===void 0&&(xt=n.getUniformBlockIndex(st,W.name),n.uniformBlockBinding(st,xt,xt),it.set(W,xt))}function rt(W,st,it){let Et=c.get(st).get(W);l[Et]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,it),l[Et]=it)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,V={},u={},l={},d=new WeakMap,g=[],b=null,m=!1,p=null,M=null,v=null,x=null,y=null,w=null,_=null,S=new Ot(0,0,0),E=0,T=!1,R=null,P=null,D=null,A=null,L=null,B.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Rt,bindFramebuffer:Vt,drawBuffers:yt,useProgram:It,setBlending:At,setMaterial:Ct,setFlipSided:pt,setCullFace:Tt,setLineWidth:Bt,setPolygonOffset:Lt,setScissorTest:Xt,activeTexture:ie,bindTexture:oe,unbindTexture:k,compressedTexImage2D:gt,compressedTexImage3D:nt,texImage2D:C,texImage3D:K,pixelStorei:q,getParameter:ht,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:at,texStorage3D:F,texSubImage2D:vt,texSubImage3D:tt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:ot,scissor:Z,viewport:_t,reset:bt}}function G_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,b=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,C){return m?new OffscreenCanvas(F,C):yr("canvas")}function M(F,C,K){let ht=1,q=at(F);if((q.width>K||q.height>K)&&(ht=K/Math.max(q.width,q.height)),ht<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Z=Math.floor(ht*q.width),_t=Math.floor(ht*q.height);u===void 0&&(u=p(Z,_t));let $=C?p(Z,_t):u;return $.width=Z,$.height=_t,$.getContext("2d").drawImage(F,0,0,Z,_t),se("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Z+"x"+_t+")."),$}else return"data"in F&&se("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),F;return F}function v(F){return F.generateMipmaps}function x(F){n.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(F,C,K,ht,q,Z=!1){if(F!==null){if(n[F]!==void 0)return n[F];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let _t;ht&&(_t=t.get("EXT_texture_norm16"),_t||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=C;if(C===n.RED&&(K===n.FLOAT&&($=n.R32F),K===n.HALF_FLOAT&&($=n.R16F),K===n.UNSIGNED_BYTE&&($=n.R8),K===n.UNSIGNED_SHORT&&_t&&($=_t.R16_EXT),K===n.SHORT&&_t&&($=_t.R16_SNORM_EXT)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&($=n.R8UI),K===n.UNSIGNED_SHORT&&($=n.R16UI),K===n.UNSIGNED_INT&&($=n.R32UI),K===n.BYTE&&($=n.R8I),K===n.SHORT&&($=n.R16I),K===n.INT&&($=n.R32I)),C===n.RG&&(K===n.FLOAT&&($=n.RG32F),K===n.HALF_FLOAT&&($=n.RG16F),K===n.UNSIGNED_BYTE&&($=n.RG8),K===n.UNSIGNED_SHORT&&_t&&($=_t.RG16_EXT),K===n.SHORT&&_t&&($=_t.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&($=n.RG8UI),K===n.UNSIGNED_SHORT&&($=n.RG16UI),K===n.UNSIGNED_INT&&($=n.RG32UI),K===n.BYTE&&($=n.RG8I),K===n.SHORT&&($=n.RG16I),K===n.INT&&($=n.RG32I)),C===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&($=n.RGB8UI),K===n.UNSIGNED_SHORT&&($=n.RGB16UI),K===n.UNSIGNED_INT&&($=n.RGB32UI),K===n.BYTE&&($=n.RGB8I),K===n.SHORT&&($=n.RGB16I),K===n.INT&&($=n.RGB32I)),C===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&($=n.RGBA8UI),K===n.UNSIGNED_SHORT&&($=n.RGBA16UI),K===n.UNSIGNED_INT&&($=n.RGBA32UI),K===n.BYTE&&($=n.RGBA8I),K===n.SHORT&&($=n.RGBA16I),K===n.INT&&($=n.RGBA32I)),C===n.RGB&&(K===n.UNSIGNED_SHORT&&_t&&($=_t.RGB16_EXT),K===n.SHORT&&_t&&($=_t.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),C===n.RGBA){let rt=Z?_r:ye.getTransfer(q);K===n.FLOAT&&($=n.RGBA32F),K===n.HALF_FLOAT&&($=n.RGBA16F),K===n.UNSIGNED_BYTE&&($=rt===Ce?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&_t&&($=_t.RGBA16_EXT),K===n.SHORT&&_t&&($=_t.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(F,C){let K;return F?C===null||C===jn||C===fs?K=n.DEPTH24_STENCIL8:C===Fn?K=n.DEPTH32F_STENCIL8:C===$s&&(K=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===jn||C===fs?K=n.DEPTH_COMPONENT24:C===Fn?K=n.DEPTH_COMPONENT32F:C===$s&&(K=n.DEPTH_COMPONENT16),K}function S(F,C){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==sn&&F.minFilter!==Ge?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){let C=new WeakRef(F);i.get(F).__ref=C,g.add(C),b.register(F,C,C)}function T(F){let C=i.get(F).__ref;C!==void 0&&(g.delete(C),b.unregister(C))}function R(F){D(F.target)}function P(F){A(F.target)}function D(F){F.removeEventListener("dispose",R),T(F),O(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function A(F){F.removeEventListener("dispose",P),T(F),H(F)}function L(){for(let F of g){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?A(C):D(C))}g.clear(),f.clear()}function O(F){let C=i.get(F);if(C.__webglInit===void 0)return;let K=F.source,ht=d.get(K);if(ht){let q=ht[C.__cacheKey];q.usedTimes--,q.usedTimes===0&&I(F),Object.keys(ht).length===0&&d.delete(K)}i.remove(F)}function I(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let K=F.source,ht=d.get(K);delete ht[C.__cacheKey],o.memory.textures--}function H(F){let C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&D(K),F.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(C.__webglFramebuffer[q]))for(let Z=0;Z<C.__webglFramebuffer[q].length;Z++)n.deleteFramebuffer(C.__webglFramebuffer[q][Z]);else n.deleteFramebuffer(C.__webglFramebuffer[q]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[q])}else{if(Array.isArray(C.__webglFramebuffer))for(let q=0;q<C.__webglFramebuffer.length;q++)n.deleteFramebuffer(C.__webglFramebuffer[q]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let q=0;q<C.__webglColorRenderbuffer.length;q++)C.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[q]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ht=F.textures;for(let q=0,Z=ht.length;q<Z;q++){let _t=i.get(ht[q]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(ht[q])}i.remove(F)}let U=0;function z(){U=0}function V(){return U}function X(F){U=F}function Y(){let F=U;return F>=s.maxTextures&&se("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,F}function B(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function J(F,C){let K=i.get(F);if(F.isVideoTexture&&Mt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let ht=F.image;if(ht===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(K,F,C);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function Q(F,C){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Ct(K,F,C);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function mt(F,C){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Ct(K,F,C);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function ft(F,C){let K=i.get(F);if(F.version>0&&K.__version!==F.version){pt(K,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}let Rt={[Ii]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[oa]:n.MIRRORED_REPEAT},Vt={[sn]:n.NEAREST,[pf]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[Ga]:n.LINEAR_MIPMAP_NEAREST,[xn]:n.LINEAR_MIPMAP_LINEAR},yt={[_f]:n.NEVER,[hh]:n.ALWAYS,[yf]:n.LESS,[lh]:n.LEQUAL,[vf]:n.EQUAL,[ch]:n.GEQUAL,[Mf]:n.GREATER,[bf]:n.NOTEQUAL};function It(F,C){if(C.type===Fn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ge||C.magFilter===Ga||C.magFilter===Kr||C.magFilter===xn||C.minFilter===Ge||C.minFilter===Ga||C.minFilter===Kr||C.minFilter===xn)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Rt[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Rt[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Rt[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Vt[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Vt[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,yt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===sn||C.minFilter!==Kr&&C.minFilter!==xn||C.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function zt(F,C){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",R),E(C));let ht=C.source,q=d.get(ht);q===void 0&&(q={},d.set(ht,q));let Z=B(C);if(Z!==F.__cacheKey){q[Z]===void 0&&(q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),q[Z].usedTimes++;let _t=q[F.__cacheKey];_t!==void 0&&(q[F.__cacheKey].usedTimes--,_t.usedTimes===0&&I(C)),F.__cacheKey=Z,F.__webglTexture=q[Z].texture}return K}function lt(F,C,K){return Math.floor(Math.floor(F/K)/C)}function At(F,C,K,ht){let Z=F.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,K,ht,C.data);else{Z.sort((W,st)=>W.start-st.start);let _t=0;for(let W=1;W<Z.length;W++){let st=Z[_t],it=Z[W],xt=st.start+st.count,Et=lt(it.start,C.width,4),St=lt(st.start,C.width,4);it.start<=xt+1&&Et===St&&lt(it.start+it.count-1,C.width,4)===Et?st.count=Math.max(st.count,it.start+it.count-st.start):(++_t,Z[_t]=it)}Z.length=_t+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let W=0,st=Z.length;W<st;W++){let it=Z[W],xt=Math.floor(it.start/4),Et=Math.ceil(it.count/4),St=xt%C.width,Ft=Math.floor(xt/C.width),Zt=Et,wt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(n.TEXTURE_2D,0,St,Ft,Zt,wt,K,ht,C.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function Ct(F,C,K){let ht=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=n.TEXTURE_3D);let q=zt(F,C),Z=C.source;e.bindTexture(ht,F.__webglTexture,n.TEXTURE0+K);let _t=i.get(Z);if(Z.version!==_t.__version||q===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let wt=ye.getPrimaries(ye.workingColorSpace),Dt=C.colorSpace===vi?null:ye.getPrimaries(C.colorSpace),Jt=C.colorSpace===vi||wt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let rt=M(C.image,!1,s.maxTextureSize);rt=ot(C,rt);let bt=r.convert(C.format,C.colorSpace),W=r.convert(C.type),st=w(C.internalFormat,bt,W,C.normalized,C.colorSpace,C.isVideoTexture);It(ht,C);let it,xt=C.mipmaps,Et=C.isVideoTexture!==!0,St=_t.__version===void 0||q===!0,Ft=Z.dataReady,Zt=S(C,rt);if(C.isDepthTexture)st=_(C.format===yi,C.type),St&&(Et?e.texStorage2D(n.TEXTURE_2D,1,st,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,st,rt.width,rt.height,0,bt,W,null));else if(C.isDataTexture)if(xt.length>0){Et&&St&&e.texStorage2D(n.TEXTURE_2D,Zt,st,xt[0].width,xt[0].height);for(let wt=0,Dt=xt.length;wt<Dt;wt++)it=xt[wt],Et?Ft&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,it.width,it.height,bt,W,it.data):e.texImage2D(n.TEXTURE_2D,wt,st,it.width,it.height,0,bt,W,it.data);C.generateMipmaps=!1}else Et?(St&&e.texStorage2D(n.TEXTURE_2D,Zt,st,rt.width,rt.height),Ft&&At(C,rt,bt,W)):e.texImage2D(n.TEXTURE_2D,0,st,rt.width,rt.height,0,bt,W,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Et&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,st,xt[0].width,xt[0].height,rt.depth);for(let wt=0,Dt=xt.length;wt<Dt;wt++)if(it=xt[wt],C.format!==$n)if(bt!==null)if(Et){if(Ft)if(C.layerUpdates.size>0){let Jt=vh(it.width,it.height,C.format,C.type);for(let Nt of C.layerUpdates){let ae=it.data.subarray(Nt*Jt/it.data.BYTES_PER_ELEMENT,(Nt+1)*Jt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,Nt,it.width,it.height,1,bt,ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,it.width,it.height,rt.depth,bt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,st,it.width,it.height,rt.depth,0,it.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,it.width,it.height,rt.depth,bt,W,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,st,it.width,it.height,rt.depth,0,bt,W,it.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Et&&St&&e.texStorage2D(n.TEXTURE_2D,Zt,st,xt[0].width,xt[0].height);for(let wt=0,Dt=xt.length;wt<Dt;wt++)it=xt[wt],C.format!==$n?bt!==null?Et?Ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,it.width,it.height,bt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,st,it.width,it.height,0,it.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ft&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,it.width,it.height,bt,W,it.data):e.texImage2D(n.TEXTURE_2D,wt,st,it.width,it.height,0,bt,W,it.data)}else if(C.isDataArrayTexture)if(Et){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,st,rt.width,rt.height,rt.depth),Ft)if(C.layerUpdates.size>0){let wt=vh(rt.width,rt.height,C.format,C.type);for(let Dt of C.layerUpdates){let Jt=rt.data.subarray(Dt*wt/rt.data.BYTES_PER_ELEMENT,(Dt+1)*wt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Dt,rt.width,rt.height,1,bt,W,Jt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,W,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,rt.width,rt.height,rt.depth,0,bt,W,rt.data);else if(C.isData3DTexture)Et?(St&&e.texStorage3D(n.TEXTURE_3D,Zt,st,rt.width,rt.height,rt.depth),Ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,W,rt.data)):e.texImage3D(n.TEXTURE_3D,0,st,rt.width,rt.height,rt.depth,0,bt,W,rt.data);else if(C.isFramebufferTexture){if(St)if(Et)e.texStorage2D(n.TEXTURE_2D,Zt,st,rt.width,rt.height);else{let wt=rt.width,Dt=rt.height;for(let Jt=0;Jt<Zt;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,st,wt,Dt,0,bt,W,null),wt>>=1,Dt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let wt=n.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),rt.parentNode!==wt){wt.appendChild(rt),f.add(C),wt.onpaint=Dt=>{let Jt=Dt.changedElements;for(let Nt of f)Jt.includes(Nt.image)&&(Nt.needsUpdate=!0)},wt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rt);else{let Jt=n.RGBA,Nt=n.RGBA,ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Jt,Nt,ae,rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Et&&St){let wt=at(xt[0]);e.texStorage2D(n.TEXTURE_2D,Zt,st,wt.width,wt.height)}for(let wt=0,Dt=xt.length;wt<Dt;wt++)it=xt[wt],Et?Ft&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,bt,W,it):e.texImage2D(n.TEXTURE_2D,wt,st,bt,W,it);C.generateMipmaps=!1}else if(Et){if(St){let wt=at(rt);e.texStorage2D(n.TEXTURE_2D,Zt,st,wt.width,wt.height)}Ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,W,rt)}else e.texImage2D(n.TEXTURE_2D,0,st,bt,W,rt);v(C)&&C.mipmapsAutoUpdate===!0&&x(ht),_t.__version=Z.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function pt(F,C,K){if(C.image.length!==6)return;let ht=zt(F,C),q=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let Z=i.get(q);if(q.version!==Z.__version||ht===!0){e.activeTexture(n.TEXTURE0+K);let _t=ye.getPrimaries(ye.workingColorSpace),$=C.colorSpace===vi?null:ye.getPrimaries(C.colorSpace),rt=C.colorSpace===vi||_t===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let bt=C.isCompressedTexture||C.image[0].isCompressedTexture,W=C.image[0]&&C.image[0].isDataTexture,st=[];for(let Nt=0;Nt<6;Nt++)!bt&&!W?st[Nt]=M(C.image[Nt],!0,s.maxCubemapSize):st[Nt]=W?C.image[Nt].image:C.image[Nt],st[Nt]=ot(C,st[Nt]);let it=st[0],xt=r.convert(C.format,C.colorSpace),Et=r.convert(C.type),St=w(C.internalFormat,xt,Et,C.normalized,C.colorSpace),Ft=C.isVideoTexture!==!0,Zt=Z.__version===void 0||ht===!0,wt=q.dataReady,Dt=S(C,it);It(n.TEXTURE_CUBE_MAP,C);let Jt;if(C.isDepthTexture){if(St=_(C.format===yi,C.type),Zt)if(Ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,it.width,it.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,it.width,it.height,0,xt,Et,null)}else if(bt){Ft&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,St,it.width,it.height);for(let Nt=0;Nt<6;Nt++){Jt=st[Nt].mipmaps;for(let ae=0;ae<Jt.length;ae++){let Ee=Jt[ae];C.format!==$n?xt!==null?Ft?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,0,0,Ee.width,Ee.height,xt,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,St,Ee.width,Ee.height,0,Ee.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,0,0,Ee.width,Ee.height,xt,Et,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,St,Ee.width,Ee.height,0,xt,Et,Ee.data)}}}else{if(Jt=C.mipmaps,Ft&&Zt){Jt.length>0&&Dt++;let Nt=at(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,St,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(W){Ft?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,st[Nt].width,st[Nt].height,xt,Et,st[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,st[Nt].width,st[Nt].height,0,xt,Et,st[Nt].data);for(let ae=0;ae<Jt.length;ae++){let wn=Jt[ae].image[Nt].image;Ft?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,0,0,wn.width,wn.height,xt,Et,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,St,wn.width,wn.height,0,xt,Et,wn.data)}}else{Ft?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,xt,Et,st[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,xt,Et,st[Nt]);for(let ae=0;ae<Jt.length;ae++){let Ee=Jt[ae];Ft?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,0,0,xt,Et,Ee.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,St,xt,Et,Ee.image[Nt])}}}v(C)&&C.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),Z.__version=q.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Tt(F,C,K,ht,q,Z){let _t=r.convert(K.format,K.colorSpace),$=r.convert(K.type),rt=w(K.internalFormat,_t,$,K.normalized,K.colorSpace),bt=i.get(C),W=i.get(K);if(W.__renderTarget=C,!bt.__hasExternalTextures){let st=Math.max(1,C.width>>Z),it=Math.max(1,C.height>>Z);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?e.texImage3D(q,Z,rt,st,it,C.depth,0,_t,$,null):e.texImage2D(q,Z,rt,st,it,0,_t,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,q,W.__webglTexture,0,vt(C)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,q,W.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(F,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let ht=C.depthTexture,q=ht&&ht.isDepthTexture?ht.type:null,Z=_(C.stencilBuffer,q),_t=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(C),Z,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(C),Z,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Z,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,F)}else{let ht=C.textures;for(let q=0;q<ht.length;q++){let Z=ht[q],_t=r.convert(Z.format,Z.colorSpace),$=r.convert(Z.type),rt=w(Z.internalFormat,_t,$,Z.normalized,Z.colorSpace);tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(C),rt,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(C),rt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,rt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(F,C,K){let ht=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=i.get(C.depthTexture);q.__renderTarget=C;let Z=ht?C.depthTexture.image[0]:C.depthTexture.image;(!q.__webglTexture||Z.width!==C.width||Z.height!==C.height)&&(Z.width=C.width,Z.height=C.height,C.depthTexture.needsUpdate=!0),ht?ft(C.depthTexture,0):J(C.depthTexture,0);let _t=q.__webglTexture,$=vt(C),rt=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,bt=C.depthTexture.format===yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===mi)tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,rt,_t,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,bt,rt,_t,0);else if(C.depthTexture.format===yi)tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,rt,_t,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,bt,rt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(F){let C=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let ht=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ht){let q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ht.removeEventListener("dispose",q)};ht.addEventListener("dispose",q),C.__depthDisposeCallback=q}C.__boundDepthTexture=ht}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let ht=0;ht<6;ht++)Lt(C.__webglFramebuffer[ht],F,ht);else F.texture.mipmaps.length>0?Lt(C.__webglFramebuffer[0],F,0):Lt(C.__webglFramebuffer,F,0);else if(K){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]===void 0)C.__webglDepthbuffer[ht]=n.createRenderbuffer(),Bt(C.__webglDepthbuffer[ht],F,!1);else{let q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Z)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Bt(C.__webglDepthbuffer,F,!1);else{let q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(F,C,K){let ht=i.get(F);C!==void 0&&Tt(ht.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Xt(F)}function oe(F){let C=F.texture,K=i.get(F),ht=i.get(C);F.addEventListener("dispose",P),E(F);let q=F.textures,Z=F.isWebGLCubeRenderTarget===!0,_t=q.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=C.version,o.memory.textures++),Z){K.__webglFramebuffer=[];for(let $=0;$<6;$++)if(C.mipmaps.length>0){K.__webglFramebuffer[$]=[];for(let rt=0;rt<C.mipmaps.length;rt++)K.__webglFramebuffer[$][rt]=n.createFramebuffer()}else K.__webglFramebuffer[$]=n.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let $=0;$<C.mipmaps.length;$++)K.__webglFramebuffer[$]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(_t)for(let $=0,rt=q.length;$<rt;$++){let bt=i.get(q[$]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&tt(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let $=0;$<q.length;$++){let rt=q[$];K.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[$]);let bt=r.convert(rt.format,rt.colorSpace),W=r.convert(rt.type),st=w(rt.internalFormat,bt,W,rt.normalized,rt.colorSpace,F.isXRRenderTarget===!0),it=vt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,st,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,K.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),It(n.TEXTURE_CUBE_MAP,C);for(let $=0;$<6;$++)if(C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)Tt(K.__webglFramebuffer[$][rt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt);else Tt(K.__webglFramebuffer[$],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);v(C)?x(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let $=0,rt=q.length;$<rt;$++){let bt=q[$],W=i.get(bt),st=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,W.__webglTexture),It(st,bt),Tt(K.__webglFramebuffer,F,bt,n.COLOR_ATTACHMENT0+$,st,0),v(bt)&&x(st)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&($=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,ht.__webglTexture),It($,C),C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)Tt(K.__webglFramebuffer[rt],F,C,n.COLOR_ATTACHMENT0,$,rt);else Tt(K.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,$,0);v(C)?x($):C.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Xt(F)}function k(F){let C=F.textures;for(let K=0,ht=C.length;K<ht;K++){let q=C[K];if(v(q)&&q.mipmapsAutoUpdate===!0){let Z=y(F),_t=i.get(q).__webglTexture;e.bindTexture(Z,_t),x(Z),e.unbindTexture()}}}let gt=[];function nt(F){if(F.samples>0){if(tt(F)===!1){let C=F.textures,K=F.width,ht=F.height,q=n.COLOR_BUFFER_BIT,Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(F),$=C.length>1;if($)for(let bt=0;bt<C.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);let W=i.get(C[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,K,ht,0,0,K,ht,q,n.NEAREST),l===!0&&(gt.length=0,gt.push(n.COLOR_ATTACHMENT0+bt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gt.push(Z),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let bt=0;bt<C.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);let W=i.get(C[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,W,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function vt(F){return Math.min(s.maxSamples,F.samples)}function tt(F){let C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function ot(F,C){let K=F.colorSpace,ht=F.format,q=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==xr&&K!==vi&&(ye.getTransfer(K)===Ce?(ht!==$n||q!==Mn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",K)),C}function at(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=J,this.setTexture2DArray=Q,this.setTexture3D=mt,this.setTextureCube=ft,this.rebindTextures=ie,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=tt,this.dispose=L}function H_(n,t){function e(i,s=vi){let r,o=ye.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Wa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===Ha)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===ah)return n.RGB;if(i===$n)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===yi)return n.DEPTH_STENCIL;if(i===zi)return n.RED;if(i===qa)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===Ya)return n.RG_INTEGER;if(i===Za)return n.RGBA_INTEGER;if(i===$r||i===Qr||i===to||i===eo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===ja||i===Ka||i===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===tl||i===el||i===nl||i===il||i===no||i===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qa||i===tl)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return r.COMPRESSED_R11_EAC;if(i===il)return r.COMPRESSED_SIGNED_R11_EAC;if(i===no)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===vl||i===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yl)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Sl||i===io||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:W_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends qn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Rh,p={},M=e.getContextAttributes(),v=null,x=null,y=[],w=[],_=new Pt,S=null,E=null,T=new nn;T.viewport=new Ue;let R=new nn;R.viewport=new Ue;let P=[T,R],D=new Fa,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=y[B];return J===void 0&&(J=new Gs,y[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=y[B];return J===void 0&&(J=new Gs,y[B]=J),J.getGripSpace()},this.getHand=function(B){let J=y[B];return J===void 0&&(J=new Gs,y[B]=J),J.getHandSpace()};function O(B){let J=w.indexOf(B.inputSource);if(J===-1)return;let Q=y[J];Q!==void 0&&(Q.update(B.inputSource,B.frame,c||o),Q.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",H);for(let B=0;B<y.length;B++){let J=w[B];J!==null&&(w[B]=null,y[B].disconnect(J))}A=null,L=null,m.reset();for(let B in p)delete p[B];if(t.setRenderTarget(v),d=null,u=null,f=null,s=null,x=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,mt=null,ft=null;M.depth&&(ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=M.stencil?yi:mi,mt=M.stencil?fs:jn);let Rt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new mn(u.textureWidth,u.textureHeight,{format:$n,type:Mn,depthTexture:new _i(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new mn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(B){for(let J=0;J<B.removed.length;J++){let Q=B.removed[J],mt=w.indexOf(Q);mt>=0&&(w[mt]=null,y[mt].disconnect(Q))}for(let J=0;J<B.added.length;J++){let Q=B.added[J],mt=w.indexOf(Q);if(mt===-1){for(let Rt=0;Rt<y.length;Rt++)if(Rt>=w.length){w.push(Q),mt=Rt;break}else if(w[Rt]===null){w[Rt]=Q,mt=Rt;break}if(mt===-1)break}let ft=y[mt];ft&&ft.connect(Q)}}function U(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let J=B.near,Q=B.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),D.near=R.near=T.near=J,D.far=R.far=T.far=Q,(A!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),A=D.near,L=D.far),D.layers.mask=B.layers.mask|6,T.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let mt=B.parent,ft=D.cameras;U(D,mt);for(let Rt=0;Rt<ft.length;Rt++)U(ft[Rt],mt);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),z(B,D,mt)};function z(B,J,Q){Q===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(Q.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=zs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(B){return p[B]};let V=null;function X(B,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let mt=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,mt=!0);for(let yt=0;yt<Q.length;yt++){let It=Q[yt],zt=null;if(d!==null)zt=d.getViewport(It);else{let At=f.getViewSubImage(u,It);zt=At.viewport,yt===0&&(t.setRenderTargetTextures(x,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(x))}let lt=P[yt];lt===void 0&&(lt=new nn,lt.layers.enable(yt),lt.viewport=new Ue,P[yt]=lt),lt.matrix.fromArray(It.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(It.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(zt.x,zt.y,zt.width,zt.height),yt===0&&(D.matrix.copy(lt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),mt===!0&&D.cameras.push(lt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let yt=f.getDepthInformation(Q[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,s.renderState)}if(ft&&ft.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let yt=0;yt<Q.length;yt++){let It=Q[yt].camera;if(It){let zt=p[It];zt||(zt=new Cr,p[It]=zt);let lt=f.getCameraImage(It);zt.sourceTexture=lt}}}}for(let Q=0;Q<y.length;Q++){let mt=w[Q],ft=y[Q];mt!==null&&ft!==void 0&&ft.update(mt,J,c||o)}V&&V(B,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let Y=new rd;Y.setAnimationLoop(X),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}},q_=new fe,md=new de;md.set(-1,0,0,0,1,0,0,0,1);function Y_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(md),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z_(n,t,e,i){let s={},r={};function o(M,v){let x=v.program;i.uniformBlockBinding(M,x,s[M.id])}function a(M,v){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",m));let y=v.program;i.updateUBOMapping(M,y);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let v=n.createBuffer(),x=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],x=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,_=x.length;w<_;w++){let S=x[w];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)h(S[E],w,E,y);else h(S,w,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,v,x,y){if(u(M,v,x,y)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let E=0;E<_.length;E++){let T=_[E],R=b(T,!0);f(T,M.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function f(M,v,x){typeof M=="number"||typeof M=="boolean"?v[x]=M:M.isMatrix3?(v[x]=M.elements[0],v[x+1]=M.elements[1],v[x+2]=M.elements[2],v[x+3]=0,v[x+4]=M.elements[3],v[x+5]=M.elements[4],v[x+6]=M.elements[5],v[x+7]=0,v[x+8]=M.elements[6],v[x+9]=M.elements[7],v[x+10]=M.elements[8],v[x+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-x),x):M.toArray(v,x)}function u(M,v,x,y){let w=M.value,_=v+"_"+x;if(Array.isArray(w)){y[_]===void 0&&(y[_]=[]);let S=y[_],E=!1;for(let T=0;T<w.length;T++)d(w[T],S,T)===!0&&(E=!0);return E}return d(w,y,_)}function d(M,v,x){if(v[x]===void 0)return typeof M=="number"||typeof M=="boolean"?v[x]=M:ArrayBuffer.isView(M)?v[x]=M.slice():v[x]=M.clone(),!0;{let y=v[x];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return v[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function g(M){let v=M.uniforms,x=0,y=16;for(let _=0,S=v.length;_<S;_++){let E=Array.isArray(v[_])?v[_]:[v[_]];for(let T=0,R=E.length;T<R;T++){let P=E[T],D=Array.isArray(P.value)?P.value:[P.value],A=Array.isArray(v[_])||Array.isArray(P.value),L=x;for(let I=0,H=D.length;I<H;I++){let U=D[I],z=b(U,A),V=x%y,X=V%z.boundary,Y=V+X;x+=X,Y!==0&&y-Y<z.storage&&(x+=y-Y),I===0&&(L=x),x+=z.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((x-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let w=x%y;return w>0&&(x+=y-w),M.__size=x,M.__cache={},this}function b(M,v){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):se("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){let v=M.target;v.removeEventListener("dispose",m),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function j_(){return si===null&&(si=new Yn(J_,16,16,Vi,Kn),si.name="DFG_LUT",si.minFilter=Ge,si.magFilter=Ge,si.wrapS=ti,si.wrapT=ti,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Cl=class{constructor(t={}){let{canvas:e=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let b=d,m=new Set([Za,Ya,qa]),p=new Set([Mn,jn,$s,fs,Wa,Xa]),M=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,w=null,_=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,P=null,D=null,A=null,L=null;this._outputColorSpace=En;let O=0,I=0,H=null,U=-1,z=null,V=new Ue,X=new Ue,Y=null,B=new Ot(0),J=0,Q=e.width,mt=e.height,ft=1,Rt=null,Vt=null,yt=new Ue(0,0,Q,mt),It=new Ue(0,0,Q,mt),zt=!1,lt=new vn,At=new ua,Ct=!1,pt=!1,Tt=new fe,Bt=new G,Lt=new Ue,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function oe(){return H===null?ft:1}let k=i;function gt(N,j){return e.getContext(N,j)}let nt,vt,tt,Mt,ot,at,F,C,K,ht,q,Z,_t,$,rt,bt,W,st,it,xt,Et,St,Ft;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),k===null){let j="webgl2";if(k=gt(j,N),k===null)throw gt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(N){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ue("WebGLRenderer: "+N.message),N}function Zt(){nt=new ax(k),nt.init(),Et=new H_(k,nt),vt=new j1(k,nt,t,Et),tt=new V_(k,nt),vt.reversedDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),D=k.createFramebuffer(),A=k.createFramebuffer(),L=k.createFramebuffer(),Mt=new hx(k),ot=new E_,at=new G_(k,nt,tt,ot,vt,Et,Mt),F=new ox(T),C=new f0(k),St=new Z1(k,C),K=new lx(k,C,Mt,St),ht=new fx(k,K,C,St,Mt),st=new ux(k,vt,at),rt=new K1(ot),q=new A_(T,F,nt,vt,St,rt),Z=new Y_(T,ot),_t=new R_,$=new U_(nt),W=new Y1(T,F,tt,ht,g,l),bt=new z_(T,ht,vt),Ft=new Z_(k,Mt,vt,tt),it=new J1(k,nt,Mt),xt=new cx(k,nt,Mt),Mt.programs=q.programs,T.capabilities=vt,T.extensions=nt,T.properties=ot,T.renderLists=_t,T.shadowMap=bt,T.state=tt,T.info=Mt}b!==Mn&&(E=new px(b,e.width,e.height,a,s,r));let wt=new Ph(T,k);this.xr=wt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=nt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=nt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(N){N!==void 0&&(ft=N,this.setSize(Q,mt,!1))},this.getSize=function(N){return N.set(Q,mt)},this.setSize=function(N,j,dt=!0){if(wt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=N,mt=j,e.width=Math.floor(N*ft),e.height=Math.floor(j*ft),dt===!0&&(e.style.width=N+"px",e.style.height=j+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(Q*ft,mt*ft).floor()},this.setDrawingBufferSize=function(N,j,dt){Q=N,mt=j,ft=dt,e.width=Math.floor(N*dt),e.height=Math.floor(j*dt),this.setViewport(0,0,N,j)},this.setEffects=function(N){if(b===Mn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let j=0;j<N.length;j++)if(N[j].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(V)},this.getViewport=function(N){return N.copy(yt)},this.setViewport=function(N,j,dt,ct){N.isVector4?yt.set(N.x,N.y,N.z,N.w):yt.set(N,j,dt,ct),tt.viewport(V.copy(yt).multiplyScalar(oe()).round())},this.getScissor=function(N){return N.copy(It)},this.setScissor=function(N,j,dt,ct){N.isVector4?It.set(N.x,N.y,N.z,N.w):It.set(N,j,dt,ct),tt.scissor(X.copy(It).multiplyScalar(oe()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(N){tt.setScissorTest(zt=N)},this.setOpaqueSort=function(N){Rt=N},this.setTransparentSort=function(N){Vt=N},this.getClearColor=function(N){return N.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,dt=!0){let ct=0;if(N){let ut=!1;if(H!==null){let kt=H.texture.format;ut=m.has(kt)}if(ut){let kt=H.texture.type,Yt=p.has(kt),Ut=W.getClearColor(),Gt=W.getClearAlpha(),te=Ut.r,he=Ut.g,ge=Ut.b;Yt?(M[0]=te,M[1]=he,M[2]=ge,M[3]=Gt,k.clearBufferuiv(k.COLOR,0,M)):(v[0]=te,v[1]=he,v[2]=ge,v[3]=Gt,k.clearBufferiv(k.COLOR,0,v))}else ct|=k.COLOR_BUFFER_BIT}j&&(ct|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ct|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&k.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),W.dispose(),_t.dispose(),$.dispose(),at.dispose(),ot.dispose(),F.dispose(),ht.dispose(),K.dispose(),St.dispose(),Ft.dispose(),q.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",jt),wt.removeEventListener("sessionend",ee),Kt.stop()};function Dt(N){N.preventDefault(),fh("WebGLRenderer: Context Lost."),R=!0}function Jt(){fh("WebGLRenderer: Context Restored."),R=!1;let N=Mt.autoReset,j=bt.enabled,dt=bt.autoUpdate,ct=bt.needsUpdate,ut=bt.type;Zt(),Mt.autoReset=N,bt.enabled=j,bt.autoUpdate=dt,bt.needsUpdate=ct,bt.type=ut}function Nt(N){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ae(N){let j=N.target;j.removeEventListener("dispose",ae),Ee(j)}function Ee(N){wn(N),ot.remove(N)}function wn(N){let j=ot.get(N).programs;j!==void 0&&(j.forEach(function(dt){q.releaseProgram(dt)}),N.isShaderMaterial&&q.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,dt,ct,ut,kt){j===null&&(j=Xt);let Yt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Ut=Ze(N,j,dt,ct,ut);tt.setMaterial(ct,Yt);let Gt=dt.index,te=1;if(ct.wireframe===!0){if(Gt=K.getWireframeAttribute(dt),Gt===void 0)return;te=2}let he=dt.drawRange,ge=dt.attributes.position,Wt=he.start*te,me=(he.start+he.count)*te;kt!==null&&(Wt=Math.max(Wt,kt.start*te),me=Math.min(me,(kt.start+kt.count)*te)),Gt!==null?(Wt=Math.max(Wt,0),me=Math.min(me,Gt.count)):ge!=null&&(Wt=Math.max(Wt,0),me=Math.min(me,ge.count));let He=me-Wt;if(He<0||He===1/0)return;St.setup(ut,ct,Ut,dt,Gt);let Ne,De=it;if(Gt!==null&&(Ne=C.get(Gt),De=xt,De.setIndex(Ne)),ut.isMesh)ct.wireframe===!0?(tt.setLineWidth(ct.wireframeLinewidth*oe()),De.setMode(k.LINES)):De.setMode(k.TRIANGLES);else if(ut.isLine){let cn=ct.linewidth;cn===void 0&&(cn=1),tt.setLineWidth(cn*oe()),ut.isLineSegments?De.setMode(k.LINES):ut.isLineLoop?De.setMode(k.LINE_LOOP):De.setMode(k.LINE_STRIP)}else ut.isPoints?De.setMode(k.POINTS):ut.isSprite&&De.setMode(k.TRIANGLES);if(ut.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))De.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let cn=ut._multiDrawStarts,Qt=ut._multiDrawCounts,pn=ut._multiDrawCount,Te=Gt?C.get(Gt).bytesPerElement:1,Zi=ot.get(ct).currentProgram.getUniforms();for(let hn=0;hn<pn;hn++)Zi.setValue(k,"_gl_DrawID",hn),De.render(cn[hn]/Te,Qt[hn])}else if(ut.isInstancedMesh)De.renderInstances(Wt,He,ut.count);else if(dt.isInstancedBufferGeometry){let cn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Qt=Math.min(dt.instanceCount,cn);De.renderInstances(Wt,He,Qt)}else De.render(Wt,He)};function Dn(N,j,dt,ct){P!==null&&N.isNodeMaterial&&P.setObject(ct,N),Ct===!0&&rt.setState(N,dt,!1),N.transparent===!0&&N.side===Oe&&N.forceSinglePass===!1?(N.side=gn,N.needsUpdate=!0,Re(N,j,ct),N.side=ki,N.needsUpdate=!0,Re(N,j,ct),N.side=Oe):Re(N,j,ct)}this.compile=function(N,j,dt=null){dt===null&&(dt=N),P!==null&&P.renderStart(N,j,dt),w=$.get(dt),w.init(j),S.push(w),dt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),N!==dt&&N.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),pt=this.localClippingEnabled,Ct=rt.init(this.clippingPlanes,pt),Ct===!0&&rt.setGlobalState(this.clippingPlanes,j),P!==null&&bt.render(w.state.shadowsArray,dt,j);let ct=new Set;return N.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let kt=ut.material;if(kt)if(Array.isArray(kt))for(let Yt=0;Yt<kt.length;Yt++){let Ut=kt[Yt];Dn(Ut,dt,j,ut),ct.add(Ut)}else Dn(kt,dt,j,ut),ct.add(kt)}),w=S.pop(),P!==null&&P.renderEnd(),ct},this.compileAsync=function(N,j,dt=null){let ct=this.compile(N,j,dt);return new Promise(ut=>{function kt(){if(ct.forEach(function(Yt){let Gt=ot.get(Yt).currentProgram;(Gt===void 0||Gt.isReady())&&ct.delete(Yt)}),ct.size===0){ut(N);return}setTimeout(kt,10)}nt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let et=null;function qt(N){et&&et(N)}function jt(){Kt.stop()}function ee(){Kt.start()}let Kt=new rd;Kt.setAnimationLoop(qt),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(N){et=N,wt.setAnimationLoop(N),N===null?Kt.stop():Kt.start()},wt.addEventListener("sessionstart",jt),wt.addEventListener("sessionend",ee),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(N,j);let dt=wt.enabled===!0&&wt.isPresenting===!0,ct=E!==null&&(H===null||dt)&&E.begin(T,H);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(j),j=wt.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,j,H),w=$.get(N,S.length),w.init(j),w.state.textureUnits=at.getTextureUnits(),S.push(w),Tt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?At.setFromArrayCamera(j):lt.setFromProjectionMatrix(Tt,Un,j.reversedDepth),pt=this.localClippingEnabled,Ct=rt.init(this.clippingPlanes,pt),y=_t.get(N,_.length),y.init(),_.push(y),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Yt=T.xr.getDepthSensingMesh();Yt!==null&&ne(Yt,j,-1/0,T.sortObjects)}ne(N,j,0,T.sortObjects),y.finish(),P!==null&&P.updateLights(w.state.lightsArray),T.sortObjects===!0&&y.sort(Rt,Vt),ie=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ie&&W.addToRenderList(y,N),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&rt.beginShadows();let ut=w.state.shadowsArray;if(bt.render(ut,N,j),Ct===!0&&rt.endShadows(),(ct&&E.hasRenderPass())===!1){let Yt=y.opaque,Ut=y.transmissive;if(w.setupLights(),j.isArrayCamera){let Gt=j.cameras;if(Ut.length>0)for(let te=0,he=Gt.length;te<he;te++){let ge=Gt[te];Ie(Yt,Ut,N,ge)}ie&&W.render(N);for(let te=0,he=Gt.length;te<he;te++){let ge=Gt[te];be(y,N,ge,ge.viewport)}}else Ut.length>0&&Ie(Yt,Ut,N,j),ie&&W.render(N),be(y,N,j)}H!==null&&I===0&&(at.updateMultisampleRenderTarget(H),at.updateRenderTargetMipmap(H)),ct&&E.end(T),N.isScene===!0&&N.onAfterRender(T,N,j),St.resetDefaultState(),U=-1,z=null,S.pop(),S.length>0?(w=S[S.length-1],at.setTextureUnits(w.state.textureUnits),Ct===!0&&rt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,P!==null&&P.renderEnd()};function ne(N,j,dt,ct){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)dt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let Yt=j.isArrayCamera?At:lt;if(!N.frustumCulled||N.intersectsFrustum(Yt)){ct&&Lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Tt);let Ut=ht.update(N),Gt=N.material;Gt.visible&&y.push(N,Ut,Gt,dt,Lt.z,null,j)}}else if(N.isMesh||N.isLine||N.isPoints){let Yt=j.isArrayCamera?At:lt;if(!N.frustumCulled||N.intersectsFrustum(Yt)){let Ut=ht.update(N),Gt=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Lt.copy(N.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Lt.copy(Ut.boundingSphere.center)),Lt.applyMatrix4(N.matrixWorld).applyMatrix4(Tt)),Array.isArray(Gt)){let te=Ut.groups;for(let he=0,ge=te.length;he<ge;he++){let Wt=te[he],me=Gt[Wt.materialIndex];me&&me.visible&&y.push(N,Ut,me,dt,Lt.z,Wt,j)}}else Gt.visible&&y.push(N,Ut,Gt,dt,Lt.z,null,j)}}}let kt=N.children;for(let Yt=0,Ut=kt.length;Yt<Ut;Yt++)ne(kt[Yt],j,dt,ct)}function be(N,j,dt,ct){let{opaque:ut,transmissive:kt,transparent:Yt}=N;w.setupLightsView(dt),Ct===!0&&rt.setGlobalState(T.clippingPlanes,dt),ct&&tt.viewport(V.copy(ct)),ut.length>0&&le(ut,j,dt),kt.length>0&&le(kt,j,dt),Yt.length>0&&le(Yt,j,dt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Ie(N,j,dt,ct){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ct.id]===void 0){let Wt=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ct.id]=new mn(1,1,{generateMipmaps:!0,type:Wt?Kn:Mn,minFilter:xn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let kt=w.state.transmissionRenderTarget[ct.id],Yt=ct.viewport||V;kt.setSize(Yt.z*T.transmissionResolutionScale,Yt.w*T.transmissionResolutionScale);let Ut=T.getRenderTarget(),Gt=T.getActiveCubeFace(),te=T.getActiveMipmapLevel();T.setRenderTarget(kt),T.getClearColor(B),J=T.getClearAlpha(),J<1&&T.setClearColor(16777215,.5),T.clear(),ie&&W.render(dt);let he=T.toneMapping;T.toneMapping=ii;let ge=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),w.setupLightsView(ct),Ct===!0&&rt.setGlobalState(T.clippingPlanes,ct),le(N,dt,ct),at.updateMultisampleRenderTarget(kt),at.updateRenderTargetMipmap(kt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let me=0,He=j.length;me<He;me++){let Ne=j[me],{object:De,geometry:cn,material:Qt,group:pn}=Ne;if(Qt.side===Oe&&De.layers.test(ct.layers)){let Te=Qt.side;Qt.side=gn,Qt.needsUpdate=!0,Le(De,dt,ct,cn,Qt,pn),Qt.side=Te,Qt.needsUpdate=!0,Wt=!0}}Wt===!0&&(at.updateMultisampleRenderTarget(kt),at.updateRenderTargetMipmap(kt))}T.setRenderTarget(Ut,Gt,te),T.setClearColor(B,J),ge!==void 0&&(ct.viewport=ge),T.toneMapping=he}function le(N,j,dt){let ct=j.isScene===!0?j.overrideMaterial:null;for(let ut=0,kt=N.length;ut<kt;ut++){let Yt=N[ut],{object:Ut,geometry:Gt,group:te}=Yt,he=Yt.material;he.allowOverride===!0&&ct!==null&&(he=ct),Ut.layers.test(dt.layers)&&Le(Ut,j,dt,Gt,he,te)}}function Le(N,j,dt,ct,ut,kt){P!==null&&ut.isNodeMaterial&&P.setObject(N,ut),N.onBeforeRender(T,j,dt,ct,ut,kt),N.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ut.onBeforeRender(T,j,dt,ct,N,kt),ut.transparent===!0&&ut.side===Oe&&ut.forceSinglePass===!1?(ut.side=gn,ut.needsUpdate=!0,T.renderBufferDirect(dt,j,ct,ut,N,kt),ut.side=ki,ut.needsUpdate=!0,T.renderBufferDirect(dt,j,ct,ut,N,kt),ut.side=Oe):T.renderBufferDirect(dt,j,ct,ut,N,kt),N.onAfterRender(T,j,dt,ct,ut,kt)}function Ye(N){let j=0;for(let dt of N)dt.texture!==null&&j++;return j}function Re(N,j,dt){j.isScene!==!0&&(j=Xt);let ct=ot.get(N),ut=w.state.lights,kt=w.state.shadowsArray,Yt=ut.state.version,Ut=q.getParameters(N,ut.state,kt,j,dt,w.state.lightProbeGridArray),Gt=q.getProgramCacheKey(Ut),te=ct.programs;ct.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?j.environment:null,ct.fog=j.fog;let he=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ct.envMap=F.get(N.envMap||ct.environment,he),ct.envMapRotation=ct.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,te===void 0&&(N.addEventListener("dispose",ae),te=new Map,ct.programs=te,ct.programVariants=new Map);let ge=te.get(Gt);if(ge!==void 0){if(ct.currentProgram===ge&&ct.lightsStateVersion===Yt)return we(N,Ut),ge}else Ut.uniforms=q.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,dt,Ut),N.onBeforeCompile(Ut,T),ge=q.acquireProgram(Ut,Gt),te.set(Gt,ge),ct.uniforms=Ut.uniforms;let Wt=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Wt.clippingPlanes=rt.uniform),we(N,Ut),ct.needsLights=kn(N),ct.lightsStateVersion=Yt,ct.needsLights&&(Wt.ambientLightColor.value=ut.state.ambient,Wt.lightProbe.value=ut.state.probe,Wt.sunLights.value=ut.state.sun,Wt.sunLightShadows.value=ut.state.sunShadow,Wt.directionalLights.value=ut.state.directional,Wt.directionalLightShadows.value=ut.state.directionalShadow,Wt.spotLights.value=ut.state.spot,Wt.spotLightShadows.value=ut.state.spotShadow,Wt.rectAreaLights.value=ut.state.rectArea,Wt.ltc_1.value=ut.state.rectAreaLTC1,Wt.ltc_2.value=ut.state.rectAreaLTC2,Wt.pointLights.value=ut.state.point,Wt.pointLightShadows.value=ut.state.pointShadow,Wt.hemisphereLights.value=ut.state.hemi,Wt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Wt.sunShadowCascade.value=ut.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ut.state.spotLightMatrix,Wt.spotLightMap.value=ut.state.spotLightMap,Wt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ct.numLightProbeGrids=Ye(w.state.lightProbeGridArray),ct.currentProgram=ge,ct.uniformsList=null,ge}function $t(N,j,dt,ct,ut){let kt=ot.get(N),Yt=kt.currentProgram.id+","+ct+","+ut,Ut=kt.programVariants.get(Yt);return Ut===void 0?(Ut=Re(N,j,dt),kt.programVariants.set(Yt,Ut)):(kt.currentProgram=Ut,kt.uniformsList=null,kt.outputColorSpace=ct,kt.toneMapping=ut),Ut}function ce(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Qs.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function we(N,j){let dt=ot.get(N);dt.outputColorSpace=j.outputColorSpace,dt.batching=j.batching,dt.batchingColor=j.batchingColor,dt.instancing=j.instancing,dt.instancingColor=j.instancingColor,dt.instancingMorph=j.instancingMorph,dt.skinning=j.skinning,dt.morphTargets=j.morphTargets,dt.morphNormals=j.morphNormals,dt.morphColors=j.morphColors,dt.morphTargetsCount=j.morphTargetsCount,dt.numClippingPlanes=j.numClippingPlanes,dt.numIntersection=j.numClipIntersection,dt.vertexAlphas=j.vertexAlphas,dt.vertexTangents=j.vertexTangents,dt.toneMapping=j.toneMapping}function Ze(N,j,dt,ct,ut){j.isScene!==!0&&(j=Xt),at.resetTextureUnits();let kt=j.fog,Yt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?j.environment:null,Ut=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ye.workingColorSpace,Gt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,te=F.get(ct.envMap||Yt,Gt),he=ct.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ge=!!dt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Wt=!!dt.morphAttributes.position,me=!!dt.morphAttributes.normal,He=!!dt.morphAttributes.color,Ne=ii;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ne=T.toneMapping);let De=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,cn=De!==void 0?De.length:0,Qt=ot.get(ct),pn=w.state.lights;if(Ct===!0&&(pt===!0||N!==z)){let ke=N===z&&ct.id===U;rt.setState(ct,N,ke)}let Te=!1,Zi=!1;ct.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==pn.state.version||ut.isBatchedMesh&&Qt.batching===!1||!ut.isBatchedMesh&&Qt.batching===!0||ut.isBatchedMesh&&Qt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Qt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Qt.instancing===!1||!ut.isInstancedMesh&&Qt.instancing===!0||ut.isSkinnedMesh&&Qt.skinning===!1||!ut.isSkinnedMesh&&Qt.skinning===!0||ut.isInstancedMesh&&Qt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Qt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Qt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Qt.instancingMorph===!1&&ut.morphTexture!==null||Qt.envMap!==te||ct.fog===!0&&Qt.fog!==kt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==rt.numPlanes||Qt.numIntersection!==rt.numIntersection)||Qt.vertexAlphas!==he||Qt.vertexTangents!==ge||Qt.morphTargets!==Wt||Qt.morphNormals!==me||Qt.morphColors!==He||Qt.morphTargetsCount!==cn||Qt.numLightProbeGrids!==Ye(w.state.lightProbeGridArray)?Te=!0:(Qt.outputColorSpace!==Ut||Qt.toneMapping!==Ne)&&(Zi=!0):(Te=!0,Qt.__version=ct.version);let hn=Qt.currentProgram;(Te===!0||Zi===!0)&&(hn=Zi===!0?$t(ct,j,ut,Ut,Ne):Re(ct,j,ut),P&&ct.isNodeMaterial&&P.onUpdateProgram(ct,hn,Qt));let To=!1,wi=!1,Ji=!1,Se=hn.getUniforms(),on=Qt.uniforms;if(tt.useProgram(hn.program)&&(To=!0,wi=!0,Ji=!0),ct.id!==U&&(U=ct.id,wi=!0),To||z!==N){tt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Se.setValue(k,"projectionMatrix",N.projectionMatrix),Se.setValue(k,"viewMatrix",N.matrixWorldInverse);let tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(k,Bt.setFromMatrixPosition(N.matrixWorld)),vt.logarithmicDepthBuffer&&Se.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Se.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),z!==N&&(z=N,wi=!0,Ji=!0)}if(Qt.needsLights&&(pn.state.sunShadowMap.length>0&&Se.setValue(k,"sunShadowMap",pn.state.sunShadowMap,at),pn.state.directionalShadowMap.length>0&&Se.setValue(k,"directionalShadowMap",pn.state.directionalShadowMap,at),pn.state.spotShadowMap.length>0&&Se.setValue(k,"spotShadowMap",pn.state.spotShadowMap,at),pn.state.pointShadowMap.length>0&&Se.setValue(k,"pointShadowMap",pn.state.pointShadowMap,at)),ut.isSkinnedMesh){Se.setOptional(k,ut,"bindMatrix"),Se.setOptional(k,ut,"bindMatrixInverse");let ke=ut.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Se.setValue(k,"boneTexture",ke.boneTexture,at))}ut.isBatchedMesh&&(Se.setOptional(k,ut,"batchingTexture"),Se.setValue(k,"batchingTexture",ut._matricesTexture,at),Se.setOptional(k,ut,"batchingIdTexture"),Se.setValue(k,"batchingIdTexture",ut._indirectTexture,at),Se.setOptional(k,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Se.setValue(k,"batchingColorTexture",ut._colorsTexture,at));let Vn=dt.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&st.update(ut,dt,hn),(wi||Qt.receiveShadow!==ut.receiveShadow)&&(Qt.receiveShadow=ut.receiveShadow,Se.setValue(k,"receiveShadow",ut.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=j_()),wi){if(Se.setValue(k,"toneMappingExposure",T.toneMappingExposure),Qt.needsLights&&ve(on,Ji),kt&&ct.fog===!0&&Z.refreshFogUniforms(on,kt),Z.refreshMaterialUniforms(on,ct,ft,mt,w.state.transmissionRenderTarget[N.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let ke=x,tn=0;for(let li of w.state.lightProbeGridArray)li.texture!==null&&(ke.textures[tn]=li.texture,ke.min[tn]=li.boundingBox.min,ke.max[tn]=li.boundingBox.max,ke.resolution[tn]=li.resolution,tn++);for(let li in ke)ke[li].length=tn;on.probesSH.value=ke.textures,on.probesMin.value=ke.min,on.probesMax.value=ke.max,on.probesResolution.value=ke.resolution}Qs.upload(k,ce(Qt),on,at)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Qs.upload(k,ce(Qt),on,at),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Se.setValue(k,"center",ut.center),Se.setValue(k,"modelViewMatrix",ut.modelViewMatrix),Se.setValue(k,"normalMatrix",ut.normalMatrix),Se.setValue(k,"modelMatrix",ut.matrixWorld),ct.uniformsGroups!==void 0){let ke=ct.uniformsGroups;for(let tn=0,li=ke.length;tn<li;tn++){let cu=ke[tn];Ft.update(cu,hn),Ft.bind(cu,hn)}}return hn}function ve(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.sunLights.needsUpdate=j,N.sunLightShadows.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function kn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,j,dt){let ct=ot.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),ot.get(N.texture).__webglTexture=j,ot.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:dt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let dt=ot.get(N);dt.__webglFramebuffer=j,dt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(N,j=0,dt=0){H=N,O=j,I=dt;let ct=null,ut=!1,kt=!1;if(N){let Ut=ot.get(N);if(Ut.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(k.FRAMEBUFFER,Ut.__webglFramebuffer),V.copy(N.viewport),X.copy(N.scissor),Y=N.scissorTest,tt.viewport(V),tt.scissor(X),tt.setScissorTest(Y),U=-1;return}else if(Ut.__webglFramebuffer===void 0)at.setupRenderTarget(N);else if(Ut.__hasExternalTextures)at.rebindTextures(N,ot.get(N.texture).__webglTexture,ot.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let he=N.depthTexture;if(Ut.__boundDepthTexture!==he){if(he!==null&&ot.has(he)&&(N.width!==he.image.width||N.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(N)}}let Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(kt=!0);let te=ot.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(te[j])?ct=te[j][dt]:ct=te[j],ut=!0):N.samples>0&&at.useMultisampledRTT(N)===!1?ct=ot.get(N).__webglMultisampledFramebuffer:Array.isArray(te)?ct=te[dt]:ct=te,V.copy(N.viewport),X.copy(N.scissor),Y=N.scissorTest}else V.copy(yt).multiplyScalar(ft).floor(),X.copy(It).multiplyScalar(ft).floor(),Y=zt;if(dt!==0&&(ct=D),tt.bindFramebuffer(k.FRAMEBUFFER,ct)&&tt.drawBuffers(N,ct),tt.viewport(V),tt.scissor(X),tt.setScissorTest(Y),ut){let Ut=ot.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,dt)}else if(kt){let Ut=j;for(let Gt=0;Gt<N.textures.length;Gt++){let te=ot.get(N.textures[Gt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Gt,te.__webglTexture,dt,Ut)}}else if(N!==null&&dt!==0){let Ut=ot.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,dt)}U=-1};function zn(N){let j=ot.get(N);return(j.__readFormat!==N.format||j.__readType!==N.type)&&(j.__readFormat=N.format,j.__readType=N.type,j.__formatReadable=vt.textureFormatReadable(N.format),j.__typeReadable=vt.textureTypeReadable(N.type)),j}this.readRenderTargetPixels=function(N,j,dt,ct,ut,kt,Yt,Ut=0){if(!(N&&N.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ot.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){tt.bindFramebuffer(k.FRAMEBUFFER,Gt);try{let te=N.textures[Ut],he=te.format,ge=te.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let Wt=zn(te);if(Wt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-ct&&dt>=0&&dt<=N.height-ut&&k.readPixels(j,dt,ct,ut,Et.convert(he),Et.convert(ge),kt)}finally{let te=H!==null?ot.get(H).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(N,j,dt,ct,ut,kt,Yt,Ut=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=ot.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(j>=0&&j<=N.width-ct&&dt>=0&&dt<=N.height-ut){tt.bindFramebuffer(k.FRAMEBUFFER,Gt);let te=N.textures[Ut],he=te.format,ge=te.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let Wt=zn(te);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.bufferData(k.PIXEL_PACK_BUFFER,kt.byteLength,k.STREAM_READ),k.readPixels(j,dt,ct,ut,Et.convert(he),Et.convert(ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let He=H!==null?ot.get(H).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,He);let Ne=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Af(k,Ne,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,kt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(me),k.deleteSync(Ne),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,dt=0){let ct=Math.pow(2,-dt),ut=Math.floor(N.image.width*ct),kt=Math.floor(N.image.height*ct),Yt=j!==null?j.x:0,Ut=j!==null?j.y:0;at.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,dt,0,0,Yt,Ut,ut,kt),tt.unbindTexture()},this.copyTextureToTexture=function(N,j,dt=null,ct=null,ut=0,kt=0){let Yt,Ut,Gt,te,he,ge,Wt,me,He,Ne=N.isCompressedTexture?N.mipmaps[kt]:N.image;if(dt!==null)Yt=dt.max.x-dt.min.x,Ut=dt.max.y-dt.min.y,Gt=dt.isBox3?dt.max.z-dt.min.z:1,te=dt.min.x,he=dt.min.y,ge=dt.isBox3?dt.min.z:0;else{let Se=Math.pow(2,-ut);Yt=Math.floor(Ne.width*Se),Ut=Math.floor(Ne.height*Se),N.isDataArrayTexture?Gt=Ne.depth:N.isData3DTexture?Gt=Math.floor(Ne.depth*Se):Gt=1,te=0,he=0,ge=0}ct!==null?(Wt=ct.x,me=ct.y,He=ct.z):(Wt=0,me=0,He=0);let De=Et.convert(j.format),cn=Et.convert(j.type),Qt;j.isData3DTexture?(at.setTexture3D(j,0),Qt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(at.setTexture2DArray(j,0),Qt=k.TEXTURE_2D_ARRAY):(at.setTexture2D(j,0),Qt=k.TEXTURE_2D),tt.activeTexture(k.TEXTURE0),tt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),tt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),tt.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let pn=tt.getParameter(k.UNPACK_ROW_LENGTH),Te=tt.getParameter(k.UNPACK_IMAGE_HEIGHT),Zi=tt.getParameter(k.UNPACK_SKIP_PIXELS),hn=tt.getParameter(k.UNPACK_SKIP_ROWS),To=tt.getParameter(k.UNPACK_SKIP_IMAGES);tt.pixelStorei(k.UNPACK_ROW_LENGTH,Ne.width),tt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ne.height),tt.pixelStorei(k.UNPACK_SKIP_PIXELS,te),tt.pixelStorei(k.UNPACK_SKIP_ROWS,he),tt.pixelStorei(k.UNPACK_SKIP_IMAGES,ge);let wi=N.isDataArrayTexture||N.isData3DTexture,Ji=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let Se=ot.get(N),on=ot.get(j),Vn=ot.get(Se.__renderTarget),ke=ot.get(on.__renderTarget);tt.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let tn=0;tn<Gt;tn++)wi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.get(N).__webglTexture,ut,ge+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.get(j).__webglTexture,kt,He+tn)),k.blitFramebuffer(te,he,te+Yt,he+Ut,Wt,me,Wt+Yt,me+Ut,k.DEPTH_BUFFER_BIT,k.NEAREST);tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ut!==0||N.isRenderTargetTexture||ot.has(N)){let Se=ot.get(N),on=ot.get(j);tt.bindFramebuffer(k.READ_FRAMEBUFFER,A),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let Vn=0;Vn<Gt;Vn++)wi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.__webglTexture,ut,ge+Vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,ut),Ji?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,kt,He+Vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,kt),ut!==0?k.blitFramebuffer(te,he,te+Yt,he+Ut,Wt,me,Wt+Yt,me+Ut,k.COLOR_BUFFER_BIT,k.NEAREST):Ji?k.copyTexSubImage3D(Qt,kt,Wt,me,He+Vn,te,he,Yt,Ut):k.copyTexSubImage2D(Qt,kt,Wt,me,te,he,Yt,Ut);tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ji?N.isDataTexture||N.isData3DTexture?k.texSubImage3D(Qt,kt,Wt,me,He,Yt,Ut,Gt,De,cn,Ne.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Qt,kt,Wt,me,He,Yt,Ut,Gt,De,Ne.data):k.texSubImage3D(Qt,kt,Wt,me,He,Yt,Ut,Gt,De,cn,Ne):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,kt,Wt,me,Yt,Ut,De,cn,Ne.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,kt,Wt,me,Ne.width,Ne.height,De,Ne.data):k.texSubImage2D(k.TEXTURE_2D,kt,Wt,me,Yt,Ut,De,cn,Ne);tt.pixelStorei(k.UNPACK_ROW_LENGTH,pn),tt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te),tt.pixelStorei(k.UNPACK_SKIP_PIXELS,Zi),tt.pixelStorei(k.UNPACK_SKIP_ROWS,hn),tt.pixelStorei(k.UNPACK_SKIP_IMAGES,To),kt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&k.generateMipmap(Qt),tt.unbindTexture()},this.initRenderTarget=function(N){ot.get(N).__webglFramebuffer===void 0&&at.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?at.setTextureCube(N,0):N.isData3DTexture?at.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?at.setTexture2DArray(N,0):at.setTexture2D(N,0),tt.unbindTexture()},this.resetState=function(){O=0,I=0,H=null,tt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var co=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],K_={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Il(n,t){return K_[t]?.[n]??"#8b989d"}var ho=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function $_(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var HS=Float32Array.from({length:65536},(n,t)=>$_(t));var uo=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],Q_=co[0];function gd(){let n=[],t=[],e=new G,i=new an;function s(u,d,g,b="hull"){n.push(...u,...d,...g),t.push(b)}function r(u,d,g,b,m){s(u,d,g,m),s(u,g,b,m)}function o(u,d="hull"){let g=u[0].length;for(let b=1;b<u.length;b++)for(let m=0;m<g;m++){let p=(m+1)%g;r(u[b-1][m],u[b-1][p],u[b][p],u[b][m],typeof d=="function"?d(m,b):d)}for(let b of[u[0],u.at(-1)])for(let m=2;m<g;m++)s(b[0],b[m-1],b[m],typeof d=="function"?d(0,0):d)}function a(u,d,g,b,m,p,M="steel",v=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,w])=>[u+y*b*.5*(x?v:1),d+x*m,g+w*p*.5*(x?v:1)])),M)}function l(u,d,g,b="ink",m=4){e.set(...d).sub(new G(...u)).normalize(),i.setFromUnitVectors(new G(0,1,0),e),o([u,d].map(p=>Array.from({length:m},(M,v)=>{let x=(v+.5)*Math.PI*2/m;return new G(Math.cos(x)*g,0,Math.sin(x)*g).applyQuaternion(i).add(new G(...p)).toArray()})),b)}function c(u,d,g,b,m,p,M="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([v,x])=>Array.from({length:10},(y,w)=>{let _=w*Math.PI/5;return[u+b*x*Math.cos(_),d+m*x*Math.sin(_),g+v*p]})),M)}function h(u,d,g,b){a(u,d,g,.18*b,.13*b,1.4*b,"white"),a(u,d+.06*b,g-.14*b,1.4*b,.055*b,.28*b,"light"),a(u,d+.09*b,g+.55*b,.64*b,.06*b,.14*b,"mark"),a(u,d+.12*b,g-.27*b,.12*b,.035*b,.27*b,"ink")}function f(u=Q_){let d=new Me,g=[],b=new Ot;for(let m of t){let p=uo.indexOf(m);b.set(p<0?m:u[p]);for(let M=0;M<3;M++)g.push(b.r,b.g,b.b)}return d.setAttribute("position",new re(n,3)),d.setAttribute("color",new re(g,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:h,geometry:f}}var ZS=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Ve=[-1,1];function Gi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var bn=(n,t)=>n-(t-1)/2,xd={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function ty(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(h,f,u,d,g,b)=>n.quad(t(h-d,u,f-g),t(h+d,u,f-g),t(h+d,u,f+g),t(h-d,u,f+g),b);for(let h=0;h<s;h++){let f=bn(h%r,r)*a,u=bn(Math.floor(h/r),o)*l;c(f,u,.163,.43*a,.42*l,"light"),s<=12&&(c(f,u,.166,.34*a,.32*l,"facet"),c(f,u-.31*l,.168,.19*a,.049*l,"steel"))}}function ey(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,h=(u,d,g)=>t(u,c+.54*g+d,g-.54*d),f=u=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>h(d*o*r*1.12,g*l*a*1.22,u));n.skin([f(-.42),f(.4),f(.49)],(u,d)=>d?d===2?"steel":u===2?"hull":"facet":"light");for(let u=0;u<i;u++){let d=bn(u%r,r)*o*2.15,g=bn(Math.floor(u/r),l)*a*2.36,b=(m,p)=>h(d+m*o*.76,g+p*a*.78,.496);n.quad(b(-1,-1),b(1,-1),b(1,1),b(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=bn(l%r,r)*o*2.15,h=.43+Math.floor(l/r)*a*2.36,f=(u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,b])=>t(c+g*o*d,h+.54*u+b*a*d,u-.54*b*a*d));n.skin([f(-.42,.9),f(-.36,1),f(.41,1),f(.49,1),f(.49,.72)],(u,d)=>d?d===1?"steel":d===2?u===2?"hull":"facet":"light":"ink")}}function ny(n,t,e,i,s){let r=(a,l,c,h)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,h-.12],[.61*l,h],[-.61*l,h],[-.86*l,h-.12],[-l,c+.19]].map(([f,u])=>t(f,a,u));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=bn(a,i)*o*2.24,c=(f,u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,b])=>t(l+g*o*u,.33+.12*f+b*d,f));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(f,u)=>u?f===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(f,u)=>u?u===1?"steel":u===3?"ink":f===2?"light":"facet":"ink");let h=(f,u)=>t(l+f*o*(.83-.32*u),.33+.12*(.52+.79*u)+.082-.027*u,.52+.79*u);n.quad(h(-.26,0),h(.26,0),h(.26,1),h(-.26,1),"glass")}}function Hi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:h}=t,f=(x,y,w)=>[e+r*(a*x+o*w),i+y*r,s+r*(a*w-o*x)],u=(x,y,w,_,S,E,T,R=1)=>n.box(...f(x,y,w),r*(o?E:_),r*S,r*(o?_:E),T,R),d=(x,y,w,_,S=5)=>n.tube(f(...x),f(...y),r*w,_,S),g=Math.min(8,c),b=(x,y)=>bn(x,y)*Math.min(.242,.728/y),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){u(0,0,0,.95,.025,.85,"steel");for(let x of Ve)u(.32*x,.024,0,.04,.013,.63,"white");u(0,.024,-.3,.65,.012,.046,"light");return}if(u(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){u(0,.11,0,.29,.16,.7,"steel");for(let x of Ve)u(.12*x,.26,.12,.07,.08,1.28,"light");u(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(u(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),u(0,.54,0,1.05,.28,.15,"light",.88),u(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(u(0,.1,0,.51,.24,1.18,"white",1.17),u(0,.34,0,.43,.02,.93,"deck")):(u(0,.11,0,.94,.46,.68,"facet",.92),u(0,.57,0,.88,.065,.64,"light"),u(0,.636,0,.26,.014,.63,xd[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&u(0,.637,0,.62,.015,.23,xd[l]));return}if(l==="computer")return ty(n,f,u,c);if(l==="radar")return ey(n,f,u,g,h);if(t.railgun)return ny(n,f,u,g,h);if(!h&&c>8){u(0,.11,0,.94,.29,.78,"facet",.9),u(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),y=Math.ceil(Math.sqrt(x)),w=Math.ceil(x/y);for(let _=0;_<x;_++){let S=bn(_%y,y)*.79/y,E=bn(Math.floor(_/y),w)*.65/w,T=.53/y,R=.43/w;n.quad(f(S-T/2,.438,E-R/2),f(S+T/2,.438,E-R/2),f(S+T/2,.438,E+R/2),f(S-T/2,.438,E+R/2),"light")}return}if(l==="inertial"){u(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,g),y=Math.min(4,x);for(let w=0;w<x;w++){let _=bn(w%y,y)*.81/y,S=.36+.15*Math.floor(w/y);d([_,S,-.4],[_,S+.24,.45],.072,"light",4),d([_,S+.24,.45],[_,S+.27,.55],.074,"facet",4)}return}if(l==="underwater"){u(0,.11,0,.9,.15,.59,"steel");let x=Math.min(g,4);for(let y=0;y<g;y++){let w=bn(y%x,x)*.78/x,_=.29+.19*Math.floor(y/x);d([w,_,-.5],[w,_,.49],.096,"light",6),d([w,_,.49],[w,_,.54],.075,"ink",6)}return}let M=(x,y,w)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([_,S])=>f(_*y,x,S*w)),v=m?.49:.37;if(n.skin([M(.1,.47,.38),M(.28,.46,.37),M(v,.4,.3)],(x,y)=>y?x===4?"ink":y===2?"hull":"facet":"light"),u(0,v+.002,-.12,.48,.015,.062,"facet"),h){u(0,v+.025,.14,.78,.11,.46,"steel");for(let x of Ve)d([.2*x,v,.18],[.2*x,v+.24,.9],.06,"ink");return}for(let x=0;x<g;x++){let y=b(x,g),w=m?.31:.2,_=Math.min(.054,.24/g),S=p?1.42:m?1.19:.96,E=T=>[y,w+T*(m?.3:.094),.2+(S-.2)*T];d(E(0),E(.31),_*1.24,"steel"),d(E(.3),E(1),_,p?"light":m?"facet":"ink",6),d(E(.83),E(.93),_*1.21,p?"glass":"white",5)}}var ms=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],iy={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Ih={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function sy(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",h=iy[s],f=ms.map((u,d)=>{let g=e*h[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),b=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let m=d===0?.48:d===1?.27:d===2?.095:0;return[[-g,i+b,u],[g,i+b,u],[g*1.035,i-.1,u+m*.23],[g*1.09,.092,u+m*.78],[g*.83,.015,u+m],[g*.6,-.15,u*.96+m],[-g*.6,-.15,u*.96+m],[-g*.83,.015,u+m],[-g*1.09,.092,u+m*.78],[-g*1.035,i-.1,u+m*.23]]}return[[-g,i+b,u],[g,i+b,u],[g*.97,i-.1,u],[g*.85,.092,u],[g*.73,.015,u],[g*.5,-.15,u*.96],[-g*.5,-.15,u*.96],[-g*.73,.015,u],[-g*.85,.092,u],[-g*.97,i-.1,u]]});n.skin(f,(u,d)=>d?u===0?o?"facet":"deck":u===1||u===9?"hull":u===3||u===7?"ink":u===2||u===8?a?"steel":"facet":"steel":"facet");for(let u=0;u<f.length-1;u++)for(let d of[0,1]){let[g,b,m]=f[u][d],[p,M,v]=f[u+1][d];n.quad([g,b+.005,m],[p,M+.005,v],[p*.955,M+.005,v],[g*.955,b+.005,m],"hull");let x=d?1:-1,y=(w,_)=>{let S=w[d?3:8],E=w[d?4:7];return[S[0]+(E[0]-S[0])*_+x*.003,.092-.077*_,S[2]+(E[2]-S[2])*_]};n.quad(y(f[u],.02),y(f[u+1],.02),y(f[u+1],.24),y(f[u],.24),"facet")}if(!c)for(let u of[2,3,5,6,7]){let[d,g,b]=f[u][1],m=d*.92;n.quad([-m,g+.004,b],[m,g+.004,b],[m,g+.004,b+.012],[-m,g+.004,b+.012],"facet")}for(let u of Ve){let d=u>0?1:0,g=(m,p)=>{let M=m+.056*p;return[(f[2][d][0]*(1-M)+f[3][d][0]*M)*(o?1.09-.055*p:.85+.12*p)+u*.009,.092+(i-.192)*p,ms[2]+M*(ms[3]-ms[2])]};if(t.domain!=="land")for(let[m,p]of[[.037,.146],[.191,.235]])n.quad(g(m,.05),g(p,.05),g(p,.98),g(m,.98),"mark");let b=(m,p)=>[(f[7][d][0]*(1-m)+f[8][d][0]*m)*(1+(o?.035:-.03)*p)+u*.004,i-.1*p,ms[7]+m*(ms[8]-ms[7])];for(let m of[.13,.32,.51,.7])n.quad(b(m,.28),b(m+.064,.28),b(m+.064,.64),b(m,.64),"steel");if(a&&!o){let m=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([p,M])=>[[M,.12],[M+.073,.19],[M+.078,i-.14],[M,i-.11]].map(([v,x])=>[v*e*u,x,p]));n.skin(m,(p,M)=>p===2?"light":M===2?"steel":"facet")}}}function _d(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ve)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ve){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function Lh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function ry(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,g)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([b,m])=>[e+b*a*g,i+d*l,-.15+m*.58*g]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,g)=>g?g===1?"steel":g===4?"glass":g===5?"light":d%2?"hull":"facet":"light");let h=c(.75,.895),f=c(.83,.915);for(let d=0;d<8;d++){let g=(b,m)=>b[d].map((p,M)=>p+(b[(d+1)%8][M]-p)*m);for(let b of[.31,.67])n.quad(g(h,b),g(h,b+.048),g(f,b+.048),g(f,b),"steel")}for(let d of Ve)for(let g of Ve)Lh(n,(b,m,p)=>{let M=.94-.077*m;return[e+d*(a*(.655+.31*b)*M+p),i+(.445+m*.195)*l,-.15+g*(.58*(.655-.31*b)*M+p)]});let u=i+.92*l;n.box(e,u,-.15,a,.39,.49,"hull",.5),n.box(e,u+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,u+.45,-.15],[e,u+.68,-.15],.026,"ink"),n.box(e,u+.49,-.15,a*1.48,.026,.056,"light");for(let d of Ve)n.box(e+d*a*.6,u+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,u,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,u+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Ve)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");Gi(t.bridge,4).forEach((d,g)=>{let b=g%2?1:-1,m=i+.23,p=.05+Math.floor(g/2)*.4;n.box(e+b*a*.93,m-.072,p,a*.61,.072,.35,"steel"),Hi(n,d,e+b*a*.99,m,p,r?.205:.306,b,0)})}function oy(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",h=s==="combat",f=o?.793:0,u=o?-.23:-.32;if(t.modern)return ry(n,t,f,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,g=o?.99:1,b=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(y,w,_,S,E,T=1)=>n.box(f,e+y*b,u,d*w,S*b,g*_,E,T);n.box(f,e,0,d*1.26,.19,1.45,"facet",.91),n.box(f,e+.18,0,d*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let y=-1;y<=1;y++)n.box(f+y*.294*d,e+.92*b,u,.225*d,.039*b,.628,"glass");for(let y of Ve)n.box(f+y*.504*d,e+.92*b,u-.108,.018,.036*b,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let y of Ve)n.tube([f+y*.32,e+.43,u-.29],[f+y*.32,e+.93,u-.19],.034,"steel"),n.box(f+y*.37,e+.55,u-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*b,M=p+(a?.8:.43+r*.046),v=h?.25:.06;if(n.tube([f,p,u],[f,M,u+v],.038,"ink"),!l){for(let y of Ve)n.tube([f+d*y*.28,p-.08,u+.065],[f,M-.12,u+v-.02],.018,"light");n.box(f,M-.12,u+v-.02,a?1.22:.76,.041,.061,"steel"),n.box(f,M-.081,u+v-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(f,M+.15,u+.05,.3,.17,.289,"white"),n.box(f,M-.4,u,.91,.06,.14,"light")):n.box(f,M+.05,u+v,.05,.11,.055,"light")}if(l)for(let y of Ve){let w=[i*y*.62,e+.95,1];n.tube([.28*y,e,.34],w,.059,"hull"),n.tube([.28*y,e+.53,.34],w,.018,"ink"),n.tube(w,[w[0],e+.49,1],.015,"steel"),n.box(.28*y,e,.34,.15,.58,.22,"steel")}else{let y=(c||r===5&&!o)&&!a?2:1;for(let w=0;w<y;w++){let _=y===1?.36:.174+.354*w,S=o?.14:y===1?.2:.166;n.tube([f,e+.18,_],[f,e+.67,_+.079],S,"hull",7),n.tube([f,e+.54,_+.056],[f,e+.621,_+.071],S+.009,"facet",7),n.tube([f,e+.65,_+.079],[f,e+.758,_+.093],S+.017,"ink",7)}}Gi(t.bridge,4).forEach((y,w)=>{let _=w%2?1:-1;Hi(n,y,f+_*d*.487,e+.235,.094+Math.floor(w/2)*.36,o?.205:.306,_,0)})}function yd(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,h,f,u,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[c].filter(y=>!o||!["parking-stand","preparation-area","runway"].includes(y.kind)),b=c==="mid"||c==="mid2",m=c==="tail",p=Gi(g,b?4:6),M=p.length,v=b?Math.min(2,M):m?Math.min(3,M):Math.ceil(M/3);if(!M)continue;let x=Math.ceil(M/v);p.forEach((y,w)=>{let _=Math.floor(w/v),S=Math.min(M-_*v,v),E=w%v,T=b||m||o||a||y.kind==="computer"?0:(y.railgun?.32:.25)*_,R=x===1?(u+f)*.5:u-_*(u-f)/(x-1),P=m?e*1.29:b?e*1.58:s==="recon"&&h<0?e*1.025:1.54*e,D=Math.min(a&&!o?e*.96/v:1/0,d*(s==="combat"?.84:1),P/v,x===1?1:(u-f)/(x-1)*1.07),A=bn(E,S)*D*(o?1.26:1.07),L=h*R;T&&n.box(A,i,L,.8*D,T,.61*D,"facet",.9),Hi(n,y,A,i+T,L,D,0,h)})}let l=Gi(t.beam,10);for(let[c,h]of l.entries()){let f=c%2?1:-1,u=Math.ceil((l.length-c%2)/2),d=bn(Math.floor(c/2),u)*Math.min(.79,3.16/Math.max(1,u-1)),g=f*(o?1.11:e*(s==="recon"?.8:.94)),b=o?.345:a?.235:.354;n.box(g,i-.16,d,.39,.16,.487,"facet",1.06),n.box(g,i-.061,d,.421,.06,.51,"hull"),Hi(n,h,g,i,d,b,f,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let h=o?-.53+.78*(c%2):c%2?-.37:.37,f=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(h,i,f,.44,.01,.48,"shadow");let u=i+(o?.018:.2),d=o?.37:.235;n.box(h,u,f,.18*d,.13*d,1.4*d,"hull"),n.box(h,u+.06*d,f-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(h,u+.09*d,f+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(h,u+.12*d,f-.27*d,.12*d,.035*d,.27*d,"ink")}}function ay(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let h=Math.PI*c/6;return[Math.cos(h)*e*a,i+Math.sin(h)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ve){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ve)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Ve){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])Lh(n,(l,c,h)=>[o*(.48+h),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=Gi(o,3);l.forEach((c,h)=>Hi(n,c,bn(h,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])Gi(o,4).forEach((c,h)=>Hi(n,c,h%2?.47:-.47,-.33,a+(h>=2?.44:0),.3,h%2?1:-1,0));Gi(t.bridge,2).forEach((o,a)=>Hi(n,o,0,i+e,a*.44,.39))}function ly(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Ih[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,h=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,p])=>Array.from({length:10},(M,v)=>{let x=v*Math.PI/5;return[r*p*Math.cos(x),a+o*p*Math.sin(x),m]}));n.skin(h,(m,p)=>p?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let f=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(f.map(([m,p])=>[[-p*r,l,m],[p*r,l,m],[p*r*1.17,a+.13,m],[-p*r*1.17,a+.13,m]]),(m,p)=>p&&m===0?"steel":"facet");for(let m of Ve){let p=(v,x)=>[m*(r*(1-.191*x)+.003),a+o*.588*x,v+.065*x];for(let[v,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(p(v,.15),p(x,.15),p(x,.99),p(v,.99),"mark");for(let[v,x]of[[-2.95,.43],[3.05,.45]]){let y=m*(r+x);n.quad([0,a,v-.14],[y,a+.041,v+.08],[y,a+.041,v+.29],[0,a,v+.31],"facet"),n.quad([0,a,v-.14],[y,a+.041,v+.08],[y,a+.055,v+.115],[0,a,v-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let M=m*r*.72;n.tube([M,a-.082,2.6],[M,a-.12,3.83],.049,"steel",5);for(let v=0;v<3;v++){let x=(w,_,S)=>[M+Math.sin(w)*_,a-.12+Math.cos(w)*_,S],y=v*2*Math.PI/3;n.quad(x(y,.02,3.8),x(y+.38,.142,3.76),x(y+.93,.146,3.8),x(y+1.1,.024,3.84),"facet")}}for(let m of Ve){let p=m<0?t.fore:[...t.aft,...t.tail],M=Math.min(8,p.reduce((v,x)=>v+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let v=0;v<M;v++){let x=(v%2?1:-1)*r*(m<0?.23:.28),y=m<0?-4.006:3.86,w=a+(.5*(Math.ceil(M/2)-1)-Math.floor(v/2))*.073;n.tube([x,w,y-m*.22],[x,w,y],.041,"facet",6),n.tube([x,w,y],[x,w,y+m*.009],.032,"ink",6)}}let u=s?_d(n,l,t):l,d=s?.793:0,g=(m,p,M,v)=>[[-.43,M],[.43,M],[1,M+.18],[1,v-.28],[.24,v],[-.24,v],[-1,v-.28],[-1,M+.18]].map(([x,y])=>[d+x*p,u+m,y]);if(n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,p)=>p?p===1?"facet":p===2?m<=2||m===7?"glass":"ink":"hull":"steel"),t.modern)for(let m of Ve)for(let p of[-.29,.12])Lh(n,(M,v,x)=>[d+m*(r*(.518-.04*v)+x),u+.21+.16*v,p+.178*M]);for(let m of[-.24,.021]){let p=u+(m<0?1.04:.93);n.tube([d,u+.55,m],[d,p,m],.034,"steel"),n.box(d,p-.048,m-.038,.068,.056,.144,"light")}Gi(t.bridge,4).forEach((m,p)=>Hi(n,m,d+(p%2?1:-1)*r*.29,u+.58,p<2?-.48:.21,r*.54));let b=m=>m.filter(p=>p.kind!=="underwater");yd(n,{...t,fore:b(t.fore),aft:b(t.aft),tail:b(t.tail)},s?Ih.carrier:r,u)}function cy(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Ve)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,h,f=0)=>[r+e*f,h,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([h,f])=>o(h,f,c));n.skin([l(-.497),l(0)],(c,h)=>h&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let h=(f,u,d)=>o(c*.548+Math.cos(f*Math.PI/4)*u,.27+Math.sin(f*Math.PI/4)*u,d);for(let f=0;f<8;f++)n.quad(h(f,.223,.003),h(f+1,.223,.003),h(f+1,.168,.025),h(f,.168,.025),"steel"),n.tri(h(f,.168,.025),h(f+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let h=c*.159;n.quad(o(h-.033,.013,.002),o(h+.033,.013,.002),o(h+.033,.068,.002),o(h-.033,.068,.002),"steel")}for(let c of Ve)for(let[h,f,u,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(b,m,p)=>o(c*(b+.005),m,p);n.quad(g(h,f,-.488),g(u,d,-.488),g(u,d,.01),g(h,f,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(h,f)=>o(h+.082*f,.4+.208*f,.039-.01*f);for(let[h,f]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(h,0),c(f,0),c(f,1),c(h,1),"mark")}}}function vd(n,t){if(!t)return;if(t.domain==="air")return ay(n,t);if(t.domain==="submarine")return ly(n,t);let e=t.domain==="land",i=n.positions.length,s=Ih[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(sy(n,t,s,r),t.hull==="carrier"&&(r=_d(n,r,t)),oy(n,t,r,s),yd(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;cy(n,s)}}var fo=[-1,1];function Md(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:h,defense:f,stores:u,pods:d,bay:g}=t,b=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,M=a==="carrier"||a==="drone",v=!!t.stealth,x=!l&&!v&&t.forwardSwept,y=Math.min(16,t.engines),w=l?2.55+(c-4)*.048:p?.94:v?1.25+c*.034:(M?1.43:1.67)+c*.044,_=l?.32:p?.265:v?.302:.184+.014*c;function S(A,L,O,I){o(O.map(([H,U,z,V=0])=>[[A-U,L+V,H],[A-U*.56,L+V+z,H],[A+U*.56,L+V+z,H],[A+U,L+V,H],[A+U*.64,L+V-z,H],[A-U*.64,L+V-z,H]]),I)}let E=(A,L)=>L?A<=2?"hull":A===4?"steel":"facet":"steel";l?S(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],E):v&&p?S(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],E):v?S(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,_,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],E):p?S(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],E):S(0,0,[[-1.38,.026,.038],[-1.06,_*.78,.14],[-.62,_,.2],[.06,_,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],E),b?(S(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):S(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(L,O)=>O?L<=2?"glass":"steel":"ink");let T=p?.96:l?.958:M?.9:.88,R=v&&l?[[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],[.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:x?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[T,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:v&&p?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:v?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.4,.026,.068],[.62,-.145,.548,.023,.047],[T,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:M?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function P(A){let L=Math.max(1,R.findIndex(U=>U[0]>=A)),O=R[L-1],I=R[L],H=(A-O[0])/(I[0]-O[0]);return O.map((U,z)=>U+(I[z]-U)*H)}for(let A of fo){let L=function([U,z,V,X,Y]){let B=A*w*U,J=V-z;return[[B,X,z],[B,X+Y*.75,z+J*.115],[B,X+Y,z+J*.43],[B,X+Y*.37,V-J*.17],[B,X,V],[B,X-Y*.72,z+J*.55],[B,X-Y*.49,z+J*.12]]},O=T-(p?.075:l?.041:.047),I=[...R,P(O),...p&&!x?[P(T)]:[]].sort((U,z)=>U[0]-z[0]),H=I.map(L);if(o(H,(U,z)=>{if(!z)return"steel";let V=I[z][0];return V>O&&V<=T?"mark":V>T&&U===0?"light":v?["facet","steel","hull","steel","facet","steel","facet"][U]:["light","hull","hull","facet","facet","steel","steel"][U]}),!p)for(let U=1;U<H.length;U++){if(I[U-1][0]<(l?.42:.41)||I[U][0]>O)continue;let z=(Y,B)=>{let J=Y[3],Q=Y[4];return[J[0],J[1]+.002+B*(Q[1]-J[1]),J[2]+B*(Q[2]-J[2])]},V=H[U-1],X=H[U];i(z(V,0),z(X,0),z(X,.055),z(V,.055),"steel")}if(v&&!l&&!p){let U=[A*.114,.06,.614],z=[A*.671,.079,1.057],V=[A*.589,.071,1.319],X=[A*.112,.065,1.136];e(U,z,X,"facet"),e(z,V,X,"steel");let Y=[A*.29,-.047,-.734],B=[A*.39,.055,-.41];i([A*.063,.022,-1.21],Y,B,[A*.09,.034,-.61],"facet"),i(Y,[A*.398,.06,-.443],[A*.33,-.099,-.4],[A*.148,-.11,-.629],"ink")}else if(!l){x&&!p&&(i([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.53,.08,-.61],[A*.09,.057,-.58],"hull"),e([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.17,.098,-.77],"light"));let U=p?.39:M?.59:.705;i([0,.1,.73],[A*U,.148,1.04],[A*U,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*U,.149,1.04],[A*U*.56,.169,1.003],"facet")}if(m){let U=A*.51;S(U,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],z=>z===1?"hull":"steel"),r([U,-.39,-.52],[U*.72,-.01,-.34],.03,"steel"),r([U,-.39,.23],[U*.74,0,.13],.03,"steel")}}if(v&&!l)for(let A of fo){let L=(H,U)=>[A*((p?.031:.181)+H*.63),(p?.223:.076)+H,U+(p?.34:0)],O=L(.337,.884),I=L(.337,1.14);e(L(0,.34),O,I,"steel"),e(L(0,.34),I,L(0,1.041),"facet"),i(O,L(.382,.958),L(.382,1.153),I,"mark")}else if(!l){let A=p?1.69:1.31,L=p?.19:.077,O=M?.11:.014;for(let I of M?fo:[1]){let H=(X,Y)=>[I*(O+X*(M?.36:0)),L+X,Y],z=H(.421,A-.61+.322468085106383),V=H(.421,A+.028-.421*.078/.47);i(H(0,A-.61),z,V,H(0,A+.028),"hull"),i(z,H(.47,A-.25),H(.47,A-.05),V,"mark")}}for(let A=0;A<y;A++){let L=Math.floor(y/2),O=y%2===1&&A===y-1;if(v){let Q=O?0:(l?.136:p?.235:.195)+(A>>1)*(l?.072:p?.285:.183),[,mt,ft,Rt,Vt]=P(Q),yt=(A%2?-1:1)*Q*w,It=O?.139:l?.087:p?.115:.114,zt=O?l?.153:p?.245:.033:Rt+Vt*.71,lt=O?p?-.37:l?-.12:.11:mt+(ft-mt)*.124,At=O?l?.875:p?.513:1.294:ft+(l?.036:p?.174:Q<.24?.541:.138);S(yt,zt,[[lt,It*.84,It*.48],[lt+.074,It,It*.8],[At-.138,It*.86,It*.58],[At,It*.8,It*.32]],(Ct,pt)=>pt?pt===1?"facet":Ct===1?"steel":"facet":"ink"),s(yt,zt-It*.11,At+.002,It*1.27,It*.22,.01,"tip");continue}let I=O?0:(l?.18:.246)+(A>>1)*(l?.51:.37)/Math.max(1,L-1),[,H,,U,z]=P(I),V=(A%2?-1:1)*I*w,X=l?Math.min(.118,.745/Math.max(1,L)):O?.145:.122,Y=O?l?.08:p?-.08:x?.32:-1.32:H-.12,B=O&&l?.221:O&&p?.301:O?0:l?U+z+X*.42:U+.022,J=x&&!p?O?.96:.6-I*.7-Y:X*(l?5.6:3.95);S(V,B,[[Y,X*.84,X*.83],[Y+.045,X,X],[Y+J*.62,X,X*.88],[Y+J,X*.67,X*.59]],(Q,mt)=>mt?mt===1?"light":Q===1?"facet":Q<3?"steel":"ink":"ink"),S(V,B,[[Y-.009,X*.57,X*.56],[Y-.004,X*.57,X*.56]],"ink"),s(V,B-X*.22,Y+J,X*.72,X*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let L=A*Math.PI/2+.33,O=(I,H)=>[Math.cos(L)*I-Math.sin(L)*H,.555,-.1+Math.sin(L)*I+Math.cos(L)*H];i(O(0,-.056),O(1.39,-.04),O(1.39,.045),O(0,.056),"steel"),i(O(1.39,-.04),O(1.55,-.04),O(1.55,.045),O(1.39,.045),"mark")}}for(let[A,L]of h.entries()){let O=A===0&&h.length%2===1,I=A-h.length%2,H=O?0:(l?.285:.42)+Math.floor(I/2)*(l?.165:.119),U=(I%2?-1:1)*H*w,[,z,,V,X]=P(H),Y=O?l?-1.31:p?-1.18:-1.38:z,B=O?-.066:V-X*.4;s(U,B-.04,Y-.045,.14,.082,.254,"steel",.82);for(let J=0;J<L;J++){let Q=U+(J-(L-1)*.5)*.033;r([Q,B,Y-.126],[Q,B,Y-.365],.016,"steel"),r([Q,B,Y-.33],[Q,B,Y-.373],.019,"light")}}for(let[A,L]of f.entries()){let O=A===0,I=O?0:A%2?1:-1,H=I*_*.97,U=O?p?.305:.183:.058,z=O?l?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(H,U-.066,z,.158,.14,.16,"facet",.74),s(H,U+.07,z,.095,.015,.09,"light");for(let V=0;V<L;V++){let X=(V-(L-1)*.5)*.033,Y=[H+(O?X:0),U+.033,z+(O?0:X)],B=[H+I*.325+(O?X:0),U+.127,z+(O?.36:.156)+(O?0:X)];r(Y,B,.016,"steel"),r(Y.map((J,Q)=>J*.12+B[Q]*.88),B,.019,"light")}}if(g){let A=l?.226:.146,L=l?-.226:p?-.341:-.243;s(0,L,-.114,A*2,.124,1.154,"ink");for(let O of fo){s(O*A,L-.005,-.114,.05,.099,1.166,"steel");let I=O*(g==="closed"?.006:A*.76),H=L-(g==="closed"?.009:A*1.04);i([O*A,L,-.691],[I,H,-.691],[I,H,.462],[O*A,L,.462],g==="closed"?"facet":"hull"),g==="open"&&s(O*A*.78,L-.013,-.106,.016,.012,.876,"tip")}}let D=[...u,...d];for(let A=0;A<D.length;A++){let L=D[A],O=!g&&D.length%2===1&&A===0,I=A-(g?0:D.length%2),H=I%2?-1:1,U=O?0:(l?.233:.281)+Math.floor(I/2)*.139,z=U*w*H,[,V,X,Y]=P(U),B=O?-.126:V+(X-V)*.42,J=O?p?-.52:-.366:Y-(p?.244:.223),Q=L==="torpedo"?.485:L==="tank"?.383:L==="pod"?.251:.285;if(r([z,Y,B],[z,J,B],.027,"steel"),S(z,J,[[B-Q,.019,.019],[B-Q*.67,.067,.067],[B+Q*.61,.06,.06],[B+Q,.03,.03]],(mt,ft)=>ft===1&&L==="pod"?"glass":ft===1&&mt===1?"tip":L==="tank"?"hull":L==="pod"?"steel":"facet"),L!=="pod"&&L!=="tank")for(let mt of fo)e([z,J,B+Q],[z+mt*.109,J,B+Q],[z,J,B+Q*.44],"steel")}}function bd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,h,f,u,d]}=t,g=[-1,1];function b(y,w,_){for(let S of g)for(let E of[-.41,.29,.59])i([y+S*.23,.135,w+E],[y+S*.4,.135,w+E],.143,"ink",6);e(y,.17,w,.72,.18,1.54,"steel"),e(y,.32,w-.44,.71,.41,.55,"hull",.87),e(y,.49,w-.45,.72,.137,.54,"ink",.89),e(y,.625,w-.45,.68,.062,.51,"hull"),e(y-.148,.687,w-.45,.092,.012,.47,"mark");for(let S of g)e(y+.25*S,.33,w-.72,.105,.08,.024,"glass");if(_==="supply"){e(y,.33,w+.29,.69,.44,.92,"deck",.82);for(let S of g)e(y,.34,w+.28+.28*S,.71,.46,.075,"steel",.85)}else if(_==="command"||_==="signal")e(y,.33,w+.29,.68,.39,.87,"facet"),e(y,.7,w+.29,.71,.056,.87,"light"),e(y,.75,w+.29,.15,.24,.15,"ink"),i([y-.25,.56,w+.42],[y-.25,1.56,w+.52],.018,"steel"),i([y-.25,1.54,w+.52],[y-.25,1.59,w+.52],.032,"tip"),e(y,1,w+.29,.8,.17,.11,"facet",.87),_==="signal"&&i([y,1.06,w+.29],[y,1.25,w+.24],.41,"light",8);else if(_==="medic")e(y,.32,w+.23,.75,.54,1,"white",.95),e(y,.861,w+.23,.18,.017,.59,"tip"),e(y,.862,w+.23,.55,.017,.18,"tip");else if(_==="drone"){e(y,.35,w+.28,.71,.11,.9,"steel");for(let S of g)for(let E of g)i([y,1.33,w+.25],[y+S*.45,1.37,w+.25+E*.36],.04,"hull"),e(y+S*.45,1.4,w+.25+E*.36,.48,.02,.054,"ink");e(y,1.3,w+.25,.34,.18,.46,"light",.55)}else{let S=_==="sam";e(y,.32,w+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let T=[y+E*.209,.57,w+.64],R=[y+E*.209,S?1.54:1.02,w-(S?.015:.37)];i(T,R,.137,"hull",4),i(R,[R[0],R[1]+.06,R[2]-.06],.119,E?"steel":"light",4)}}}function m(y,w,_){let S=_==="heavy"?1.33:_==="cruiser"?.88:1,E=_==="spg",T=S*.5;for(let A of g){s([.65,1.08].map(L=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([O,I])=>[y+L*A*T,I,w+O])),L=>L===4?"facet":"ink");for(let L=-1;L<=1;L++)e(y+A*T*.88,.245,w+.51*L,T*.49,.19,.49,L?"steel":"facet",.88);e(y+A*T*1.117,.26,w,.013,.116,.209,"mark")}e(y,.21,w,T*2,.325,1.71,"facet",.84),e(y,.48,w,T*1.76,.079,1.61,"hull",.95);for(let A of g)e(y+A*T*.65,.49,w-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(y,.56,w+.46+.09*A,T*.94,.014,.059,"ink");let R=E?.26:-.065;e(y,.55,w+R,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,L])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([O,I])=>[y+O*T*L*.89,A,w+R+I*L*(E?.57:.49)])),(A,L)=>L===2?"light":A===0?"steel":"hull"),e(y+.095,.92,w+R,.29,.1,.23,"steel",.87),e(y+.095,1.02,w+R,.24,.025,.14,"facet");let P=E?-1.67:-1.46,D=E?1.38:.9;i([y,.74,w+R-.24],[y,D,w+P],.065,"steel",6),i([y,D-(E?.07:.016),w+P+.13],[y,D,w+P],.092,"ink",6),i([y,D,w+P],[y,D+.004,w+P-.038],.079,"shadow",6),e(y-T*.42,.892,w+R+.05,.087,.043,.34,"mark",.96)}function p(y,w){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([S,E,T,R,P,D,A])=>[[-T,E],[T,E],[P,R],[P,D-.09],[A,D],[-A,D],[-P,D-.09],[-P,R]].map(([L,O])=>[y+L,O,w+S])),S=>S===4?"hull":S===3||S===5?"light":"facet"),e(y,.594,w-1.12,.69,.06,.063,"hull",.84);for(let S of g){let E=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(T=>E.map(([R,P])=>[y+T*S,P,w+R])),"ink");for(let T=-3;T<=3;T++){let R=w+T*.252,P=Math.abs(T)===3?.253:.15,D=A=>[y+S*.493,P+.11*Math.sin(A*Math.PI/4),R+.11*Math.cos(A*Math.PI/4)];for(let A=0;A<8;A++)r(D(A),D(A+1),[y+S*.515,P,R],"steel")}e(y+S*.493,.33,w,.079,.085,1.69,"hull"),e(y+S*.52,.424,w-.3,.012,.118,.186,"mark"),e(y+S*.35,.56,w-.91,.093,.048,.066,"glass"),i([y+S*.389,.408,w+.96],[y+S*.389,.408,w+1.03],.082,"ink",6),e(y+S*.166,.666,w+.397,.314,.034,.71,"facet",.93),e(y+S*.166,.698,w+.397,.27,.019,.645,"hull"),e(y+S*.079,.717,w+.397,.033,.021,.164,"steel")}e(y,.218,w+.99,.574,.395,.042,"ink"),e(y,.235,w+1.01,.535,.353,.036,"hull",.96),e(y,.242,w+1.03,.594,.055,.058,"steel"),e(y,.497,w+1.045,.19,.031,.027,"steel"),i([y+.18,.66,w-.297],[y+.18,.739,w-.297],.208,"ink",8),e(y+.18,.724,w-.297,.39,.176,.409,"hull",.68),e(y+.18,.9,w-.238,.21,.033,.129,"light"),i([y+.18,.815,w-.43],[y+.18,.895,w-.953],.034,"steel",6),i([y-.231,.66,w-.452],[y-.231,.748,w-.452],.142,"steel",8),e(y-.231,.731,w-.452,.193,.04,.16,"light",.89),e(y-.231,.694,w-.579,.149,.037,.036,"glass");for(let S=0;S<3;S++)e(y-.222,.67,w-.241+.076*S,.265,.013,.039,"ink")}function M(y,w,_){for(let S of g)i([y+.23*S,.17,w],[y+.44*S,.17,w],.189,"ink",7),i([y,.32,w],[y+S*.54,.04,w+.78],.074,"steel");if(e(y,.27,w,.62,.15,.56,"facet",.85),e(y,.41,w-.12,.74,.42,.095,"hull",.65),_)for(let S of g)i([y+S*.16,.44,w],[y+S*.16,1.29,w-.74],.064,"mark");else i([y,.47,w],[y,.86,w-1.13],.078,"ink",6)}function v(y,w,_){for(let S=-1;S<=1;S++){let E=y+S*.32,T=w+Math.abs(S)*.21;for(let R of g)i([E+R*.075,.01,T+.06*R],[E+R*.043,.29,T],.055,"ink");if(e(E,.27,T,.21,.31,.168,"hull",.83),e(E,.52,T,.235,.055,.2,"mark"),e(E,.56,T,.148,.15,.15,"ink"),e(E,.66,T,.193,.1,.208,_==="engineer"?"light":"steel",.7),_==="engineer"){e(E,.303,T+.13,.201,.252,.134,"deck",.88),e(E,.383,T+.13,.21,.046,.15,"steel"),i([E-.095,.5,T],[E-.122,.293,T-.044],.05,"facet"),i([E+.095,.5,T],[E+.125,.372,T],.05,"facet"),i([E+.125,.372,T],[E+.15,.369,T-.12],.047,"hull"),i([E+.15,.116,T-.188],[E+.15,.698,T-.035],.025,"deck"),S?(e(E+.15,.058,T-.19,.13,.153,.042,"steel",.7),e(E+.15,.672,T-.035,.112,.033,.04,"steel")):i([E+.15,.73,T-.203],[E+.15,.659,T+.128],.045,"steel");continue}i([E+.109,.371,T+.15],[E+.11,.51,T-.427],.027,"steel"),(_==="mountain"||_==="assault")&&e(E,.32,T+.13,.204,.32,.118,"deck"),_==="sof"&&e(E,.6,T-.072,.142,.052,.04,"glass")}}function x(y,w){if(["tank","heavy","cruiser","spg"].includes(o))m(y,w,o);else if(o==="marine")p(y,w);else if(["at","artillery"].includes(o))M(y,w,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))b(y,w,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let _ of g){e(y+_*.31,.28,w,.31,.33,.82,"deck"),e(y+_*.31,.57,w-.32,.205,.35,.31,"steel"),e(y+_*.31,.61,w,.23,.42,.26,"hull");for(let S of g)e(y+_*.31,0,w+S*.26,.166,.32,.088,"ink")}else v(y,w,o)}if(l)for(let y=0;y<a;y++)x([0,-1.46,1.46][y],y?-.96:-1.82);c&&M(-2.29,.94,!1),u&&b(0,.38,"command"),h&&b(-1.02,1.92,"ssm"),f&&b(1.82,1.22,"sam"),d&&b(.38,2.28,"supply")}var Sd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],hy=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function wd(n,t,e=0){let i=co[e].map(ho);if(n==="army")for(let s=0;s<3;s++)i[s]=ho(Sd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=ho(n==="army"&&s<3?Sd[1][s]:co[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*hy[s]))}return i[7]=ho(Il(e,t)),i}var Td=n=>Il(0,n)??"#8b989d";function uy({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var fy={navy:vd,air:Md,army:bd,ballistic:uy};function Ll(n){let t=gd(),e=fy[n.branch];if(!e)return;e(t,n);let i=wd(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(uo.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new Sr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Dh(n,t=!1){let e=new os({vertexColors:!0,flatShading:!0,side:Oe,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}var dy=n=>n.branch==="army"?["side","top","angle"]:["side","top"],py={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};function my(n,t){let e=Ll(n.plan);if(!e)return null;try{let i=e.getAttribute("position").array,s=e.getAttribute("paintRole").array,r={};for(let o of dy(n.plan)){let a=gy(i,s,n,o);if(!a)return null;let{width:l,height:c,pixels:h}=a;r[o]={width:l,height:c,faces:i.length/9,src:t(l,c,h)}}return r}finally{e.dispose()}}function gy(n,t,e,i){let s=new Float64Array(n.length);if(!s.length)return null;let r=e.plan.branch==="navy",o=e.length,a=1/0,l=-1/0,c=1/0,h=-1/0,f=i==="angle"?Math.PI*35/180:0,u=i==="angle"?Math.PI*27/180:0,d=Math.cos(f),g=Math.sin(f),b=Math.cos(u),m=Math.sin(u);for(let _=0;_<s.length;_+=3){let S=n[_]*(r?1:o),E=n[_+1]*(r?Math.sqrt(o):o),T=n[_+2]*o,R=T*d-S*g,P=-S*d-T*g,D=i==="top"?-S:-E*b+P*m,A=i==="top"?E:P*b+E*m;s[_]=R,s[_+1]=D,s[_+2]=A,a=Math.min(a,R),l=Math.max(l,R),c=Math.min(c,D),h=Math.max(h,D)}if(!(l>a&&h>c))return null;let p=Math.min(1056/(l-a),(r?440:558)/(h-c)),M=Math.ceil((l-a)*p)+10,v=Math.ceil((h-c)*p)+10,x=new Float32Array(M*v).fill(-1/0),y=new Uint8Array(M*v);for(let _=0;_<s.length;_+=3)s[_]=(s[_]-a)*p+4.5,s[_+1]=(s[_+1]-c)*p+4.5,s[_+2]*=p;for(let _=0;_<s.length;_+=9){let S=s[_],E=s[_+1],T=s[_+2],R=s[_+3],P=s[_+4],D=s[_+5],A=s[_+6],L=s[_+7],O=s[_+8],I=R-S,H=P-E,U=D-T,z=A-S,V=L-E,X=O-T,Y=I*V-z*H;if(Math.abs(Y)<1e-7)continue;let B=1/Y,J=Math.ceil(Math.min(S,R,A)),Q=Math.floor(Math.max(S,R,A)),mt=Math.ceil(Math.min(E,P,L)),ft=Math.floor(Math.max(E,P,L)),Rt=(U*V-H*X)*B,Vt=(I*X-U*z)*B,yt=(.43*Rt+.72*Vt+.52)/Math.hypot(1,Rt,Vt),It=Math.min(244,Math.max(52,Math.round(43+(py[uo[t[_/3]]]??.58)*160+51*yt)));for(let zt=mt;zt<=ft;zt++)for(let lt=J;lt<=Q;lt++){let At=((lt-S)*V-(zt-E)*z)*B,Ct=(I*(zt-E)-H*(lt-S))*B;if(At<-1e-5||Ct<-1e-5||At+Ct>1.00001)continue;let pt=zt*M+lt,Tt=T+At*U+Ct*X;Tt<x[pt]-1e-5||(x[pt]=Tt,y[pt]=It)}}let w=new Uint8ClampedArray(M*v*4);for(let _=M;_<y.length-M;_++){if(!y[_])continue;let S=x[_],E=!y[_-1]||!y[_+1]||!y[_-M]||!y[_+M],T=S-Math.min(x[_-1],x[_+1],x[_-M],x[_+M])>2.3,R=Math.abs(2*S-x[_-1]-x[_+1])+Math.abs(2*S-x[_-M]-x[_+M])>1.2,P=E?254:T?235:R?214:y[_],D=_*4;w[D]=Math.max(3,P-20),w[D+1]=P+7,w[D+2]=P+23,w[D+3]=255}return{width:M,height:v,pixels:w}}var Nh=Math.PI*2,xy=[16774316,16765529,16751150,16145444,14629908],_y=[3157298,4012352,5261386,6641755,7694699];function Ad(n,t,e,i){let s=t.point,r=t.form?.layout?.plan;if(!t.form?.ship||t.far||!r||t.extent<16){n.damage(s,t.size,e,t.heavy,t.fire,t.air?t.heading??0:null);return}let o=(t.heading||0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=t.form.length,h=Math.sqrt(c)*t.size,f=c*t.size,u=r.domain==="land"?.59:r.hull==="carrier"?.145:r.hull==="auxiliary"?.105:0,d=r.domain==="air"?.72:r.domain==="submarine"?.32:(.318+r.size*.043+u)*.47,g=t.flood?.18:0,b=f*(.37*Math.cos(g)+d*Math.sin(g)),m=s.x-a*b,p=s.y+h*(d*Math.cos(g)-.37*Math.sin(g)),M=s.z+l*b,v=h*(.86+.14*Math.min(2,50/t.extent)),x=Math.sin(t.x*.71+t.y*.97)*.5+.5,y=Math.ceil((t.heavy?16:10)*i);for(let _=0;_<y&&!n.full;_++){let S=(x+e*(t.heavy?.32:.54)+_/y)%1,E=.036+S*.095,T=S*S*(t.heavy?1.12:.58),R=v*(.065+.142*S)*(1-S**5)*(t.heavy?1.45:.89),P=(t.fire?.41:.09)+S*(t.heavy?2.05:1.12),D=Nh*(x+.31*_+.17*S);n.puff(m+v*(E*Math.cos(D)+T),p+v*P,M+v*(E*Math.sin(D)+.3*T),R,_y[Math.min(4,Math.floor(S*3)+_%2)],1.28)}if(!t.fire)return;let w=Math.ceil(i*25);for(let _=0;_<w&&!n.full;_++){let S=(x+e*(1.07+.11*(_%4))+_/w)%1,E=Nh*(x+.382*_+.018*Math.sin(S*Nh)),T=(.073+.04*(_%3))*(1-.4*S),R=(1-S*.89)*(.086+.018*(_%3))*v,P=T*Math.cos(E),D=T*Math.sin(E);n.puff(m+v*(P*l-D*a+S*S*.14),p+v*(.092+S*(.53+.1*(_%3))),M+v*(P*a+D*l),R,xy[Math.min(4,Math.floor(S*5))],1.8+.52*Math.sin(_))}}var yy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],po=new Map;for(let n of yy)for(let[t,e]of n.options)po.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function vy(){return{day:1,time:"12:00",weather:"clear"}}function My(n){if(n===void 0)return vy();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!po.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...Ty(n.climate)}}var Cd=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Rd(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Pd(n){return My({time:n,weather:"clear"}),Rd(Cd(n))}function Uh(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Rd((Cd(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function Id(n,t){let e=po.get(Uh(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var by=["white","blue","yellow","orange","red"],Sy=24;function wy(n){if(!n||typeof n!="object"||Array.isArray(n)||!po.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function Ty(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>Sy||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(wy)}}}function Ay(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Uh(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function Ed(n){return n==="high-temperature"||n==="icing"?0:by.indexOf(po.get(n)?.level)}function Ld(n,t,e=t,i=Ay(n)){let s=Uh(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Ed(l.weather)>=Ed(s)&&(s=l.weather)}return s}var Dl=n=>globalThis.amaTranslate?.(n)??n,Dd={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},Ey='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Nd={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Nl=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function Cy(n,t,e){let i=Nl(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Nd[o]??Nd[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+Ey;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Fh(n,t,e,i,s=!1){let r=Cy(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=Nl(o+20,a+20),c=l.getContext("2d"),h=r.getContext("2d");h.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function f(u,d,g,b,m,p){h.fillStyle=u,h.fillRect(0,0,r.width,r.height),c.globalAlpha=b,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+d,10+g,o,a)}return f("#0c0619",0,1,1,"#090417",5),f("#140822",0,1,.9,"#100916",3),f("#d560bc",-1,0,.46,"#be86f0",9),f("#65a3db",1,0,.44,"#6daedc",4),f(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var Ry=n=>String(n).padStart(2,"0"),Oh=(n,t,e)=>Math.max(t,Math.min(n,e));function Ul(n,t=!1){let e=Nl(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let x=document.getElementById("gazeExit");if(x){let y=Fh(Dl("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),w=Fh("<","#f3daff",0,2,!0),_=Nl(y.w+38,Math.max(26,y.h+18)),S=_.getContext("2d");S.drawImage(w.sprite,0,Math.round((_.height-14)/2)-10),S.drawImage(y.sprite,19,-1),x.replaceChildren(_)}}n.append(e);let r=[],o=[],a=0,l=!1,c,h,f,u,d,g;function b(x,y,w=15,_=1,S=!1){let E=[x,y,w,_,S].join("|"),T=s.get(E);return T||(T=Fh(x,y,w,_,S),s.size>=280&&s.delete(s.keys().next().value),s.set(E,T)),T}function m(x,y,w){if(y=Math.round(y)-10,w=Math.round(w)-10,!t){i.drawImage(x.sprite,y,w);return}let _=o[a++]??={};_.sprite===x.sprite&&_.x===y&&_.y===w||(l=!0,_.sprite=x.sprite,_.x=y,_.y=w)}function p(x,y,w,_,S){if(c=x,h=y,u=S,d=S*2,f=0,g=c<670||h<410,a=0,l=e.width!==c||e.height!==h,l?(e.width=c,e.height=h):t||i.clearRect(0,0,c,h),r.length=0,t||r.push([c-181,0,c,Math.max(70,h*.05+48)]),!w?.time||c<235||h<135)return;let E=Math.round(Oh(c*.04,16,70)),T=Math.round(Oh(h*.06,15,68)),R=Ld({weather:w.base},_,_,w.fronts??[]),P=Pd(w.time).label,D=Id(R).label,A="DAY "+Ry(w.day??1),L=t||g,O=b(w.time,"#fff4ff",0,L?3:4,!0),I=b(A,"#eedaff",0,L?1.55:2,!0),H=b(Dl(D)+"  /  "+Dl(P),"#f6e8ff",15,L?1:1.2),U=T+I.h+(L?7:11);m(I,E,T),m(O,E,U),m(H,E-1,U+O.h+(L?4:10));let z=A+" "+w.time+" "+D+" "+P;e.dataset.weather!==z&&(e.dataset.weather=z),r.push([0,0,E+Math.max(O.w,H.w)+20,U+O.h+H.h+17])}function M(x,y,w,_,S=20,E=!1){if(!w||f>=u||x<0||y<0||x>c||y>h||d--<=0)return;let T=Dd[_]??Dd.unknown,R=Math.max(5,Math.min(32,Math.floor((c-28)/18)));w=Dl(w);let P=w.length>R?Array.from(w).slice(0,R-1).join("")+"\u2026":w,D=b(P,T,16,t||g?1:1.17),A=t?12:16,L=E?[[x-D.w/2,h-49]]:[[x+A,y-S-D.h],[x-A-D.w,y-S-D.h],[x+A,y+S],[x-A-D.w,y+S],[x-D.w/2,y-S-D.h-20],[x-D.w/2,y+S+20]];for(let[O,I]of L){let H=Math.round(O),U=Math.round(I);if(!(H<8||U<9||H+D.w>c-7||U+D.h>h-8)&&!r.some(z=>H<z[2]+6&&H+D.w>z[0]-6&&U<z[3]+2&&U+D.h>z[1]-2)){if(r.push([H,U,H+D.w,U+D.h]),!t&&!E){let z=U>y,V=z?1:-1,X=Oh(x,H+2,H+D.w-2),Y=z?U-2:U+D.h+1;i.fillStyle=T,i.globalAlpha=.6;let B=Math.max(1,Math.abs(Y-y));for(let J=5;J<B;J++)i.fillRect(Math.round(x+(X-x)*J/B),Math.round(y+V*J),1,1);i.globalAlpha=1}m(D,H,U),f++;break}}}function v(){if(t&&(l||a!==o.length)){o.length=a,i.clearRect(0,0,c,h);for(let y of o)i.drawImage(y.sprite,y.x,y.y)}let x=String(f);e.dataset.labels!==x&&(e.dataset.labels=x)}return{start:p,caption:M,finish:v,dispose(){s.clear(),e.remove()}}}var Py=2*Math.PI,Bh=n=>n-Math.floor(n),Bn=n=>Bh(Math.sin(n*47.175+6.198)*7153.791),Iy=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function kh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Fl(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function Ly(n,t,e,i){Fl(n,t,e,i*5.5,"128,173,238",.38),Fl(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,Py),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=Bn(r),a=Bn(r+250);Fl(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+Bn(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function Dy(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+Bn(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=Bh(a);if(c>.36)continue;let h=c/.36,f=Math.sin(Math.PI*h),u=t*(.17+.8*Bn(l+83)-s*.03)-r*.18*h,d=e*(.025+Bn(l+89)*.32+.46*h),g=r*(.043+.084*Bn(l+55))*(.31+f),b=-g*(.29+Bn(l+67)*.26),m=n.createLinearGradient(u,d,u+g,d+b);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(u,d),n.lineTo(u+g,d+b),n.globalAlpha=f*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=f,n.lineWidth=1.1,n.stroke(),Fl(n,u,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(u-1,d-1,2.2,2)}n.globalAlpha=1}function Ny(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,h=c*8+r*4.5,f=h+.5*Math.sin(h*1.8+i*.29)+.16*Math.sin(4*h-i*.21)+i*.1,u=e*(.54-.14*r+.125*Math.sin(f)+.045*Math.cos(f*3+i*.24)+.036*Math.sin(h*3.7+i*.5)),d=.68+.12*Math.sin(h*62+i)+.14*Math.sin(h*183-i*.71)+.06*Math.sin(h*29+i*.34),g=e*(.58+.22*Math.sin(f*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(f*1.5)),n.setTransform(1,0,(l/t-.5)*g*.44,g,l,u),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function Ud(n){let t,e,i="";function s(r,o,a,l,c,h){let f=r.weather;if(!Iy(f)||!l||!c){t&&(t.hidden=!0),i="";return}let u=o.matrixWorld.elements,d=u[0]-u[2],g=kh(r.solar,o),b=f==="aurora"?h==="low"?7:15:30,m=!r.motion||f==="full-moon"?0:Math.floor(a*b),p=[f,l,c,m,d.toFixed(3),g.toFixed(4),r.night.toFixed(3),h].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=f;let M=Math.min(1,(h==="low"?750:h==="high"?1920:1320)/l);l=Math.ceil(l*M),c=Math.ceil(c*M*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let v=e.createLinearGradient(0,0,0,c);v.addColorStop(0,"#060a21e0"),v.addColorStop(.35,"#10162e99"),v.addColorStop(.74,"#20254424"),v.addColorStop(1,"#21274700"),e.fillStyle=v,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let y=Bn(x+601),w=.55+1.2*Bn(x+150);e.globalAlpha=(1-y)*(.32+.62*Bn(x)),e.fillRect(l*Bh(Bn(x+66)-d*.09),c*y*.85,w,w)}e.globalAlpha=1,f==="full-moon"&&Ly(e,g*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),f==="aurora"&&Ny(e,l,c,m/b,d),f==="meteor-shower"&&Dy(e,l,c,m/b,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Ol=`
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
`;function er(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var Uy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Fd=new Map;for(let n of Uy)for(let[t,e]of n.options)Fd.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var Fy=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Oy(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function mo(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Oy((Fy(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var By=["white","blue","yellow","orange","red"],Bl=24;function ky(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||mo(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function gs(n){return n==="high-temperature"||n==="icing"?0:By.indexOf(Fd.get(n)?.level)}function Od(n,t,e=t,i=ky(n)){let s=mo(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&gs(l.weather)>=gs(s)&&(s=l.weather)}return s}var zh=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],kl=(n,t,e)=>n+(t-n)*e;function zy(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(kl(n>>s&255,t>>s&255,e))<<s;return i}function Vy(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=zh.findIndex(f=>f[0]>e),s=zh[i-1],r=zh[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((f,u)=>(u<4?zy:kl)(f,r[u+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],h=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*h,c,-Math.sin(l)*h],night:kl(s[7],r[7],o),dusk:kl(s[8],r[8],o)}}var Gy={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},Bd=new Map(Object.entries(Gy).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function bi(n){return Bd.get(n)??Bd.get("clear")}function zl(n){if(!n?.time)return n;let t=mo(n.base,n.time),e=i=>mo(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Vh(n,t){return n=zl(n),n?.showEffects===!1?"clear":Od({weather:n?.base??"clear"},t,t,n?.fronts??[])}function Vl(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=zl(n),r=gs(t),o=s.filter(a=>a.radius>0&&gs(a.weather)>=r).sort((a,l)=>gs(a.weather)-gs(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Wi(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function kd(n,t={x:0,y:0},e=0){let i=Vh(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=Vy(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...bi(i),weather:i,bearing:r,flash:i==="thunderstorm"?Wi(e):0}}var xs=4200,go=n=>n-Math.floor(n),xo=Mi.clamp;function Gl(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var zd={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function Hy(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...bi(t.weather)}})}function Vd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?xo(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Gh(){let n=new rn,t=new vn,e=new fe,i=[],s=[],r=0,o=0,a=0;function l(h,f=xs,u){if(r=xo(Math.floor(f),0,xs),i=[],s=[],!(!h||!r)){o=h.width/2,a=h.height/2,i=Hy(u??Vl(h));for(let d of i)!zd[d.weather]||d.blockers.some(g=>Math.hypot(g.x-d.x,g.y-d.y)+d.radius<=g.radius)||s.push({...d,rate:zd[d.weather],weight:0})}}function c(h,f,u,d,g,b){if(!s.length||!(u>0))return 0;b?.motion===!1&&(h=0);let m=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let p=Wi(h),M=0,v=0;for(let x of s){let y=x.global?1:Math.min(1,x.radius/u),w=x.global||Math.hypot(f.x-x.x,f.y-x.y)<=u+x.radius;x.weight=w?x.rate*Math.max(.025,y*y):0,M+=x.weight}for(let x of s){if(!x.weight||v>=r)continue;let y=x.weather,w=x.snow,_=y==="typhoon",S=Math.min(u,500),E=x.global?u:Math.min(x.radius,u),T=x.global?f.x:xo(f.x,x.x-x.radius+E,x.x+x.radius-E),R=x.global?f.y:xo(f.y,x.y-x.radius+E,x.y+x.radius-E),P=Math.min(160,u*.38);if(y==="thunderstorm"&&p>.16&&v+16<=r){let I=Math.floor(h/6),H=Math.min(E*.14,P*.18),U=T+Math.sin(I*7.7)*H,z=R+Math.cos(I*1.7)*H,V=U,X=z,Y=P;for(let B=1;B<=16;B++){let J=U+Math.sin(B*3.91+I)*H*.17+Math.sin(B*.56)*H*.4,Q=z+Math.cos(B*2.4+I)*H*.21,mt=P*(1-B/16);Math.abs(J)<=o&&Math.abs(Q)<=a&&Math.abs(V)<=o&&Math.abs(X)<=a&&Vd(x,V,X,J,Q)&&(g(V,Y,X,J,mt,Q,y,p,!0),v++),V=J,X=Q,Y=mt}}let D=Math.min(r-v,Math.ceil(r*x.weight/Math.max(1,M))),A=Math.max(.035,S*(w?.0014+.0014*x.wind:.011+x.wind*.009)),L=(w?.45:.18)+x.wind*(w?1.7:.64),O=h*(w?.1+x.wind*.08:.56+x.wind*.36);n.radius=A*(2+L);for(let I=0;I<D;I++){let H=Gl(I+xs+1),U=go(Gl(I+1)+O*(.83+.34*H)),z=(1-U)*P,V=x.dx,X=x.dy,Y,B,J=Gl(I+2*xs+1),Q=Gl(I+3*xs+1),mt=(U-.5)*L*P;if(_){let It=T+(2*go(J-T/(2*E))-1)*E-x.x,zt=R+(2*go(Q-R/(2*E))-1)*E-x.y,lt=Math.hypot(It,zt),At=mt/(lt+P*.12);if(lt<.06*E)continue;let Ct=Math.sin(At),pt=Math.cos(At);Y=x.x+It*pt-zt*Ct,B=x.y+It*Ct+zt*pt,V=(x.y-B)/lt,X=(Y-x.x)/lt}else{let It=w?Math.sin(I+h*2.9)*A*3.7:0;Y=T+(2*go(J+(mt*V+It*X-T)/(2*E))-1)*E,B=R+(2*go(Q+(mt*X-It*V-R)/(2*E))-1)*E}if(Math.abs(Y)>o||Math.abs(B)>a||(n.center.set(Y,z,B),d&&!t.intersectsSphere(n)))continue;let ft=m?xo(.5+((Y-f.x)*m[8]+(B-f.y)*m[10])/u,0,1):.5,Rt=A*(.44+.58*ft+.54*H),Vt=Y-Rt*L*V,yt=B-Rt*L*X;Math.abs(Vt)>o||Math.abs(yt)>a||!Vd(x,Y,B,Vt,yt)||(g(Y,z,B,Vt,z+Rt,yt,y,.25+.34*ft+.4*H,!1),v++)}}return v}return{configure:l,paint:c,get fields(){return i}}}var _o={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function Wy(){let n=new Yn(er(),128,128,zi);n.wrapS=n.wrapT=Ii,n.minFilter=xn,n.magFilter=Ge,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new as,e=new Jn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=Bl+1;function s(m){let p=new Zn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new Pt},extent:{value:new Pt},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new Ot},flash:{value:0}},h=new qe({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),f=new Be(t,h);f.frustumCulled=!1,f.renderOrder=2;let u=new Ot,d=new Ot;function g(m,p,M){c.extent.value.set(m.width*.5,m.height*.5);let v=M<=640?1:M<=2400?2:3,x=0;for(let[y,w]of p.entries()){c.cuts.value.set([w.x,w.y,w.radius*w.radius],3*y);let _=_o[w.weather];if(!_)continue;let[S,E,T,R]=_,P=R===4?1:v,D=1-(1-E)**(1/P);u.set(S);for(let A=0;A<P;A++){let L=.18+w.wind;r.setXYZW(x,w.x,w.y,w.radius,+!!w.global),o.setXYZW(x,w.dx*L,w.dy*L,w.first,w.last),a.setXYZW(x,u.r,u.g,u.b,D),l.setXYZW(x,T*(A+.23)/P,R,A,+!!w.global),x++}}t.instanceCount=x;for(let y of[r,o,a,l])y.needsUpdate=!0}function b(m,p,M,v){v?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,M),c.focus.value.set(p.x,p.y),c.flash.value=Wi(m),c.light.value.set(16777215).lerp(d.set(v?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(v?.night??0))}return{mesh:f,configure:g,paint:b,dispose(){h.dispose(),t.dispose(),n.dispose()}}}function Hh(n){let t=Gh(),e,i,s="",r=0,o=0,a=!1,l=new Ot(9816550),c=new Ot(16120319),h=new Ot(14085119);function f(){let m=new Me;for(let p of["position","color"])m.setAttribute(p,new Xe(new Float32Array(xs*6),3).setUsage(On));e=new Li(m,new xi({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=Wy(),n.add(e,i.mesh)}function u(m,p=xs){let M=p+"|"+JSON.stringify(m);M!==s&&(s=M,t.configure(m,p),a=t.fields.some(v=>_o[v.weather]),a&&(e||f(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(m,p,M,v,x,y,w,_,S){let{position:E,color:T}=e.geometry.attributes,R=2*r++;E.setXYZ(R,m,p,M),E.setXYZ(R+1,v,x,y);let P=S?h:w.includes("snow")||w==="blizzard"?c:l,D=S?_*1.8:_*(1-o*.53)*(P===c?1.32:1),A=P===l?D*.28:D;T.setXYZ(R,P.r*D,P.g*D,P.b*D),T.setXYZ(R+1,P.r*A,P.g*A,P.b*A)}function g(m,p,M,v,x){if(!a)return;o=x?.night??0,r=0,i.paint(m,p,M,x),t.paint(m,p,M,v,d,x);let y=e.geometry;if(e.visible=r>0,y.setDrawRange(0,r*2),r)for(let w of[y.attributes.position,y.attributes.color])w.clearUpdateRanges(),w.addUpdateRange(0,r*6),w.needsUpdate=!0}function b(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:u,paint:g,get count(){return r},active:()=>a,dispose:b}}function Wh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,h=e-s,f=c*c*(3-2*c),u=h*h*(3-2*h);return((n[a+r]*(1-f)+n[a+o]*f)*(1-u)+(n[l+r]*(1-f)+n[l+o]*f)*u)/255-.5}function Gd(){let n=Gh(),t=new fe,e=er(),i=new G,s=new G,r=new G,o=Array.from({length:5},()=>[]),a,l,c,h,f,u,d=0,g,b,m,p;function M(T,R,P,D,A,L){(T!==a||l!==L)&&(l=L,a=T,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=R,h=Math.max(1,P),u=A,f=u.motion===!1?0:D,p=Wi(f)}function v(T,R){let P=n.fields;for(let D=P.length-1;D>=0;D--){let A=P[D];if(A.global||(T-A.x)**2+(R-A.y)**2<=A.radius**2)return A}}function x(T,R,P,D,A){if(!(!n.fields.length||A===2))return i.set(2*(T+.5)/P-1,1-2*(R+.5)/D,A).applyMatrix4(t),v(i.x,i.z)}function y(T){if(T.global)return 1;let R=((i.x-T.x)**2+(i.z-T.y)**2)/(T.radius*T.radius);return 1-Mi.smoothstep(R,.47,1)}function w(T,R,P,D,A,L,O){if(!n.fields.length)return;t.copy(A).invert();let I=A.elements;for(let H=0,U=Math.min(2600,Math.floor(P*D/300));H<U;H++){let z=H*6,V=Math.floor((L[z]*256+L[z+1])*P/65536),X=Math.floor((L[z+2]*256+L[z+3])*D/65536),Y=x(V,X,P,D,R[X*P+V]);if(!Y||Y.wind<.2||L[z+4]>255*Y.wind)continue;let B=-Y.dy,J=Y.dx;Y.weather==="typhoon"&&(B=i.x-Y.x,J=i.z-Y.y);let Q=(B*I[0]+J*I[8])*P,mt=-(B*I[1]+J*I[9])*D,ft=Math.hypot(Q,mt)||1,Rt=Math.max(0,Math.sin(H*1.53+f*(.7+Y.wind*2))),Vt=(69+52*(Y.weather==="sea-tide"))*y(Y)*Rt*Y.wind*(1-u.night*.68);if(!(Vt<2))for(let yt=0;yt<2+Y.wind*L[z+5]/34;yt++){let It=V+Math.round(yt*Q/ft),zt=X+Math.round(yt*mt/ft);if(It<0||It>=P||zt<0||zt>=D||R[zt*P+It]===2)break;if(O?.[zt*P+It])continue;let lt=(zt*P+It)*4;T[lt]+=Vt*.7,T[lt+1]+=Vt*.91,T[lt+2]+=Vt}}}function _(T,R,P){let D=Math.min(144,Math.ceil(R/9)),A=Math.min(88,Math.ceil(P/9));g||(g=document.createElement("canvas"),b=g.getContext("2d")),(!m||g.width!==D||g.height!==A)&&(g.width=D,g.height=A,m=b.createImageData(D,A));let L=m.data;L.fill(0);for(let O=0;O<A;O++)for(let I=0;I<D;I++){let H=Math.floor((I+.5)*R/D),U=Math.floor((O+.5)*P/A),z=x(H,U,R,P,T[U*R+H]);if(!z||!_o[z.weather])continue;let[V,X,Y,B]=_o[z.weather],J=(i.x-z.x)/h,Q=(i.z-z.y)/h,mt=(J*z.dx+Q*z.dy)*8-f*(.18+z.wind*.7),ft=(J*z.dy-Q*z.dx)*5,Rt=Wh(e,mt,ft),Vt=1+.54*Rt+.31*Wh(e,mt*3.3,ft*2.4+Rt)+.15*Wh(e,ft*6,mt*7)+(B===3?.18*Math.sin(Math.atan2(Q,J)*4-Math.hypot(J,Q)*44-f*2):0),yt=Math.max(.18,1-i.y/(Y*h+1)),It=B===2?p:0,zt=1-.64*u.night+.45*It,lt=(O*D+I)*4;L[lt]=(V>>16)*zt,L[lt+1]=(V>>8&255)*(zt-.1*u.dusk),L[lt+2]=(V&255)*(zt+.13*u.night-.19*u.dusk),L[lt+3]=255*y(z)*Math.min(.86,(X*Vt+It*.2)*Math.min(1,yt))}b.putImageData(m,0,0)}function S(T,R,P,D,A){d=0;for(let L of o)L.length=0;n.fields.length&&(t.copy(D).invert(),_(T,R,P),n.paint(f,c,h,A,(L,O,I,H,U,z,V,X,Y)=>{if(s.set(L,O,I).applyMatrix4(D),r.set(H,U,z).applyMatrix4(D),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let B=(1+s.x)*R/2,J=(1-s.y)*P/2;if(B<0||B>=R||J<0||J>=P||s.z>T[Math.floor(J)*R+Math.floor(B)]+1e-6)return;let Q=Y?4:(bi(V).snow?2:0)+(X>.58?1:0);o[Q].push(B,J,(1+r.x)*R/2,(1-r.y)*P/2),d++},u))}function E(T,R,P){if(n.fields.length){T.save(),T.drawImage(g,0,0,R,P),T.lineCap="round";for(let D=0;D<o.length;D++){let A=o[D];if(A.length){T.beginPath();for(let L=0;L<A.length;L+=4)T.moveTo(A[L],A[L+1]),T.lineTo(A[L+2],A[L+3]);D===4&&(T.strokeStyle="#8cbffa",T.lineWidth=7,T.globalAlpha=.34*p,T.stroke()),T.strokeStyle=D<2?"#c1dbf2":"#f4faff",T.lineWidth=[.8,1,1.4,2,1.8][D],T.globalAlpha=D===4?p:[.24,.48,.54,.84][D]*(1-.37*u.night),T.stroke()}}T.restore()}}return{set:M,waves:w,prepare:S,draw:E,at:v,sample:x,get count(){return d},get flash(){return p}}}var Wl,nr,Xy=n=>Math.max(0,Math.min(1,n)),$e=n=>(n=Xy(n),n*n*(3-2*n)),Xh=(n,t,e)=>n+(t-n)*e;function Mo(n,t){let e=Math.imul(n+187,374761393)+Math.imul(t-357,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function yo(n,t){let e=Math.floor(n),i=Math.floor(t),s=$e(n-e),r=$e(t-i);return Xh(Xh(Mo(e,i),Mo(e+1,i),s),Xh(Mo(e,i+1),Mo(e+1,i+1),s),r)}function qy(n,t,e){for(let i=0;i<96;i++){let s=(i+.5)/96*2-1,r=(e+.5)/96,o=r*2-1,a=37*t,l=yo(s*5+a,o*4),c=yo(s*11+a,o*9),h=yo(s*23+a,o*16),f=Mo(i+a,e),u=h*.3+l*.37+f*.12+c*.21,d,g;if(t===3){let m=Math.sqrt(s*s+o*o)+(u-.5)*.16;d=(.75*(1-$e(m/.49))+.35*(1-$e(Math.abs(m-.69)/.18))+.41*(1-$e(Math.abs(m-.79)/.043))+.25*(1-$e(Math.abs(m-.5)/.09)))*(.3+.85*$e((u-.23)/.52)),g=.42+.52*u}else{let m=yo(s*13+a,r*4)*.39+yo(s*27+a,r*8)*.23+u*.38,p=Math.abs(s+.14*r*Math.sin(6*r+a)+.07*(l-.5)),M=(t===2?.84-.24*r:.72-.45*r)+.34*(m-.5),v=1-$e((p-M*.38)/(.67*M+.13)),x=1-$e((r-.61-(m-.52)*.63-(l-.5)*.13+p*.12)/.32),y=(1-$e(p/.99))*(1-$e((r-.53)/.46))*$e((u-.5)/.25);d=(v*x*(.67+.26*m+.18*u)+.45*y)*$e(r/.065),g=.3+.33*m+.3*u+.15*r+.092*s}let b=4*((e+(t>>1)*96)*192+i+(t&1)*96);n[b]=135+138*g,n[b+1]=169+99*g,n[b+2]=191+78*g,n[b+3]=255*d*$e((1-Math.abs(s))/.08)*$e((1-Math.abs(o))/.08)}}var Hl,vo=0;function qh(n){if(!Wl){for(Hl??=new Uint8ClampedArray(36864*4);vo<384;){if(n&&vo%4===0&&n.timeRemaining()<2){requestIdleCallback(qh);return}qy(Hl,Math.floor(vo/96),vo%96),vo++}Wl=new Uint8Array(Hl.buffer),Hl=null}}typeof globalThis.requestIdleCallback=="function"&&requestIdleCallback(qh);function Yh(){return Wl||qh(),Wl}function Zh(){if(!nr){nr=document.createElement("canvas"),nr.width=nr.height=192;let n=nr.getContext("2d"),t=n.createImageData(192,192);t.data.set(Yh()),n.putImageData(t,0,0)}return nr}var bo=96;function Hd(n,t,e,i,s,r){return function(a,l,c,h,f=!1,u=1){if(l>=1.7)return;let d=l/(f?1.13:1),g=.5+.5*Math.sin(61.93*h+.72),b=c*(f?1.42:.79+.33*g),m=1-Math.exp(-8.7*d),p=1-$e((d-.34)/.79),M=b*(.46+.65*m+d*.42),v=b*(.33+4.61*m)*p,x=1-$e((l-.44)/1.26),y=b*(.96+3.88*(1-Math.exp(-1.66*l))+.93*l);if(n(12,a,i,y,16777215,x*.61,3),d<1.07&&n(12,a,i,b*(.68+1.01*m+d*.52),16777215,.82*p,3),f&&l<.31&&n(1,a,null,c*(4.3+3*m),11591153,.82*(1-l/.31)),v>.04*b&&r()){let _=b*(g-.5)*m*1.02;e.set(a.x+_,a.y+v,a.z+_*.63),n(11,a,e,M,16777215,p*.9,h%2);let S=u<.5?2:4;for(let E=0;E<S&&r();E++){let T=h*1.74+E*2.4,R=.5+.5*Math.sin(E*1.8+3.24*h+.4),P=d-.018*(E+1),D=.64+.31*R,A=P/D;if(A<0||A>=1)continue;let L=(1-Math.exp(-8*A))*(1-$e((A-.23)/.77)),O=b*(.29+(1-R)*2.7+1.09*m)*(1-Math.exp(-4*A)),I=Math.cos(T),H=Math.sin(T);t.set(a.x+O*I*.23,a.y,a.z+O*H*.23),e.set(a.x+O*I+_*.38,a.y+b*(1.88+2.42*R)*L,a.z+O*H),n(11,t,e,M*(E===2?.98:.69),16777215,.74*(1-A*A),E%3)}r()&&(e.set(a.x+_*.8,a.y+v*.56,a.z),n(11,a,e,b*(1.28+1.04*m+d),16777215,p*.5,2))}if(u<.45||d<.07||d>1.26)return;let w=Math.ceil(s.density*u*21);for(let _=0;_<w&&r();_++){let S=2.39996*_+1.52*h,E=.5+.5*Math.sin(h*2.93+_*77.6),T=.5+.5*Math.sin(S*6.275+.2),R=(d-.042*(_%5))/(.53+.55*E);if(R<0||R>=1)continue;let P=b*(.37+(.8+3.89*T)*(1.23-.58*E)*R);t.set(a.x+P*Math.cos(S),a.y+b*(.76+4.18*E)*4*R*(1-R),a.z+P*Math.sin(S)),n(13,t,null,b*(.019+.047*T),15923711,.78*(1-R*R)*$e(R*4),0)}}}var Yy=n=>Math.min(1,Math.max(0,n)),Zy=[4185343,12255231,3179007,8385279],Jy=[16744992,16768116,16732180,16757281],Wd=(n,t)=>t||n==="ray"||n==="computer",Xl=n=>1-Math.exp(-Math.max(0,n+.009)*17);function Xd(n,t,e,i,s,r){if(t<0||t>.96||s<1)return;let o=e?Zy:Jy;for(let a=0;a<s;a++){let l=a+n*31,c=(a/3|0)+n*17,h=.5+.5*Math.sin(l*4.33+1),f=.5+.5*Math.cos(l*3.11+1),u=a%3===0,d=a%6===1,g=d?.84+.116*f:u?.26+.14*h:.37+.25*f,b=t/g;if(b>=1)continue;let m=c*2.399963+.27*Math.sin(c*8.25)+(u?0:.41*(f-.5)),p=i?.94*Math.sin(l*8.17+.27):Math.min(.985,.23+.64*Math.sin(c*8.17+.27)+(u?0:(h-.5)*.29)),M=Math.sqrt(1-p*p),v=Math.cos(m)*M,x=Math.sin(m)*M,w=(u?6.3+9.3*h:d?8.4+10*f:4.1+9.9*h)*(d?.4*(1-Math.exp(-t*10))+.6*b:.63*(1-Math.exp(-t*13))+.37*b),_=w*(1-(d?.085+.33*Math.exp(-t*13):(u?.94:.42)*(1-b*b)*(1-.78*b))),S=(u?.85+.42*f:d?.27:.24+.22*h)*(1-.68*b),E=(d?.93:u?1.34:1.08)*(1-b*b)*(1-.45*b);r(v*_,p*_,x*_,v*w,p*w,x*w,S,o[a%4],E)}}function qd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,h=Math.hypot(l,c);if(h<.4||a<.004)return;let f=-c/h,u=l/h;function d(g,b,m){let p=l*.16,M=c*.16,v=f*g,x=u*g;n.globalAlpha=Yy(b),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+v,e+M+x),n.lineTo(i,s),n.lineTo(t+p-v,e+M-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var Zd=n=>Math.max(0,Math.min(1,n)),Xi=n=>(n=Zd(n),n*n*(3-2*n)),Yd={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function Jd(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function jd(n,t,e,i,s){if(!n||t<=0||t>=Yd[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,h=a?2304825:o?9747666:10389875;for(let f=0;f<l;f++){let u=f*2.399963+e*.92,d=.5+.5*Math.sin(u*6.2),g=.5+.5*Math.cos(u*2.86),b=.025+f%3*.076+d*.06,m=t-b;if(m<=0)continue;let p=Yd[n]*(f%3===1?.75:.87+.13*g)-b,M=Xi(m/.24)*(1-Xi((m/p-.28)/.72));if(M<.004)continue;let v=1-Math.exp(-m*1.56),x=u+m*(f%2?-.56:.66),y=.32+v*(.98+1.56*d)+m*.54,w=y*Math.cos(x),_=y*Math.sin(x);if(r){s(w,.4+m*(4+3*g),_,.32+.37*d,8642047,.58*M,u);continue}let S=f%3!==1,E=a?1.8+v*(S?3+3*g:1.5)+m*(S?1.6:.92):o?1.1+v*(2+g*3)-m*.66:.9+m*(1.25+g),T=m*(a?2.92:1.9)*(.77+.41*g),R=(.64+v*(1.15+1.39*d)+m*.64)*(a?1.19:1),P=f%4===2,D=P?c:a&&f%4===3?5464177:h,A=(P?.32:a?.68:.43)*M;s(w+T,E+Math.sin(x)*v*.63,_+T*.27,R,D,A,u+m*.31)}}var So=new Map,oi=64,jy;function Ky(){let n=new Float64Array(oi*oi*3),t=(s,r)=>{let o=Math.imul(s+71,374761393)+Math.imul(r+13,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},e=(s,r,o)=>s+(r-s)*o,i=(s,r)=>{let o=Math.floor(s),a=Math.floor(r),l=Xi(s-o),c=Xi(r-a);return e(e(t(o,a),t(o+1,a),l),e(t(o,a+1),t(o+1,a+1),l),c)};for(let s=0;s<oi;s++)for(let r=0;r<oi;r++){let o=(r+.5)/oi*2-1,a=(s+.5)/oi*2-1,l=Math.hypot(o,a),c=.54*i(o*3,a*3)+.28*i(o*6,a*6)+.18*i(o*13,a*13),h=(1-Xi((l-.15+.78*(c-.5))/.7))*(1-Xi((l-.85)/.15)),f=.7+.54*c,u=47*Xi((.12-a)*1.44)*Xi(l*2.1)*c*1.8,d=(s*oi+r)*3;n[d]=f,n[d+1]=u,n[d+2]=255*h*(.57+c*.52)}return n}function $y(n){let t=document.createElement("canvas");t.width=t.height=oi;let e=t.getContext("2d"),i=e.createImageData(oi,oi),s=i.data,r=jy??=Ky();for(let o=0,a=0;o<s.length;o+=4,a+=3){let l=r[a],c=r[a+1];s[o]=(n>>16)*l+c,s[o+1]=(n>>8&255)*l+c,s[o+2]=(n&255)*l+c,s[o+3]=r[a+2]}return e.putImageData(i,0,0),t}function Kd(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=So.get(s);a||(So.size>=16&&So.delete(So.keys().next().value),So.set(s,a=$y(s))),n.save(),n.globalAlpha=Zd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var $d=new G,pe=new G,_s=new G,ql=new G,qi=new G,Qd=new G,Qy=new G(0,1,0),tv=new G(1,0,0),Jh=new Ot,ys=n=>Math.max(0,Math.min(1,n)),ev=Float64Array.from({length:33},(n,t)=>Math.cos(t*Math.PI/16)),nv=Float64Array.from({length:33},(n,t)=>Math.sin(t*Math.PI/16));function tp(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let h=c>1152?Math.ceil(c/960):1,f=1152,u=48;function d(m){m.applyMatrix4(e.matrixWorldInverse);let p=e.isPerspectiveCamera?-m.z:1;return p<=0||(m.applyMatrix4(e.projectionMatrix),Math.abs(m.z)>1)?0:(m.x=i*(1+m.x)*.5,m.y=s*(1-m.y)*.5,s*.5*e.projectionMatrix.elements[5]/p)}function g(m,p,M,v,x,y,w){n.beginPath(),n.moveTo(m,p),n.lineTo(M,v),n.strokeStyle=y,n.lineWidth=x,n.globalAlpha=ys(w),n.stroke()}function b(m,p,M,v,x,y,w){let _=M-m,S=v-p,E=Math.hypot(_,S);if(E<.25)return;let T=-S*x/E,R=_*x/E,P=n.createLinearGradient(m-T,p-R,m+T,p+R);for(let D of[-.5,.5])P.addColorStop(.5+D,y+"00"),P.addColorStop(.5+D*.6,y+"0b"),P.addColorStop(.5+D*.39,y+"19"),P.addColorStop(.5+D*.29,"#ff380955"),P.addColorStop(.5+D*.18,"#ff4c0d89"),P.addColorStop(.5+D*.128,"#ff9c30ac"),P.addColorStop(.5+D*.095,"#ffc73fcc"),P.addColorStop(.5+D*.066,"#ffda7de0"),P.addColorStop(.5+D*.042,"#fffffc");n.lineCap="butt",g(m,p,M,v,x*2,P,w),g(m,p,M,v,Math.max(.7,x*.104),"#fffde8",w*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let m=0;m<c&&f;m++){let p=l.getY(m),M=l.getZ(m),v=l.getX(m);if(h>1&&m%h&&p!==1&&p!==7&&p!==11)continue;_s.fromBufferAttribute(r,m);let x=d($d.copy(_s));if(!x)continue;let y=Math.min(Math.max(i,s),v*x);if(y<.25)continue;let{x:w,y:_}=$d,S=p===11||p===0||p>=5&&p<=8;if(!S&&(w<-y||w>i+y||_<-y||_>s+y))continue;if(f--,p===11||p===12||p===13){if(n.globalCompositeOperation="source-over",n.globalAlpha=ys(M),p===13)n.fillStyle="#ebfaff",n.fillRect(w-y*.6,_-y,.99*y,1.48*y);else if(n.drawImage){let T=l.getW(m),R=bo;n.save(),p===11?(pe.fromBufferAttribute(o,m).add(_s),d(pe)&&(n.transform(y,0,pe.x-w,pe.y-_,w,_),n.drawImage(Zh(),(T&1)*R,(T>>1)*R,R,R,-1,0,2,1))):(pe.copy(_s),pe.x+=v,d(pe)&&(qi.copy(_s),qi.z+=v,d(qi)&&(n.transform(pe.x-w,pe.y-_,qi.x-w,qi.y-_,w,_),n.drawImage(Zh(),R,R,R,R,-1,-1,2,2)))),n.restore()}continue}if(Jh.fromBufferAttribute(a,m),n.globalCompositeOperation=p===4?"source-over":"lighter",n.drawImage&&(p===4||p===2&&l.getW(m)!==0)){Kd(n,w,_,y,Jh.getHex(),M,l.getW(m));continue}let E="#"+Jh.getHexString();if(p===10){let T=n.createRadialGradient(w,_,0,w,_,y);T.addColorStop(0,"#fff1b8"),T.addColorStop(.16,E+"bb"),T.addColorStop(.35,E+"32"),T.addColorStop(1,E+"00"),n.globalAlpha=ys(M),n.fillStyle=T,n.fillRect(w-y,_-y,2*y,2*y);continue}if(S){pe.fromBufferAttribute(o,m).add(_s);let T=d(pe);if(!T)continue;if(p===7){let R=(y+Math.min(Math.max(i,s),v*T))*.5;u>0&&n.createLinearGradient?(u--,b(w,_,pe.x,pe.y,R,E,M)):(g(w,_,pe.x,pe.y,Math.max(1,R*.56),E,M*.36),g(w,_,pe.x,pe.y,Math.max(.9,R*.26),"#ffb93c",M*.54),g(w,_,pe.x,pe.y,Math.max(.7,R*.11),"#fffffc",M));continue}if(p===8){g(w,_,pe.x,pe.y,Math.max(1,y*.93),E,M*.21),g(w,_,pe.x,pe.y,Math.max(.8,y*.39),E,M*.58),g(w,_,pe.x,pe.y,Math.max(.6,y*.14),"#e7ffff",M);continue}if(p===6){g(w,_,pe.x,pe.y,Math.max(1,y*1.45),E,M*.21),g(w,_,pe.x,pe.y,Math.max(.65,y*.42),E,M*.54);continue}if(p===5&&n.fill){qd(n,w,_,pe.x,pe.y,y,E,M);continue}g(w,_,pe.x,pe.y,Math.max(1,y*1.5),E,M*.14),g(w,_,pe.x,pe.y,Math.max(.75,y*.58),E,M*.55),g(w,_,pe.x,pe.y,Math.max(.54,y*.18),"#fffcf5",M*.87)}else if(p===3){ql.fromBufferAttribute(o,m).normalize(),qi.crossVectors(ql,Math.abs(ql.y)>.98?tv:Qy).normalize(),Qd.crossVectors(ql,qi),n.beginPath();let T=!0;for(let R=0;R<=32;R++){if(pe.copy(_s).addScaledVector(qi,.91*v*ev[R]).addScaledVector(Qd,.91*v*nv[R]),!d(pe)){T=!0;continue}T?n.moveTo(pe.x,pe.y):n.lineTo(pe.x,pe.y),T=!1}n.strokeStyle=E,l.getW(m)<-1?(c<=384&&(n.lineWidth=Math.max(2.4,y*.23),n.globalAlpha=ys(M*.17),n.stroke()),n.globalAlpha=ys(M*.94),n.lineWidth=Math.max(1.2,y*.075)):(n.globalAlpha=ys(M*.72),n.lineWidth=Math.max(.65,y*.028)),n.stroke()}else{let T=p===4,R=p===1,P=n.createRadialGradient(w,_,0,w,_,y);P.addColorStop(0,T?E:"#fffef2"),P.addColorStop(R?.14:.34,E+(T?"9a":R?"c0":"cb")),P.addColorStop(.64,E+(T?"43":"15")),P.addColorStop(1,E+"00"),n.globalAlpha=ys(M),n.fillStyle=P,n.fillRect(w-y,_-y,2*y,2*y),R&&y>3&&(g(w-y*.73,_,w+y*.73,_,.7,E,M*.28),g(w-y*.22,_,w+y*.22,_,.8,"#ffffff",M*.69))}}n.restore()}function Yl(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new Cl({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return ov(document.createElement("canvas"))}function np(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function iv(n,t,e,i){function s(r,o,a,l,c,h,f){if(h<=c)return;let u=(o.x-r.x)/(o.y-r.y),d=(o.z-r.z)/(o.y-r.y),g=(l.x-a.x)/(l.y-a.y),b=(l.z-a.z)/(l.y-a.y);for(let m=c;m<h;m++){let p=m+.5-r.y,M=m+.5-a.y,v=r.x+p*u,x=a.x+M*g,y=r.z+p*d,w=a.z+M*b;if(x<v){let R=v,P=y;v=x,x=R,y=w,w=P}let _=Math.max(0,Math.ceil(v-.5)),S=Math.min(n,Math.ceil(x-.5));if(_>=S)continue;let E=(w-y)/(x-v),T=y+(_+.5-v)*E;for(let R=m*n+_,P=m*n+S;R<P;R++,T+=E)T<i[R]&&T>=-1&&T<=1&&(i[R]=T,e[R]=f)}}return function(o,a,l,c){if(o.y>a.y){let d=o;o=a,a=d}if(a.y>l.y){let d=l;l=a,a=d}if(o.y>a.y){let d=o;o=a,a=d}let h=Math.max(0,Math.ceil(o.y-.5)),f=Math.ceil(a.y-.5),u=Math.min(t,Math.ceil(l.y-.5));h>=u||(f>h&&s(o,a,o,l,h,Math.min(f,u),c),f<u&&s(a,l,o,l,Math.max(f,h),u,c))}}var sv=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,ep=new Ot,vs;function jh(n){if(n<=0)return 0;if(n>=1)return 255;if(!vs){vs=new Uint8Array(16385);for(let e=0;e<vs.length;e++)vs[e]=ep.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return vs[t]===vs[t+1]?vs[t]:ep.setRGB(n,0,0).getHex()>>>16}function Kh(n,t){let e=jh(n.r)<<16|jh(n.g)<<8|jh(n.b),i=Math.round(t*255);return sv?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function rv(n,t,e,i,s,r,o,a,l=0,c,h){let f=Math.min(2048,Math.floor(e*i/350)),u=Math.min(e*.34,i*.58);for(let d=0;d<f;d++){let g=d*5,b=s[g]*i/256+s[g+1]*i/65536|0,m=(s[g+2]+s[g+3]-255)/255,p=r+u*m|0;if(p+6<0||p>=e)continue;let M=c?.(p,b,e,i,t[b*e+Math.max(0,p)]),v=1-Math.abs(m),x=s[g+4]/255,w=(.72+.28*Math.cos(l*(1+3*(M?.wind??.13))+d*1.61))*o*(1-.9*(M?.cover??0))*v*v*(1-.79*b/i)*(.17+.83*x*x);for(let _=Math.max(0,p),S=Math.min(e,p+1+x*5);_<S;_++){let E=b*e+_;t[E]===2||h?.[E]||(n[E*4]+=w*a.r,n[E*4+1]+=w*a.g,n[E*4+2]+=w*a.b)}}}function ov(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new fe,i=new fe,s=new fe,r=new G,o=new G,a=new G,l=new G,c=new Ot,h=new Ot,f=new Ot,u=new de,d=new G(-.46,.82,.34).normalize(),g=[],b=new vn,m=new rn,p=1,M,v,x,y,w,_,S,E,T,R,P=!1,D=[];function A(V){let X=D.length===V.length;D.length=V.length;for(let Y=0;Y<V.length;Y++){let B=V[Y],J=D[Y]??={},Q=B.instanceMatrix?.version,mt=B.instanceColor?.version,ft=B.count,Rt=B.material.opacity;(J.mesh!==B||J.matrix!==Q||J.color!==mt||J.count!==ft||J.opacity!==Rt||!J.world?.equals(B.matrixWorld))&&(X=!1,J.mesh=B,J.matrix=Q,J.color=mt,J.count=ft,J.opacity=Rt,(J.world??=new fe).copy(B.matrixWorld))}return X}function L(V){return!V||M*v>21e5?(P=!1,null):(R??={vp:new fe,color:new Uint32Array(M*v),water:new Float32Array(M*v),terrain:new Float32Array(M*v)},R)}function O(V,X,Y,B,J){E!==J&&(P=!1),E=J,T=E.motion===!1?0:B,S??=Gd(),S.set(V,X,Y,T,E,n.dataset.quality),d.fromArray(E.solar),d.y=Math.max(.12,d.y),d.normalize()}function I(V,X){R=null,P=!1,M=n.width=Math.max(1,Math.floor(V*p)),v=n.height=Math.max(1,Math.floor(X*p)),x=t.createImageData(M,v),w=new Uint32Array(x.data.buffer),y=new Float32Array(M*v),_=iv(M,v,w,y)}function H(V,X){let Y=s.elements,B=M*.5,J=v*.5;if(Y[3]===0&&Y[7]===0&&Y[11]===0&&Y[15]===1&&X)for(let Q=0,mt=0;mt<X.length;Q++,mt+=3){let ft=X[mt],Rt=X[mt+1],Vt=X[mt+2],yt=g[Q]??=new G;yt.x=(1+(Y[0]*ft+Y[4]*Rt+Y[8]*Vt+Y[12]))*B,yt.y=(1-(Y[1]*ft+Y[5]*Rt+Y[9]*Vt+Y[13]))*J,yt.z=Y[2]*ft+Y[6]*Rt+Y[10]*Vt+Y[14]}else{let Q=X?X.length/3:V.count;for(let mt=0;mt<Q;mt++){let ft=g[mt]??=new G;X?ft.fromArray(X,mt*3):ft.fromBufferAttribute(V,mt),ft.applyMatrix4(s),ft.x=(1+ft.x)*B,ft.y=(1-ft.y)*J}}}function U(V,X){V.save();for(let Y of X){let B=Y.geometry,J=B.attributes.position,Q=B.attributes.color;s.multiplyMatrices(e,Y.matrixWorld),V.globalAlpha=Y.material.opacity;for(let mt=B.drawRange.start,ft=Math.min(J.count,mt+B.drawRange.count,mt+8e3);mt+1<ft;mt+=2)o.fromBufferAttribute(J,mt).applyMatrix4(s),a.fromBufferAttribute(J,mt+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(V.strokeStyle=(Q?f.fromBufferAttribute(Q,mt):Y.material.color).getStyle(),V.beginPath(),V.moveTo((1+o.x)*M/2,(1-o.y)*v/2),V.lineTo((1+a.x)*M/2,(1-a.y)*v/2),V.stroke())}V.restore()}function z(V,X,Y=!1){if(!x)return;V.updateMatrixWorld(),X.updateMatrixWorld(),e.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse);let B=X.projectionMatrix.elements,J=Y==="duel"&&(B[8]||B[9]);P&&!J&&!R.vp.equals(e)&&(P=!1),b.setFromProjectionMatrix(e);let Q=[],mt=[],ft=[],Rt=[],Vt=[],yt=J?null:L(Y),It=!!yt&&Y==="incident",zt=!!yt&&Y==="duel";yt&&yt.duel!==zt&&(P=!1,yt.duel=zt),yt&&yt.incident!==It&&(P=!1,yt.incident=It),V.traverseVisible(pt=>{if(pt.isLineSegments&&ft.push(pt),!pt.isMesh)return;let Tt=pt.geometry;It&&pt.parent?.userData.chartDamage?Vt.push(pt):pt.userData.surface?Q.push(pt):Tt.isInstancedBufferGeometry&&Tt.attributes.style&&Tt.attributes.origin?Rt.push(Tt):pt.material.isShaderMaterial||mt.push(pt)});let lt=Q.find(pt=>pt.userData.surface==="water")?.material.uniforms;function At(pt){let Tt=pt.geometry,Bt=pt.material,Lt=Tt.attributes.position,Xt=Tt.attributes.color;if(!Lt||!Lt.count||!Bt.visible)return;let ie=pt.userData.surface==="water",oe=Tt.attributes.paintRole,k=oe&&Bt.userData.appearance.value,gt=E?.dusk??k?.x??0,nt=E?.night??k?.y??0,vt=new G,tt=Tt.index?.array,Mt=Tt.drawRange.start,ot=Math.min(Mt+Tt.drawRange.count,tt?.length??Lt.count),at=!Lt.isInterleavedBufferAttribute&&Lt.itemSize===3&&!Lt.normalized&&!Lt.isFloat16BufferAttribute?Lt.array:null,F=!ie&&Bt.isMeshBasicMaterial&&!oe;Tt.boundingSphere||Tt.computeBoundingSphere();for(let C=0,K=pt.isInstancedMesh?pt.count:1;C<K;C++){if(pt.isInstancedMesh){if(pt.getMatrixAt(C,i),i.premultiply(pt.matrixWorld),!b.intersectsSphere(m.copy(Tt.boundingSphere).applyMatrix4(i)))continue}else i.copy(pt.matrixWorld);!F&&!ie&&u.getNormalMatrix(i);let ht=F?null:S?.at(i.elements[12],i.elements[14]);oe&&vt.setFromMatrixPosition(i).sub(X.position).normalize(),s.multiplyMatrices(e,i),H(Lt,at),pt.instanceColor?pt.getColorAt(C,h):h.copy(Bt.color??lt.sea.value);for(let q=Mt;q+2<ot;q+=3){let Z=tt?tt[q]:q,_t=tt?tt[q+1]:q+1,$=tt?tt[q+2]:q+2,rt=g[Z],bt=g[_t],W=g[$];if(Math.max(rt.z,bt.z,W.z)>1)continue;let st=Math.min(rt.y,bt.y,W.y),it=Math.max(rt.y,bt.y,W.y);if(it<=.5||st>=v||Math.ceil(st-.5)===Math.ceil(it-.5))continue;let xt=Math.min(rt.x,bt.x,W.x),Et=Math.max(rt.x,bt.x,W.x);if(Et<=.5||xt>=M||Math.ceil(xt-.5)===Math.ceil(Et-.5))continue;if(f.copy(h),F){Xt&&Bt.vertexColors&&f.multiply(c.fromBufferAttribute(Xt,Z)),_(rt,bt,W,Kh(f,Bt.opacity));continue}let St=S&&pt.userData.surface?S.at((Lt.getX(Z)+Lt.getX(_t)+Lt.getX($))/3,(Lt.getZ(Z)+Lt.getZ(_t)+Lt.getZ($))/3):ht,Ft=S?St?.cover??0:k?.z??0,Zt=St?.weather==="thunderstorm"?S.flash:0;if(ie){let wt=Lt.getY(Z)>0||Lt.getY(_t)>0||Lt.getY($)>0;if(f.multiplyScalar(lt.tint.value*(wt?1.65:1)*(1-.32*Ft)),St?.weather==="aurora"){let Jt=.5+.38*Math.sin((rt.x+bt.x+W.x)/M*2.7+T*.12);f.g+=Jt*.044,f.b+=Jt*.032}Zt&&f.lerp(lt.haze.value,.34*Zt);let Dt=Math.min(1,Math.max(0,1-(rt.y+bt.y+W.y)/(3*v)));f.lerp(lt.haze.value,(.17+.17*Ft)*Dt**3)}else{if(oe){let wt=oe.getX(Z);wt!==7&&f.fromBufferAttribute(Xt,Z),o.fromBufferAttribute(Lt,Z),a.fromBufferAttribute(Lt,_t),l.fromBufferAttribute(Lt,$),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),r.dot(vt)>0&&r.negate();let Dt=.46+.31*r.y,Jt=Math.max(0,r.dot(d))*(1-.49*Ft),Nt=.061*Math.pow(1+r.dot(vt),3),ae=1-nt*.65+Zt*.42,Ee=gt*(1-Ft*.63);wt!==7?(f.r=(f.r*(Dt*.92+Jt*(1+.56*Ee))+Nt)*ae,f.g=(f.g*(Dt+Jt*(1-.32*Ee))+Nt)*ae,f.b=(f.b*(Dt*1.13+Jt*(1-.71*Ee))+Nt)*ae,wt===6&&(f.r+=.094,f.g+=.049,f.b+=.04)):f.multiplyScalar(1-nt*.37)}else Xt&&Bt.vertexColors&&f.multiply(c.fromBufferAttribute(Xt,Z));if(!oe&&!Bt.isMeshBasicMaterial)if(o.fromBufferAttribute(Lt,Z),a.fromBufferAttribute(Lt,_t),l.fromBufferAttribute(Lt,$),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),E){let wt=(.21+.4*Math.max(0,r.y))*(1-.8*nt)*(1-.23*Ft)+Zt*.48,Dt=.56*E.palette[4]*Math.max(0,r.dot(d))*(1-.69*Ft);f.r*=wt*(.92-.19*nt)+Dt*(1+.42*gt),f.g*=wt+Dt*(1-.32*gt),f.b*=wt*(1.13+.38*nt)+Dt*(1-.66*gt)}else f.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}_(rt,bt,W,Kh(f,ie?lt.alpha.value:Bt.opacity))}}}function Ct(pt,Tt){if(!lt?.windField||lt.alpha.value<=0)return;let Bt=r.copy(lt.solar.value).transformDirection(X.matrixWorldInverse),Lt=E?.weather==="full-moon",Xt=M*(Lt?kh(E.solar,X):.5+Math.max(-.47,Math.min(.47,.285*Bt.x/Math.max(.46,-Bt.z)))),ie=Lt?225:186*(1-.58*(E?.night??0))*(.21+.79*Mi.smoothstep(-Bt.z,-.36,.65)),oe=lt.windField.value.image.data;S?.waves(x.data,pt,M,v,e,oe,Tt),rv(x.data,pt,M,v,oe,Xt,ie,lt.lightTint.value,T,S?.sample,Tt)}if(yt&&(Y==="replay"||Y==="duel")&&!A(mt)&&(P=!1),yt&&P)w.set(yt.color),It&&y.set(yt.hulls),Ct(yt.water,zt?yt.covered:null),S?.prepare(yt.terrain,M,v,e,X);else{if(lt){let pt=lt.high.value,Tt=lt.haze.value;for(let Bt=0;Bt<64;Bt++)w.fill(Kh(f.copy(pt).lerp(Tt,Math.min(1,Bt/28)),1),Math.floor(Bt*v/64)*M,Math.floor((Bt+1)*v/64)*M)}else w.fill(0);y.fill(2);for(let pt of Q)pt.userData.surface==="water"&&At(pt);yt?yt.water.set(y):Ct(y);for(let pt of Q)pt.userData.surface!=="water"&&At(pt);yt&&yt.terrain.set(y),S?.prepare(y,M,v,e,X),y.fill(2);for(let pt of mt)At(pt);if(yt){if(zt){let pt=yt.covered??=new Uint8Array(y.length);for(let Tt=0;Tt<y.length;Tt++)pt[Tt]=y[Tt]!==2||yt.terrain[Tt]!==yt.water[Tt]}else for(let pt=0;pt<y.length;pt++)(y[pt]!==2||yt.terrain[pt]!==yt.water[pt])&&(yt.water[pt]=2);It&&(yt.hulls??=new Float32Array(y.length)).set(y),yt.vp.copy(e),yt.color.set(w),P=!0,Ct(yt.water,zt?yt.covered:null)}}for(let pt of Vt)At(pt);if(t.putImageData(x,0,0),S?.draw(t,M,v),yt&&Y==="replay"&&ft.length){if(!yt.lines){let Bt=document.createElement("canvas");Bt.width=M,Bt.height=v,yt.lines={vp:new fe,layer:Bt,ctx:Bt.getContext("2d")}}let pt=yt.lines,Tt="";for(let Bt of ft){let Lt=Bt.geometry.drawRange;Tt+=Bt.id+":"+Bt.material.opacity+":"+Lt.start+":"+Lt.count+"/"}(pt.id!==Tt||!pt.vp.equals(e))&&(pt.ctx.clearRect(0,0,M,v),U(pt.ctx,ft),pt.vp.copy(e),pt.id=Tt),t.drawImage(pt.layer,0,0)}else U(t,ft);for(let pt of Rt)tp(t,pt,X,M,v)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(V){p=Math.min(V,1)},getPixelRatio(){return p},setSize:I,setClimate:O,get weatherCount(){return S?.count??0},render:z,forceContextLoss(){},resetReplay(){D.length=0,R=S=E=null,P=!1},dispose(){D.length=0,n.width=n.height=0,x=w=y=_=S=E=R=null,g.length=0}}}var ai=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function ip(n){return Object.hasOwn(ai,n)?ai[n]:ai.standard}function sp(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function rp(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:h,up:f,down:u}=t,d=h*o,g=[],b=[],m=[];for(let x of n){let y=x.z*r,w=x.x-e.x,_=x.y-e.y,S=(w*c-_*l)*d,E=((w*l+_*c)*u-y*f)*d,T=Math.max(1,x.form?.length??1)*x.size*d,R=T*3+3;if(Math.abs(S)>i/2+R||Math.abs(E)>s/2+R)continue;let P=(x.selected?1e6:0)+T/(1+Math.abs(S)/i+Math.abs(E)/s),D={...x,px:S,py:E,worldY:y,lod:"far",extent:T,far:!0,rank:P};if(x.wreck){m.push(D);continue}g.push(D),x.form&&!x.symbol?.shadow&&(x.selected||T*2.8>=a.midPx)&&b.push(D)}b.sort((x,y)=>y.rank-x.rank);let p=0,M=0;for(let x of b){if(p>=a.detail&&M>=a.medium)break;let y=x.form.kind==="city";if(p<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!y||a.shadow===2))x.lod="near",p++;else if(M<a.medium&&(!y||a.shadow>0))x.lod="medium",M++;else continue;x.far=!1}let v=0;if(m.length){let x=new Set;m.sort((y,w)=>w.rank-y.rank);for(let y of m){let w=Math.floor(y.px/10)+":"+Math.floor(y.py/10);!y.selected&&(v>=a.wrecks||x.has(w))||(x.add(w),g.push(y),v++)}}return{visible:g,detailed:p,medium:M,wrecks:v,culled:n.length-g.length}}function op(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,h)=>l[Math.round(h*(i-1)/(r||1))])})}function ap(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let h=n.keys().next().value;for(let f of n.get(h))f.dispose();n.delete(h)}return c}return{get:s,clear:i,get hits(){return e}}}var Zl=Bl+1;function lp(n){let t=new Float32Array(4*Zl),e=new Float32Array(4*Zl);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=Vl(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=bi(o.weather),h=o.bearing*Math.PI/180,f=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,f],a*4),e.set([l,c,Math.sin(h),-Math.cos(h)],a*4)})}}var $h=`
uniform int zoneCount;
uniform vec4 zoneArea[${Zl}],zoneSea[${Zl}];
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
}`;var av=0;function cp(n,t,e,i,s){let r=t.uniforms,o=lp(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new Pt},r.night={value:0};let a=new Yn(er(),128,128,zi);a.wrapS=a.wrapT=Ii,a.minFilter=xn,a.magFilter=Ge,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let Y of["high","haze","lightTint","sea"])r[Y]={value:new Ot};r.solar={value:new G},r.cover={value:0},r.range={value:1},r.focus={value:new G};let l=new Be(new Jn(2,2),new qe({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new br;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let h=document.createElement("div");h.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(h);let f=h.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),u=document.createElement("canvas");u.width=u.height=96;let d=u.getContext("2d"),g=d.createImageData(96,96);for(let Y=0;Y<g.data.length;Y+=4){let B=(Math.sin(Y*91.13)*43133.46%1+1)*127;g.data.set([B,B,B,255],Y)}d.putImageData(g,0,0);let b=document.createElement("div");b.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+u.toDataURL()+")",c.append(b),s.append(c);let m=b.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),M=!0,v=new Ot(6648966),x=s.querySelector("canvas"),y="ama-rx-"+ ++av,w="http://www.w3.org/2000/svg",_=document.createElementNS(w,"svg");_.setAttribute("width","0"),_.setAttribute("height","0"),_.style.cssText="position:absolute;pointer-events:none",_.setAttribute("aria-hidden","true"),s.append(_);function S(Y,B,J){let Q=document.createElementNS(w,B);for(let[mt,ft]of Object.entries(J))Q.setAttribute(mt,ft);return Y.append(Q),Q}let E=S(_,"filter",{id:y,x:0,y:0,width:1,height:1}),T=S(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),R=S(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});S(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),S(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let P=S(E,"feOffset",{in:"signal",result:"lag"});S(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),S(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),S(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let D=0,A=0,L=0,O="";function I(){if(!x||!M||!L||O==="low"||document.hidden){D=0;return}let Y=++A;R.setAttribute("y",18+Y*31%62+"%"),T.setAttribute("dx",L*(O==="high"?7:4)*(Y%2?1:-1)),P.setAttribute("dx",L*(O==="high"?1.8:1)),x.style.filter="url(#"+y+")",D=setTimeout(()=>{x.style.filter="",D=setTimeout(I,3800+Y*1571%4200)},O==="high"?112:78)}function H(Y,B,J){let Q=Math.min(1,Math.max(0,Number(Y)||0)),mt=!!(Q&&B&&!document.hidden);if(!(O===J&&L===Q&&M===mt&&(!mt||O==="low"||D))){if(O=J,L=Q,c.hidden=!L,c.style.opacity=String(L),M!==mt){M=mt;for(let ft of[m,p,f])mt?ft.play():(ft.pause(),ft.currentTime=0)}m.playbackRate=O==="low"?.35:O==="high"?1.2:.85,mt&&O!=="low"?D||(D=setTimeout(I,2600)):D&&(clearTimeout(D),D=0,x&&(x.style.filter=""))}}let U=new Ot(12168663),z=new Ot(6837355);function V(Y,B,J,Q=!0,mt=!0,ft="standard"){H(Q,mt,ft),o(Y);let Rt=kd(Y,B),{palette:Vt,cover:yt,fog:It,storm:zt,snow:lt,night:At,dusk:Ct,wind:pt,bearing:Tt}=Rt,Bt=Tt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((Lt,Xt)=>r[Lt].value.set(Vt[Xt])),v.set(8556701).multiplyScalar(1-.89*At-.26*Ct),r.haze.value.lerp(v,yt*.86),r.high.value.lerp(v,yt*.55),r.solar.value.fromArray(Rt.solar),r.cover.value=yt,r.night.value=At,r.skyFlow.value.set(Math.sin(Bt),-Math.cos(Bt)).multiplyScalar(.008+pt*.087),r.focus.value.set(B.x,0,B.y),r.range.value=Math.max(J,1),n.fog.color.copy(r.haze.value),n.fog.density=(It?1.32:.25+yt*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(U,Ct),i.groundColor.set(6452611).lerp(z,Ct),Rt.key=e.intensity=Vt[4]*(1-yt*.78),Rt.fill=i.intensity=Vt[4]*(lt?1.29:zt?.67:1.01),Rt.motion=mt,Rt}function X(Y,B){r.flash.value=Y.motion?Wi(B):0,r.stormLight.value=Y.flash=Y.weather==="thunderstorm"?r.flash.value:0,e.intensity=Y.key+.81*Y.flash,i.intensity=Y.fill+1.02*Y.flash,r.clock.value=B*.8}return{set:V,tick:X,dispose(){clearTimeout(D),_.remove(),x&&(x.style.filter=""),m.cancel(),p.cancel(),f.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function hp(n,t,e){let i=n[0]?.length??0,s=n.length*i,r=s<=65535?Uint16Array:Uint32Array;function o(c){let h=new Uint32Array(s),f=[],u=[],d=[];function g(b){if(!h[b]){let m=n[Math.floor(b/i)][b%i];f.push(m.x,c?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),c&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),u.push(e.r,e.g,e.b)),h[b]=f.length/3}d.push(h[b]-1)}return{vertex:g,finish:()=>({position:new Float32Array(f),colors:new Float32Array(u),indices:new r(d)})}}let a=o(!0),l=o(!1);for(let c=1;c<n.length;c++)for(let h=1;h<i;h++){let f=c*i+h,u=f-i-1,d=n[c-1][h-1].z<=0&&n[c][h].z<=0,g=d&&n[c-1][h].z<=0?l:a,b=d&&n[c][h-1].z<=0?l:a;g.vertex(u),g.vertex(f),g.vertex(u+1),b.vertex(u),b.vertex(f-1),b.vertex(f)}return[a.finish(),l.finish()]}var up={type:"change"},tu={type:"start"},dp={type:"end"},Jl=new ns,fp=new Cn,lv=Math.cos(70*Mi.DEG2RAD),Qe=new G,Sn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,jl=class extends Zr{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new an,this._lastTargetPosition=new G,this._quat=new an().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new G,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new G,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hv.bind(this),this._onPointerDown=cv.bind(this),this._onPointerUp=uv.bind(this),this._onContextMenu=_v.bind(this),this._onMouseWheel=pv.bind(this),this._onKeyDown=mv.bind(this),this._onTouchStart=gv.bind(this),this._onTouchMove=xv.bind(this),this._onMouseDown=fv.bind(this),this._onMouseMove=dv.bind(this),this._interceptControlDown=yv.bind(this),this._interceptControlUp=vv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(up),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<lv?this.object.lookAt(this.target):(fp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(fp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qe.copy(s).sub(this.target);let r=Qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function cv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function uv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dp),this.state=Ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function fv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ae.DOLLY;break;case Oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}break;case Oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(tu)}function dv(n){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function pv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(n.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(dp))}function mv(n){this.enabled!==!1&&this._handleKeyDown(n)}function gv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=Ae.NONE;break}this._handleTouchStartRotate(n),this.state=Ae.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=Ae.NONE;break}this._handleTouchStartPan(n),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ae.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(tu)}function xv(n){switch(this._trackPointer(n),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ae.NONE}}function _v(n){this.enabled!==!1&&n.preventDefault()}function yv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var pp=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function mp(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+pp(t)}function gp(n,t={}){let e=mp(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function Kl(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=mp(n,t),a=r?.22:.09,l=2370362,c=4739172,h=7107715,f=10066845,u=13882052,d=8939605,g=12015424,b=13208387,m=4553360,p=16761992,M=[],v=[],x=new Ot;function y(A,L,O,I,H=1){M.push(...A,...L,...O),x.set(I),i?I===p&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*H);for(let U=0;U<3;U++)v.push(x.r,x.g,x.b)}function w(A,L,O,I,H,U){y(A,L,O,H,U),y(A,O,I,H,U)}function _(A,L,O,I,H){return[[A-O/2,H,L-I/2],[A-O/2,H,L+I/2],[A+O/2,H,L+I/2],[A+O/2,H,L-I/2]]}function S(A,L,O,I,H,U){w(..._(A,L,O,I,H),U)}function E(A,L,O){for(let I=2;I<L.length;I++)y(L[0],L[I-1],L[I],O);if(!s){for(let I=0;I<L.length;I++){let H=(I+1)%L.length;w(A[I],A[H],L[H],L[I],O,I%2?.44:.7)}if(i)for(let I=2;I<A.length;I++)y(A[0],A[I],A[I-1],O)}}function T(A,L,O,I,H,U,z=a,V=1){if(s&&z>=a)return S(A,L,O*V,I*V,a+.02+(z+H)*.025,U);E(_(A,L,O,I,z),_(A,L,O*V,I*V,z+H),U)}function R(A,L,O,I,H=a,U=i?10:6){let z=V=>Array.from({length:U},(X,Y)=>{let B=Y*2*Math.PI/U;return[A+Math.sin(B)*O,V,L+Math.cos(B)*O]});if(E(z(H),z(H+I),f),i){E(z(H+I),z(H+I+.045),g);let V=z(H+I+.045);for(let X=0;X<U;X++)y(V[X],V[(X+1)%U],[A,H+I+O*.46,L],u)}}function P(A,L,O,I,H,U){if(T(A,L,O,I,H,f),s)return;let[z,V,X,Y]=_(A,L,O*1.06,I*1.04,a+H),B=[A,a+H+O*.31,z[2]],J=[A,a+H+O*.31,V[2]];w(z,V,J,B,U,.67),w(B,J,X,Y,U),y(z,B,Y,f),y(V,X,J,f),i&&(T(A,L-I/2,O*.38,.025,H*.73,l),T(A+O/2,L,.025,I*.67,.06,p,a+H*.51))}if(r&&T(0,0,3.6,3.6,.135,f,0),T(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let A of[-1.68,1.68])for(let L of[-1.68,1.68])r?T(A,L,.22,.22,.15,h,.135):S(A,L,.17,.08,a+.01,b);if(n==="city")if(o==="town"){for(let A of[-.9,0,.9])for(let L of[-.69,.69])s&&L>0&&A===0||P(A,L,.61,.82,A===0?.53:.33,L<0==(A===0)?d:g);i&&T(.18,.89,.11,.15,.29,h,a+.58)}else if(o==="metro"){let A=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let L=0;L<9;L++){if(s&&L%2)continue;let O=(L%3-1)*.87,I=(Math.floor(L/3)-1)*.87,H=A[L];if(T(O,I,.64,.67,H,L%3?h:f),i){for(let U=.22;U<H-.08;U+=.28)T(O,I,.654,.684,.073,U>.62?m:l,a+U);T(O,I,.39,.4,.1,f,a+H)}}}else{for(let A of[-1,1])if(T(A*1,0,.28,2,.51,h),T(A*.63,-1,.74,.28,.51,h),!s)for(let L of[-1,1])T(A*1,L,.56,.56,.86,f,a,.85),i&&(T(A*1,L,.59,.59,.13,h,a+.86),T(A*1,L,.37,.37,.07,l,a+.99));if(T(0,1,1.9,.28,.51,h),T(0,0,.88,.85,1.15,f),i){T(0,-1,.64,.34,.12,f,a+.42),T(0,0,.98,.95,.14,h,a+1.15);for(let A of[-1,1])for(let L of[-.38,.38])T(A*.39,L,.19,.19,.15,f,a+1.29)}}else if(n==="port")if(S(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let A of[-.79,.79])P(A,.69,.72,1.01,.47,d),T(A,-.58,.32,1.3,.13,f);s||T(0,-.71,.55,1.54,.14,h),T(0,.35,.55,.62,1.07,f),i&&(T(0,.35,.57,.63,.13,p,a+.82),T(0,.35,.73,.78,.4,m,a+1.07,.19))}else if(o==="supply"){for(let A of[-.7,.7])T(A,-.72,.48,1.58,.13,h),s?T(A,.61,.83,.85,.7,u):(R(A,.64,.44,.71),T(A,-.66,.09,1.51,.12,b,a+.13),i&&T(A,-1.34,.25,.14,.26,b,a+.13));if(s)T(0,0,.41,.48,.91,f);else for(let A of[.29,.99])R(0,A,.21,.42)}else{for(let A of[-.83,.83])T(A,-.61,.55,1.37,.12,h),T(A,-.23,.22,.23,.99,b,a+.12),s||(T(A,-.51,.16,1.61,.13,b,a+1.11),i&&(T(A,.18,.33,.35,.22,l,a+1.12),T(A,-1.16,.03,.03,.49,l,a+.62),T(A,-1.16,.1,.12,.08,b,a+.56)));if(s)T(0,.69,2.2,.8,.4,f);else for(let A=0;A<3;A++)for(let L=0;L<2;L++){let O=(A-1)*.8,I=.43+L*.47;T(O,I,.71,.39,.29,[m,g,b][(A+L)%3]),i&&A!==L&&T(O,I,.71,.39,.28,[b,h,m][A],a+.29)}}else if(o==="airship"){if(s)T(0,.33,1.64,1.91,1.19,f);else{let A=i?10:4,L=(O,I=0)=>[[-.84-I,a,O],...Array.from({length:A+1},(H,U)=>{let z=U*Math.PI/A;return[-(.84+I)*Math.cos(z),a+.48+(.71+I)*Math.sin(z),O]}),[.84+I,a,O]];if(E(L(1.27),L(-.65),h),i){for(let O of[-.62,0,.62,1.22]){let I=L(O,.012),H=L(O+.042,.012);for(let U=0;U<=A+1;U++)w(I[U],H[U],H[U+1],I[U+1],f)}T(0,-.657,1.22,.04,.72,l),T(0,-.68,.037,.035,.72,f)}}T(0,-1.18,.32,.32,1.32,f,a,.32),T(0,-1.18,.34,.32,.12,b,a+1.32)}else{if(o==="anchorage"){S(0,-.52,1.72,1.95,a+.009,m);for(let A of[-.44,.44])if(T(A,-.31,.29,2.21,.105,f),i){T(A,.79,.49,.33,.13,d);for(let L of[-1.24,-.88,-.52])S(A,L,.19,.05,a+.114,u)}if(!s)for(let A of[-.58,0,.58])T(A,-1.45,.12,.12,.18,g)}else{let A=pp(t);for(let L=0;L<A;L++){let O=(L-(A-1)/2)*.56;if(T(O,0,.445,3.11,.04,i?l:f),i){for(let I=-3;I<=3;I++)S(O,I*.35,.042,.17,a+.05,u);for(let I of[-1.34,1.34])for(let H of[-.1,0,.1])S(O+H,I,.056,.21,a+.05,u)}}}if(T(-1.12,-.83,.27,.28,.67,f,a,.7),T(-1.12,-.83,.42,.41,.15,i?p:u,a+.67),i){T(-1.12,-.83,.46,.46,.06,h,a+.82);for(let A of[.05,.83])P(-1.1,A,.37,.64,.26,h)}}if(i){let A=0;for(let L of["repair","supply","control"])for(let O=0;O<Math.min(6,t[L]);O++,A++){let I=A%2?1.485:-1.485,H=1.32-Math.floor(A/2)*.33;L==="supply"?R(I,H,.124,.29,a,6):T(I,H,.245,.265,L==="repair"?.29:.56,L==="repair"?d:f,a,.83)}for(let L=0;L<Math.min(5,t.deck);L++){let O=n==="airport"?1.13:(L-2)*.44,I=n==="airport"?-1.16+L*.55:1.45;T(O,I,.056,.35,.04,u),T(O,I-.044,.335,.074,.03,f,a+.04),T(O,I+.127,.14,.043,.04,h,a+.04)}}let D=new Me;return D.setAttribute("position",new re(M,3)),D.setAttribute("color",new re(v,3)),i&&D.computeVertexNormals(),D}function eu(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function nu(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function xp(n,t={}){if(["port","airport","city"].includes(n))return Kl(n,t);let e=t?.plan??eu(n,t)??nu(n,t);if(e&&!n.startsWith("star")){let _=Ll(e);if(_)return t?.plan||_.deleteAttribute("paintRole"),_}let i=[],s=[],r=new Ot,o=new G,a=new an,l=2237750,c=5462119,h=9736596,f=9139044,u=16760692,d=1646122;function g(_,S,E,T){i.push(..._,...S,...E),r.set(T),T===u&&r.multiplyScalar(3.5);for(let R=0;R<3;R++)s.push(r.r,r.g,r.b)}function b(_,S,E,T,R){g(_,S,E,R),g(_,E,T,R)}function m(_,S){let E=_[0].length;for(let T=1;T<_.length;T++)for(let R=0;R<E;R++){let P=(R+1)%E;b(_[T-1][R],_[T-1][P],_[T][P],_[T][R],typeof S=="function"?S(R,T):S)}for(let T of[_[0],_.at(-1)])for(let R=2;R<E;R++)g(T[0],T[R-1],T[R],typeof S=="function"?S(0,0):S)}function p(_,S,E,T,R,P,D=c,A=1){m([0,1].map(L=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([O,I])=>[_+O*T*.5*(L?A:1),S+L*R,E+I*P*.5*(L?A:1)])),D)}function M(_,S,E,T=l,R=4){o.set(...S).sub(new G(..._)).normalize(),a.setFromUnitVectors(new G(0,1,0),o),m([_,S].map(P=>Array.from({length:R},(D,A)=>{let L=(A+.5)*Math.PI*2/R;return new G(Math.cos(L)*E,0,Math.sin(L)*E).applyQuaternion(a).add(new G(...P)).toArray()})),T)}function v(_,S,E,T,R,P,D){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([A,L])=>Array.from({length:10},(O,I)=>{let H=I*Math.PI/5;return[_+T*L*Math.cos(H),S+R*L*Math.sin(H),E+A*P]})),D)}function x(_,S,E,T){p(_,S,E,.18*T,.13*T,1.4*T,c),p(_,S+.06,E-.14*T,1.4*T,.055*T,.28*T,h),p(_,S+.09*T,E+.55*T,.64*T,.06*T,.14*T,c)}function y(_,S,E,T,R,P,D=0){P===1&&S>.24&&p(_,.23,E,.38,S-.23,.16,l),p(_,S,E,.45*P,.095*P,.18*P,l),p(_,S+.086*P,E,.44*P,.187*P,.19*P,c,.79),p(_,S+.27*P,E,.33*P,.016*P,.14*P,h);for(let A=0;A<R;A++){let L=(A-(R-1)/2)*.085*P;M([_+(D?0:L),S+.176*P,E+(D?L*.47:0)],[_+(D?D*.48*P:L),S+.31*P,E+(D?L*.47:.405*P*T)],.028*P,d)}}if(n==="skyship"){v(0,.62,0,.74,.73,1.4,_=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][_]);for(let _ of[-1,1])g([0,.62,.83],[0,.62+_*1.04,1.36],[0,.62,1.29],c),g([0,.62,.83],[_*1.06,.62,1.36],[0,.62,1.29],h),v(_*.65,.18,.45,.134,.114,.35,c),M([_*.65,.18,.77],[_*.65,.18,.86],.18,l,6);for(let _ of[-.43,.43])for(let S of[-1,1])M([S*.17,-.2,_],[S*.49,.17,_],.023,h);for(let _ of[-.36,.36])for(let S=0;S<10;S++){let E=T=>[.745*Math.cos(T*Math.PI/5),.62+.736*Math.sin(T*Math.PI/5),_];M(E(S),E(S+1),.013,c)}p(0,-.29,0,.43,.28,1.32,c,.78),p(0,-.18,0,.45,.04,1.22,u);for(let[_,S]of[[t.fore,-1],[t.aft,1]])_?.forEach((E,T)=>y(0,-.42,S*(.26+T*.17),S,E,.48))}else if(["wing","rotor"].includes(n)){let _=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;v(0,0,0,.195,.19,1.36,c),v(0,.16,-.48,.123,.096,.38,l);for(let E of[-1,1])b([0,0,-.58],[_*E,.095,-.2],[_*E,.1,.07],[0,0,.13],h),b([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(v(E*.45,-.44,-.14,.083,.105,.83,c),M([E*.45,-.4,0],[E*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&v(0,-.19,0,.21,.14,1.28,l);let S=t.engines||1;for(let E=0;E<S;E++){let T=(E-(S-1)/2)*_*1.54/Math.max(S,2),R=T===0?-1.12:-.41;M([T,0,R-.24],[T,0,R+.22],.146,c,7),M([T,0,R-.26],[T,0,R-.23],.136,d,7)}if(n==="rotor"){M([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])M([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,d)}t.stores?.forEach((E,T)=>{let R=t.stores.length===1?0:(T%2?1:-1)*(.43+.26*Math.floor(T/2));M([R,0,-.1],[R,-.31,-.1],.035),v(R,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?h:l)})}else if(["armor","column","battery"].includes(n)){let _=t.type??"infantry";for(let S=0;S<(t.rank??3);S++){let E=[0,-.78,.78][S],T=[-.65,.23,.23][S];if(["infantry","mountain","assault","sof","cavalry"].includes(_))for(let R=-1;R<=1;R++)p(E+R*.198,0,T,.115,.32,.12,l,.7),p(E+R*.198,.33,T,.098,.1,.097,h);else{let R=_==="heavy";p(E,0,T,R?.79:.58,R?.4:.286,.96,c,.83);for(let P of[-1,1])p(E+P*.27,0,T,.14,.16,1,d);if(["ssm","sam"].includes(_))for(let P=-1;P<=1;P++)M([E+P*.17,.34,T+.31],[E+P*.17,1,T-.53],.078,h);else if(_==="signal")M([E,.26,T],[E,1.38,T],.025);else if(_==="medic"){p(E,.27,T,.49,.25,.72,h);for(let P of[0,1])p(E,.53,T,P?.37:.1,.02,P?.1:.37,12203311)}else["motor","transport"].includes(_)?p(E,.28,T+.11,.53,.31,.63,f,.79):(_==="spg"&&p(E,.28,T+.1,.52,.21,.56,l,.8),y(E,_==="spg"?.47:R?.4:.28,T,-1,1,R?1.26:1))}}if(t.rank!==0){for(let S=0;S<t.rear;S++)M([-.5+.49*S,.14,1.18],[-.5+.49*S,.61,.62],.105,c);for(let S=0;S<t.aid;S++)p(1.23,.01,-.75+S*.54,.35,.34,.43,f,.46);for(let S=0;S<t.front;S++)p(-.6+S*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&M([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let _=Number(n.slice(4));for(let S=0;S<2;S++){let E=T=>{let R=T*Math.PI/_+S*Math.PI/_,P=(T%2?.76:1.66)*(1-S*.21);return[P*Math.sin(R),.65+S*.45+P*.31*Math.sin(R+S*3),-P*Math.cos(R)]};for(let T=0;T<2*_;T++)M(E(T),E(T+1),.052,S?u:h)}for(let S=0;S<_;S++)p(1.94*Math.sin(S*6.28/_),.75+.43*Math.sin(S),1.94*Math.cos(S*6.28/_),.11,.21,.11,h,.12)}else{let _=n==="carrier"||t.runway>0,S=_?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(E.map(([D,A,L])=>[[-A*S,L,D],[A*S,L,D],[A*S*.86,-.055,D],[-A*S*.86,-.055,D]]),D=>D===0?f:l),_?p(0,.26,0,1.63,.058,2.75,f):p(0,.23,0,S*1.46,.108,1.21,c);let T=_?.63:0,R=n==="armored"?4:2;for(let D=0;D<R;D++)p(T,.334+D*.125,-.24,.33-D*.037,.13,.21,c,.82),p(T,.447+D*.125,-.24,.39-D*.04,.023,.22,h);let P=.35+R*.125;M([T,.32,.53],[T,.91,.53],.016,l),M([T,P+.27,-.24],[T,.9,.53],.007,d),M([T-.21,.83,.53],[T+.21,.83,.53],.012,l);for(let D of[-1,1])M([D*S*.65,.25,-.49],[T,P+.05,-.24],.009,c);p(T,P,-.24,.32,.033,.14,u),M([T,P,-.24],[T,P+.375,-.24],.021);for(let D=0;D<(t.bridge||1);D++)p(T,P+.093+D*.078,-.24,.34-D*.04,.015,.018,d);for(let D=0;D<(n==="armored"?2:1);D++){let A=.078+D*.219;M([T,.31,A],[T,.731,A+.04],.086,c,8),M([T,.704,A+.04],[T,.77,A+.04],.093,d,8)}for(let[D,A]of[["fore",-1],["aft",1]])(t[D]??[]).forEach((L,O)=>y(0,.24+O*.105,A*(1.04-O*.245),A,L,1));t.mid?.forEach((D,A)=>y(-S*.61,.35,-.43+A*.31,-1,D,.51)),t.mid2?.forEach((D,A)=>y(S*.61,.35,-.26+A*.31,1,D,.51)),t.beam?.forEach((D,A)=>y((A%2?1:-1)*S,.23,-.51+Math.floor(A/2)*.32,0,D,.54,A%2?1:-1)),t.tail?.forEach((D,A)=>y((A-1)*.16,.26,1.23,1,D,.37));for(let D=0;D<t.catapult;D++)M([0,.29,1.08],[D?-.63:.63,.4,1.34],.048,h);for(let D=0;D<Math.min(t.deck,_?6:2);D++)x(D%2?-.29:.24,.41,_?-.97+Math.floor(D/2)*.74:1.19,.22);for(let D of[-1,1])for(let A=1;A<E.length;A++){let[L,O,I]=E[A-1],[H,U,z]=E[A];M([S*O*D,I,L],[S*U*D,z,H],.009,h),M([.9*S*O*D,.02,L],[.9*S*U*D,.02,H],.012,h)}for(let D of[-1,1])for(let A=-3;A<=3;A++)p(S*D,.145,A*.185,.017,.02,.021,A%3?d:u)}let w=new Me;return w.setAttribute("position",new re(i,3)),w.setAttribute("color",new re(s,3)),w.computeVertexNormals(),w}function _p(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.stealth?t.wing?"stealth-flying-wing":n==="rotor"?"stealth-rotor":"stealth-wing":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function yp(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(h,f,u,d){i.push(...h,...f,...u);for(let g=0;g<3;g++)s.push(d,d,d)}function o(h,f,u,d=.8,g=.6){let b=h.length,m=h.reduce(([x,y],[w,_])=>[x+w/b,y+_/b],[0,0]),p=h.map(([x,y])=>[x,f,y]),M=h.map(([x,y])=>[m[0]+(x-m[0])*d,f+u,m[1]+(y-m[1])*d]),v=[m[0],f+u+.022,m[1]];for(let x=0;x<b;x++){let y=(x+1)%b,w=g*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([m[0],f,m[1]],p[x],p[y],.07),r(p[x],p[y],M[x],w),r(M[x],p[y],M[y],w)),r(M[x],M[y],v,g*(t?1:x%2?.48:.68)),!t&&u>.12){let _=[M[x][0],M[x][1]-.022,M[x][2]],S=[M[y][0],M[y][1]-.022,M[y][2]];r(_,S,M[x],.98),r(M[x],S,M[y],.98)}}}let a=(h,f,u,d,g,b,m=.62)=>o([[h-u,f-d],[h+u,f-d],[h+u,f+d],[h-u,f+d]],g,b,.82,m),l=(h,f,u=!1)=>Array.from({length:h},(d,g)=>{let b=g*2*Math.PI/h,m=u&&g%2?f*.46:f;return[Math.sin(b)*m,-Math.cos(b)*m]});if(n==="ballistic"){let h=l(t?3:8,t?.33:.23);for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length],g=f%2?.58:.88;r([0,0,-1.8],[...u,-1.1],[...d,-1.1],1),r([...u,-1.1],[...d,-1.1],[...d,1.8],g),r([...u,-1.1],[...d,1.8],[...u,1.8],g),f>=2&&r([...h[0],1.8],[...h[f-1],1.8],[...u,1.8],.16)}for(let[f,u]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[f*.6,u*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let h=n==="subdeck",f=h?.36:.26,u=e?.89:.75,d=[[0,-1.4],[f*u,-1.28],[f,-.89],[f,.52],[0,1.4],[-f,.52],[-f,-.89],[-f*u,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let g of[-1,1])r([0,0,-1.17],[g*.55,.02,-.95],[0,0,-.85],.81);h&&a(0,0,.66,1.35,.13,.07,.75),(!h||!t)&&a(h?.43:0,0,e?.15:.125,e?.32:.26,h?.2:.13,.27,.98),t||a(h?.43:0,-.09,.023,.026,h?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let h of[-1,1]){let f=h*.54;if(t)r([f-.17,.26,-1.06],[f+.17,.26,-1.06],[f+.17,.26,1.06],.45),r([f-.17,.26,-1.06],[f+.17,.26,1.06],[f-.17,.26,1.06],.45);else for(let u of[-.55,.55])a(f,u,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="stealth-flying-wing"){if(o([[0,-1.31],[2.53,.88],[2.53,1.08],[2.18,.77],[1.9,.92],[1.45,.59],[1.09,.86],[.57,.52],[0,.81],[-.57,.52],[-1.09,.86],[-1.45,.59],[-1.9,.92],[-2.18,.77],[-2.53,1.08],[-2.53,.88]],.01,.13,1,.87),!t)for(let h of[-1,1])a(h*.46,-.05,.12,.49,.12,.069,.77)}else if(n==="stealth-wing"||n==="stealth-rotor"){let h=n==="stealth-rotor",f=h?.94:1.33;o([[0,h?-1.2:-1.44],[.28,-.22],[0,h?1.53:1.23],[-.28,-.22]],-.065,.205,1,.86);for(let u of[-1,1])o([[u*.13,h?-.44:-.94],[u*f,h?.05:.4],[u*f,h?.24:.64],[u*.13,h?.13:.56]],0,.075,1,.81),r([u*.12,.08,.53],[u*.42,.47,1.15],[u*.14,.08,1.08],.64),h?r([0,.46,-.2],[u*1.54,.46,-.1],[0,.46,0],.97):r([0,.07,.55],[u*.67,.12,1.17],[0,.07,1.22],.86);t||a(0,-.47,.119,.29,.128,.12,.93)}else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let h of[-1,1])a(h*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let h=n==="forward-rotor",f=h?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let u of[-1,1])o([[u*.12,-.29],[u*f,-.98],[u*f,-.64],[u*.12,.67]],0,.068,1,.86),r([0,.07,.79],[u*.62,.12,1.17],[0,.07,1.3],.68),h?r([0,.35,-.14],[u*1.58,.35,-.18],[u*1.58,.35,-.09],.98):r([0,.05,-.93],[u*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let h of[-1,1])a(h*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let h of[-.5,0,.5])a(h,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let h=0;h<6;h++)a(h%3-1,h<3?-.6:.6,.37,.41,.16,.48+h*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let h=-1;h<=1;h++)a(h,1,.24,1,.16,.32,.93)}else{let h=n==="carrier",f=h?.94:n==="armored"?.85:n==="recon"?.5:.7,u=h?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let g=0;g<9;g++){let b=-1.4+g*.31,m=d*(f+.08)*Math.min(1,(b+1.57)*1.9);r([m,0,b],[m*1.15,.003,b+.28],[m*.8,0,b+.23],.034),r([m,.007,b],[m*1.09,.007,b+.16],[m,.007,b+.198],.66+.46*Math.sin(g*7))}if(o([[-u,-1.4],[u,-1.4],[f,-.68],[f,1.09],[f*.66,1.4],[-f*.66,1.4],[-f,1.09],[-f,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=h?.63:0,g=h?.18:f*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([b,m])=>[d+b*g,m]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,m])=>[d+b*g*.47,m*.15]),.73,n==="recon"?.5:.32,.36,.81),h&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let b of[-.74,.86])a(0,b,.25,.19,.32,.115,.88)}else if(!t){if(h&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(h?.62:0,.12,h?.14:f*.56,.42,.31,.35,.78),a(h?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new Me;return c.setAttribute("position",new re(i,3)),c.setAttribute("color",new re(s,3)),c}function Mv(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new Pt(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new is(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function vp(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new zr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of Mv(o.d))if(a.closed&&o.fill==="currentColor")e.push(new ss(a));else for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],f=new Pt(c.y-h.y,h.x-c.x).normalize().multiplyScalar(.85);e.push(new ss([c.clone().add(f),h.clone().add(f),h.clone().sub(f),c.clone().sub(f)]))}let i=new Or(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new G),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function bv(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:h,itemSize:f})=>({data:h instanceof Float32Array?new Uint32Array(h.buffer,h.byteOffset,h.length):h,itemSize:f})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(h,f){for(let{data:u,itemSize:d}of o)for(let g=0;g<d;g++)if(u[h*d+g]!==u[f*d+g])return!1;return!0}for(let h=0,f=0;h<e;h++,f+=3){let u=Math.imul(a[f],73856093)^Math.imul(a[f+1],19349663)^Math.imul(a[f+2],83492791),d=r.get(u)??-1,g=d;for(;g>=0&&!c(h,i[g]);)g=l[g];g<0&&(g=i.length,l[g]=d,r.set(u,g),i.push(h)),s.push(g)}if(i.length===e)return n;for(let[h,f]of Object.entries(n.attributes)){let{array:u,itemSize:d}=f,g=new u.constructor(i.length*d);for(let b=0,m=0;b<i.length;b++)for(let p=0;p<d;p++)g[m++]=u[i[b]*d+p];n.setAttribute(h,new Xe(g,d,f.normalized))}return n.setIndex(s),n}var Sv={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},su=new G;function iu(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(su.setScalar(i)).setPosition(t)}function ru(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function $l(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),ru(i,t);return}}function Mp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),ru(n.instanceColor,t))}function Ql(n,t){let e=new Map,i=new fe,s=new fe,r=new Pn({transparent:!0,depthTest:!1,side:Oe});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new os({vertexColors:!0,flatShading:!0,side:Oe}),h=c.clone();h.transparent=!0,h.forceSinglePass=!0;let f={value:new G},u=Dh(f),d=Dh(f,!0),g=new Ot("#ff635c"),b=new Ot(16777215),m,p=.21,M=.26,v=new Pn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Oe});v.forceSinglePass=!0;let x=[],y=[],w=[],_,S,E;function T(A,L,O,I,H=6){let U=e.get(A);if(U&&e.delete(A),!U||U.instanceMatrix.count<L){let z=U?.geometry??bv(O());U&&(n.remove(U),U.dispose());let V=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,L))));(I===u||I===d)&&z.setAttribute("amaCover",new Zn(new Float32Array(V),1).setUsage(On)),U=new gi(z,I,V),U.instanceMatrix.setUsage(On),U.frustumCulled=!1,U.renderOrder=H,n.add(U)}return U.visible=!0,U.count=L,e.set(A,U),y.push(U),U}let R,P;function D(A,L=0,O=null){O!==R&&(R=O,P=O?new WeakMap:null),E=L;for(let H of y)H.visible=!1;y.length=0,x.length=A.length;let I=new Map;for(let[H,U]of A.entries()){let z=U.status==="sunk"&&U.beforeStatus!=="sunk",V=U.symbol?.shadow||["classified","shadow"].includes(U.observationLevel),X=V?null:U.form,Y=V?{shadow:!0}:U.symbol,B=U.lod??(U.far?"far":"near");if(X&&!X.layout?.plan){let It=nu(X.kind,X.layout)??(B==="near"?eu(X.kind,X.layout,1+2*(X.length-1)):null);It&&(X={...X,layout:{...X.layout,plan:It}})}let J=X?.layout?.plan,Q=B==="near"?X?.kind:_p(X?.kind,J),mt=B!=="near"&&gp(Q,X?.layout),ft;if(Q&&B!=="near")ft=B+":"+Number(z)+":"+(mt||Q);else{let It=B==="near"?J??X?.layout:null,zt=It??Y,lt=P?.get(zt);lt&&lt.shape===Q&&lt.fade===z&&lt.lod===B?ft=lt.key:(ft=JSON.stringify([Q??Y,z,B,It]),P&&zt&&typeof zt=="object"&&!V&&P.set(zt,{key:ft,shape:Q,fade:z,lod:B}))}let Rt=I.get(ft);Rt||(Rt={symbol:Y,count:0,fade:z,form:X,lod:B,shape:Q,facility:mt},I.set(ft,Rt)),Rt.count++;let Vt=x[H]??={tint:new Ot},yt=Vt.tint.set(U.color??(U.side==="ally"?6864383:U.side==="enemy"?16751461:U.side==="neutral"?16769876:12041679));V?yt.set(12041679):J&&B==="near"?yt.set(Td(U.side)):X&&B==="near"?yt.lerp(b,.72):J&&B==="medium"&&yt.lerp(b,.54),Vt.group=Rt,Vt.heading=U.heading,Vt.form=X}for(let[H,U]of I){let{form:z,lod:V,fade:X}=U,Y=z&&V==="near",B=Y&&z.layout?.plan?X?d:u:Y?X?h:c:z?X?l:a:X?o:r;U.mesh=T(H,U.count,()=>Y?xp(z.kind,z.layout):U.facility?Kl(z.kind,z.layout,V):z?yp(U.shape,V==="far"):vp(U.symbol),B),U.mesh.castShadow=U.mesh.receiveShadow=!!Y&&L===2}for(_=T("wrecks",A.length,()=>vp(Sv),r),_.count=0,S=L?T("shades",A.length,()=>new Rr(1,10).rotateX(-Math.PI/2),v,1):null,S&&(S.count=0);e.size>y.length+12;){let[H,U]=e.entries().next().value;e.delete(H),n.remove(U),U.geometry.dispose(),U.dispose()}}return D(t),{configure:D,lighting(A,L=0,O,I){m=I;let H=O?.night??+(A==="night");if(f.value.set(O?.dusk??+(A==="dusk"),H,L),v.opacity=.32*(1-.71*L)*(1-.48*H),O){let[U,z,V]=O.solar,X=.55-.34*z;p=-U*X,M=-V*X}},get models(){return y.reduce((A,L)=>A+(L.geometry.userData.fieldModel?L.count:0),0)},begin(A=1){w.length=0,d.opacity=h.opacity=l.opacity=o.opacity=A;for(let L of y)L.count=0},set(A,L,O,I=0,H=!1){if(!(O>0))return;if(H){let Q=_.count++;$l(_,Q,iu(i,L,0,O)),Mp(_,Q,g);return}let{group:U,heading:z,form:V,tint:X}=x[A],Y=U.mesh,B=Y.count++;if(iu(i,L,z,O),V){let{length:Q,ship:mt}=V;i.scale(su.set(mt?1:Q,mt?Math.sqrt(Q):Q,Q))}I&&i.multiply(s.makeRotationX(I)),$l(Y,B,i),Mp(Y,B,X);let J=Y.geometry.attributes.amaCover;if(J){let Q=m?.fronts?.length?bi(Vh(m,{x:L.x,y:L.z})).cover:f.value.z;J.getX(B)!==Math.fround(Q)&&(J.setX(B,Q),ru(J,B))}V?.kind.startsWith("star")&&U.lod==="near"&&w.push({mesh:Y,index:B,base:i.clone(),y:L.y}),S&&V&&U.lod!=="far"&&L.y>=0&&!["skyship","wing","rotor","ballistic"].includes(V.kind)&&!V.kind.startsWith("star")&&(E===1||L.y===0)&&(iu(i,L,z,O),i.scale(su.set(V.ship?.92:V.length,1,V.length*1.5)),i.elements[12]+=O*p,i.elements[13]+=.02,i.elements[14]+=O*M,$l(S,S.count++,i))},animate(A){for(let L of w)i.copy(L.base).multiply(s.makeRotationY(A*.36)),i.elements[13]=L.y+Math.sin(A*1.31)*.25,$l(L.mesh,L.index,i)},get moving(){return w.length>0},finish(){for(let A of y)A.visible=A.count>0},dispose(){for(let A of e.values())n.remove(A),A.geometry.dispose(),A.dispose();e.clear(),x.length=y.length=w.length=0,R=P=null,u.dispose(),d.dispose(),c.dispose(),h.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),v.dispose()}}}function tc(n,t){let e=new Br(1),i=new Pn({transparent:!0,opacity:.9,depthTest:!1}),s=new gi(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Je,o=new Ot;s.instanceMatrix.setUsage(On);let a=1,l=s.instanceMatrix.count;function c(f){!f||!s.count||(f.clearUpdateRanges(),f.addUpdateRange(0,f.itemSize*s.count),f.needsUpdate=!0)}function h(f,u,d,g,b,m=1){g<=0||s.count>=l||(r.position.set(f,u,d),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(b)))}return{begin(f=1,u=s.instanceMatrix.count){s.count=0,a=f,l=Math.min(s.instanceMatrix.count,u)},get count(){return s.count},get full(){return s.count>=l},damage(f,u,d,g,b,m=null){if(s.count>=l||!g&&!b)return;let p=(m??0)*Math.PI/180,M=Math.ceil(5*a),v=Math.ceil(9*a);if(g)for(let x=0;x<M;x++){let y=(d*.45+x/M)%1;h(f.x+(m==null?y*3:-Math.sin(p)*y*10)*u,f.y+(.7+y*(m==null?9:1.6))*u,f.z+(m==null?0:Math.cos(p)*y*10*u),u*(.6+1.35*y)*(1-y**8),x%2?2567219:3752010)}if(b)for(let x=0;x<v;x++){let y=(d*1.7+x/v)%1;h(f.x+Math.cos(x*17+y)*u*.75,f.y+(.6+y*2.9)*u,f.z+Math.sin(x*7)*u*.74,u*(1-y)*.7,y<.32?16772228:y<.62?16747798:15221012,2.3)}},launch(f,u,d,g){if(d<0||d>=.32||s.count>=l)return;let b=d/.32;!g&&b<.3&&h(f.x,f.y+u*.8,f.z,2.2*u*(1-b/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let M=b*(.5+p/(m*1.5));h(f.x+Math.cos(p*2.4)*u*M*2,f.y+u*M*4,f.z+Math.sin(p*2.4)*u*M*2,u*(1-b)*(g?.38:.52+b),g?10022399:9934488)}},puff:h,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var bp=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function ec(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var _n=n=>Math.min(1,Math.max(0,n));var wv=.9610000000000001;function Sp(n,t,e){return(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar")&&!t&&!e&&n.hits>0&&!n.underwater&&!n.ram&&!n.blast&&!n.large&&!n.pendingImpact&&n.cue!=="shatter"&&n.cue!=="equipment"}function wp(n,t,e,i,s,r,o,a){return function(c,h,f){let{i:u,b:d,shot:g}=c,b=g.kind==="lobbed",m=b||g.kind==="radar",p=a(g),M=p?1.55:m?2.55:2.06;if(h<0||h>=M)return;let v=f*(p?.41:m?.79:.635),x=h/(p?.68:m?1.07:1),y=1-Math.exp(-16*x),w=1-Math.exp(-9*x),_=_n((M-h)/(M*.78))**1.78,S=_n(1-x/.14),E=_n(1-x/(b?.42:m?.63:.52)),T=_n(1-h/(p?.59:1.08)),R=(.28+2*y+1.19*w+1.56*x)*(b?1.19:1),P=u*2.41+(b?.9:m?.42:0),D=(u%2?-1:1)*(.9*x+.51*x*x);if(x<.26&&n(1,d,null,v*(7.45+y*6.17),16757329,2.3*S*S+.91*_n(1-x/.26)),E>0&&(t.set(d.x,d.y+.39*v*R,d.z),n(2,t,null,v*(2.86+4.21*y),16735514,.93*E**1.94,1.3+u+.63*x)),x<.45&&(n(3,d,i,v*(.45+8.28*y+6.2*x),16762742,.54*_n(1-x/.45)**1.92,P),n(3,d,s,v*(.3+6.84*y+5.2*x),16771794,.5*_n(1-x/.345)**1.72,P+.31)),!o())return;let A=_n((x-.032)*6.2),L=_n((x-.155)*2.75),O=.46*T**1.57,I=(.12+.57*L)*_,H=Math.ceil((p?8:14)*Math.min(1,r.density+.3));for(let V=0;A>0&&V<H&&o();V++){let X=V%3===0,Y=X?O:I;if(!Y)continue;let B=P+V*2.399963,J=.5+.5*Math.sin(V*17.07+u*.49),Q=X?(2.73+J*3.52)*w+1.89*x:(1.05+2.1*J)*y+1.11*x,mt=X?.63*w+.68*x:R*(.45+.73*J)+.62*x,ft=B+(X?.09:-.23)*x;t.set(d.x+v*(D*(X?.2:1)+Math.cos(ft)*Q),d.y+v*mt,d.z+v*(Math.sin(ft)*Q+.35*x));let Rt=v*(X?.51+1.97*y+.68*x:.6+3.37*y+1.75*x)*(.83+.41*J);n(4,t,null,Rt,V%3===1?3357006:V%3===2?4739688:8025217,Y*A,P+V*4.2+x*.68)}if(x>.27){let V=_n((x-.27)*2.6)*_;for(let X=0;X<(p?2:4)&&o();X++){let Y=P+X*2.399963+.48*x,B=(1.45+1.61*x)*w;t.set(d.x+v*(D+Math.cos(Y)*B),d.y+v*R*(.89+.12*X),d.z+v*Math.sin(Y)*B),n(4,t,null,v*(2.54+1.61*x),X===3?10593724:3159371,V*(X===3?.39:.59),X*1.7+P+.45*x)}}if(!o())return;if(E>0){t.set(d.x+v*D,d.y+v*.49*R,d.z),n(2,t,null,v*(6+8.28*y),16731405,.325*E**1.25,.82+P);let V=p?4:m?7:6;for(let X=0;X<V&&o();X++){let Y=x-.017*X;if(Y<=0)break;let B=P+X*2.399963,J=X%3===1,Q=.5+.5*Math.cos(4.65*X+u),mt=1-Math.exp(-18*Y),ft=B+(.19*w+.38*x)*(X%2?-1:1),Rt=(X===0?.31:2.21+Q*1.45)*mt+1.29*x,Vt=(J?.94+Q*.31:X%3===2?.12:.39)*R+.35*mt,yt=(b?.42:m?.63:.52)*(J?1.07:.75+.29*Q),It=_n(1-Y/yt),zt=_n(Y/.044)*_n(E*6),lt=(.69+2.93*mt+.47*Y)*(.76+.51*Q)*(1-.39*(1-It));t.set(d.x+v*(Math.cos(ft)*Rt+D),d.y+v*Vt,d.z+v*(Math.sin(ft)*Rt+.28*x)),n(2,t,null,v*lt,X%2?16751125:16734481,(X%3===2?1.21:1.51)*zt*It**1.46,P+1.75*X+.82*Y)}}if(x<=0||x>=wv||!o())return;let U=x<.74?Math.ceil((p?21:m?65:54)*r.density):0;for(let V=0;V<U&&o();V++){let X=Math.floor(V/3),Y=V%3,B=u*73+V,J=.5+.5*Math.sin(34.11*B+1.72),Q=.5+.5*Math.sin(5.863*B+.3),mt=Y===2,ft=Y===0,Rt=ft?.006*(X%6):mt?.058+Q*.096:.013+Q*.042,Vt=x-Rt,yt=ft?.247+.153*Q:mt?.359+.227*J:.318+.151*J;if(Vt<=0||Vt>=yt)continue;let It=Vt/yt,zt=P+X*2.399963+.24*Math.sin(X*3.241)+(ft?0:.55*(Q-.5)),lt=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(X*4.198+.46)+(ft?0:.54*(J-.5)))),At=Math.sqrt(1-lt*lt),Ct=Math.cos(zt)*At,pt=Math.sin(zt)*At,Bt=(ft?9.44+J*6.09:mt?7.46+J*7.11:8.01+J*5.18)*(p?.9:1)*(.69*(1-Math.exp(-Vt*16.8))+.31*It),Xt=Bt*(1-(ft?.79:mt?.29:.49)*(1-.74*It)*(1-It**1.38)),ie=(ft?.46+.37*Q:mt?.19+.18*Q:.23+.19*Q)*(1-.63*It),oe=(ft?1.44:mt?.92:1.22)*_n(Vt/.022)*(1-It**2)*(1-.39*It),k=Y===1?16746019:X%4===0?16738119:X%4===2?16767847:16756276,gt=v*.4*w;t.set(d.x+Ct*Xt*v,d.y+lt*Xt*v+gt,d.z+pt*Xt*v),e.set(d.x+Ct*Bt*v,d.y+lt*Bt*v+gt,d.z+pt*Bt*v),n(5,t,e,v*ie,k,oe)}if(x<=.071)return;let z=p?8:m?23:19;for(let V=0;V<z&&o();V++){let X=x-(.071+V%6*.038);if(X<=0)continue;let Y=.5+.5*Math.sin(V*17.24+u*35.1+1.9),B=.38+Y*.32;if(X>=B)continue;let J=.5+.5*Math.cos(V*71.36+u*25.33),Q=(1.89+4.57*J)*(1-Math.exp(-X*9))+(2.89+4.22*J)*X,mt=P+V*2.39996+.28,ft=(.73+4.52*Y)*(1-Math.exp(-X*8))+(1.47+3.93*Y)*X-2.91*X*X;t.set(d.x+v*Math.cos(mt)*Q,d.y+v*ft,d.z+v*Math.sin(mt)*Q),n(10,t,null,v*(.23+.185*J),V%3?16761942:16749129,_n(X/.058)*(1-(X/B)**2)*(1.26+.25*Y))}}}var ic=[.28,.57,.8],sc=[.23],nc=[0,...ic,1],ou=[0,.063,-.038,.024,0],Tp=n=>n<.12?n*n/.24:n-.06;function Tv(n){let t=0;for(;t<3&&n>nc[t+1];)t++;let e=(n-nc[t])/(nc[t+1]-nc[t]),i=e<.5?Tp(e)/.88:1-Tp(1-e)/.88;return ou[t]+(ou[t+1]-ou[t])*i}function Av(n,t,e,i,s){let r=sc[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,h=t.z-n.z,f=Math.hypot(s,h),u=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,g=n.z+h*l;if(e.airLaunch||e.underwater){let b=(e.releaseSide||1)*f*.205*c;return{x:u+(s?(n.y-t.y)/s:1)*b,y:d+(s?(t.x-n.x)/s:0)*b,z:g}}return{x:u,y:d,z:g+(.265*f+Math.max(0,h)*.85)*c}}function Ap(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,h;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=Tv(i),l=.025*a;break;case"computer":if(h=Av(n,t,e,i,o),!e.underwater)return h;break}let f=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let u=Math.min(n.z,t.z,0)-Math.min(6,o*.035);f=u+(n.z-u)*Math.max(0,1-4*i)**2+(t.z-u)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(f=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(f+=Math.min(3,o*.012)*a)}return{x:h?.x??n.x+s*i-r*c,y:h?.y??n.y+r*i+s*c,z:f}}var Ev=n=>Math.max(0,Math.min(1,n)),Si=650*.7/1242;function Yi(n,t){if(t?.kind==="ray")return n<Si?0:1;let e=Ev((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function Ep(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,h=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(f,u=new G){if(f<=0)return u.copy(n);if(f>=1)return u.copy(t);if(o){let g=e.reentry?f*(2-f):f*f;return u.lerpVectors(n,t,g).setY(n.y+(t.y-n.y)*(e.reentry?f*f:f*(2-f)))}let d=Ap(i,s,r,f);if(u.set(d.x,d.z,d.y),!e.underwater){let g=(e.deflection||0)*4*f*(1-f);return e.kind==="lobbed"&&(u.y+=a*.059*g,u.z+=(t.x-n.x)*g*.023),e.kind==="radar"&&(u.z+=(t.x-n.x)*g*.042,u.x-=(t.z-n.z)*g*.042,u.y+=a*.018*g),u}if(f<l)u.y=n.y*(1-(f/l)**2);else if(f>c)u.y=t.y*((f-c)/(1-c))**2;else{let g=(f-l)/(c-l);u.y=h+(Math.min(0,n.y)-h)*Math.max(0,1-4*g)**2+(Math.min(0,t.y)-h)*Math.max(0,4*g-3)**2,r.id==="lobbed"&&(u.y=Math.min(0,u.y+Math.min(3,a*.012)*4*g*(1-g))),r.id==="inertial"&&(u.y=Math.min(0,n.y)*(1-g*g)+Math.min(0,t.y)*g*g-Math.min(3,.021*a)*4*g*(1-g))}return u}}}var Cv=[0,.006,.012,.021];function Cp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let h=c-(o.kind==="ray"?Si:.04);if(h<0||h>=.11||o.reentry||a.y<0||!s(a,0))continue;let f=Cv[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,f*(1-h/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function au(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}var Rv=`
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
   if(style.y==3.||style.y==12.){
     vec3 normal=normalize(d);
     vec3 right=normalize(cross(normal,abs(normal.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.)));
     a.xyz+=size*(position.x*right+position.y*cross(normal,right));
   }else if(style.y==11.){
     a.xyz+=d*(position.y*.5+.5);
     a.x+=position.x*size;
   }else if(style.y==0.||(style.y>=5.&&style.y<=8.)){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     float cap=style.y==0.?1.:style.y==8.?.12:style.y==6.?.23:0.;
     a.xy+=size*(cap*position.x*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
   // Spray respects ship silhouettes and shore geometry. The older additive
   // indicators (including underwater trails) remain visible through water.
   if(style.y<11.&&abs(gl_Position.z)<gl_Position.w)gl_Position.z=-gl_Position.w;
   if(style.y==12.)gl_Position.z-=.000003*gl_Position.w;
 }`,Pv=`
 uniform sampler2D waterSheet;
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
   if(mode==11.||mode==12.){
     float tile=floor(v.w+.5);
     vec2 offset=vec2(mod(tile,2.),floor(tile*.5));
     vec4 spray=texture2D(waterSheet,(uv0*.5+.5+offset)*.5);
     float a=clamp(spray.a*v.z,0.,1.);
     gl_FragColor=vec4(spray.rgb*a,a);return;
   }else if(mode==13.){
     float a=(1.-smoothstep(.26,1.,r))*v.z;
     gl_FragColor=vec4(vec3(.92,.98,1.)*a,a);return;
   }else if(mode==10.){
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
     amp=ripple*exp(-3.7*abs(p.y))*(1.-smoothstep(.57,1.,abs(p.x)));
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
 }`,N3=Math.PI*2,Pe=n=>Math.min(1,Math.max(0,n));var Iv={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205},rc=n=>n.hotRay===!0&&n.kind==="ray"&&!n.skipFlash&&!n.underwater,oc=n=>n.railgun===!0&&n.kind==="direct"&&!n.skipFlash&&!n.underwater,ac=n=>n.burst3===!0&&!n.skipFlash&&!n.large&&!n.ram&&!n.reentry&&(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar"||n.kind==="computer"),wo=.044,Lv=.615/(.615-2*wo);function Rp(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=Math.min(t.trails,s+Math.min(24,e*2)),o=new as;o.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);function a(k,gt){let nt=new Zn(new Float32Array(r*gt),gt);return nt.setUsage(On),o.setAttribute(k,nt),nt}let l=a("origin",3),c=a("delta",3),h=a("hue",3),f=a("style",4),u=new Yn(Yh(),bo*2,bo*2);u.magFilter=Ge,u.minFilter=xn,u.generateMipmaps=!0,u.needsUpdate=!0;let d=new qe({vertexShader:Rv,fragmentShader:Pv,uniforms:{waterSheet:{value:u},mirrorPass:{value:!1}},transparent:!0,side:Oe,depthTest:!0,depthWrite:!1,blending:Oa,blendSrc:Ba,blendDst:jr});d.addEventListener("dispose",()=>u.dispose()),d.forceSinglePass=!0;let g=new Be(o,d);g.onBeforeRender=(k,gt,nt)=>{d.uniforms.mirrorPass.value=!!nt.userData.reflection,d.uniformsNeedUpdate=!0},g.frustumCulled=!1,g.renderOrder=12,g.visible=!1,g.name="replay-attack-batch",n.add(g);let b=new Ot,m=new G(0,1,0),p=new G,M=new G,v=new G,x=new G,y=new G,w=new G(.23,.91,.34).normalize(),_=new Set,S=new Set,E=new Set,T=new Map,R=new Map,P=0,D=s,A=1,L=Hd(I,v,x,m,t,()=>P<D),O=wp(I,v,x,m,w,t,()=>P<D,ac);function I(k,gt,nt,vt,tt,Mt,ot=0){if(Mt*=i*A,P>=D||Mt<.004||vt<=0)return;l.setXYZ(P,gt.x,gt.y,gt.z),k===0||k===11||k>=5&&k<=8?c.setXYZ(P,nt.x-gt.x,nt.y-gt.y,nt.z-gt.z):(k===3||k===12)&&c.setXYZ(P,nt.x,nt.y,nt.z);let at=R.get(tt);at||(typeof tt=="number"&&R.size<96?(at=new Ot(tt),R.set(tt,at)):at=b.set(tt)),h.setXYZ(P,at.r,at.g,at.b),f.setXYZW(P,vt,k,Mt,ot),P++}let H=new G,U=new G;function z(){p.normalize(),M.crossVectors(p,m),M.lengthSq()<.001?M.set(1,0,0):M.normalize(),H.crossVectors(M,p).normalize()}let V=k=>k.kind==="inertial"&&k.large&&!k.underwater&&!k.reentry&&!k.ram&&!k.skipFlash,X=new Set;function Y(k,gt,nt){let vt=(gt-.04)/.54;if(vt<0||vt>=1)return;let{a:tt,i:Mt}=k,ot=1-Math.exp(-7*vt),at=(1-vt)**1.55,F=Math.min(32,Math.ceil(25*t.density),D-P);if(!(F<1)){I(1,tt,null,nt*(5+ot*3),16756824,1.35*at*at);for(let C=0;C<F&&P<D;C++){let K=C*2.39996+Mt*1.73,ht=.5+.5*Math.sin(7.7*C+Mt),q=nt*ot*(1.65+6.9*ht);v.set(tt.x+q*Math.cos(K),tt.y+nt*(.15+vt*(.84+2.1*(1-ht))+.52*ot*Math.sin(2*K+vt*5)),tt.z+q*Math.sin(K)),I(4,v,null,nt*(.82+ot*(1.9+1.55*(1-ht))+vt),C%3?15987175:12832475,.85*at,K+vt*.64)}vt<.43&&(I(3,tt,m,nt*(.64+ot*9.5),16775130,.55*(1-vt/.43),Mt),x.copy(tt),x.y+=nt*(2+ot*2),I(5,tt,x,nt*1.25,16759366,1.18*at))}}function B(k,gt,nt,vt){let{curve:tt,i:Mt,shot:ot}=k,at=(ot.pendingImpact?1-Pe((gt-.86)/.14):1-Pe((gt-.68)/.32))*(.92+.08*Math.sin(gt*103+Mt));if(I(1,y,null,nt*(1.25+at*1.65),16757852,vt?.34:1.27),vt||at<.01||P>=D)return;let F=Math.min(gt,.15)*at;if(tt.getPoint(gt-F*.8,U),p.subVectors(U,y),p.lengthSq()<1e-9)return;z(),I(5,y,U,nt*1.52,16734231,1.36*at),tt.getPoint(gt-F*.44,v),I(0,y,v,nt*1.03,16772508,1.65*at);let C=Math.min(D-P,Math.ceil(t.density*12));for(let K=0;K<C;K++){let ht=(K+.5)/C,q=(gt-F*ht)*97+Mt;tt.getPoint(gt-F*ht,x),x.addScaledVector(M,nt*.28*ht*Math.sin(q)).addScaledVector(H,nt*ht*.22*Math.cos(q*1.65)),I(2,x,null,nt*(.93-.59*ht)*(.91+.16*Math.cos(q)),ht<.29?16760631:16731665,at*(1-ht)*.94,q*.1+.14)}}let J=new WeakMap,Q=Math.min(t.trails*2,24576);function mt(k,gt,nt,vt,tt=0){let{curve:Mt,shot:ot,i:at}=k,C=(ot.kind==="radar"?.4:.46)*(vt?.55:1),K=D-P;if(K<2||gt<=0||tt>=1)return;let ht=Math.ceil((vt?11:30)*t.density),q=Math.min(K,ht),Z=C/q,_t=Math.floor(gt/Z),$;if(q===ht&&q>=5){let bt=J.get(k);if(!bt&&!tt){let W=1+Math.floor(1/Z);W<=Q&&(Q-=W,bt={curve:Mt,step:Z,i:at,data:new Float64Array(W*8)},J.set(k,bt))}bt&&bt.curve===Mt&&bt.step===Z&&bt.i===at&&($=bt.data)}let rt=Math.max(0,_t-q+1);for(let bt=_t;bt>=rt&&P<D;bt--){let W=bt*Z,st=(gt-W)/C+tt;if(st>=1)break;let it=W*98+at*1.73,xt=bt*8,Et,St,Ft,Zt;$&&$[xt+7]?(v.set($[xt],$[xt+1],$[xt+2]),Et=$[xt+3],St=$[xt+4],Ft=$[xt+5],Zt=$[xt+6]):(Mt.getPoint(W,v),Et=Math.cos(it*1.7),St=.6+.23*Math.sin(it*1.29),Ft=Math.sin(it),Zt=1+.15*Math.cos(it),$&&($[xt]=v.x,$[xt+1]=v.y,$[xt+2]=v.z,$[xt+3]=Et,$[xt+4]=St,$[xt+5]=Ft,$[xt+6]=Zt,$[xt+7]=1));let wt=st*nt*(vt?.54:1);v.x+=wt*.22*Et,v.y+=wt*St,v.z+=wt*.29*Ft;let Dt=(vt?.5:.84)+st*(vt?.69:1.24);I(4,v,null,nt*Dt*Zt,bt%4?15857663:14280432,(vt?.46:.69)*(1-st)**1.42*Pe((gt-W)/Z),it*.32+st*.39)}}function ft(k,gt,nt,vt,tt){let{curve:Mt,shot:ot}=k;if(!tt){let at=Math.min(gt,(ot.kind==="lobbed"?.178:.122)*(vt?.48:1)),F=Math.min(D-P,vt?3:Math.ceil(6*t.density));v.copy(y);for(let C=1;C<=F&&P<D;C++){let K=C/F;Mt.getPoint(gt-at*K,x),I(0,v,x,nt*(vt?.25:.44)*(1-.63*K),16055039,1.12*(1-.91*K)),v.copy(x)}return}Mt.getPoint(Math.max(0,gt-(vt?.024:.043)),v),I(0,y,v,nt*(vt?.39:.75),16774367,1.31),vt||I(5,y,v,nt*.75,16753226,.88),mt(k,gt,nt,vt)}function Rt(k,gt,nt,vt){if(P>=D||gt<=.048||gt>=.948+(vt?.63:.42))return;let{a:tt,b:Mt,i:ot,shot:at}=k;if(p.subVectors(Mt,tt),p.lengthSq()<1e-9||at.skipFlash||at.ram||at.underwater)return;p.normalize();let F=vt?at.hotRay?16767386:14272255:10087167,C=vt?at.hotRay?16774351:15986175:14285311,K=!!at.timing?.mass&&!at.featured,ht=vt?.63:.42;for(let q=6;q>=0&&P<D;q--){let Z=.048+q*.15,_t=(gt-Z)/ht;if(_t<0)continue;if(_t>=1)break;let $=Pe((_t-.105)/.895),rt=(1-$*$*(3-2*$))*Pe(_t/.055)*(K?.69:1),bt=nt*((vt?1.67:1.15)+(vt?5.14:4.46)*Math.sqrt(_t)),W=-2-(ot+q)%79;v.lerpVectors(tt,Mt,Z+.032*_t),I(3,v,p,bt,F,1.07*rt,W),!K&&t.density>.7&&_t<.78&&P<D&&(x.copy(v).addScaledVector(p,-nt*(.42+.68*_t)),I(3,x,p,bt*.82,C,.48*rt*Pe((.78-_t)/.24),W-.6))}}function Vt(k,gt,nt){let vt=Pe((gt-.04)/.22);if(vt>=1)return;let tt=1-Pe((gt-.085)/.175),Mt=1-Math.exp(-12*vt);y.copy(k.a),I(1,y,null,nt*5.8,3181311,tt*tt*1.54),U.copy(y).addScaledVector(p,nt*(1.2+Mt*7.4)),I(5,y,U,nt*.98,8973311,1.54*tt*tt),v.copy(y).addScaledVector(p,nt*(.55+vt*6)),I(3,v,p,nt*(.48+Mt*1.2+vt*.88),6545151,tt*.97,k.i);let ot=Math.min(8,Math.floor((D-P)/2));if(!(ot<3))for(let at of[-1,1]){v.copy(y);for(let F=1;F<=ot;F++){let C=F/ot,K=k.i*7+at*F*4.3+vt*19,ht=nt*Mt*Math.sin(Math.PI*C);x.copy(y).lerp(U,C),x.addScaledVector(H,at*ht*(1.12+.69*Math.cos(K))),x.addScaledVector(M,ht*(1.1*Math.sin(K*1.7)+at*.64)),I(8,v,x,nt*.39,3317247,tt*1.12),v.copy(x)}}}function yt(k,gt,nt,vt,tt){let Mt=gt-.065;if(Mt<0||Mt>=3*wo||k.shot.underwater&&k.a.y>0)return;let ot=Mt%wo/wo,at=1-Pe(ot*1.26)**2;!at||k.curve.getPoint(.025,p).sub(k.a).lengthSq()<1e-9||(p.normalize(),y.copy(k.a),tt||(y.y+=nt*.28),v.copy(y).addScaledVector(p,nt*(1.3+ot*1.28)),I(1,y,null,nt*(tt?1.4:2.3),vt,(tt?.47:1.27)*at),I(tt?6:5,y,v,nt*.54,tt?9031642:vt,at))}function It(k,gt,nt,vt,tt){let{a:Mt,curve:ot,i:at,shot:F}=k;if(F.reentry||F.kind==="ray"||F.underwater&&Mt.y>0||ot.getPoint(.04,p).sub(Mt).lengthSq()<1e-9)return;z();let C=Pe((gt-.04)/.27),K=1-C;if(tt){I(3,Mt,p,nt*(.3+C*3.4),6735572,K*.35,at);for(let $=0;$<12&&P<D;$++){let rt=$*2.4+at;v.copy(Mt).addScaledVector(p,nt*C*($*.32+.35)).addScaledVector(M,nt*.56*Math.sin(rt)),v.y+=nt*(.45*Math.cos(rt)+C*C),I(1,v,null,nt*(.26+$*.044),9031642,.27*K)}return}if(oc(F)){Vt(k,gt,nt);return}let ht=F.kind==="lobbed"||F.kind==="direct",q=(1-Pe((gt-.072)/(ht?.13:.18)))**2;if(!q)return;let Z=nt*(F.kind==="direct"?.84:ht?1:.61);y.copy(Mt),y.y+=nt*.54;let _t=1-Math.exp(-.45-16*C);if(I(1,y,null,Z*(ht?9.2:6),vt,q*(ht?2.32:1.35)),v.copy(y).addScaledVector(p,Z*(ht?9.6:5)*_t),I(5,y,v,1.65*Z,vt,1.65*q),ht){U.copy(y).addScaledVector(p,Z*(.8+C*9)),I(3,U,p,Z*(.28+_t*2.7+C*4.2),16766614,.76*q,at);for(let $ of[-1,1])x.copy(y).addScaledVector(M,$*Z*(2+_t*4)).addScaledVector(p,Z*.68),I(5,y,x,Z*1.24,16747310,q*1.24);for(let $=0;$<14&&P<D;$++){let rt=$*2.4+at;v.copy(y).addScaledVector(p,Z*_t*(3+6*(.5+.5*Math.sin($*49)))),v.addScaledVector(M,Z*_t*Math.cos(rt)*3).addScaledVector(H,Z*_t*Math.sin(rt)*2.6),x.copy(y).lerp(v,.18+.63*C),I(5,x,v,Z*($%4?.19:.52),$%3?vt:16767878,q)}}for(let $=0;$<6&&P<D;$++)v.copy(y).addScaledVector(p,Z*_t*(1.7+$*.84)),v.addScaledVector(M,($%2?-1:1)*Z*(.28+.19*$)),v.y+=Z*.58*Math.sin($*7.5),I(2,v,null,Z*(2.1-$*.17),vt,q*.91,at+$*.72+C)}function zt(k,gt,nt,vt){let tt=(gt-.04)/.6;if(tt>=1||vt||k.shot.kind==="ray"||k.shot.reentry||k.shot.underwater||oc(k.shot))return;let Mt=.57*Pe(tt*6.8)*(1-tt**2),ot=Math.ceil(7*t.density);k.curve.getPoint(.04,p).sub(k.a),z();for(let at=0;at<ot&&P<D;at++){let F=k.i+at*2.39996,C=Math.sqrt(tt)*(1+at/ot)*nt*2;v.copy(k.a).addScaledVector(p,C*(.35+.8*Math.sin(F*4))),v.addScaledVector(M,C*Math.cos(F)),v.x+=C*.38,v.y+=tt*nt*(1.2+3.6*at/ot),I(4,v,null,nt*(1.15+Math.sqrt(tt)*2.9),at%2?9474455:6448756,Mt,F+tt*.9)}}function lt(k,gt,nt){let vt=Jd(k.shot,k.b.y),tt=Math.min(D-P,Math.ceil(16*t.density));jd(vt,gt,k.i,tt,(Mt,ot,at,F,C,K,ht)=>{v.set(k.b.x+Mt*nt,k.b.y+ot*nt,k.b.z+at*nt),I(vt==="bubbles"?1:4,v,null,F*nt*1.24,C,vt==="bubbles"?K*.48:K,ht)})}let At=k=>(k=Pe(k),k*k*(3-2*k));function Ct(k,gt,nt,vt,tt){let{a:Mt,b:ot,shot:at}=k,F=rc(at),C=!!at.timing?.mass&&!at.featured,K=.085,ht=gt-Si;if(ht<0){if(tt||at.skipFlash||at.underwater||gt<=K)return;let st=Pe((gt-K)/(Si-K));if(p.subVectors(ot,Mt),p.lengthSq()<1e-9)return;z();let it=At(st/.47),xt=At((st-.66)/.34),Et=nt*(.5+5.5*it)*(1-.86*xt),St=At(st/.65)*(.94-.39*xt),Ft=F?16760680:13091071;if(I(1,Mt,null,nt*(.85+4.8*it-3.45*xt),vt,St),C)return;I(3,Mt,p,Et,Ft,St*.95,k.i),I(1,Mt,null,nt*(.75+1.52*it-.91*xt),Ft,St*1.12),st>.28&&I(3,Mt,m,Et*.81,vt,St*.55,k.i+.31);let Zt=Math.ceil(13*t.density);for(let wt=0;wt<Zt&&P<D;wt++){let Dt=wt*2.39996+k.i+.46*st,Jt=Pe((st-.24*(wt%5)/4)/.75);if(Jt<=0||Jt>=1)continue;let Nt=nt*(1-At(Jt))*(5.8+1.6*Math.cos(wt*3.7));v.copy(Mt).addScaledVector(M,Nt*Math.cos(Dt)).addScaledVector(H,Nt*Math.sin(Dt)),v.addScaledVector(p,Nt*.44*Math.sin(Dt*5.2)),x.copy(v).lerp(Mt,.12+.52*Jt),I(5,v,x,nt*(.21+.27*Jt),wt%4?vt:Ft,.91*Math.sin(Jt*Math.PI),wt+.3)}return}let q=Pe(ht/(.7-Si)),Z=1-At(q/.18),_t=At((q-.58)/.42),$=.79+.21*Z+.085*_t+.026*Math.sin(q*5*Math.PI)*Math.sin(q*Math.PI);if(F?I(7,Mt,ot,nt*(tt?1.6:3.12+.91*Z+.24*_t),16721417,(tt?.29:1.36)*$):I(0,Mt,ot,nt*(tt?.78:1.24+.62*Z+.16*_t),vt,(tt?.26:1.66)*$),tt||at.skipFlash||at.underwater||P>=D)return;let rt=F?16760930:13878783,bt=At(q/.14),W=at.hits>0||at.blast?_t:0;if(I(1,Mt,null,nt*(F?5.7+3.2*Z:3.5+2.9*Z),vt,.88+.8*Z),I(1,ot,null,nt*(3.2+1.2*bt+2.1*W),vt,.7+.38*bt+.46*W),F||I(0,Mt,ot,nt*(3.25+1.64*Z),vt,.32+.14*Z),!(C||P>=D)&&(I(1,Mt,null,nt*(F?3.05:2.1),rt,.97+.4*Z),I(1,ot,null,nt*(1.62+1.15*W),rt,.84+.5*W),Rt(k,q*1.74,nt,!0),!(P>=D||p.subVectors(ot,Mt).lengthSq()<1e-9))){if(z(),Z>0)for(let st=0;st<8&&P<D;st++){let it=st*2.4+k.i,xt=nt*(.6+3.2*(1-Z));v.copy(Mt).addScaledVector(p,nt*(1.7+4.2*(1-Z))),v.addScaledVector(M,xt*Math.cos(it)).addScaledVector(H,xt*Math.sin(it)),x.copy(Mt).lerp(v,.28+.55*(1-Z)),I(5,x,v,nt*.23,st%2?vt:rt,Z*.9,st)}if(!(!at.hits&&!at.blast))for(let st=0;st<6&&P<D;st++){let it=q*2.15+st/6,xt=it-Math.floor(it),Et=st*2.4+k.i+Math.floor(it)*1.7,St=nt*(.38+xt*(1.35+1.15*W));v.copy(ot).addScaledVector(p,-nt*xt*1.55),v.addScaledVector(M,St*Math.cos(Et)).addScaledVector(H,St*Math.sin(Et)),x.copy(ot).lerp(v,.33+.45*xt),I(5,x,v,nt*.24,rt,.86*bt*Math.sin(xt*Math.PI),Et)}}}let pt=[];function Tt(k,gt,nt,vt){let{a:tt,b:Mt,shot:ot}=k,at=rc(ot),F=Pe(gt/.328),C=At(gt/.108),K=(1-.57*C)*(1-F);A=vt,at?I(7,tt,Mt,nt*(3.36-2.22*C-.8*F),16721417,1.19*K):I(0,tt,Mt,nt*(1.4-.77*C-.39*F),11241727,1.4525*K),(!ot.timing?.mass||ot.featured)&&P<D&&gt<.145&&I(1,tt,null,nt*(at?5.7:3.5)*(1-.78*C),at?16732693:11241727,.86*(1-At(gt/.145)))}function Bt(k,gt,nt,vt){let{curve:tt,i:Mt,shot:ot}=k,at=tt.entry||0,F=vt?3:Math.ceil(t.density*19),C=Math.min(gt-at,.34);if(C<.001)return;I(1,y,null,nt*1.42,8440791,vt?.19:.46);for(let ht of[-1,1]){v.copy(y);for(let q=1;q<=F&&P<D;q++){let Z=q/F,_t=gt-C*Z;tt.getPoint(_t,x),p.subVectors(y,x),p.y=0,z();let $=Mt+ht*3+_t*126;x.addScaledVector(M,ht*nt*(.1+Z*.77+.09*Math.cos($))),x.y+=nt*Z*(.3+.18*Math.cos($*2)),I(6,v,x,nt*(.18+.39*Z),8635852,(vt?.18:.54)*(1-Z*.94),$),v.copy(x),!vt&&q%2&&(x.addScaledVector(M,nt*.43*Math.sin($)),x.y+=nt*Z*(.55+.4*Math.sin($)),I(1,x,null,nt*(.26+.17*Math.cos($)),9557471,.41*(1-Z)))}}let K=gt-at;if(!vt&&at>0&&K<.26){tt.getPoint(at,U);let ht=K/.26;I(3,U,m,nt*(.42+ht**.6*4.8),9687521,.66*(1-ht),Mt);let q=A;A*=.56,L(U,ht*.87,nt*.68,Mt,!1,.31),A=q}if(!vt&&(ot.kind==="radar"||ot.kind==="computer"))for(let ht of ot.kind==="radar"?ic:sc){let q=(gt-ht)/.16;ht<=at||q<0||q>=1||(tt.getPoint(ht,v),I(3,v,m,nt*(.48+q*1.42),9689821,.32*(1-q),Mt))}!vt&&ot.kind==="radar"&&I(3,y,m,nt*(.5+2*(gt*4%1)),8837861,.25*(1-gt*4%1),Mt)}function Lt(k,gt,nt,vt,tt){let{shot:Mt,curve:ot}=k,at=Mt.kind==="radar"||Mt.kind==="computer",F=D;for(let C=0;C<3&&P<F;C++){let K=.085+(gt-.085-C*wo)*Lv;if(K<=.085)break;if(K>=.7)continue;let ht=Yi(K,Mt),q=Mt.underwater&&ht>=(ot.entry||0)&&ht<=(ot.exit??1),Z=Mt.underwater,_t=Z?9887467:vt;if(ot.getPoint(ht,y),D=F,I(1,y,null,nt*(Z?.72:1.05),_t,tt?.29:Z?.68:1.33),D=F-(2-C),!tt&&P<D)if(Z)ot.getPoint(ht-Math.min(ht,q?.054:at?.035:.029),v),I(6,y,v,nt*(q?.22:.32),_t,.61);else{let $=D;D=Math.min($,P+Math.ceil(($-P)/(3-C))),ft(k,ht,nt,!0,at),D=$}}D=F}function Xt(k,gt,nt,vt,tt){if(gt<=0)return;let{shot:Mt,curve:ot,i:at}=k;if(ot.getPoint(gt,y),Mt.underwater&&gt>=(ot.entry||0)&&gt<=(ot.exit??1)){Bt(k,gt,nt,tt);return}if(Mt.underwater){ot.getPoint(Math.max(0,gt-.029),v),I(6,v,y,nt*.24,13361384,.78),I(1,y,null,nt*.96,12376558,tt?.26:.65);return}if(Mt.ram||Mt.skipFlash){I(1,y,null,nt*1.5,15002609,tt?.27:.88);return}if(V(Mt)){B(k,gt,nt,tt);return}if(Mt.large&&Mt.reentry){ot.getPoint(Math.max(0,gt-.008),p).sub(y).normalize();let q=Pe((gt-.25)*1.5);if(v.copy(y).addScaledVector(p,-nt*.96),I(1,v,null,nt*(1+3.4*q),16730140,q*(tt?.28:1.31)),tt)return;z();for(let Z of[-1,1])x.copy(v).addScaledVector(p,nt*3.42).addScaledVector(M,Z*nt*.67),I(5,v,x,nt*.42,16739121,q);return}if(Mt.kind==="inertial"){I(1,y,null,nt*2.82,16726093,tt?.42:1.52),tt||I(1,y,null,nt*1.1,16766412,1);return}let C=Mt.kind==="radar",K=Mt.kind==="computer",ht=C||K;if(I(1,y,null,nt*(ht?2.24:2.7),vt,tt?.27:1.48),!(tt||P>=D)){if(oc(Mt)){ot.getPoint(Math.max(0,gt-.057),v),I(5,y,v,nt*.68,11135999,1.38),Rt(k,gt,nt,!1);return}if(ft(k,gt,nt,!1,ht),!(!ht||P>=D)){if(C&&!Mt.pendingImpact&&gt>.36){let q=(gt-.36)/.64;I(3,k.b,m,nt*(1.26+6*(1-q)**2),16741719,.68*Math.sin(Math.PI*q),at)}for(let q of C?ic:sc){let Z=(gt-q)/.16;if(!(Z<-1e-8||Z>1)){ot.getPoint(q,U),ot.getPoint(q+.03,p).sub(U),z();for(let _t of[-1,1])v.copy(U).addScaledVector(M,_t*nt*(.55+Math.abs(Z))),x.copy(v).addScaledVector(M,_t*nt*1.6),I(0,v,x,nt*.42,vt,1.1*(1-Math.abs(Z)))}}}}}function ie(k,gt,nt,vt,tt,Mt,ot){let{b:at,i:F,shot:C}=k,K=1-gt,ht=rc(C)&&!vt,q=!ht&&Wd(C.kind,vt),Z=tt&&!C.blast&&(C.cue==="shatter"||C.cue==="equipment"),_t=vt?7199487:tt?q?5758207:16746011:13809311,$=!C.timing||C.timing.mass&&(C.large||!ot)?1-Pe((gt-.09)/.31):e>6?1-Pe((gt-.021)/.069):1-Pe((gt-.034)/.117);if(Mt){I(1,at,null,nt*(tt?2:1.3),_t,.33*K);return}if(vt){tt&&I(1,at,null,nt*(3+gt*4),9562879,$*1.44),I(3,at,m,nt*(.41+Math.sqrt(gt)*5.9),7782608,K*K*.75,F);return}if(Z){k.curve.getPoint(.96,p).sub(at),p.y=0,p.lengthSq()<1e-4&&p.set(0,0,1),p.normalize(),M.crossVectors(p,m).normalize();for(let st=0;st<15&&P<D;st++){let it=Pe(gt/(.24+.36*(st*31%17)/17)),xt=(3+5*(st%7)/7)*(.63*Xl(gt)+.37*it)*nt;v.copy(at).addScaledVector(p,-xt).addScaledVector(M,xt*.57*Math.cos(st*7)),v.y+=nt*(.3+(1.5+1.2*Math.sin(st*11))*Xl(gt)-.29*it*it),x.copy(at).lerp(v,.24+.66*it),I(5,x,v,nt*(st%3?.22:.44),q?8646399:st%3?16762480:14021887,(1-it)*1.3)}return}let rt=tt&&!vt&&C.kind==="inertial",bt=Xl(gt);if(rt&&C.large)for(let st=0;st<2&&P<D;st++){let it=gt-st*.075;if(it<0||it>.85)continue;let xt=nt*((1-Math.exp(-4.2*it))*22+it*4);I(3,at,m,xt,st?16764061:16743485,(1-it/.85)**2*(st?.61:1.08),F+st),I(3,at,m,xt*.936,16772044,(1-it/.85)**3*.42,F+st)}if(tt){let st=Pe(1-gt/.16);I(1,at,null,nt*(5+7*bt+gt*2),_t,$*(1.26+st*1.26))}if(C.blast||(I(3,at,m,nt*(tt?bt*8+gt*4:.42+Math.sqrt(gt)*7.2),_t,tt?.54*Pe(1-gt/.48)**2:.62*K*K,F),tt&&I(3,at,w,nt*(bt*5.6+gt*5.1),q?13565951:16766873,.48*Pe(1-gt/.36)**2,F+.38)),tt){let st=Math.min(Math.ceil((rt?94:q?83:65)*t.density),Math.floor((D-P)*.65)),it=nt*(rt?C.large?1.59:1.34:1);Xd(F,gt*1.058,q,vt,st,(xt,Et,St,Ft,Zt,wt,Dt,Jt,Nt)=>{v.set(at.x+xt*it,at.y+Et*it,at.z+St*it),x.set(at.x+Ft*it,at.y+Zt*it,at.z+wt*it),I(5,v,x,nt*Dt*(rt?1.25:1),Jt,Nt*(rt?1.22:1))})}if(tt&&!q&&!ht&&gt<.77){let st=nt*(ac(C)?.74:rt?1.28:1);for(let it=0;it<8&&P<D;it++){let xt=F*1.61+it*2.39996,Et=.5+.5*Math.sin(xt*4.9),St=(gt-it%4*.023)/(.4+.29*Et);if(St<=0||St>=1)continue;let Ft=1-Math.exp(-7*St),Zt=st*Ft,wt=(1.15+2.9*Et)*Zt;v.set(at.x+wt*Math.cos(xt),at.y+Zt*(.31+St*(3.2+4.6*Et)),at.z+wt*Math.sin(xt));let Dt=(1-St*St)*(1-.38*St);I(2,v,null,st*(1.38+2.59*Ft+.92*St)*(1.16-.48*Et),St>.56?14891788:it%3?16733971:16756285,Dt*(it%2?.67:.88),F+it+St*.63)}}let W=Math.ceil((tt?27:14)*t.density);for(let st=0;st<W&&P<D;st++){let it=F*1.84+st*2.39996,xt=.5+.5*Math.sin(st*93.1+F),Et=tt,St=.32+.43*xt;if(Et&&gt>=St)continue;let Ft=(tt?17.2:4.2)*(.41+.85*xt)*nt,Zt=(tt?8.1:3.4)*nt*(.47+.55*Math.cos(st*4.14+F)),wt=Math.min(gt,Et?.022+.034*xt:.018+.094*xt),Dt=(Et?1.12:6.3)*nt,Jt=(Nt,ae)=>{let Ee=Ft*(rt?.93*(1-Math.exp(-4.6*ae))+.49*ae:Et?ae*(1-.13*ae):ae*(1-.31*ae));Nt.set(at.x+Ee*Math.cos(it),at.y+Zt*ae-Dt*ae*ae,at.z+Ee*Math.sin(it))};Jt(v,gt),Jt(x,Math.max(0,gt-wt)),I(0,v,x,nt*(st%4?.37:.66),st%4?_t:q?14024703:16772564,Et?1.37*(1-(gt/St)**2):K*1.63)}}function oe(k,gt,nt,vt,tt,Mt=1/0,ot=0){P=0,pt.length=0,X.clear(),_.clear(),S.clear(),E.clear(),T.clear();let at=0,F=0,C=!1;for(let q of k)if(q.shot.timing?.mass){C=!0;break}if(C)for(let q of k){let Z=q.time??gt;q.weight=Z<.7?Z<.18?6:2:Z<.76?q.shot.hits||q.shot.blast?14:4:Z<.9?3:Z<1?1.5:.65,q.shot.featured&&(q.weight*=4),F+=q.weight}for(let q of k){if((q.time??gt)<.7){at++;continue}if(q.shot.pendingImpact)continue;let Z=q.shot.timing?q:q.b,_t=T.get(Z);(!_t||q.shot.hits>_t.shot.hits)&&T.set(Z,q)}let K=(s-k.length)/Math.max(1,F),ht=Math.max(1,Math.floor(s/Math.max(1,at+T.size)));for(let q of k){if(P>=s||!i)break;let{shot:Z,a:_t,b:$,time:rt=gt}=q;if(rt<.04||rt>=1&&(!Number.isFinite(Mt)||tt))continue;let bt=C?Math.max(1,1+Math.floor(K*q.weight)):ht,W=Pe((rt-.7)/.3),st=rt<.7?Yi(rt,Z):1,it=rt<.7?Z.underwater&&_t.y<=0:$.y<0||Z.underwater&&$.y===0,xt=q.overlap??1,Et=rt>=.7&&it?.41:1;A=Et*xt;let St=oc(Z),Ft=rt<.7&&ac(Z),Zt=it?3464447:rc(Z)?16732693:St?5885951:Z.large?16736807:Iv[Z.kind]??16749101,wt=Z.timing?.mass&&!Z.large&&!Z.featured,Dt=Z.timing?.mass?nt*(wt?1.24*(1-.28*ot)*(.7+.3*xt):1.49):nt*(Z.timing?e<=6?1.4:1.08:(Z.large?1.49:1.24)*(k.length<=6?1.3:1)),Jt=$,Nt=Z.hits>0||!!Z.blast,ae=P;D=Math.min(s,ae+bt);let Ee=Ft?E:St?S:V(Z)?X:_;if(!tt&&rt<.64&&!Z.skipFlash&&Z.kind!=="ray"&&(Z.timing||!Ee.has(_t))&&vt(_t,9*Dt)){Ee.add(_t);let et=D;Ft?(D=st===0?et:et-3,yt(q,rt,Dt,Zt,it)):V(Z)?(D=st===0?et:Math.min(et-1,ae+Math.floor(bt*.55)),Y(q,rt,Dt)):(D=ae+Math.floor(bt*.18),(!Z.timing||Z.timing.mass||Z.slot===0&&Z.kind==="lobbed")&&zt(q,rt,Dt,it),D=st===0?et:Math.min(et-1,ae+Math.floor(bt*.44)),It(q,rt,Dt*(Z.timing&&!Z.timing.mass?Z.slot>0?.56:.87:1),Zt,it)),D=et}if(rt<.7){Z.kind==="ray"?Ct(q,rt,Dt,Zt,tt):Ft?Lt(q,rt,Dt,Zt,tt):Xt(q,st,Dt,Zt,tt);continue}if(!tt&&!Z.skipFlash&&!Z.pendingImpact&&!Z.ram&&!Z.underwater&&Z.kind==="ray"&&rt<.794&&vt(Jt,12*Dt)){let et=(rt-.7)*1.058/.3;et<.328&&pt.push(q,et,Dt,A*(Z.timing&&e>6?Z.timing.mass?1-ot*.5:.48:1))}let wn=Z.timing?q:Jt;if(T.get(wn)!==q||!vt(Jt,(Z.large?25:12)*Dt))continue;T.delete(wn),Z.timing&&e>6&&(A*=Z.timing.mass?1-ot*.5:.48);let Dn=Z.timing?(rt-.7)*1.058/.3:W*1.058+(rt>=1?Mt:0);if(!tt&&!it&&!Z.skipFlash&&!Z.ram&&!Z.underwater&&(!Z.timing?.mass||Z.featured)&&Dn<.38&&bt>=48&&(Z.kind==="radar"||Z.kind==="computer")){let et=D;D=Math.min(et,P+Math.min(24,Math.floor(bt*.16))),mt(q,1,Dt,ac(Z),Dn/.38),D=et}if(!tt&&Math.abs($.y)<.01&&(!Nt||it)&&q.seaContact!==!1){A=xt*(1-ot*.38),L($,Dn,Dt*(Z.timing?.mass?1:.78),q.i,it&&Nt,1-ot*.7);continue}if(Sp(Z,it,tt))O(q,Dn,Dt);else{if(D=Math.min(s,ae+(C&&rt>=1?bt:Math.floor(bt*.24))),tt||lt(q,Dn,Dt*.8),Z.timing?.mass?A=Et*xt*(1-ot*.66*Pe((W-.065)/.32)):Z.timing&&e>6&&(A=1-.66*Pe((W-.065)/.32)),rt>=1)continue;D=Math.min(s,ae+bt),ie(q,W,Dt,it,Nt,tt,ot)}if(!tt&&!it&&!Z.skipFlash&&!Z.ram&&!Z.underwater&&(!Z.timing?.mass||Z.featured)&&Dn<.18&&bt>=64&&P<D&&St){let et=D;D=Math.min(et,P+Math.min(10,Math.floor(bt*.1))),Rt(q,1+Dn/.44,Dt,!1),D=et}}D=r;for(let q=0;q<pt.length&&P<D;q+=4)Tt(pt[q],pt[q+1],pt[q+2],pt[q+3]);if(pt.length=0,o.instanceCount=P,g.visible=P>0,P)for(let q of[l,c,h,f])q.clearUpdateRanges(),q.addUpdateRange(0,P*q.itemSize),q.needsUpdate=!0}return{paint:oe,get count(){return P}}}function Pp(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",h=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",f=Math.floor(a.x/i),u=Math.floor(a.z/i),d;for(let g=f-1;g<=f+1&&!d;g++)for(let b=u-1;b<=u+1&&!d;b++){let m=e.get(h+g+","+b);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(d=m)}d?r.sharedImpact=d:e.set(h+f+","+u,r)}}function Ip(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function Lp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function Dp(n,t,e,i=1/0){let s=t.filter(p=>p.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(p,M)=>{let v=new Pn({transparent:!0,depthTest:!1,depthWrite:!1,side:Oe,blending:Jr}),x=new gi(p,v,r);return x.count=0,x.instanceMatrix.setUsage(On),x.frustumCulled=!1,x.renderOrder=M,n.add(x),x},a=o(new kr(.94,1,64).rotateX(-Math.PI/2),10),l=o(new qs(1,20,12),9),c=o(new qs(1,12,8),11),h=new fe,f=new rn,u=[5696255,2528767,11270911].map(p=>new Ot(p)),d=[16764800,16751680,16772522].map(p=>new Ot(p)),g=(p,M,v,x,y)=>{p.setMatrixAt(M,h.makeScale(x,x,x).setPosition(v)),p.setColorAt(M,y)},b=s.some(p=>p.shot.timing?.mass),m=new Ot;return(p,M,v,x=!1)=>{let y=1-p;a.material.opacity=y**.55,l.material.opacity=.19*y,c.material.opacity=Math.max(0,1-p*2.7),b&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let w=0,_=p;if(!x&&(b||p>0&&p<1))for(let{shot:S,b:E}of s){let T=b&&S.timing?(v-S.timing.arrival)/1058:_;if(S.pendingImpact||!(T>0&&T<1))continue;let R=S.blast.radius*Math.sqrt(Math.min(1,T*1.35)),P=Math.max(e*.012,S.blast.radius*.26)*(1+T);if(M&&!M.intersectsSphere(f.set(E,Math.max(R,P))))continue;let D=S.underwater||S.blast.center.z<0?u:d;if(b){let A=1-T;g(a,w,E,R,m.copy(D[0]).multiplyScalar(A**.55)),g(l,w,E,R,m.copy(D[1]).multiplyScalar(.19*A));let L=Math.max(0,1-T*2.7);g(c,w,E,L?P:0,m.copy(D[2]).multiplyScalar(L))}else g(a,w,E,R,D[0]),g(l,w,E,R,D[1]),g(c,w,E,P,D[2]);if(++w===r)break}for(let S of[a,l,c])S.count=w,S.visible=w>0&&S.material.opacity>0,S.visible&&(S.instanceMatrix.needsUpdate=S.instanceColor.needsUpdate=!0)}}function Np({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,grid:h,strength:f=.7,profile:u=ai.standard}){let d=i.dataset?.directed==="1",g=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),b=new Set(o.filter(et=>et.symbol?.shadow||["shadow","classified"].includes(et.observationLevel)).map(et=>et.id)),m=new Map(o.map(et=>[et.id,new G(et.x,et.z,et.y)])),p=new Rn().setFromPoints([...m.values()]),M=({x:et,y:qt,z:jt})=>new G(et,jt,qt);for(let{blast:et}of a)if(et){let qt=M(et.center);p.expandByPoint(qt.clone().addScalar(et.radius)),p.expandByPoint(qt.clone().subScalar(et.radius))}let v=Math.max(6,p.getSize(new G).length()),x=new Xn;n.add(x);let y=[],w=[],_=[],S=[],E=new Map;function T(et,qt,jt){y.push(et.x,et.y,et.z,qt.x,qt.y,qt.z),w.push(jt.r,jt.g,jt.b,jt.r,jt.g,jt.b)}let R=o.some(et=>et.form&&!et.projectileState&&et.beforeLayout&&JSON.stringify(et.form.layout)!==JSON.stringify(et.beforeLayout)),P=R?o.map(et=>et.form&&!et.projectileState&&et.beforeLayout?{...et,form:{...et.form,layout:et.beforeLayout}}:et):o,D=0,A=!0,L=0,O=1/0,I=Ql(x,[]),H=tc(x,u.puffs),U=o.length>50,z=v*(U?.0085:.013),V=a.some(et=>et.timing?.mass),X=new Map,Y=Ip(),B=1,J=1,Q=0;o.forEach(et=>{let qt=m.get(et.id),jt=!et.symbol?.shadow&&!["shadow","classified"].includes(et.observationLevel),ee=et.surface??0;if(!d&&jt&&!et.projectileState&&qt.y!==ee){let ne=new G(qt.x,ee,qt.z);T(qt,ne,new Ot(8302525)),p.expandByPoint(ne)}let Kt={p:qt.clone(),origin:qt,u:et,known:jt,visible:!1,index:_.length,priority:0};_.push(Kt),X.set(et.id,Kt)});function mt(et){if(!h?.length||!h[0]?.length)return!0;let qt=(ne,be,Ie)=>{let le=Ie(0)<=Ie(be)?1:-1,Le=0,Ye=be;for(;Ye-Le>1;){let Re=Le+Ye>>1;le*Ie(Re)<le*ne?Le=Re:Ye=Re}return Math.abs(Ie(Le)-ne)<Math.abs(Ie(Ye)-ne)?Le:Ye},jt=qt(et.z,h.length-1,ne=>h[ne][0].y),ee=qt(et.x,h[jt].length-1,ne=>h[jt][ne].x),Kt=h[jt][ee];return Kt.z<=0&&Kt.kind!=="land"}let ft=new Map,Rt=new Map,Vt=a.map((et,qt)=>{let jt=m.get(et.actorId),ee=et.blast?M(et.blast.center):m.get(et.targetId);if(et.blast&&!et.reentry){let Re=new Ot(16763761),$t=v*.018;for(let ce of[new G($t,0,0),new G(0,$t,0),new G(0,0,$t)])T(ee.clone().sub(ce),ee.clone().add(ce),Re)}if(b.has(et.actorId)&&(et={...et,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),et.kind==="computer"&&X.get(et.actorId)?.u.branch==="air"){let Re=-(Rt.get(et.actorId)??-1);Rt.set(et.actorId,Re),et={...et,airLaunch:!0,releaseSide:Re}}b.has(et.targetId)&&!et.blast&&(et={...et,pendingImpact:!0});let Kt=X.get(et.targetId)?.u,be=Kt?.branch==="navy"&&!Kt.projectileState&&Kt.navalKind!=="land"&&Kt.navalKind!=="air"&&Math.abs(ee.y)<.01;if(!et.hits&&!et.blast&&!et.ram&&!et.pendingImpact&&be){let Re=Number.isFinite(et.spread)?et:ee;if(!ft.has(Re)){let $t=new G(jt.z-ee.z,0,ee.x-jt.x);$t.lengthSq()||($t.x=1),ft.set(Re,ee.clone().addScaledVector($t.normalize(),v*(Number.isFinite(et.spread)?.095*et.spread:.079)))}ee=ft.get(Re),be=mt(ee)}else if(be&&et.underwater&&et.hits&&!et.blast&&!et.pendingImpact){let Re=(Kt.heading||0)*Math.PI/180,$t=new G(jt.x-ee.x,0,jt.z-ee.z).normalize(),ce=$t.x*Math.cos(Re)+$t.z*Math.sin(Re),we=Math.min(z*2.65,z*.67/Math.max(.01,Math.abs(ce)),ee.distanceTo(jt)*.36);ee=ee.clone().addScaledVector($t,we)}let Ie=Ep(jt,ee,et),le=new Rn,Le=new G;for(let Re=0;Re<=u.segments;Re++)Ie.getPoint(Re/u.segments,Le),le.expandByPoint(Le),S.push(Le.x,Le.y,Le.z);p.union(le);let Ye={curve:Ie,shot:et,a:jt,b:ee,i:qt,seaContact:be,box:le.expandByScalar(v*.1)};return et.large&&(et.pendingImpact||et.reentry)&&E.set(et.reentry?et.actorId:et.targetId,Ye),Ye});for(let et of _)et.known&&et.u.projectileState&&(et.leg=E.get(et.u.id));V&&Pp(Vt,z);let yt=new Map;for(let{shot:et}of Vt)et.timing&&et.hits>0&&!et.pendingImpact&&yt.set(et.targetId,Math.max(yt.get(et.targetId)??0,et.timing.arrival));for(let{shot:et}of Vt)!et.timing&&et.hits>0&&yt.has(et.targetId)&&yt.set(et.targetId,Math.max(yt.get(et.targetId),1242));let It=new Map;if(V){for(let et of o)Number.isFinite(et.replayHitMs)&&yt.set(et.id,et.replayHitMs);for(let{shot:et}of Vt)if(et.timing?.mass&&!et.skipFlash){let{start:qt,arrival:jt}=et.timing,ee=et.kind==="ray"?qt+(Si-.085)*(jt-qt)/.615:qt;It.set(et.actorId,Math.max(It.get(et.actorId)??0,ee))}for(let et of o)["sunk","destroyed","rebuilding"].includes(et.status)&&It.has(et.id)&&yt.set(et.id,Math.max(yt.get(et.id)??1242,It.get(et.id)))}let zt=Dp(x,Vt,v,u.waves);function lt(et,qt){let jt=new Me;return jt.setAttribute("position",new re(et,3)),jt.setAttribute("color",new re(qt,3)),jt}let At=new Li(lt(y,w),new xi({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));At.renderOrder=5,x.add(At);let Ct=Math.min(1,Math.max(0,f))/.7,pt=Rp(x,u,Vt.length,Ct),Tt=p.getCenter(new G),Bt=p.getBoundingSphere(new rn).radius,Lt=Vt.length===1&&E.size===1?_.find(et=>et.leg):null,Xt=new G,ie=new G,oe=!1;function k(){oe=!1}e.addEventListener?.("start",k);function gt(){if(!Lt||!oe||d||g?.matches)return;let{curve:et,shot:qt}=Lt.leg,jt=Yi(L,qt);et.getPoint(jt,ie);let ee=qt.reentry?1-jt*jt:jt*(2-jt),Kt=ee*ee*(3-2*ee);ie.y+=v*(qt.reentry?-.082*Math.sin(Math.PI*jt):.105*(1-ee));let ne=v*((qt.reentry?1.26:.91)*(1-Kt)+.51*Kt);e.target.copy(ie),t.position.copy(ie).addScaledVector(Xt,ne/Math.min(1,t.aspect)),t.lookAt(ie)}function nt(){vt=null,At.material.opacity=.34;let et=new G(.5,.65,1).normalize();if(o.length===2){let le=_[1].origin.clone().sub(_[0].origin);le.y=0,le.lengthSq()>.01&&(le.normalize(),et.set(-le.z,0,le.x),et.z<0&&et.negate(),et.addScaledVector(le,-.32),et.y=.61,et.normalize())}let qt=new G().crossVectors(t.up,et).normalize(),jt=new G().crossVectors(et,qt),ee=Math.tan(t.fov*Math.PI/360),Kt=new G,ne=Math.max(1.2,v*(o.length===2?.151:.105)),be=Math.max(6,Bt*1.26);function Ie(le,Le,Ye){Kt.set(le,Le,Ye).sub(Tt),be=Math.max(be,Kt.dot(et)+Math.max((Math.abs(Kt.dot(qt))+ne)/(.89*ee*t.aspect),(Math.abs(Kt.dot(jt))+ne)/(.85*ee)))}for(let le=0;le<y.length;le+=3)Ie(y[le],y[le+1],y[le+2]);for(let le=0;le<S.length;le+=3)Ie(S[le],S[le+1],S[le+2]);for(let{origin:le}of _)Ie(le.x,le.y,le.z);if(a.some(le=>le.blast)&&(be=Math.max(be,1.12*Bt/Math.sin(Math.atan(ee*Math.min(1,t.aspect))))),B=be,e.target.copy(Tt),t.position.copy(Tt).addScaledVector(et,be),e.minDistance=.8,e.maxDistance=Math.max(be*5,200),t.far=Math.max(1e4,be*12),t.updateProjectionMatrix(),Lt){oe=!0;let{a:le,b:Le}=Lt.leg;Xt.set(le.z-Le.z,0,Le.x-le.x),Xt.z<0&&Xt.negate(),Xt.lengthSq()||(Xt.z=1),Xt.normalize(),Xt.y=.88,Xt.normalize(),gt()}e.update(),r()}let vt=null;function tt(et){let qt=_.find(Le=>Le.u.id===et);if(!qt?.known||!qt.u.form?.layout?.plan)return;let{p:jt,u:ee}=qt;k(),vt=et,At.material.opacity=.06;let Kt=z*Math.max(1,ee.form.length),ne=2.1-(ee.heading||0)*Math.PI/180,be=new G(Math.sin(ne),.68,Math.cos(ne)).normalize(),Ie=qt.leg?qt.leg.shot.reentry?66:23:ee.branch==="army"?4.9:3.65,le=Math.max(1.2,Kt*Ie/Math.min(1,t.aspect*.73));e.target.copy(jt),ee.branch!=="air"&&(e.target.y+=z*.34),t.position.copy(e.target).addScaledVector(be,le),e.update(),r()}nt();let Mt=new G,ot=new G,at=0,F=new fe,C=new fe,K=new rn,ht=new vn,q=new G,Z=[],_t,$,rt=[],bt={point:new G,tile(et){return q.copy(et).applyMatrix4(C),Math.floor((1+q.x)*_t/112)+4096*Math.floor((1-q.y)*$/112)}},W;function st(et,qt){return ht.intersectsSphere(K.set(et,qt))}let it=[];if(V&&R)for(let[et,qt]of o.entries()){if(!qt.beforeLayout||!qt.form||JSON.stringify(qt.form.layout)===JSON.stringify(qt.beforeLayout))continue;let jt=qt.branch==="air"?It.get(qt.id)??568:yt.get(qt.id)??1242;it.push({i:et,at:jt})}let xt=it.length?P.slice():null,Et=o.map((et,qt)=>({i:qt,extent:0,source:null,lod:"far",next:"far"})),St=[],Ft=new Array(o.length),Zt=U?Math.min(u.detail,s?.software?7:u.name==="high"?48:26):u.detail,wt=U?Math.min(u.medium,s?.software?42:u.medium):u.medium;function Dt(){let et=xt??(D===2?o:P);St.length=0;let qt=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,jt=!1;for(let ne=0;ne<et.length;ne++){let be=et[ne],Ie=!V&&D===1&&be.branch==="air"?o[ne]:be,le=Et[ne];if(le.next="far",le.source!==Ie&&(le.source=Ie,jt=!0,Ft[ne]={...Ie,lod:"far"}),!Ie.form||Ie.symbol?.shadow)continue;let Le=_[ne].p,Ye=z*Math.max(1,Ie.form.length??1);st(Le,Ye*3)&&(q.copy(Le).applyMatrix4(t.matrixWorldInverse),le.extent=2.8*Ye*qt/Math.max(.1,-q.z),le.extent>=u.midPx&&St.push(le))}St.sort((ne,be)=>be.extent-ne.extent);let ee=0,Kt=0;for(let ne of St){let be=ne.source.form.kind==="city";if(ee<Zt&&ne.extent>=u.nearPx*(U?1.92:1)&&(!be||u.shadow===2)?(ne.next="near",ee++):Kt<wt&&(!be||u.shadow>0)&&(ne.next="medium",Kt++),ee>=Zt&&Kt>=wt)break}A=!1;for(let ne of Et)ne.next!==ne.lod&&(ne.lod=ne.next,jt=!0),Ft[ne.i].lod=ne.lod,_[ne.i].far=ne.lod==="far";jt&&I.configure(Ft,u.shadow,o)}function Jt(et,qt=!0,jt=1/0){L=et,O=jt,Q=bp(et,jt),J=t.position.distanceTo(e.target)/B;for(let $t of _)$t.priority=$t.u.id===vt?100:0;for(let $t of _)if($t.leg){let{curve:ce,shot:we}=$t.leg,Ze=we.timing?ec(Q,we):et,ve=Yi(Ze,we);$t.legTime=Ze,$t.hidden=we.reentry?Ze>=.7:ve<=0,ce.getPoint(ve,Mt),vt===$t.u.id&&(ot.subVectors(Mt,$t.p),t.position.add(ot),e.target.add(ot)),$t.p.copy(Mt),ce.getPoint(Math.min(1,ve+.002),ot).sub(ce.getPoint(Math.max(0,ve-.002),Mt)),$t.pitch=Math.atan2(ot.y,Math.hypot(ot.x,ot.z))}gt(),t.updateMatrixWorld();let ee=F;C.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ee.equals(C)||(A=!0,ee.copy(C)),ht.setFromProjectionMatrix(C);let Kt=!!g?.matches&&i.dataset?.allowFx!=="1",ne=Math.max(0,(et-.7)/.3);zt(Kt||!Ct?0:ne,ht,Q,Kt||!Ct);let be=Math.min(1,ne/.91),Ie=et>=.7?2:et>=.32?1:0;if(V)for(let{i:$t,at:ce}of it){let we=Q>=ce?o[$t]:P[$t];xt[$t]!==we&&(xt[$t]=we,A=!0)}else R&&D!==Ie&&(D=Ie,A=!0);A&&Dt(),I.begin(V?1:1-be*be*(3-2*be)),H.begin(u.density);let le=0;for(let[$t,ce]of _.entries()){let{p:we,origin:Ze,u:ve,known:kn}=ce;if(ce.hidden){ce.visible=!1;continue}ce.leg||we.copy(Ze);let zn=yt.get(ve.id),N=zn===void 0?et<.7:Q<zn,j=zn===void 0?be:Math.min(1,Math.max(0,(Q-zn)/963)),dt=j*j*(3-2*j),ct=kn?N?ve.beforeStatus:ve.status:void 0,ut=kn&&(N?ve.beforeFire:ve.fire),kt=z*(d?ve.branch==="air"?.64:ve.branch==="army"?.74:1:1),Yt=0,Ut=!1,Gt=ct==="sunk"&&ve.navalKind==="air";if(ce.leg)Yt=ce.pitch,kt*=1.46;else if(ct==="destroyed"&&ve.projectileState){ce.visible=!1;continue}else if(ct==="destroyed"&&ve.branch!=="air"||ct==="rebuilding")kt*=1-dt,Ut=j>=1,Ut&&(kt=z);else if(ct==="sunk"&&ve.navalKind==="land")Ut=!0;else if(ct==="sunk"&&!Gt)Ut=j>=1||ve.beforeStatus==="sunk",Ut||(we.y-=dt*z*5,kt*=1-dt*.35,Yt=-.9*dt);else if(Gt||ct==="destroyed"&&ve.branch==="air"){let he=ve.surface??0,ge=(Wt,me)=>{Wt.copy(Ze),Wt.y+=(he-Ze.y)*me*me};if(ge(we,j),Yt=-1.25*j,st(we,z*12))for(let Wt=1;Wt<=10;Wt++){let me=j-Wt*.054;if(me<0)break;ge(Mt,me),H.puff(Mt.x,Mt.y,Mt.z,z*(.34+Wt*.055)*(1-(V?j:ne)),Wt%2?3422528:5329753)}j>=1&&(Ut=!0,Yt=0)}else if(we.y>=0&&st(we,z*12)){let he=Number.isFinite(Q)?Q*.001:et*6,ge=ce.far?Math.floor(he*u.farHz)/u.farHz:he;H.damage(we,z*(U?.44:1),ge,ct==="heavy",ut,ve.branch==="air"?ve.heading??0:null)}if(d&&Ut){ce.visible=!1;continue}if(ce.visible=st(we,z*3*Math.max(1,ve.form?.length??1)),!ce.visible||((!Ut||le++<u.wrecks)&&I.set($t,we,kt,Yt,Ut),d))continue;let te=Gt||ve.branch==="air"?"\u589C\u843D":ct==="sunk"&&ve.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";ce.caption=!ce.leg||ce.legTime>=.7||ce.legTime<.085||vt===ve.id,ce.text=kn?ve.name+"  \xB7  "+(Ut?te:we.y===Ze.y?ve.level:(we.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(we.y).toFixed(1)):ve.name}I.finish(),I.animate(Number.isFinite(Q)?Q*.001:et*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(I.models)&&(s.domElement.dataset.fieldModels=I.models),Z.length=0;function Le($t,ce){let we=X.get($t);we?.known&&ce>we.priority&&(we.priority=ce)}let Ye=V&&vt===null&&J>.56,Re=Ye?Math.min(1,(J-.56)/.34):0;for(let $t of Vt){if(!ht.intersectsBox($t.box))continue;let ce=$t.time=$t.shot.timing?ec(Q,$t.shot):L;ce<.04||ce>=1&&(Kt||!Number.isFinite(jt))||ce>=.7&&($t.shot.pendingImpact||!st($t.b,v*($t.shot.large?.68:.18)))||ce>1.57||(ce<.7&&($t.progress=Yi(ce,$t.shot)),!(ce<.7&&$t.shot.kind!=="ray"&&!st($t.curve.getPoint($t.progress,Mt),v*.23)&&(ce>=.47||!st($t.a,v*.13)))&&(ce<.7&&!$t.shot.skipFlash&&Le($t.shot.actorId,ce<.3?5:2),!$t.shot.pendingImpact&&ce>=.38&&ce<.88&&Le($t.shot.targetId,ce<.7?3:$t.shot.hits?8:4),!(!$t.shot.featured&&Ye&&ce>=.7&&$t.sharedImpact&&st($t.sharedImpact.b,0))&&Z.push($t)))}if(V&&(_t=i.clientWidth,$=i.clientHeight,Y(Z,bt,Re)),pt.paint(Z,et,z*(U?.43:1),st,Kt,jt,Re),at=Cp(et,Z,Ct,Kt,st),l){let $t=0;if(!Kt&&Ct)for(let{a:ce,b:we,shot:Ze,time:ve}of Z){let kn=ve<.7,zn=kn?Ze.kind==="ray"?Math.max(0,1-Math.abs(ve-Si)*12):Math.max(0,1-Math.max(0,ve-.08)/.14):Math.max(0,1-(ve-.7)/(Ze.timing?.045:.13));if(!zn||kn&&Ze.reentry)continue;let N=kn?ce:we;if(Ze.underwater||Math.abs(N.y)>.02||!st(N,z*10)||(kn?Ze.skipFlash:!Ze.hits&&!Ze.blast||Ze.pendingImpact))continue;let j=!1;for(let dt=0;dt<$t;dt++)if(l[dt].x===N.x&&l[dt].y===N.z){l[dt].w=Math.max(l[dt].w,zn*Ct),j=!0;break}if(!j&&(l[$t++].set(N.x,N.z,z*(kn?9:13),zn*Ct),$t>=l.length))break}for(;$t<l.length;$t++)l[$t].w=0}H.finish(),qt&&r()}function Nt(){let et=i.clientWidth,qt=i.clientHeight;W??=Ul(i,!0);let jt=Lp(_.length,u.labels,et,qt,J);W.start(et,qt,c,{x:e.target.x,y:e.target.z},jt),rt.length=0;for(let Kt of _)!Kt.visible||!Kt.caption||(Mt.copy(Kt.p).project(t),!(Math.abs(Mt.x)>1||Math.abs(Mt.y)>1||Math.abs(Mt.z)>1)&&(Kt.px=(1+Mt.x)*et/2,Kt.py=(1-Mt.y)*qt/2,Kt.rank=Kt.priority*2+1-Mt.z,rt.push(Kt)));(_.length>18||vt!==null)&&rt.sort((Kt,ne)=>ne.rank-Kt.rank||Kt.index-ne.index);let ee=_.length<=8?Math.min(71,qt*.125):24;for(let Kt of rt){let ne=_.length>18&&J>.68&&Kt.priority<8?Kt.u.name:Kt.text;W.caption(Kt.px,Kt.py,ne,Kt.known?Kt.u.side:"unknown",ee,vt===Kt.u.id)}W.finish()}function ae(){Jt(L,!1,O)}function Ee(et){let qt=V&&Number.isFinite(Q)&&Q>2300?1+(Q-2300)*.3/1058:L,jt=s?.domElement;return V&&s?.software&&jt?.style?(au(t,qt,at,()=>{let ee=t.projectionMatrix.elements,Kt=at?-ee[8]*i.clientWidth*.5+"px "+ee[9]*i.clientHeight*.5+"px":"";jt.style.translate!==Kt&&(jt.style.translate=Kt)}),et()):au(t,qt,at,et)}function wn(et,qt){let jt=X.get(et);return jt?.visible&&qt.copy(jt.p)}function Dn(et,qt,jt=Q){let ee=Vt[et];if(!ee||!Number.isFinite(jt))return;let Kt=ee.shot.timing?ec(jt,ee.shot):L;return ee.curve.getPoint(Yi(Kt,ee.shot),qt)}return{paint:Jt,names:Nt,home:nt,inspect:tt,refresh:ae,draw:Ee,modelPosition:wn,trackShot:Dn,modelScale:z,lighting:I.lighting,dispose(){e.removeEventListener?.("start",k),H.dispose(),I.dispose(),e.dispose(),W?.dispose(),x.traverse(et=>{et.geometry?.dispose(),et.material?.dispose(),et.isInstancedMesh&&et.dispose()}),n.remove(x)}}}var lu=new WeakMap;function Up(n,t,e,i,s,r){let o=n&&lu.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(lu.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(lu.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var lc=40,Ms=236,Fp=22,Dv=.055,Nv=n=>Math.max(0,Math.min(n,1));function Uv(n){return n=Nv(n),n*n*(3-2*n)}function Fv(n){let t=Uv(n),e=Ms*Math.pow(Fp/Ms,t);return{x:lc*(1-e/Ms)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Op(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Bp(){let n=[],t=[],e=new Ot;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let h=0;h<3;h++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,h){i(o,a,l,h),i(o,l,c,h)}function r(){let o=new Me;return o.setAttribute("position",new re(n,3)),o.setAttribute("color",new re(t,3)),new Be(o,new Pn({vertexColors:!0,side:Oe}))}return{tri:i,quad:s,mesh:r}}function Ov(n){let t=Bp(),e=Op(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=Ms-r,a=lc*(o/Ms)+Math.sin(2*Math.PI*Math.log(r/Ms)/Math.log(Fp/Ms))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),h=.04+(.06+.095*e())*l,f=e(),u=f<.37?8885164:f<.7?11318728:12634841,d=[],g=(e()-.5)*.08;for(let b=0;b<7;b++){let m=b*2*Math.PI/7,p=l*(.56+.44*e()),M=p*Math.cos(m);d.push([c+M,h+g*M,r+p*Math.sin(m)*.68])}for(let b=0;b<7;b++){let m=d[b],p=d[(b+1)%7],M=[m[0],0,m[2]],v=[p[0],0,p[2]];t.tri([c,h,r],m,p,u),t.quad(m,p,v,M,i[b%3]);let x=[M[0]-.14,0,M[2]+h*.81];t.quad(M,v,[v[0]-.14,0,v[2]+h*.81],x,2568521),b<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function Bv(){let n=Bp(),t=2371652,e=1186861,i=6186877,s=Op(1401);function r(c,h,f,u=8,d=t){for(let g=0;g<u;g++){let b=(g-.5)*Math.PI*2/u,m=(g+.5)*Math.PI*2/u,p=[h*Math.cos(b),c,h*Math.sin(b)],M=[h*Math.cos(m),c,h*Math.sin(m)],v=[p[0],c+f,p[2]],x=[M[0],c+f,M[2]];n.quad(p,M,x,v,g%3===0?i:g%3===1?d:e),n.tri([0,c+f,0],v,x,10265523)}}function o(c,h,f,u=t){let d=new G(...c),g=new G(...h),b=g.clone().sub(d).normalize(),p=(Math.abs(b.y)>.95?new G(1,0,0):new G(0,1,0)).cross(b).normalize().multiplyScalar(f),M=b.cross(p).normalize().multiplyScalar(f),v=p;for(let x of[M,p.clone().negate(),M.clone().negate(),p])n.quad(d.clone().add(v).toArray(),d.clone().add(x).toArray(),g.clone().add(x).toArray(),g.clone().add(v).toArray(),u),v=x}function a(c,h,f,u,d){for(let g=0;g<d;g++){let b=(m,p)=>{let M=Math.PI*(.5+m)/2,v=(g+p)/d,x=f+(u-f)*v;return[Math.cos(M)*x,c+v*h,Math.sin(M)*x]};for(let m=0;m<4;m++){let p=b(m,0),M=b(m+1,0);o(p,b(m,1),.076,m<2?e:t),o(p,M,.044),o(p,b(m+1,1),.03),o(M,b(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let h=c*2*Math.PI/17,f=Math.cos(h),u=Math.sin(h);o([1.32*f,5.32,1.32*u],[1.32*f,5.42,1.32*u],.061,s()<.77?16765850:e),o([1.78*f,4.7,1.78*u],[1.78*f,4.99,1.78*u],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let h=11.53-c*.49,f=.38+c*.19;o([-f,h,0],[f,h,0],.034);for(let u of[-1,1])o([u*f,h,0],[u*f,h+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,h,f,u]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(g,b)=>{let m=g*Math.PI/7,p=f*b*Math.cos(m),M=f*b*Math.sin(m),v=f*b*b*.35;return[c+u*(.71*v-.47*p-.51*M),h+.5*v+.86*p,.31+.5*v-.32*p+.79*M]};for(let g=0;g<14;g++)n.tri(d(g,.54),d(g+1,.54),d(0,0),t),n.quad(d(g,.54),d(g+1,.54),d(g+1,1),d(g,1),g%3===1?i:t),g%5===0&&o(d(g,1),[c+u*f*.81,h+f*.58,.31+f*.56],.015);o([0,h-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=lc,l}function kv(n){let t=new Jn(1500,1500);t.rotateX(-Math.PI/2);let e=new qe({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Ol}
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
    }`}),i=new Be(t,e);return i.position.y=-Dv,i}function zv(n="standard",t=!1){let e=Yl({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new nn(47,16/9,.09,850),r=new es,o={value:0},a=n==="low"||e.software,l=Ov(a?280:n==="high"?720:510),c=Bv();r.add(l,c),e.software||r.add(kv(o));let h=e.software?null:e.getContext(),f,u=new G;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,p){if(f){if(h.clientWaitSync(f,0,0)===h.TIMEOUT_EXPIRED)return null;h.deleteSync(f),f=null}let M=Fv(m);return s.position.set(M.x,M.y,M.z),o.value=p,e.render(r,s),h&&i.isConnected&&(f=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0)),u.set(lc,13,0).project(s),{x:(u.x+1)*.5,y:(1-u.y)*.5}}function b(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();f&&h.deleteSync(f),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:d,dispose:b,canvas:i,software:!!e.software}}function kp(n,t=!1){let e=Yl({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new es,r=new qr(16773331,2);r.position.set(-5,8,3);let o=new Wr(14085631,6452611,1.7);s.add(r,o);let a=new Vr({vertexColors:!0,flatShading:!0,roughness:.88,side:Oe}),l=new Be(new Me,a),c=new nn,h=new Fi,f=new mn(512,288),u=Array.from({length:4},()=>new Ue(0,0,1,0)),d=new qe({uniforms:{flashes:{value:u},glare:{value:1},refl:{value:f.texture},reflecting:{value:!1},resolution:{value:new Pt},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Ol}
${$h}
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
  }`,side:Oe}),g=new Be(new Me,d);g.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",g.userData.surface="water",s.add(l,g);let b=cp(s,d,r,o,n),m=Ud(n);a.onBeforeCompile=R=>{for(let P of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])R.uniforms[P]=d.uniforms[P];R.vertexShader=`varying vec3 groundPoint;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),R.fragmentShader=$h+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+R.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let p=ap(),M=new G,v=new G,x=ai.standard;s.add(r.target),e.shadowMap.type=ls,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function y(R){x=ip(R),e.software&&(x=np(x));let P=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==P&&e.setPixelRatio(P),f.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}y();function w(R,P=!0,D=R,A="grid"){let L=p.get(D,JSON.stringify([x.name,A,P]),x.terrainSlots,()=>hp(op(typeof R=="function"?R():R,x.terrain),P,new Ot).map((O,I)=>{let H=new Me;return H.setAttribute("position",new Xe(O.position,3)),H.setIndex(new Xe(O.indices,1)),I===0&&H.setAttribute("color",new Xe(O.colors,3)),H}));for(let[O,I]of[l,g].entries())I.geometry=L[O],I.visible=I.geometry.index.count>0;i.dataset.terrainHits=p.hits}let _=-1/0;function S(R,P=!0,D=!1){let A=P&&x.reflection>0&&(R.isPerspectiveCamera||x.shadow===2)&&R.position.y>0&&g.visible;if(d.uniforms.reflecting.value=!!A,r.castShadow){let O=d.uniforms.range.value,I=r.shadow.camera;v.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(O*2).add(r.target.position),Object.assign(I,{left:-O,right:O,top:O,bottom:-O,near:.1,far:4*O}),I.updateProjectionMatrix(),e.shadowMap.needsUpdate=!D}d.uniforms.resolution.value.set(i.width,i.height);let L=d.uniforms.clock.value;if(A&&(!D||L<_||L-_>=.8/x.farHz)){_=L;let O=R.isPerspectiveCamera?c:h;O.copy(R,!1),O.layers.disable(1),O.userData.reflection=!0,O.position.y*=-1,R.getWorldDirection(M),M.y*=-1,O.lookAt(M.add(O.position)),g.visible=!1,e.setRenderTarget(f);try{e.render(s,O)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,R,D):e.render(s,R),r.castShadow&&r.position.copy(v)}function E(){i.style.visibility="hidden",i.style.translate="";for(let R of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[R];m.dispose();for(let R of u)R.w=0;_=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function T(){p.clear(),f.dispose(),m.dispose(),b.dispose(),r.shadow.dispose();for(let R of[l,g])R.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:S,target:f,world:b,stars:m,reflections:u,renderer:e,canvas:i,scene:s,ground:l,ocean:g,terrain:w,configure:y,resetReplay:E,dispose:T}}function zp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:zl(n)}function Vp(n,t,e,i,s,r,o,a,l=!1){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),l||n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function Gp(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function pw(n,t=!1,e=!1){let i=kp(n,t),{scene:s,renderer:r,canvas:o,ground:a,ocean:l}=i,c=e?null:Ul(n),h=new Fi(-1,1,1,-1,.1,1e5),f=new G,u=Ql(s,[]),d=Hh(s),g,b,m,p,M=ai.standard,v=[],x,y=[],w,_=!1,S=-1/0,E=!1,T=!1,R=1,P=sp();function D(){cancelAnimationFrame(w),w=0}function A(I){if(!P.due(I)){w=requestAnimationFrame(A);return}L(I,T)}function L(I,H=!1){if(w=0,Vp(i,d,m,g,b,h,p,I/1e3,e),u.animate(I*.001),x&&(E||I-S>=1e3/M.farHz)){S=I,x.begin(R,M.puffs);for(let z of y){if(x.full)break;let V=z.far?Math.floor(I*M.farHz/1e3)/M.farHz:I/1e3;Ad(x,z,V,R)}x.finish()}i.render(h,!0,H);let U=String((x?.count??0)+d.count+(r.weatherCount??0));o.dataset.particles!==U&&(o.dataset.particles=U),_&&(w=requestAnimationFrame(A))}function O({weather:I,basis:H,center:U,width:z,height:V,zoom:X,vertical:Y,grid:B,colored:J,items:Q,opacity:mt,submerged:ft,motion:Rt,crt:Vt,quality:yt,frameRate:It,terrainSource:zt,terrainKey:lt,reveal:At=1}){M=i.configure(yt),m=zp(I),d.configure(m,M.weather),g=U,b=Math.hypot(z,V)/(X*H.k*H.down)/2,p=i.world.set(m,U,b,e?0:Vt,Rt,M.name),Gp(o,m,p),u.lighting(m?.period,p.cover,p,m),s.fog.density=0,B&&i.terrain(B,J,lt==null?B:zt,lt),a.scale.y=Y,a.material.transparent=mt<1,a.material.opacity=mt,l.material.transparent=mt<1||ft,l.material.opacity=mt,l.material.uniforms.tint.value=ft?.38:J?1:.55,l.material.uniforms.alpha.value=mt*(ft?.54:1);let{c:Ct,s:pt,k:Tt,down:Bt,up:Lt}=H;(o.width!==Math.floor(z*r.getPixelRatio())||o.height!==Math.floor(V*r.getPixelRatio()))&&r.setSize(z,V,!1),h.right=z/(2*X*Tt),h.left=-h.right,h.top=V/(2*X*Tt),h.bottom=-h.top,h.position.set(U.x+pt*Lt*5e4,Bt*5e4,U.y+Ct*Lt*5e4),h.lookAt(U.x,0,U.y),h.updateProjectionMatrix(),h.updateMatrixWorld(),Q&&(v=Q);let{visible:Xt,detailed:ie,medium:oe,wrecks:k,culled:gt}=rp(v,{basis:H,center:U,width:z,height:V,vertical:Y,zoom:X},M);if(At<.42)for(let ot of Xt)ot.form=null,ot.lod="far";if(c?.start(z,V,I,U,M.labels),c&&At>.8)for(let ot of Xt)c.caption(z/2+ot.px,V/2+ot.py,ot.name,ot.side,Math.min(V*.26,Math.max(14,ot.extent*.68+6)));c?.finish(),u.configure(Xt,M.shadow,v),u.begin(),y=[],S=-1/0,Xt.forEach((ot,at)=>{f.set(ot.x,ot.worldY,ot.y),u.set(at,f,ot.size*(ot.form?.kind?Math.min(1,.52+At*.55):1),ot.flood?.18:0,ot.wreck),!ot.wreck&&(ot.heavy||ot.fire)&&y.push({...ot,point:f.clone()})}),u.finish(),E=y.some(ot=>!ot.far);let nt=y.reduce((ot,at)=>ot+(at.form?.ship&&!at.far&&at.extent>=16?(at.heavy?16:10)+(at.fire?25:0):(at.heavy?5:0)+(at.fire?9:0)),0);if(R=Math.max(.01,Math.min(M.density,(M.puffs-y.length*2)/Math.max(1,nt))),!x&&y.length){let ot=new Xn;ot.userData.chartDamage=!0,s.add(ot),x=tc(ot,r.software?M.puffs:e?ai.standard.puffs:ai.high.puffs)}Object.assign(o.dataset,{fieldModels:u.models,units:v.length,visibleUnits:Xt.length,detailed:ie,medium:oe,culled:gt,wrecks:k,smoke:y.filter(ot=>ot.heavy).length,fires:y.filter(ot=>ot.fire).length,flooding:Xt.filter(ot=>ot.flood).length});let vt=ot=>ot==="aurora"||ot==="thunderstorm";T=!u.moving&&!vt(m?.base)&&!m?.fronts?.some(ot=>vt(ot.weather))&&(!y.length||r.software&&"incident"),_=Rt&&(!r.software&&l.visible||u.moving||y.length>0||d.active()||r.software&&(p.weather!=="clear"||m?.fronts?.length>0)),D();let Mt=document.timeline?.currentTime??performance.now();P.reset(It,Mt),L(Mt)}return{update:O,suspend:D,dispose(){c?.dispose(),d.dispose(),_=!1,D(),u.dispose(),x?.dispose(),i.dispose()}}}function mw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return Up(c,n,o,a,kp,h=>Vv(h,n,t,e,i,s,r,o,l))}function Vv(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:h,canvas:f}=n,u=n.configure(a),d=zp(r);n.terrain(e);let g=t.dataset?.directed==="1",b=i.length>50;function m(B,J){let Q=h.software?b?47e4:74e4:u.name==="high"?35e5:u.name==="low"?11e5:21e5;return Math.min(devicePixelRatio,u.dpr,Math.sqrt(Q/Math.max(1,B*J)))}let p=new nn(42,1,.1,1e5),M=new jl(p,f),v=B=>B==="aurora"||B==="thunderstorm",x=h.software&&!v(d?.base)&&!d?.fronts?.some(B=>v(B.weather))?s.some(B=>B.timing?.mass)?"replay":"duel":!1,y=Hh(c);y.configure(d,u.weather);let w=new Yr(1e3,100,5806509,4884377);w.visible=!1,w.position.set(i[0].x,.05,i[0].y),c.add(w);let _=matchMedia("(prefers-reduced-motion: reduce)"),S,E,T=!1,R=!1,P=!1,D=0,A,L,O;function I(){!E&&!T&&(E=requestAnimationFrame(H))}function H(){if(E=0,T)return;let B={x:M.target.x,y:M.target.z},J=p.position.distanceTo(M.target),Q=!_.matches;(!A||B.x!==L.x||B.y!==L.y||J!==O||A.motion!==Q)&&(A=n.world.set(d,B,J,o,Q,u.name),O=J,L=B,Gp(f,d,A),S?.lighting(d?.period,A.cover,A,d)),(R||!P)&&(S?.refresh(),R=!1,P=!0),Vp(n,y,d,B,J,p,A,f.episodeTime??D*6),S.draw(()=>n.render(p,i.length<=u.medium,g?!1:x)),g||S.names(),f.style.visibility&&(f.style.visibility="");let mt=String(y.count+(h.weatherCount??0));f.dataset.particles!==mt&&(f.dataset.particles=mt)}function U(){R=!0,I()}function z(){if(T)return;let B=t.clientWidth||1,J=t.clientHeight||1;if(B===V&&J===X)return;V=B,X=J;let Q=m(B,J);h.getPixelRatio()!==Q&&h.setPixelRatio(Q),h.setSize(B,J,!1),p.aspect=B/J,p.updateProjectionMatrix(),U()}let V,X;z();let Y=new ResizeObserver(z);Y.observe(t),M.addEventListener("change",U);try{S=Np({scene:c,camera:p,controls:M,view:t,renderer:h,schedule:I,units:i,shots:s,grid:e,profile:u,strength:l,weather:r,reflections:h.software?null:n.reflections})}catch(B){throw Y.disconnect(),cancelAnimationFrame(E),M.dispose(),y.dispose(),c.remove(w),w.dispose(),B}return{...S,camera:p,controls:M,paint(B,J){T||(D=B+(B>=1&&Number.isFinite(J)?J/6:0),R=!1,S.paint(B,!g,J),g&&(E&&cancelAnimationFrame(E),P=!0,H()))},grid(){w.visible=!w.visible,I()},dispose(){T=!0,Y.disconnect(),cancelAnimationFrame(E),M.removeEventListener("change",U),c.remove(w),w.dispose(),y.dispose(),S.dispose()}}}export{pw as chart,zv as makePassage,my as makePlates,mw as play,kp as stage};
