/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yu=0,Wc=1,Zu=2;var rs=1,Ju=2,qs=3,Oi=0,pn=1,Ne=2,os=0,Ys=1,qr=2,Xc=3,qc=4,Fa=5;var as=100,ju=101,Ku=102,$u=103,Qu=104,tf=200,Oa=201,ef=202,nf=203,Yc=204,Yr=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,ff=214,$o=0,Qo=1,ta=2,Ns=3,ea=4,na=5,ia=6,sa=7,Ba=0,df=1,pf=2,ti=0,Zc=1,Jc=2,jc=3,Kc=4,$c=5,Qc=6,th=7;var eh=300,ls=301,Zs=302,ka=303,za=304,Ri=1e3,Kn=1001,ra=1002,nn=1003,mf=1004;var Zr=1005;var He=1006,Va=1007;var mn=1008;var yn=1009,nh=1010,ih=1011,Js=1012,Ga=1013,Yn=1014,Un=1015,Zn=1016,Ha=1017,Wa=1018,cs=1020,sh=35902,rh=35899,oh=1021,ah=1022,Jn=1023,di=1026,xi=1027,Bi=1028,Xa=1029,ki=1030,qa=1031;var Ya=1033,Jr=33776,jr=33777,Kr=33778,$r=33779,Za=35840,Ja=35841,ja=35842,Ka=35843,$a=36196,Qa=37492,tl=37496,el=37488,nl=37489,Qr=37490,il=37491,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,yl=36494,vl=36495,Ml=36283,bl=36284,to=36285,Sl=36286;var dr=2300,oa=2301,jo=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var gf=3200;var eo=0,xf=1,_i="",An="srgb",pr="srgb-linear",mr="linear",Ce="srgb";var Ko=7680;var _f=519,yf=512,vf=513,Mf=514,lh=515,bf=516,Sf=517,ch=518,hh=519,wf=35044,Fn=35048;var uh="300 es",Nn=2e3,Us=2001;function Wp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=gr("canvas");return n.style.display="block",n}var uu={},Fs=null;function fh(...n){let t="THREE."+n.shift();Fs?Fs("log",t,...n):console.log(t,...n)}function Af(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function oe(...n){n=Af(n);let t="THREE."+n.shift();if(Fs)Fs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Af(n);let t="THREE."+n.shift();if(Fs)Fs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function lr(...n){let t=n.join(" ");t in uu||(uu[t]=!0,oe(...n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cf={[$o]:$o,[ta]:ia,[ea]:ea,[Ns]:na,[Qo]:Qo,[ia]:ta,[sa]:sa,[na]:Ns},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,cr=Math.PI/180,Os=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function dh(n,t){return(n%t+t)%t}function qp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yp(n,t,e){return n!==t?(e-n)/(t-n):0}function hr(n,t,e){return(1-e)*n+e*t}function Zp(n,t,e,i){return hr(n,t,1-Math.exp(-e*i))}function Jp(n,t=1){return t-Math.abs(dh(n,t*2)-t)}function jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $p(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qp(n,t){return n+Math.random()*(t-n)}function tm(n){return n*(.5-Math.random())}function em(n){n!==void 0&&(fu=n);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(n){return n*cr}function im(n){return n*Os}function sm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function om(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(n,t){if(t.constructor===Float32Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Pf(n,t){if(t.constructor===Float32Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yi={DEG2RAD:cr,RAD2DEG:Os,generateUUID:hs,clamp:_e,euclideanModulo:dh,mapLinear:qp,inverseLerp:Yp,lerp:hr,damp:Zp,pingpong:Jp,smoothstep:jp,smootherstep:Kp,randInt:$p,randFloat:Qp,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:rm,floorPowerOfTwo:ph,setQuaternionFromProperEuler:om,normalize:Pf,denormalize:Rf},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*b;m<0&&(u=-u,d=-d,g=-g,b=-b,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+b*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+b*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new z,du=new on,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],b=s[0],m=s[3],p=s[6],v=s[1],S=s[4],x=s[7],y=s[2],w=s[5],_=s[8];return r[0]=o*b+a*v+l*y,r[3]=o*m+a*S+l*w,r[6]=o*p+a*x+l*_,r[1]=c*b+h*v+f*y,r[4]=c*m+h*S+f*w,r[7]=c*p+h*x+f*_,r[2]=u*b+d*v+g*y,r[5]=u*m+d*S+g*w,r[8]=u*p+d*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*c-h*i)*b,t[2]=(a*i-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(i*l-c*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new de,pu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let n={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pr]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var Me=am();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ys,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ys===void 0&&(ys=gr("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var cm=0,fc=new z,_n=class n extends Hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=He,o=mn,a=Jn,l=yn,c=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=hs(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=eh;_n.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(d+1)/2,y=(p+1)/2,w=(h+u)/4,_=(f+b)/4,M=(g+m)/4;return S>x&&S>y?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=_/i):x>y?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=M/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=_/r,s=M/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends la{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,b,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,b,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,b=c*f;e[0]=u+b*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Si.crossVectors(i,wn),Si.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Si.crossVectors(i,wn)),Si.normalize(),To.crossVectors(wn,Si),s[0]=Si.x,s[4]=To.x,s[8]=wn.x,s[1]=Si.y,s[5]=To.y,s[9]=wn.y,s[2]=Si.z,s[6]=To.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],b=i[6],m=i[10],p=i[14],v=i[3],S=i[7],x=i[11],y=i[15],w=s[0],_=s[4],M=s[8],E=s[12],A=s[1],P=s[5],L=s[9],I=s[13],T=s[2],R=s[6],O=s[10],D=s[14],H=s[3],U=s[7],G=s[11],V=s[15];return r[0]=o*w+a*A+l*T+c*H,r[4]=o*_+a*P+l*R+c*U,r[8]=o*M+a*L+l*O+c*G,r[12]=o*E+a*I+l*D+c*V,r[1]=h*w+f*A+u*T+d*H,r[5]=h*_+f*P+u*R+d*U,r[9]=h*M+f*L+u*O+d*G,r[13]=h*E+f*I+u*D+d*V,r[2]=g*w+b*A+m*T+p*H,r[6]=g*_+b*P+m*R+p*U,r[10]=g*M+b*L+m*O+p*G,r[14]=g*E+b*I+m*D+p*V,r[3]=v*w+S*A+x*T+y*H,r[7]=v*_+S*P+x*R+y*U,r[11]=v*M+S*L+x*O+y*G,r[15]=v*E+S*I+x*D+y*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],b=t[7],m=t[11],p=t[15],v=l*d-c*u,S=a*d-c*f,x=a*u-l*f,y=o*d-c*h,w=o*u-l*h,_=o*f-a*h;return e*(b*v-m*S+p*x)-i*(g*v-m*y+p*w)+s*(g*S-b*y+p*_)-r*(g*x-b*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],b=t[13],m=t[14],p=t[15],v=e*a-i*o,S=e*l-s*o,x=e*c-r*o,y=i*l-s*a,w=i*c-r*a,_=s*c-r*l,M=h*b-f*g,E=h*m-u*g,A=h*p-d*g,P=f*m-u*b,L=f*p-d*b,I=u*p-d*m,T=v*I-S*L+x*P+y*A-w*E+_*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=(a*I-l*L+c*P)*R,t[1]=(s*L-i*I-r*P)*R,t[2]=(b*_-m*w+p*y)*R,t[3]=(u*w-f*_-d*y)*R,t[4]=(l*A-o*I-c*E)*R,t[5]=(e*I-s*A+r*E)*R,t[6]=(m*x-g*_-p*S)*R,t[7]=(h*_-u*x+d*S)*R,t[8]=(o*L-a*A+c*M)*R,t[9]=(i*A-e*L-r*M)*R,t[10]=(g*w-b*x+p*v)*R,t[11]=(f*x-h*w-d*v)*R,t[12]=(a*E-o*P-l*M)*R,t[13]=(e*P-i*E+s*M)*R,t[14]=(b*S-g*y-m*v)*R,t[15]=(h*y-f*S+u*v)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,b=o*h,m=o*f,p=a*f,v=l*c,S=l*h,x=l*f,y=i.x,w=i.y,_=i.z;return s[0]=(1-(b+p))*y,s[1]=(d+x)*y,s[2]=(g-S)*y,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+S)*_,s[9]=(m-v)*_,s[10]=(1-(u+b))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),kn.copy(this);let c=1/o,h=1/a,f=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Us)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===Nn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Us)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vs=new z,kn=new ue,hm=new z(0,0,0),um=new z(1,1,1),Si=new z,To=new z,wn=new z,gu=new ue,xu=new on,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,_u=new z,Ms=new on,ai=new ue,Ao=new z,tr=new z,dm=new z,pm=new on,yu=new z(1,0,0),vu=new z(0,1,0),Mu=new z(0,0,1),bu={type:"added"},mm={type:"removed"},bs={type:"childadded",child:null},dc={type:"childremoved",child:null},Ye=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new $n,i=new on,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new de}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(tr,Ao,this.up):ai.lookAt(Ao,tr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ai),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),bs.child=t,this.dispatchEvent(bs),bs.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new z(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=dh(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=If[t.toLowerCase()];return i!==void 0?this.setHex(i,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Me.workingToColorSpace(hn.copy(this),t),Math.round(_e(hn.r*255,0,255))*65536+Math.round(_e(hn.g*255,0,255))*256+Math.round(_e(hn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=An){Me.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Eo);let i=hr(wi.h,Eo.h,e),s=hr(wi.s,Eo.s,e),r=hr(wi.l,Eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new zt;zt.NAMES=If;var yr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new z,li=new z,mc=new z,ci=new z,Ss=new z,ws=new z,Su=new z,gc=new z,xc=new z,_c=new z,yc=new Le,vc=new Le,Mc=new Le,Ci=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),li.subVectors(i,e),mc.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(li),l=zn.dot(mc),c=li.dot(li),h=li.dot(mc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),li.subVectors(t,e),zn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,i),ws.subVectors(r,i),gc.subVectors(t,i);let l=Ss.dot(gc),c=ws.dot(gc);if(l<=0&&c<=0)return e.copy(i);xc.subVectors(t,s);let h=Ss.dot(xc),f=ws.dot(xc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ss,o);_c.subVectors(t,r);let d=Ss.dot(_c),g=ws.dot(_c);if(g>=0&&d<=g)return e.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ws,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Su.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Su,a);let p=1/(m+b+u);return o=b*p,a=u*p,e.copy(i).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Ro.subVectors(this.max,er),Ts.subVectors(t.a,er),As.subVectors(t.b,er),Es.subVectors(t.c,er),Ti.subVectors(As,Ts),Ai.subVectors(Es,As),Yi.subVectors(Ts,Es);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Yi.z,Yi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Yi.z,0,-Yi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Yi.y,Yi.x,0];return!bc(e,Ts,As,Es,Ro)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,Ts,As,Es,Ro))?!1:(Po.crossVectors(Ti,Ai),e=[Po.x,Po.y,Po.z],bc(e,Ts,As,Es,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new z,new z,new z,new z,new z,new z,new z,new z],Vn=new z,Co=new Cn,Ts=new z,As=new z,Es=new z,Ti=new z,Ai=new z,Yi=new z,er=new z,Ro=new z,Po=new z,Zi=new z;function bc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new z,Io=new It,xm=0,Xe=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}};var vr=class extends Xe{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Mr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},_m=new Cn,nr=new z,Sc=new z,sn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Sc)),this.expandByPoint(nr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ym=0,Dn=new ue,wc=new Ye,Cs=new z,Tn=new Cn,ir=new Cn,tn=new z,be=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wp(t)?br:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Tn.min,ir.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,ir.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(ir.min),Tn.expandByPoint(ir.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),tn.add(Cs)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new z,l[E]=new z;let h=new z,f=new z,u=new z,d=new It,g=new It,b=new It,m=new z,p=new z;function v(E,A,P){c[E]=c[A]=c[P]=1,h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,A),b.fromBufferAttribute(r,P),f.sub(h),u.sub(h),g.sub(d),b.sub(d);let L=1/(g.x*b.y-b.x*g.y);isFinite(L)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-g.y).multiplyScalar(L),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(L),a[E].add(m),a[A].add(m),a[P].add(m),l[E].add(p),l[A].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,A=S.length;E<A;++E){let P=S[E],L=P.start,I=P.count;for(let T=L,R=L+I;T<R;T+=3)v(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let x=new z,y=new z,w=new z,_=new z;function M(E){w.fromBufferAttribute(s,E),_.copy(w);let A=a[E];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),y.crossVectors(_,A);let L=y.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,L)}for(let E=0,A=i.count;E<A;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Xe(u,h,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=new z,vm=new z,Mm=new de,En=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tc.subVectors(i,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,Qn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Ys,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Yr,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new En().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new It().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new z,Ac=new z,Lo=new z,Do=new z,Qi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ac.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(Lo,u),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,b=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,x=Math.abs(l),y=Math.abs(c),w=Math.abs(h),_,M,E,A,P,L,I,T,R,O,D,H;if(x>=y&&x>=w?(E=l,L=f,R=g,H=p,l>=0?(_=c,M=h,A=u,P=d,I=b,T=m,O=v,D=S):(_=h,M=c,A=d,P=u,I=m,T=b,O=S,D=v)):y>=w?(E=c,L=u,R=b,H=v,c>=0?(_=h,M=l,A=d,P=f,I=m,T=g,O=S,D=p):(_=l,M=h,A=f,P=d,I=g,T=m,O=p,D=S)):(E=h,L=d,R=m,H=S,h>=0?(_=l,M=c,A=f,P=u,I=g,T=b,O=p,D=v):(_=c,M=l,A=u,P=f,I=b,T=g,O=v,D=p)),E===0)return null;let U=_/E,G=M/E,V=1/E,X=A-U*L,Y=P-G*L,B=I-U*R,q=T-G*R,st=O-U*H,ht=D-G*H,pt=st*q-ht*B,Mt=X*ht-Y*st,Ot=B*Y-q*X;if(s){if(pt<0||Mt<0||Ot<0)return null}else if((pt<0||Mt<0||Ot<0)&&(pt>0||Mt>0||Ot>0))return null;let Lt=pt+Mt+Ot;if(Lt===0)return null;let Rt=V*(pt*L+Mt*R+Ot*H);return(Lt>0?Rt<0:Rt>0)?null:this.at(Rt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new ue,Ji=new Qi,No=new sn,Tu=new z,Uo=new z,Fo=new z,Oo=new z,Ec=new z,Bo=new z,Au=new z,ko=new z,Fe=class extends Ye{constructor(t=new be,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ec.fromBufferAttribute(f,t),o?Bo.addScaledVector(Ec,h):Bo.addScaledVector(Ec.sub(e),h))}e.add(Bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(No.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(No,Tu)===null||Ji.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,y=S;x<y;x+=3){let w=a.getX(x),_=a.getX(x+1),M=a.getX(x+2);s=zo(this,p,t,i,c,h,f,w,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=zo(this,o,t,i,c,h,f,v,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,y=S;x<y;x+=3){let w=x,_=x+1,M=x+2;s=zo(this,p,t,i,c,h,f,w,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,S=m+1,x=m+2;s=zo(this,o,t,i,c,h,f,v,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sm(n,t,e,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:n}}function zo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Uo),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Oo);let h=Sm(n,t,e,i,Uo,Fo,Oo,Au);if(h){let f=new z;Ci.getBarycoord(Au,Uo,Fo,Oo,f),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,f,new It)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,f,new It)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ci.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=f}return h}var Wn=class extends _n{constructor(t=null,e=1,i=1,s,r,o,a,l,c=nn,h=nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new ue,Eu=new ue,Vo=[],Cu=new Cn,wm=new ue,sr=new Fe,rr=new sn,pi=class extends Fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),Cu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),rr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Eu.multiplyMatrices(i,Rs),sr.matrixWorld=Eu,sr.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let l=Vo[o];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(s*this.count),s,this.count,Bi,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new sn,Tm=new It(.5,.5),Go=new z,un=class{constructor(t=new En,e=new En,i=new En,s=new En,r=new En,o=new En){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Nn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],S=r[13],x=r[14],y=r[15];if(s[0].setComponents(c-o,d-h,p-g,y-v).normalize(),s[1].setComponents(c+o,d+h,p+g,y+v).normalize(),s[2].setComponents(c+a,d+f,p+b,y+S).normalize(),s[3].setComponents(c-a,d-f,p-b,y-S).normalize(),i)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,p-m,y-x).normalize();else if(s[4].setComponents(c-l,d-u,p-m,y-x).normalize(),e===Nn)s[5].setComponents(c+l,d+u,p+m,y+x).normalize();else if(e===Us)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=Tm.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ue,ha=class n{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new un),i[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new un),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var mi=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ua=new z,fa=new z,Pu=new ue,or=new Qi,Ho=new sn,Cc=new z,Iu=new z,da=class extends Ye{constructor(t=new be,e=new mi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ua.distanceTo(fa);t.setAttribute("lineDistance",new ae(i,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Pu.copy(s).invert(),or.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=c){let p=h.getX(b),v=h.getX(b+1),S=Wo(this,t,or,l,p,v,b);S&&e.push(S)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=Wo(this,t,or,l,b,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=c){let p=Wo(this,t,or,l,b,b+1,b);p&&e.push(p)}if(this.isLineLoop){let b=Wo(this,t,or,l,g-1,d,g-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),fa.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,fa,Cc,Iu)>i)return;Cc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:Iu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Lu=new z,Du=new z,Pi=class extends da{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new ae(i,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends _n{constructor(t=[],e=ls,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gi=class extends _n{constructor(t,e,i=Yn,s,r,o,a=nn,l=nn,c,h=di,f=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends gi{constructor(t,e=Yn,i=ls,s,r,o=nn,a=nn,l,c=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zs=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function g(b,m,p,v,S,x,y,w,_,M,E){let A=x/_,P=y/M,L=x/2,I=y/2,T=w/2,R=_+1,O=M+1,D=0,H=0,U=new z;for(let G=0;G<O;G++){let V=G*P-I;for(let X=0;X<R;X++){let Y=X*A-L;U[b]=Y*v,U[m]=V*S,U[p]=T,c.push(U.x,U.y,U.z),U[b]=0,U[m]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),f.push(X/_),f.push(1-G/M),D+=1}}for(let G=0;G<M;G++)for(let V=0;V<_;V++){let X=u+V+R*G,Y=u+V+R*(G+1),B=u+(V+1)+R*(G+1),q=u+(V+1)+R*G;l.push(X,Y,q),l.push(Y,B,q),H+=6}a.addGroup(d,H,E),d+=H,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ar=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var pa=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new z,x=new z,y=new z;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],x),d(e[w+2],y),l(S,x,y,v)}function l(v,S,x,y){let w=y+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let E=v.clone().lerp(x,M/w),A=S.clone().lerp(x,M/w),P=w-M;for(let L=0;L<=P;L++)L===0&&M===w?_[M][L]=E:_[M][L]=E.clone().lerp(A,L/P)}for(let M=0;M<w;M++)for(let E=0;E<2*(w-M)-1;E++){let A=Math.floor(E/2);E%2===0?(u(_[M][A+1]),u(_[M+1][A]),u(_[M][A])):(u(_[M][A+1]),u(_[M+1][A+1]),u(_[M+1][A]))}}function c(v){let S=new z;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let v=new z;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=m(v)/2/Math.PI+.5,y=p(v)/Math.PI+.5;o.push(x,1-y)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],y=o[v+4],w=Math.max(S,x,y),_=Math.min(S,x,y);w>.9&&_<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),y<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let x=v*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){let v=new z,S=new z,x=new z,y=new z,w=new It,_=new It,M=new It;for(let E=0,A=0;E<r.length;E+=9,A+=6){v.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),y.copy(v).add(S).add(x).divideScalar(3);let P=m(y);b(w,A+0,v,P),b(_,A+2,S,P),b(M,A+4,x,P)}}function b(v,S,x,y){y<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=y/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ma=class extends Vs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Nu=new z,Uu=new z,Rc=new gh,Pc=new gh,Ic=new gh,ga=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),c=Uu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Rc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,b,m),Pc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,b,m),Ic.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Pc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Rc.calc(l),Pc.calc(l),Ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Am(n,t){let e=1-n;return e*e*t}function Em(n,t){return 2*(1-n)*n*t}function Cm(n,t){return n*n*t}function ur(n,t,e,i){return Am(n,t)+Em(n,e)+Cm(n,i)}function Rm(n,t){let e=1-n;return e*e*e*t}function Pm(n,t){let e=1-n;return 3*e*e*n*t}function Im(n,t){return 3*(1-n)*n*n*t}function Lm(n,t){return n*n*n*t}function fr(n,t,e,i,s){return Rm(n,t)+Pm(n,e)+Im(n,i)+Lm(n,s)}var Er=class extends Pn{constructor(t=new It,e=new It,i=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Pn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends Pn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Pn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ts=class extends Pn{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Pn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y),ur(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Fu(a,l.x,c.x,h.x,f.x),Fu(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:ga,CubicBezierCurve:Er,CubicBezierCurve3:xa,EllipseCurve:Vs,LineCurve:Cr,LineCurve3:_a,QuadraticBezierCurve:ts,QuadraticBezierCurve3:ya,SplineCurve:Rr}),va=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pr=class extends va{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Cr(this.currentPoint.clone(),new It(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ts(this.currentPoint.clone(),new It(t,e),new It(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Er(this.currentPoint.clone(),new It(t,e),new It(i,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Vs(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},es=class extends Pr{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Pr().fromJSON(s))}return this}};function Dm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Lf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Bm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ir(r,o,e,a,l,c,0),o}function Lf(n,t,e,i,s){let r;if(s===Jm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ou(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ou(o/i|0,n[o],n[o+1],r);return r&&Gs(r,r.next)&&(Dr(r),r=r.next),r}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Gs(e,e.next)||ke(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ir(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Hm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Um(n,i,s,r):Nm(n)){t.push(l.i,n.i,c.i),Dr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Fm(ns(n),t),Ir(n,t,e,i,s,r,2)):o===2&&Om(n,t,e,i,s,r):Ir(ns(n),t,e,i,s,r,1);break}}}function Nm(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ar(s,a,r,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Um(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),b=Math.max(a,l,c),m=Math.max(h,f,u),p=Bc(d,g,t,e,i),v=Bc(b,m,t,e,i),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=v;){if(S.x>=d&&S.x<=b&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ar(a,h,l,f,c,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ar(a,h,l,f,c,u,x.x,x.y)&&ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=b&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ar(a,h,l,f,c,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ar(a,h,l,f,c,u,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Fm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Gs(i,s)&&Nf(i,e,e.next,s)&&Lr(i,s)&&Lr(s,i)&&(t.push(i.i,e.i,s.i),Dr(e),Dr(e.next),e=n=s),e=e.next}while(e!==n);return ns(e)}function Om(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qm(o,a)){let l=Uf(o,a);o=ns(o,o.next),l=ns(l,l.next),Ir(o,t,e,i,s,r,0),Ir(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Bm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Lf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(km);for(let r=0;r<s.length;r++)e=zm(s[r],e);return e}function km(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function zm(n,t){let e=Vm(n,t);if(!e)return t;let i=Uf(e,n);return ns(i,i.next),ns(e,e.next)}function Vm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Gs(n,e))return e;do{if(Gs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Df(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Lr(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Gm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Gm(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Hm(n,t,e,i){let s=n;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Xm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Df(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ar(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Df(n,t,e,i,s,r,o,a)}function qm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ym(n,t)&&(Lr(n,t)&&Lr(t,n)&&Zm(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Gs(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Gs(n,t){return n.x===t.x&&n.y===t.y}function Nf(n,t,e,i){let s=qo(ke(n,t,e)),r=qo(ke(n,t,i)),o=qo(ke(e,i,n)),a=qo(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Xo(n,e,t)||r===0&&Xo(n,i,t)||o===0&&Xo(e,n,i)||a===0&&Xo(e,t,i))}function Xo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qo(n){return n>0?1:n<0?-1:0}function Ym(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lr(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function Zm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Uf(n,t){let e=kc(n.i,n.x,n.y),i=kc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ou(n,t,e,i){let s=kc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var zc=class{static triangulate(t,e,i=2){return Dm(t,e,i)}},Ki=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Bu(t),ku(i,t);let o=t.length;e.forEach(Bu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ku(i,e[l]);let a=zc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ku(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Nr=class n extends be{constructor(t=new es([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jm,S,x=!1,y,w,_,M;if(p){S=p.getSpacedPoints(h),x=!0,u=!1;let dt=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,dt),w=new z,_=new z,M=new z}u||(m=0,d=0,g=0,b=0);let E=a.extractPoints(c),A=E.shape,P=E.holes;if(!Ki.isClockWise(A)){A=A.reverse();for(let dt=0,Et=P.length;dt<Et;dt++){let At=P[dt];Ki.isClockWise(At)&&(P[dt]=At.reverse())}}function I(dt){let At=10000000000000001e-36,Pt=dt[0];for(let Dt=1;Dt<=dt.length;Dt++){let Ct=Dt%dt.length,Nt=dt[Ct],Ht=Nt.x-Pt.x,Wt=Nt.y-Pt.y,re=Ht*Ht+Wt*Wt,k=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Pt.x),Math.abs(Pt.y)),gt=At*k*k;if(re<=gt){dt.splice(Ct,1),Dt--;continue}Pt=Nt}}I(A),P.forEach(I);let T=P.length,R=A;for(let dt=0;dt<T;dt++){let Et=P[dt];A=A.concat(Et)}function O(dt,Et,At){return Et||fe("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Et,At)}let D=A.length;function H(dt,Et,At){let Pt,Dt,Ct,Nt=dt.x-Et.x,Ht=dt.y-Et.y,Wt=At.x-dt.x,re=At.y-dt.y,k=Nt*Nt+Ht*Ht,gt=Nt*re-Ht*Wt;if(Math.abs(gt)>Number.EPSILON){let nt=Math.sqrt(k),_t=Math.sqrt(Wt*Wt+re*re),et=Et.x-Ht/nt,wt=Et.y+Nt/nt,xt=At.x-re/_t,at=At.y+Wt/_t,F=((xt-et)*re-(at-wt)*Wt)/(Nt*re-Ht*Wt);Pt=et+Nt*F-dt.x,Dt=wt+Ht*F-dt.y;let C=Pt*Pt+Dt*Dt;if(C<=2)return new It(Pt,Dt);Ct=Math.sqrt(C/2)}else{let nt=!1;Nt>Number.EPSILON?Wt>Number.EPSILON&&(nt=!0):Nt<-Number.EPSILON?Wt<-Number.EPSILON&&(nt=!0):Math.sign(Ht)===Math.sign(re)&&(nt=!0),nt?(Pt=-Ht,Dt=Nt,Ct=Math.sqrt(k)):(Pt=Nt,Dt=Ht,Ct=Math.sqrt(k/2))}return new It(Pt/Ct,Dt/Ct)}let U=[];for(let dt=0,Et=R.length,At=Et-1,Pt=dt+1;dt<Et;dt++,At++,Pt++)At===Et&&(At=0),Pt===Et&&(Pt=0),U[dt]=H(R[dt],R[At],R[Pt]);let G=[],V,X=U.concat();for(let dt=0,Et=T;dt<Et;dt++){let At=P[dt];V=[];for(let Pt=0,Dt=At.length,Ct=Dt-1,Nt=Pt+1;Pt<Dt;Pt++,Ct++,Nt++)Ct===Dt&&(Ct=0),Nt===Dt&&(Nt=0),V[Pt]=H(At[Pt],At[Ct],At[Nt]);G.push(V),X=X.concat(V)}let Y;if(m===0)Y=Ki.triangulateShape(R,P);else{let dt=[],Et=[];for(let At=0;At<m;At++){let Pt=At/m,Dt=d*Math.cos(Pt*Math.PI/2),Ct=g*Math.sin(Pt*Math.PI/2)+b;for(let Nt=0,Ht=R.length;Nt<Ht;Nt++){let Wt=O(R[Nt],U[Nt],Ct);Mt(Wt.x,Wt.y,-Dt),Pt===0&&dt.push(Wt)}for(let Nt=0,Ht=T;Nt<Ht;Nt++){let Wt=P[Nt];V=G[Nt];let re=[];for(let k=0,gt=Wt.length;k<gt;k++){let nt=O(Wt[k],V[k],Ct);Mt(nt.x,nt.y,-Dt),Pt===0&&re.push(nt)}Pt===0&&Et.push(re)}}Y=Ki.triangulateShape(dt,Et)}let B=Y.length,q=g+b;for(let dt=0;dt<D;dt++){let Et=u?O(A[dt],X[dt],q):A[dt];x?(_.copy(y.normals[0]).multiplyScalar(Et.x),w.copy(y.binormals[0]).multiplyScalar(Et.y),M.copy(S[0]).add(_).add(w),Mt(M.x,M.y,M.z)):Mt(Et.x,Et.y,0)}for(let dt=1;dt<=h;dt++)for(let Et=0;Et<D;Et++){let At=u?O(A[Et],X[Et],q):A[Et];x?(_.copy(y.normals[dt]).multiplyScalar(At.x),w.copy(y.binormals[dt]).multiplyScalar(At.y),M.copy(S[dt]).add(_).add(w),Mt(M.x,M.y,M.z)):Mt(At.x,At.y,f/h*dt)}for(let dt=m-1;dt>=0;dt--){let Et=dt/m,At=d*Math.cos(Et*Math.PI/2),Pt=g*Math.sin(Et*Math.PI/2)+b;for(let Dt=0,Ct=R.length;Dt<Ct;Dt++){let Nt=O(R[Dt],U[Dt],Pt);Mt(Nt.x,Nt.y,f+At)}for(let Dt=0,Ct=P.length;Dt<Ct;Dt++){let Nt=P[Dt];V=G[Dt];for(let Ht=0,Wt=Nt.length;Ht<Wt;Ht++){let re=O(Nt[Ht],V[Ht],Pt);x?Mt(re.x,re.y+S[h-1].y,S[h-1].x+At):Mt(re.x,re.y,f+At)}}}st(),ht();function st(){let dt=s.length/3;if(u){let Et=0,At=D*Et;for(let Pt=0;Pt<B;Pt++){let Dt=Y[Pt];Ot(Dt[2]+At,Dt[1]+At,Dt[0]+At)}Et=h+m*2,At=D*Et;for(let Pt=0;Pt<B;Pt++){let Dt=Y[Pt];Ot(Dt[0]+At,Dt[1]+At,Dt[2]+At)}}else{for(let Et=0;Et<B;Et++){let At=Y[Et];Ot(At[2],At[1],At[0])}for(let Et=0;Et<B;Et++){let At=Y[Et];Ot(At[0]+D*h,At[1]+D*h,At[2]+D*h)}}i.addGroup(dt,s.length/3-dt,0)}function ht(){let dt=s.length/3,Et=0;pt(R,Et),Et+=R.length;for(let At=0,Pt=P.length;At<Pt;At++){let Dt=P[At];pt(Dt,Et),Et+=Dt.length}i.addGroup(dt,s.length/3-dt,1)}function pt(dt,Et){let At=dt.length;for(;--At>=0;){let Pt=At,Dt=At-1;Dt<0&&(Dt=dt.length-1);for(let Ct=0,Nt=h+m*2;Ct<Nt;Ct++){let Ht=D*Ct,Wt=D*(Ct+1),re=Et+Pt+Ht,k=Et+Dt+Ht,gt=Et+Dt+Wt,nt=Et+Pt+Wt;Lt(re,k,gt,nt)}}}function Mt(dt,Et,At){l.push(dt),l.push(Et),l.push(At)}function Ot(dt,Et,At){Rt(dt),Rt(Et),Rt(At);let Pt=s.length/3,Dt=v.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);yt(Dt[0]),yt(Dt[1]),yt(Dt[2])}function Lt(dt,Et,At,Pt){Rt(dt),Rt(Et),Rt(Pt),Rt(Et),Rt(At),Rt(Pt);let Dt=s.length/3,Ct=v.generateSideWallUV(i,s,Dt-6,Dt-3,Dt-2,Dt-1);yt(Ct[0]),yt(Ct[1]),yt(Ct[3]),yt(Ct[1]),yt(Ct[2]),yt(Ct[3])}function Rt(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function yt(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Km(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new n(i,t.options)}},jm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,l),new It(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],b=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-f),new It(u,1-g),new It(b,1-p)]:[new It(a,1-l),new It(h,1-f),new It(d,1-g),new It(m,1-p)]}};function Km(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ur=class n extends pa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let S=0;S<c;S++){let x=S*f-r;g.push(x,-v,0),b.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,x=v+c*(p+1),y=v+1+c*(p+1),w=v+1+c*p;d.push(S,x,w),d.push(x,y,w)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(b,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fr=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new z,g=new It;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let b=0;b<s;b++){let m=b*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,x=v+i+1,y=v+i+2,w=v+1;a.push(S,x,w),a.push(x,y,w)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hs=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,u=new z,d=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,x=o+S*a,y=t*Math.cos(x),w=Math.sqrt(t*t-y*y),_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let E=M/e,A=s+E*r;f.x=-w*Math.cos(A),f.y=y,f.z=w*Math.sin(A),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(E+_,1-S),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=h[p][v+1],x=h[p][v],y=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(S,x,w),(p!==i-1||l<Math.PI)&&d.push(x,y,w)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(b,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Or=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,d=new z,g=new z;for(let b=0;b<=i;b++){let m=o+b/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let p=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,S=(s+1)*(b-1)+m,x=(s+1)*b+m;l.push(p,v,x),l.push(v,S,x)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function us(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=us(n[e]);for(let s in i)t[s]=i[s]}return t}function zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $m(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Ff={clone:us,merge:fn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new It().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Br=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var is=class extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ba=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ii=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends Ii{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-i;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,l=2*i-e;break;case Fc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),b=g*g,m=b*g,p=-u*m+2*u*b-u*g,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,S=(-1-d)*m+(1.5+d)*b+.5*g,x=d*m-d*b;for(let y=0;y!==a;++y)r[y]=p*o[h+y]+v*o[c+y]+S*o[l+y]+x*o[f+y];return r}},Ta=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Aa=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends Ii{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),b=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let b=o[c+g],m=o[l+g],p=d*u+g*2,v=f[p],S=f[p+1],x=t*u+g*2,y=h[x],w=h[x+1],_=n0(i,e,v,y,s);r[g]=Of(_,b,S,w,m)}return r}};function Of(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function e0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function n0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Of(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yo(t.settings)&&(i.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return oe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yo(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yo(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let b=e[f+g];if(b!==e[u+g]||b!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=oa;var Li=class extends In{constructor(t,e,i){super(t,e,i)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=dr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ra.prototype.ValueTypeName="number";var Pa=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},kr=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends In{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=dr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new La,Da=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new ue,Hu=new z,Wu=new z,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new un,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new z,Jo=new on,jn=new z,Gr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zo,Jo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new z,Xu=new It,qu=new It,en=class extends Gr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ni=class extends Gr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Na{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ss=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Is=-90,Ls=1,Ws=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new en(Is,Ls,t,e);r.layers=this.layers,this.add(r);let o=new en(Is,Ls,t,e);o.layers=this.layers,this.add(o);let a=new en(Is,Ls,t,e);a.layers=this.layers,this.add(a);let l=new en(Is,Ls,t,e);l.layers=this.layers,this.add(l);let c=new en(Is,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ua=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",i0=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",s0="[^"+_h.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",yh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],Gc=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Gc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var Xs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Wr=class extends Pi{constructor(t=10,e=10,i=4473924,s=8947848){i=new zt(i),s=new zt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let b=u===r?i:s;b.toArray(c,d),d+=3,b.toArray(c,d),d+=3,b.toArray(c,d),d+=3,b.toArray(c,d),d+=3}let h=new be;h.setAttribute("position",new ae(l,3)),h.setAttribute("color",new ae(c,3));let f=new mi({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Xr=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vh(n,t,e,i){let s=u0(i);switch(e){case oh:return n*t;case Bi:return n*t/s.components*s.byteLength;case Xa:return n*t/s.components*s.byteLength;case ki:return n*t*2/s.components*s.byteLength;case qa:return n*t*2/s.components*s.byteLength;case ah:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Ya:return n*t*4/s.components*s.byteLength;case Jr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Ka:return Math.max(n,16)*Math.max(t,8)/4;case Za:case ja:return Math.max(n,8)*Math.max(t,8)/2;case $a:case Qa:case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case Qr:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _l:case yl:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ml:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case to:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(n){switch(n){case yn:case nh:return{byteLength:1,components:1};case Js:case ih:case Zn:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Yn:case Ga:case Un:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function od(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function d0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let b=f[d];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform float backgroundBlurriness;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,P1=`#define LAMBERT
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
}`,I1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,k1=`#define TOON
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
}`,z1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:k0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:G0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rg,envmap_vertex:J0,fog_vertex:j0,fog_pars_vertex:K0,fog_fragment:$0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:$g,skinbase_vertex:Qg,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:r1,tonemapping_pars_fragment:o1,transmission_fragment:a1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:f1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:x1,cube_frag:_1,depth_vert:y1,depth_frag:v1,distance_vert:M1,distance_frag:b1,equirect_vert:S1,equirect_frag:w1,linedashed_vert:T1,linedashed_frag:A1,meshbasic_vert:E1,meshbasic_frag:C1,meshlambert_vert:R1,meshlambert_frag:P1,meshmatcap_vert:I1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:k1,meshtoon_frag:z1,points_vert:V1,points_frag:G1,shadow_vert:H1,shadow_frag:W1,sprite_vert:X1,sprite_frag:q1},jt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ni={basic:{uniforms:fn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:fn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:fn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:fn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:fn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:fn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:fn([jt.points,jt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:fn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:fn([jt.common,jt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:fn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:fn([jt.sprite,jt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:fn([jt.common,jt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:fn([jt.lights,jt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var wl={r:0,b:0,g:0},Y1=new ue,ad=new de;ad.set(-1,0,0,0,1,0,0,0,1);function Z1(n,t,e,i,s,r){let o=new zt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=t.get(S,x)}return S}function g(v){let S=!1,x=d(v);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(v,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new Fe(new zs(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:us(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ad),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ce,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fe(new qn(2,2),new qe({name:"BackgroundMaterial",uniforms:us(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(wl,xh(n)),e.buffers.color.setClear(wl.r,wl.g,wl.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:b,dispose:p}}function J1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,L,I,T,R){let O=!1,D=f(P,T,I,L);r!==D&&(r=D,c(r.object)),O=d(P,T,I,R),O&&g(P,T,I,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(P,L,I,T),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,L,I,T){let R=T.wireframe===!0,O=i[L.id];O===void 0&&(O={},i[L.id]=O);let D=P.isInstancedMesh===!0?P.id:0,H=O[D];H===void 0&&(H={},O[D]=H);let U=H[I.id];U===void 0&&(U={},H[I.id]=U);let G=U[R];return G===void 0&&(G=u(l()),U[R]=G),G}function u(P){let L=[],I=[],T=[];for(let R=0;R<e;R++)L[R]=0,I[R]=0,T[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:T,object:P,attributes:{},index:null}}function d(P,L,I,T){let R=r.attributes,O=L.attributes,D=0,H=I.getAttributes();for(let U in H)if(H[U].location>=0){let V=R[U],X=O[U];if(X===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;D++}return r.attributesNum!==D||r.index!==T}function g(P,L,I,T){let R={},O=L.attributes,D=0,H=I.getAttributes();for(let U in H)if(H[U].location>=0){let V=O[U];V===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),R[U]=X,D++}r.attributes=R,r.attributesNum=D,r.index=T}function b(){let P=r.newAttributes;for(let L=0,I=P.length;L<I;L++)P[L]=0}function m(P){p(P,0)}function p(P,L){let I=r.newAttributes,T=r.enabledAttributes,R=r.attributeDivisors;I[P]=1,T[P]===0&&(n.enableVertexAttribArray(P),T[P]=1),R[P]!==L&&(n.vertexAttribDivisor(P,L),R[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let I=0,T=L.length;I<T;I++)L[I]!==P[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function S(P,L,I,T,R,O,D){D===!0?n.vertexAttribIPointer(P,L,I,R,O):n.vertexAttribPointer(P,L,I,T,R,O)}function x(P,L,I,T){b();let R=T.attributes,O=I.getAttributes(),D=L.defaultAttributeValues;for(let H in O){let U=O[H];if(U.location>=0){let G=R[H];if(G===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let V=G.normalized,X=G.itemSize,Y=t.get(G);if(Y===void 0)continue;let B=Y.buffer,q=Y.type,st=Y.bytesPerElement,ht=q===n.INT||q===n.UNSIGNED_INT||G.gpuType===Ga;if(G.isInterleavedBufferAttribute){let pt=G.data,Mt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Ot=G.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Lt=0;Lt<U.locationSize;Lt++)p(U.location+Lt,pt.meshPerAttribute);P.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Lt=0;Lt<U.locationSize;Lt++)m(U.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Lt=0;Lt<U.locationSize;Lt++)S(U.location+Lt,X/U.locationSize,q,V,Mt*st,(Ot+X/U.locationSize*Lt)*st,ht)}else{if(G.isInstancedBufferAttribute){for(let pt=0;pt<U.locationSize;pt++)p(U.location+pt,G.meshPerAttribute);P.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pt=0;pt<U.locationSize;pt++)m(U.location+pt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let pt=0;pt<U.locationSize;pt++)S(U.location+pt,X/U.locationSize,q,V,X*st,X/U.locationSize*pt*st,ht)}}else if(D!==void 0){let V=D[H];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}v()}function y(){E();for(let P in i){let L=i[P];for(let I in L){let T=L[I];for(let R in T){let O=T[R];for(let D in O)h(O[D].object),delete O[D];delete T[R]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let I in L){let T=L[I];for(let R in T){let O=T[R];for(let D in O)h(O[D].object),delete O[D];delete T[R]}}delete i[P.id]}function _(P){for(let L in i){let I=i[L];for(let T in I){let R=I[T];if(R[P.id]===void 0)continue;let O=R[P.id];for(let D in O)h(O[D].object),delete O[D];delete R[P.id]}}}function M(P){for(let L in i){let I=i[L],T=P.isInstancedMesh===!0?P.id:0,R=I[T];if(R!==void 0){for(let O in R){let D=R[O];for(let H in D)h(D[H].object),delete D[H];delete R[O]}delete I[T],Object.keys(I).length===0&&delete i[L]}}}function E(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function j1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function K1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Jn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==yn&&_!==Un&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:y,samples:w}}function $1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new En,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,S=v*4,x=p.clippingState||null;l.value=x,x=h(g,u,S,d);for(let y=0;y!==S;++y)x[y]=e[y];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==b;++S,x+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var so=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:os});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===mn&&(e.minFilter=He),new Ws(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},kf=256,Q1=3,tx=20,ld=256,cd=16,ex=3,nx=new z,ix=new zt,Al=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Fe(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(ix));let m=new Ws(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,ph(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Zs?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),i=Math.log2(t)-Q1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sx(),this._integrationMaterial=rx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ex)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function zf(n,t,e){return new so(n,{minFilter:mn,generateMipmaps:t,type:Zn,colorSpace:pr,depthBuffer:e})}function ro(n,t,e){return new qe({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:pn,blending:os,depthTest:!1,depthWrite:!1})}function sx(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function rx(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function ox(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tx}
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
	`)}function Vf(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gf(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ax(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ka||d===za)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new so(g.height);return b.fromEquirectangularTexture(n,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===ka||d===za,b=d===ls||d===Zs;if(g||b){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Al(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new Al(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===ka?u.mapping=ls:d===za&&(u.mapping=Zs),u}function l(u){let d=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function lx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lr("WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)t.update(b[m],n.ARRAY_BUFFER)}function f(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=b!==null?b.array.length:m.array.length/3-1,S=m.count>=65535?br:Mr,x=new S(Math.ceil(v/3)*6,1),y=x.array;if(b!==null){let _=b.array;p=b.version;for(let M=0,E=0;M<v;M+=3){let A=_[M+0],P=_[M+1],L=_[M+2];y[E++]=A,y[E++]=P,y[E++]=P,y[E++]=L,y[E++]=L,y[E++]=A}}else{p=m.version;for(let _=0,M=0;_<v;_+=3){let E=_+0,A=_+1,P=_+2;y[M++]=E,y[M++]=A,y[M++]=A,y[M++]=P,y[M++]=P,y[M++]=E}}x.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,x)}function u(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function hx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];e.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ux(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,t,e){let i=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let x=a.attributes.position.count*S,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*y*4*f),_=new xr(w,x,y,f);_.type=Un,_.needsUpdate=!0;let M=S*4;for(let A=0;A<f;A++){let P=m[A],L=p[A],I=v[A],T=x*y*4*A;for(let R=0;R<P.count;R++){let O=R*M;d===!0&&(s.fromBufferAttribute(P,R),w[T+O+0]=s.x,w[T+O+1]=s.y,w[T+O+2]=s.z,w[T+O+3]=0),g===!0&&(s.fromBufferAttribute(L,R),w[T+O+4]=s.x,w[T+O+5]=s.y,w[T+O+6]=s.z,w[T+O+7]=0),b===!0&&(s.fromBufferAttribute(I,R),w[T+O+8]=s.x,w[T+O+9]=s.y,w[T+O+10]=s.z,w[T+O+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new It(x,y)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var px={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function mx(n,t,e,i,s,r){let o=new dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,f),d=new Ni(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,v=null,S=[],x=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(y,w)}},this.setEffects=function(y){S=y,x=S.length>0&&S[0].isRenderPass===!0;let w=o.width,_=o.height;S.length>0&&a===null&&(a=new dn(w,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(w,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(E=>E.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new gi(w,_),r===!0&&(c.format=xi,c.type=cs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let E=0;E<S.length;E++){let A=S[E];A.setSize&&A.setSize(w,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,w){if(m||y.toneMapping===ti&&S.length===0)return!1;if(v=w,w!==null){let _=w.width,M=w.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return x===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(y,w){y.toneMapping=p,m=!0;let _=o,M=a;for(let E=0;E<S.length;E++){let A=S[E];A.enabled!==!1&&(A.render(y,M,_,w),A.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(g!==y.outputColorSpace||b!==y.toneMapping){g=y.outputColorSpace,b=y.toneMapping,f.defines={},Me.getTransfer(g)===Ce&&(f.defines.SRGB_TRANSFER="");let E=px[b];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(v),y.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var hd=new _n,ud=new gi(1,1),fd=new wr(1),dd=new xr,pd=new ca,md=new Sr,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cl(n,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),Je(e,i)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),Je(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),Je(e,i)}}function Sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Rl(n){return n.version===0&&(n.compareFunction=hh,n.needsUpdate=!0),n}function Ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rl(ud):r=hd,e.setTexture2D(t||r,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pd,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rl(fd):r=md,e.setTextureCube(t||r,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dd,s)}function Ux(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return _x;case 35666:return yx;case 35674:return vx;case 35675:return Mx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Fx(n,t){n.uniform1fv(this.addr,t)}function Ox(n,t){let e=Ks(t,this.size,2);n.uniform2fv(this.addr,e)}function Bx(n,t){let e=Ks(t,this.size,3);n.uniform3fv(this.addr,e)}function kx(n,t){let e=Ks(t,this.size,4);n.uniform4fv(this.addr,e)}function zx(n,t){let e=Ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){let e=Ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gx(n,t){let e=Ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hx(n,t){n.uniform1iv(this.addr,t)}function Wx(n,t){n.uniform2iv(this.addr,t)}function Xx(n,t){n.uniform3iv(this.addr,t)}function qx(n,t){n.uniform4iv(this.addr,t)}function Yx(n,t){n.uniform1uiv(this.addr,t)}function Zx(n,t){n.uniform2uiv(this.addr,t)}function Jx(n,t){n.uniform3uiv(this.addr,t)}function jx(n,t){n.uniform4uiv(this.addr,t)}function Kx(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rl(ud):o=hd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $x(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pd,r[o])}function Qx(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rl(fd):o=md;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function t_(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dd,r[o])}function e_(n){switch(n){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return t_}}var Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}},wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Zf(n,t){n.seq.push(t),n.map[t.id]=t}function n_(n,t,e){let i=n.name,s=i.length;for(Mh.lastIndex=0;;){let r=Mh.exec(i),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(e,c===void 0?new Sh(a,n,t):new wh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Th(a),Zf(e,f)),e=f}}}var js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);n_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Jf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var i_=37297,s_=0;function r_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jf=new de;function o_(n){Me._getMatrix(jf,Me.workingColorSpace,n);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case mr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(t),a)}else return r}function a_(n,t){let e=o_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[$c]:"Custom"};function c_(n,t){let e=l_[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new z;function h_(){Me.getLuminanceCoefficients(Tl);let n=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function f_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function io(n){return n!==""}function $f(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(p_,m_)}function m_(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(g_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var __={[rs]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function y_(n){return __[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[Zs]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[Ba]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function S_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=y_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M_(e),f=S_(e),u=u_(e),d=f_(r),g=s.createProgram(),b,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(io).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(io).join(`
`),m.length>0&&(m+=`
`)):(b=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ye.tonemapping_pars_fragment:"",e.toneMapping!==ti?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=Ah(o),o=$f(o,e),o=Qf(o,e),a=Ah(a),a=$f(a,e),a=Qf(a,e),o=td(o),a=td(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+b+o,S=p+m+a,x=Jf(s,s.VERTEX_SHADER,v),y=Jf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(y)||"",T=P.trim(),R=L.trim(),O=I.trim(),D=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,y);else{let U=Kf(s,x,"vertex"),G=Kf(s,y,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+T+`
`+U+`
`+G)}else T!==""?oe("WebGLProgram: Program Info Log:",T):(R===""||O==="")&&(H=!1);H&&(A.diagnostics={runnable:D,programLog:T,vertexShader:{log:R,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(y),_=new js(s,g),M=d_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,i_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}var T_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ch(t),e.set(t,i)),i}},Ch=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function A_(n){return n===ki||n===Qr||n===to}function E_(n,t,e,i,s,r){let o=new _r,a=new Eh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,E,A,P,L){let I=A.fog,T=P.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||R,O),H=u[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&oe("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let G=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,V=G!==void 0?G.length:0,X=0;T.morphAttributes.position!==void 0&&(X=1),T.morphAttributes.normal!==void 0&&(X=2),T.morphAttributes.color!==void 0&&(X=3);let Y,B,q,st;if(H){let Bt=ni[H];Y=Bt.vertexShader,B=Bt.fragmentShader}else{Y=_.vertexShader,B=_.fragmentShader;let Bt=a.getVertexShaderStage(_),le=a.getFragmentShaderStage(_);a.update(_,Bt,le),q=Bt.id,st=le.id}let ht=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Mt=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,Lt=!!_.map,Rt=!!_.matcap,yt=!!D,dt=yt&&D.isPMREMTexture===!0,Et=!!_.aoMap,At=!!_.lightMap,Pt=!!_.bumpMap&&_.wireframe===!1,Dt=!!_.normalMap,Ct=!!_.displacementMap,Nt=!!_.emissiveMap,Ht=!!_.metalnessMap,Wt=!!_.roughnessMap,re=_.anisotropy>0,k=_.clearcoat>0,gt=_.diffuseRoughness>0,nt=_.dispersion>0,_t=_.retroreflectivity>0,et=_.iridescence>0,wt=_.sheen>0,xt=_.transmission>0,at=re&&!!_.anisotropyMap,F=k&&!!_.clearcoatMap,C=k&&!!_.clearcoatNormalMap,$=k&&!!_.clearcoatRoughnessMap,ut=gt&&!!_.diffuseRoughnessMap,Z=et&&!!_.iridescenceMap,K=et&&!!_.iridescenceThicknessMap,lt=wt&&!!_.sheenColorMap,j=wt&&!!_.sheenRoughnessMap,rt=!!_.specularMap,vt=!!_.specularColorMap,W=!!_.specularIntensityMap,it=xt&&!!_.transmissionMap,tt=xt&&!!_.thicknessMap,mt=!!_.gradientMap,Tt=!!_.alphaMap,bt=_.alphaTest>0,Vt=!!_.alphaHash,Qt=!!_.extensions,St=ti;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(St=n.toneMapping);let Ut=dt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,te={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:B,defines:_.defines,customVertexShaderID:q,customFragmentShaderID:st,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&P.instanceColor!==null,instancingMorph:Mt&&P.morphTexture!==null,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:Rt,envMap:yt,envMapMode:yt&&D.mapping,envMapPMREM:dt,envMapMaxLod:dt?Ut.length-1:null,envMapSize:dt?Ut[0].width:null,aoMap:Et,lightMap:At,bumpMap:Pt,normalMap:Dt,displacementMap:Ct,emissiveMap:Nt,normalMapObjectSpace:Dt&&_.normalMapType===xf,normalMapTangentSpace:Dt&&_.normalMapType===eo,packedNormalMap:Dt&&_.normalMapType===eo&&A_(_.normalMap.format),metalnessMap:Ht,roughnessMap:Wt,anisotropy:re,anisotropyMap:at,clearcoat:k,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:$,diffuseRoughness:gt,diffuseRoughnessMap:ut,dispersion:nt,retroreflection:_t,iridescence:et,iridescenceMap:Z,iridescenceThicknessMap:K,sheen:wt,sheenColorMap:lt,sheenRoughnessMap:j,specularMap:rt,specularColorMap:vt,specularIntensityMap:W,transmission:xt,transmissionMap:it,thicknessMap:tt,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:bt,alphaHash:Vt,combine:_.combine,mapUv:Lt&&d(_.map.channel),aoMapUv:Et&&d(_.aoMap.channel),lightMapUv:At&&d(_.lightMap.channel),bumpMapUv:Pt&&d(_.bumpMap.channel),normalMapUv:Dt&&d(_.normalMap.channel),displacementMapUv:Ct&&d(_.displacementMap.channel),emissiveMapUv:Nt&&d(_.emissiveMap.channel),metalnessMapUv:Ht&&d(_.metalnessMap.channel),roughnessMapUv:Wt&&d(_.roughnessMap.channel),anisotropyMapUv:at&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:K&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:vt&&d(_.specularColorMap.channel),specularIntensityMapUv:W&&d(_.specularIntensityMap.channel),transmissionMapUv:it&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:Tt&&d(_.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Dt||re),vertexNormals:!!T.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!T.attributes.uv&&(Lt||Tt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||T.attributes.normal===void 0&&Dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:St,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function b(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)M.push(E),M.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let M=u[_.type],E;if(M){let A=ni[M];E=Ff.clone(A.uniforms)}else E=_.uniforms;return E}function S(_,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new w_(n,M,_,s),c.push(E),h.set(M,E)),E}function x(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:y,programs:c,dispose:w}}function C_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function R_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function id(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,b,m,p){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:p},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=o(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=m,v.group=p),t++,v}function l(u,d,g,b,m,p,v){v.reversedDepth===!0&&(m=-m);let S=a(u,d,g,b,m,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,d,g,b,m,p){let v=a(u,d,g,b,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||R_),i.length>1&&i.sort(d||nd),s.length>1&&s.sort(d||nd)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new id,n.set(i,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new zt};break;case"SpotLight":e={position:new z,direction:new z,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var D_=0;function N_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U_(n){let t=new I_,e=L_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ue,o=new ue;function a(c){let h=0,f=0,u=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,v=0,S=0,x=0,y=0,w=0,_=0,M=0,E=0,A=0;c.sort(N_);for(let L=0,I=c.length;L<I;L++){let T=c[L],R=T.color,O=T.intensity,D=T.distance,H=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ki?H=T.shadow.map.texture:H=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=R.r*O,f+=R.g*O,u+=R.b*O;else if(T.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(T.sh.coefficients[U],O);A++}else if(T.isSunLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=V,i.sunShadowMap[g]=H;let X=G.getViewportCount();for(let Y=0;Y<X;Y++)i.sunShadowMatrix[b+Y]=G.getMatrix(Y),i.sunShadowCascade[b+Y]=G._cascadeData[Y];b+=X,g++}i.sun[d]=U,d++}else if(T.isDirectionalLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=T.shadow.matrix,y++}i.directional[m]=U,m++}else if(T.isSpotLight){let U=t.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(R).multiplyScalar(O),U.distance=D,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,i.spot[v]=U;let G=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,G.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[v]=G.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=H,_++}v++}else if(T.isRectAreaLight){let U=t.get(T);U.color.copy(R).multiplyScalar(O),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),i.rectArea[S]=U,S++}else if(T.isPointLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let G=T.shadow,V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=T.shadow.matrix,w++}i.point[p]=U,p++}else if(T.isHemisphereLight){let U=t.get(T);U.skyColor.copy(T.color).multiplyScalar(O),U.groundColor.copy(T.groundColor).multiplyScalar(O),i.hemi[x]=U,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=jt.LTC_FLOAT_1,i.rectAreaLTC2=jt.LTC_FLOAT_2):(i.rectAreaLTC1=jt.LTC_HALF_1,i.rectAreaLTC2=jt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==x||P.numSunShadows!==g||P.numDirectionalShadows!==y||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=x,P.numSunShadows=g,P.numDirectionalShadows=y,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=A,i.version=D_++)}function l(c,h){let f=0,u=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let x=c[v];if(x.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(x.isSpotLight){let y=i.spot[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let y=i.rectArea[b];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),b++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function sd(n){let t=new U_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sd(n),t.set(s,[a])):r>=o.length?(a=new sd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`,k_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],z_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rd=new ue,no=new z,bh=new z;function V_(n,t,e){let i=new un,s=new It,r=new It,o=new Le,a=new ba,l=new Sa,c={},h=e.maxTextureSize,f={[Oi]:pn,[pn]:Oi,[Ne]:Ne},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let p=this.type;this.render=function(w,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ju&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let E=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(os),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=p!==this.type;I&&_.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(R=>R.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,R=w.length;T<R;T++){let O=w[T],D=O.shadow;if(D===void 0){oe("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();s.multiply(H),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,D.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||I===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===qs){if(O.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new dn(s.x,s.y,{format:ki,type:Zn,minFilter:He,magFilter:He,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new gi(s.x,s.y,Un),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=di,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn}else O.isPointLight?(D.map=new so(s.x),D.map.depthTexture=new wr(s.x,Yn)):(D.map=new dn(s.x,s.y),D.map.depthTexture=new gi(s.x,s.y,Yn)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=di,this.type===rs?(D.map.depthTexture.compareFunction=U?ch:lh,D.map.depthTexture.minFilter=He,D.map.depthTexture.magFilter=He):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let G=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,M);let V=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let X=0;X<G;X++){let Y=D.getCamera(X);if(O.isPointLight){let B=D.camera,q=D.matrix,st=O.distance||B.far;st!==B.far&&(B.far=st,B.updateProjectionMatrix()),no.setFromMatrixPosition(O.matrixWorld),B.position.copy(no),bh.copy(B.position),bh.add(k_[X]),B.up.copy(z_[X]),B.lookAt(bh),B.updateMatrixWorld(),q.makeTranslation(-no.x,-no.y,-no.z),rd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),D._frustum.setFromProjectionMatrix(rd,B.coordinateSystem,B.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,X),n.clear();else{X===0&&(n.setRenderTarget(D.map),n.clear());let B=D.getViewport(X);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(o)}i=D.getFrustum(X),x(_,M,Y,O,V,this.type)}D.isPointLightShadow!==!0&&this.type===qs&&v(D,M),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,A,P)};function v(w,_){let M=t.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:ki,type:Zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,M,u,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,M,d,b,null)}function S(w,_,M,E){let A=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=A.uuid,I=_.uuid,T=c[L];T===void 0&&(T={},c[L]=T);let R=T[I];R===void 0&&(R=A.clone(),T[I]=R,_.addEventListener("dispose",y)),A=R}if(A.visible=_.visible,A.wireframe=_.wireframe,E===qs?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=n.properties.get(A);L.light=M}return A}function x(w,_,M,E,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===qs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let T=t.update(w),R=w.material;if(Array.isArray(R)){let O=T.groups;for(let D=0,H=O.length;D<H;D++){let U=O[D],G=R[U.materialIndex];if(G&&G.visible){let V=S(w,G,E,P);w.onBeforeShadow(n,w,_,M,T,V,U),n.renderBufferDirect(M,null,T,V,w,U),w.onAfterShadow(n,w,_,M,T,V,U)}}}else if(R.visible){let O=S(w,R,E,P);w.onBeforeShadow(n,w,_,M,T,O,null),n.renderBufferDirect(M,null,T,O,w,null),w.onAfterShadow(n,w,_,M,T,O,null)}}let I=w.children;for(let T=0,R=I.length;T<R;T++)x(I[T],_,M,E,A,P)}function y(w){w.target.removeEventListener("dispose",y);for(let M in c){let E=c[M],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function G_(n,t){function e(){let W=!1,it=new Le,tt=null,mt=new Le(0,0,0,0);return{setMask:function(Tt){tt!==Tt&&!W&&(n.colorMask(Tt,Tt,Tt,Tt),tt=Tt)},setLocked:function(Tt){W=Tt},setClear:function(Tt,bt,Vt,Qt,St){St===!0&&(Tt*=Qt,bt*=Qt,Vt*=Qt),it.set(Tt,bt,Vt,Qt),mt.equals(it)===!1&&(n.clearColor(Tt,bt,Vt,Qt),mt.copy(it))},reset:function(){W=!1,tt=null,mt.set(-1,0,0,0)}}}function i(){let W=!1,it=!1,tt=null,mt=null,Tt=null;return{setReversed:function(bt){if(it!==bt){let Vt=t.get("EXT_clip_control");bt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),it=bt;let Qt=Tt;Tt=null,this.setClear(Qt)}},getReversed:function(){return it},setTest:function(bt){bt?pt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(bt){tt!==bt&&!W&&(n.depthMask(bt),tt=bt)},setFunc:function(bt){if(it&&(bt=Cf[bt]),mt!==bt){switch(bt){case $o:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case ta:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=bt}},setLocked:function(bt){W=bt},setClear:function(bt){Tt!==bt&&(Tt=bt,it&&(bt=1-bt),n.clearDepth(bt))},reset:function(){W=!1,tt=null,mt=null,Tt=null,it=!1}}}function s(){let W=!1,it=null,tt=null,mt=null,Tt=null,bt=null,Vt=null,Qt=null,St=null;return{setTest:function(Ut){W||(Ut?pt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(Ut){it!==Ut&&!W&&(n.stencilMask(Ut),it=Ut)},setFunc:function(Ut,te,Bt){(tt!==Ut||mt!==te||Tt!==Bt)&&(n.stencilFunc(Ut,te,Bt),tt=Ut,mt=te,Tt=Bt)},setOp:function(Ut,te,Bt){(bt!==Ut||Vt!==te||Qt!==Bt)&&(n.stencilOp(Ut,te,Bt),bt=Ut,Vt=te,Qt=Bt)},setLocked:function(Ut){W=Ut},setClear:function(Ut){St!==Ut&&(n.clearStencil(Ut),St=Ut)},reset:function(){W=!1,it=null,tt=null,mt=null,Tt=null,bt=null,Vt=null,Qt=null,St=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,S=null,x=null,y=null,w=null,_=null,M=new zt(0,0,0),E=0,A=!1,P=null,L=null,I=null,T=null,R=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=H>=2);let G=null,V={},X=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),B=new Le().fromArray(X),q=new Le().fromArray(Y);function st(W,it,tt,mt){let Tt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(W,bt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<tt;Vt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(it+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return bt}let ht={};ht[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(Ns),Pt(!1),Dt(Wc),pt(n.CULL_FACE),Et(os);function pt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function Mt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Ot(W,it){return u[W]!==it?(n.bindFramebuffer(W,it),u[W]=it,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Lt(W,it){let tt=g,mt=!1;if(W){tt=d.get(it),tt===void 0&&(tt=[],d.set(it,tt));let Tt=W.textures;if(tt.length!==Tt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Vt=Tt.length;bt<Vt;bt++)tt[bt]=n.COLOR_ATTACHMENT0+bt;tt.length=Tt.length,mt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,mt=!0);mt&&n.drawBuffers(tt)}function Rt(W){return b!==W?(n.useProgram(W),b=W,!0):!1}let yt={[as]:n.FUNC_ADD,[ju]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};yt[$u]=n.MIN,yt[Qu]=n.MAX;let dt={[tf]:n.ZERO,[Oa]:n.ONE,[ef]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[lf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[sf]:n.DST_ALPHA,[nf]:n.ONE_MINUS_SRC_COLOR,[Yr]:n.ONE_MINUS_SRC_ALPHA,[af]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[ff]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(W,it,tt,mt,Tt,bt,Vt,Qt,St,Ut){if(W===os){m===!0&&(Mt(n.BLEND),m=!1);return}if(m===!1&&(pt(n.BLEND),m=!0),W!==Fa){if(W!==p||Ut!==A){if((v!==as||y!==as)&&(n.blendEquation(n.FUNC_ADD),v=as,y=as),Ut)switch(W){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",W);break}else switch(W){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",W);break}S=null,x=null,w=null,_=null,M.set(0,0,0),E=0,p=W,A=Ut}return}Tt=Tt||it,bt=bt||tt,Vt=Vt||mt,(it!==v||Tt!==y)&&(n.blendEquationSeparate(yt[it],yt[Tt]),v=it,y=Tt),(tt!==S||mt!==x||bt!==w||Vt!==_)&&(n.blendFuncSeparate(dt[tt],dt[mt],dt[bt],dt[Vt]),S=tt,x=mt,w=bt,_=Vt),(Qt.equals(M)===!1||St!==E)&&(n.blendColor(Qt.r,Qt.g,Qt.b,St),M.copy(Qt),E=St),p=W,A=!1}function At(W,it){W.side===Ne?Mt(n.CULL_FACE):pt(n.CULL_FACE);let tt=W.side===pn;it&&(tt=!tt),Pt(tt),W.blending===Ys&&W.transparent===!1?Et(os):Et(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let mt=W.stencilWrite;a.setTest(mt),mt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Nt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(W){P!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),P=W)}function Dt(W){W!==Yu?(pt(n.CULL_FACE),W!==L&&(W===Wc?n.cullFace(n.BACK):W===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),L=W}function Ct(W){W!==I&&(D&&n.lineWidth(W),I=W)}function Nt(W,it,tt){W?(pt(n.POLYGON_OFFSET_FILL),(T!==it||R!==tt)&&(T=it,R=tt,o.getReversed()&&(it=-it,tt=-tt),n.polygonOffset(it,tt))):Mt(n.POLYGON_OFFSET_FILL)}function Ht(W){W?pt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function Wt(W){W===void 0&&(W=n.TEXTURE0+O-1),G!==W&&(n.activeTexture(W),G=W)}function re(W,it,tt){tt===void 0&&(G===null?tt=n.TEXTURE0+O-1:tt=G);let mt=V[tt];mt===void 0&&(mt={type:void 0,texture:void 0},V[tt]=mt),(mt.type!==W||mt.texture!==it)&&(G!==tt&&(n.activeTexture(tt),G=tt),n.bindTexture(W,it||ht[W]),mt.type=W,mt.texture=it)}function k(){let W=V[G];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function gt(){try{n.compressedTexImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function _t(){try{n.texSubImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function et(){try{n.texSubImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function at(){try{n.texStorage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function F(){try{n.texStorage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function C(){try{n.texImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function $(){try{n.texImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function ut(W){return f[W]!==void 0?f[W]:n.getParameter(W)}function Z(W,it){f[W]!==it&&(n.pixelStorei(W,it),f[W]=it)}function K(W){B.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),B.copy(W))}function lt(W){q.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),q.copy(W))}function j(W,it){let tt=c.get(it);tt===void 0&&(tt=new WeakMap,c.set(it,tt));let mt=tt.get(W);mt===void 0&&(mt=n.getUniformBlockIndex(it,W.name),n.uniformBlockBinding(it,mt,mt),tt.set(W,mt))}function rt(W,it,tt){let Tt=c.get(it).get(W);l[Tt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,tt),l[Tt]=tt)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,V={},u={},l={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,S=null,x=null,y=null,w=null,_=null,M=new zt(0,0,0),E=0,A=!1,P=null,L=null,I=null,T=null,R=null,B.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Mt,bindFramebuffer:Ot,drawBuffers:Lt,useProgram:Rt,setBlending:Et,setMaterial:At,setFlipSided:Pt,setCullFace:Dt,setLineWidth:Ct,setPolygonOffset:Nt,setScissorTest:Ht,activeTexture:Wt,bindTexture:re,unbindTexture:k,compressedTexImage2D:gt,compressedTexImage3D:nt,texImage2D:C,texImage3D:$,pixelStorei:Z,getParameter:ut,updateUBOMapping:j,uniformBlockBinding:rt,texStorage2D:at,texStorage3D:F,texSubImage2D:_t,texSubImage3D:et,compressedTexSubImage2D:wt,compressedTexSubImage3D:xt,scissor:K,viewport:lt,reset:vt}}function H_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,b=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,C){return m?new OffscreenCanvas(F,C):gr("canvas")}function v(F,C,$){let ut=1,Z=at(F);if((Z.width>$||Z.height>$)&&(ut=$/Math.max(Z.width,Z.height)),ut<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let K=Math.floor(ut*Z.width),lt=Math.floor(ut*Z.height);u===void 0&&(u=p(K,lt));let j=C?p(K,lt):u;return j.width=K,j.height=lt,j.getContext("2d").drawImage(F,0,0,K,lt),oe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+lt+")."),j}else return"data"in F&&oe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),F;return F}function S(F){return F.generateMipmaps}function x(F){n.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(F,C,$,ut,Z,K=!1){if(F!==null){if(n[F]!==void 0)return n[F];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let lt;ut&&(lt=t.get("EXT_texture_norm16"),lt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=C;if(C===n.RED&&($===n.FLOAT&&(j=n.R32F),$===n.HALF_FLOAT&&(j=n.R16F),$===n.UNSIGNED_BYTE&&(j=n.R8),$===n.UNSIGNED_SHORT&&lt&&(j=lt.R16_EXT),$===n.SHORT&&lt&&(j=lt.R16_SNORM_EXT)),C===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.R8UI),$===n.UNSIGNED_SHORT&&(j=n.R16UI),$===n.UNSIGNED_INT&&(j=n.R32UI),$===n.BYTE&&(j=n.R8I),$===n.SHORT&&(j=n.R16I),$===n.INT&&(j=n.R32I)),C===n.RG&&($===n.FLOAT&&(j=n.RG32F),$===n.HALF_FLOAT&&(j=n.RG16F),$===n.UNSIGNED_BYTE&&(j=n.RG8),$===n.UNSIGNED_SHORT&&lt&&(j=lt.RG16_EXT),$===n.SHORT&&lt&&(j=lt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.RG8UI),$===n.UNSIGNED_SHORT&&(j=n.RG16UI),$===n.UNSIGNED_INT&&(j=n.RG32UI),$===n.BYTE&&(j=n.RG8I),$===n.SHORT&&(j=n.RG16I),$===n.INT&&(j=n.RG32I)),C===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.RGB8UI),$===n.UNSIGNED_SHORT&&(j=n.RGB16UI),$===n.UNSIGNED_INT&&(j=n.RGB32UI),$===n.BYTE&&(j=n.RGB8I),$===n.SHORT&&(j=n.RGB16I),$===n.INT&&(j=n.RGB32I)),C===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),$===n.UNSIGNED_INT&&(j=n.RGBA32UI),$===n.BYTE&&(j=n.RGBA8I),$===n.SHORT&&(j=n.RGBA16I),$===n.INT&&(j=n.RGBA32I)),C===n.RGB&&($===n.UNSIGNED_SHORT&&lt&&(j=lt.RGB16_EXT),$===n.SHORT&&lt&&(j=lt.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),C===n.RGBA){let rt=K?mr:Me.getTransfer(Z);$===n.FLOAT&&(j=n.RGBA32F),$===n.HALF_FLOAT&&(j=n.RGBA16F),$===n.UNSIGNED_BYTE&&(j=rt===Ce?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&lt&&(j=lt.RGBA16_EXT),$===n.SHORT&&lt&&(j=lt.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(F,C){let $;return F?C===null||C===Yn||C===cs?$=n.DEPTH24_STENCIL8:C===Un?$=n.DEPTH32F_STENCIL8:C===Js&&($=n.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yn||C===cs?$=n.DEPTH_COMPONENT24:C===Un?$=n.DEPTH_COMPONENT32F:C===Js&&($=n.DEPTH_COMPONENT16),$}function M(F,C){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==nn&&F.minFilter!==He?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){let C=new WeakRef(F);i.get(F).__ref=C,g.add(C),b.register(F,C,C)}function A(F){let C=i.get(F).__ref;C!==void 0&&(g.delete(C),b.unregister(C))}function P(F){I(F.target)}function L(F){T(F.target)}function I(F){F.removeEventListener("dispose",P),A(F),O(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function T(F){F.removeEventListener("dispose",L),A(F),H(F)}function R(){for(let F of g){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?T(C):I(C))}g.clear(),f.clear()}function O(F){let C=i.get(F);if(C.__webglInit===void 0)return;let $=F.source,ut=d.get($);if(ut){let Z=ut[C.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&D(F),Object.keys(ut).length===0&&d.delete($)}i.remove(F)}function D(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let $=F.source,ut=d.get($);delete ut[C.__cacheKey],o.memory.textures--}function H(F){let C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&I($),F.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let K=0;K<C.__webglFramebuffer[Z].length;K++)n.deleteFramebuffer(C.__webglFramebuffer[Z][K]);else n.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)n.deleteFramebuffer(C.__webglFramebuffer[Z]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ut=F.textures;for(let Z=0,K=ut.length;Z<K;Z++){let lt=i.get(ut[Z]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(ut[Z])}i.remove(F)}let U=0;function G(){U=0}function V(){return U}function X(F){U=F}function Y(){let F=U;return F>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,F}function B(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function q(F,C){let $=i.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let ut=F.image;if(ut===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{At($,F,C);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+C)}function st(F,C){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){At($,F,C);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+C)}function ht(F,C){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){At($,F,C);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+C)}function pt(F,C){let $=i.get(F);if(F.version>0&&$.__version!==F.version){Pt($,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+C)}let Mt={[Ri]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},Ot={[nn]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[He]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[mn]:n.LINEAR_MIPMAP_LINEAR},Lt={[yf]:n.NEVER,[hh]:n.ALWAYS,[vf]:n.LESS,[lh]:n.LEQUAL,[Mf]:n.EQUAL,[ch]:n.GEQUAL,[bf]:n.GREATER,[Sf]:n.NOTEQUAL};function Rt(F,C){if(C.type===Un&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===He||C.magFilter===Va||C.magFilter===Zr||C.magFilter===mn||C.minFilter===He||C.minFilter===Va||C.minFilter===Zr||C.minFilter===mn)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Mt[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Mt[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Mt[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Ot[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Ot[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===nn||C.minFilter!==Zr&&C.minFilter!==mn||C.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function yt(F,C){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",P),E(C));let ut=C.source,Z=d.get(ut);Z===void 0&&(Z={},d.set(ut,Z));let K=B(C);if(K!==F.__cacheKey){Z[K]===void 0&&(Z[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Z[K].usedTimes++;let lt=Z[F.__cacheKey];lt!==void 0&&(Z[F.__cacheKey].usedTimes--,lt.usedTimes===0&&D(C)),F.__cacheKey=K,F.__webglTexture=Z[K].texture}return $}function dt(F,C,$){return Math.floor(Math.floor(F/$)/C)}function Et(F,C,$,ut){let K=F.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,$,ut,C.data);else{K.sort((W,it)=>W.start-it.start);let lt=0;for(let W=1;W<K.length;W++){let it=K[lt],tt=K[W],mt=it.start+it.count,Tt=dt(tt.start,C.width,4),bt=dt(it.start,C.width,4);tt.start<=mt+1&&Tt===bt&&dt(tt.start+tt.count-1,C.width,4)===Tt?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++lt,K[lt]=tt)}K.length=lt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let W=0,it=K.length;W<it;W++){let tt=K[W],mt=Math.floor(tt.start/4),Tt=Math.ceil(tt.count/4),bt=mt%C.width,Vt=Math.floor(mt/C.width),Qt=Tt,St=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Vt,Qt,St,$,ut,C.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function At(F,C,$){let ut=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ut=n.TEXTURE_3D);let Z=yt(F,C),K=C.source;e.bindTexture(ut,F.__webglTexture,n.TEXTURE0+$);let lt=i.get(K);if(K.version!==lt.__version||Z===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let St=Me.getPrimaries(Me.workingColorSpace),Ut=C.colorSpace===_i?null:Me.getPrimaries(C.colorSpace),te=C.colorSpace===_i||St===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let rt=v(C.image,!1,s.maxTextureSize);rt=xt(C,rt);let vt=r.convert(C.format,C.colorSpace),W=r.convert(C.type),it=w(C.internalFormat,vt,W,C.normalized,C.colorSpace,C.isVideoTexture);Rt(ut,C);let tt,mt=C.mipmaps,Tt=C.isVideoTexture!==!0,bt=lt.__version===void 0||Z===!0,Vt=K.dataReady,Qt=M(C,rt);if(C.isDepthTexture)it=_(C.format===xi,C.type),bt&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,it,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,it,rt.width,rt.height,0,vt,W,null));else if(C.isDataTexture)if(mt.length>0){Tt&&bt&&e.texStorage2D(n.TEXTURE_2D,Qt,it,mt[0].width,mt[0].height);for(let St=0,Ut=mt.length;St<Ut;St++)tt=mt[St],Tt?Vt&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,tt.width,tt.height,vt,W,tt.data):e.texImage2D(n.TEXTURE_2D,St,it,tt.width,tt.height,0,vt,W,tt.data);C.generateMipmaps=!1}else Tt?(bt&&e.texStorage2D(n.TEXTURE_2D,Qt,it,rt.width,rt.height),Vt&&Et(C,rt,vt,W)):e.texImage2D(n.TEXTURE_2D,0,it,rt.width,rt.height,0,vt,W,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Tt&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,it,mt[0].width,mt[0].height,rt.depth);for(let St=0,Ut=mt.length;St<Ut;St++)if(tt=mt[St],C.format!==Jn)if(vt!==null)if(Tt){if(Vt)if(C.layerUpdates.size>0){let te=vh(tt.width,tt.height,C.format,C.type);for(let Bt of C.layerUpdates){let le=tt.data.subarray(Bt*te/tt.data.BYTES_PER_ELEMENT,(Bt+1)*te/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,Bt,tt.width,tt.height,1,vt,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,tt.width,tt.height,rt.depth,vt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,it,tt.width,tt.height,rt.depth,0,tt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,tt.width,tt.height,rt.depth,vt,W,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,it,tt.width,tt.height,rt.depth,0,vt,W,tt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Tt&&bt&&e.texStorage2D(n.TEXTURE_2D,Qt,it,mt[0].width,mt[0].height);for(let St=0,Ut=mt.length;St<Ut;St++)tt=mt[St],C.format!==Jn?vt!==null?Tt?Vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,St,it,tt.width,tt.height,0,tt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Vt&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,tt.width,tt.height,vt,W,tt.data):e.texImage2D(n.TEXTURE_2D,St,it,tt.width,tt.height,0,vt,W,tt.data)}else if(C.isDataArrayTexture)if(Tt){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,it,rt.width,rt.height,rt.depth),Vt)if(C.layerUpdates.size>0){let St=vh(rt.width,rt.height,C.format,C.type);for(let Ut of C.layerUpdates){let te=rt.data.subarray(Ut*St/rt.data.BYTES_PER_ELEMENT,(Ut+1)*St/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,rt.width,rt.height,1,vt,W,te)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,W,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,rt.width,rt.height,rt.depth,0,vt,W,rt.data);else if(C.isData3DTexture)Tt?(bt&&e.texStorage3D(n.TEXTURE_3D,Qt,it,rt.width,rt.height,rt.depth),Vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,W,rt.data)):e.texImage3D(n.TEXTURE_3D,0,it,rt.width,rt.height,rt.depth,0,vt,W,rt.data);else if(C.isFramebufferTexture){if(bt)if(Tt)e.texStorage2D(n.TEXTURE_2D,Qt,it,rt.width,rt.height);else{let St=rt.width,Ut=rt.height;for(let te=0;te<Qt;te++)e.texImage2D(n.TEXTURE_2D,te,it,St,Ut,0,vt,W,null),St>>=1,Ut>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let St=n.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),rt.parentNode!==St){St.appendChild(rt),f.add(C),St.onpaint=Ut=>{let te=Ut.changedElements;for(let Bt of f)te.includes(Bt.image)&&(Bt.needsUpdate=!0)},St.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rt);else{let te=n.RGBA,Bt=n.RGBA,le=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,te,Bt,le,rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(Tt&&bt){let St=at(mt[0]);e.texStorage2D(n.TEXTURE_2D,Qt,it,St.width,St.height)}for(let St=0,Ut=mt.length;St<Ut;St++)tt=mt[St],Tt?Vt&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,vt,W,tt):e.texImage2D(n.TEXTURE_2D,St,it,vt,W,tt);C.generateMipmaps=!1}else if(Tt){if(bt){let St=at(rt);e.texStorage2D(n.TEXTURE_2D,Qt,it,St.width,St.height)}Vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,W,rt)}else e.texImage2D(n.TEXTURE_2D,0,it,vt,W,rt);S(C)&&C.mipmapsAutoUpdate===!0&&x(ut),lt.__version=K.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Pt(F,C,$){if(C.image.length!==6)return;let ut=yt(F,C),Z=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+$);let K=i.get(Z);if(Z.version!==K.__version||ut===!0){e.activeTexture(n.TEXTURE0+$);let lt=Me.getPrimaries(Me.workingColorSpace),j=C.colorSpace===_i?null:Me.getPrimaries(C.colorSpace),rt=C.colorSpace===_i||lt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let vt=C.isCompressedTexture||C.image[0].isCompressedTexture,W=C.image[0]&&C.image[0].isDataTexture,it=[];for(let Bt=0;Bt<6;Bt++)!vt&&!W?it[Bt]=v(C.image[Bt],!0,s.maxCubemapSize):it[Bt]=W?C.image[Bt].image:C.image[Bt],it[Bt]=xt(C,it[Bt]);let tt=it[0],mt=r.convert(C.format,C.colorSpace),Tt=r.convert(C.type),bt=w(C.internalFormat,mt,Tt,C.normalized,C.colorSpace),Vt=C.isVideoTexture!==!0,Qt=K.__version===void 0||ut===!0,St=Z.dataReady,Ut=M(C,tt);Rt(n.TEXTURE_CUBE_MAP,C);let te;if(C.isDepthTexture){if(bt=_(C.format===xi,C.type),Qt)if(Vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,tt.width,tt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,bt,tt.width,tt.height,0,mt,Tt,null)}else if(vt){Vt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,bt,tt.width,tt.height);for(let Bt=0;Bt<6;Bt++){te=it[Bt].mipmaps;for(let le=0;le<te.length;le++){let Ae=te[le];C.format!==Jn?mt!==null?Vt?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le,0,0,Ae.width,Ae.height,mt,Ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le,bt,Ae.width,Ae.height,0,Ae.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le,0,0,Ae.width,Ae.height,mt,Tt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le,bt,Ae.width,Ae.height,0,mt,Tt,Ae.data)}}}else{if(te=C.mipmaps,Vt&&Qt){te.length>0&&Ut++;let Bt=at(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,bt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(W){Vt?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,it[Bt].width,it[Bt].height,mt,Tt,it[Bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,bt,it[Bt].width,it[Bt].height,0,mt,Tt,it[Bt].data);for(let le=0;le<te.length;le++){let xn=te[le].image[Bt].image;Vt?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le+1,0,0,xn.width,xn.height,mt,Tt,xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le+1,bt,xn.width,xn.height,0,mt,Tt,xn.data)}}else{Vt?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,mt,Tt,it[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,bt,mt,Tt,it[Bt]);for(let le=0;le<te.length;le++){let Ae=te[le];Vt?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le+1,0,0,mt,Tt,Ae.image[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,le+1,bt,mt,Tt,Ae.image[Bt])}}}S(C)&&C.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),K.__version=Z.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Dt(F,C,$,ut,Z,K){let lt=r.convert($.format,$.colorSpace),j=r.convert($.type),rt=w($.internalFormat,lt,j,$.normalized,$.colorSpace),vt=i.get(C),W=i.get($);if(W.__renderTarget=C,!vt.__hasExternalTextures){let it=Math.max(1,C.width>>K),tt=Math.max(1,C.height>>K);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,K,rt,it,tt,C.depth,0,lt,j,null):e.texImage2D(Z,K,rt,it,tt,0,lt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),et(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Z,W.__webglTexture,0,_t(C)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,Z,W.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(F,C,$){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let ut=C.depthTexture,Z=ut&&ut.isDepthTexture?ut.type:null,K=_(C.stencilBuffer,Z),lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;et(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(C),K,C.width,C.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(C),K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,F)}else{let ut=C.textures;for(let Z=0;Z<ut.length;Z++){let K=ut[Z],lt=r.convert(K.format,K.colorSpace),j=r.convert(K.type),rt=w(K.internalFormat,lt,j,K.normalized,K.colorSpace);et(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(C),rt,C.width,C.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(C),rt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,rt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(F,C,$){let ut=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(C.depthTexture);Z.__renderTarget=C;let K=ut?C.depthTexture.image[0]:C.depthTexture.image;(!Z.__webglTexture||K.width!==C.width||K.height!==C.height)&&(K.width=C.width,K.height=C.height,C.depthTexture.needsUpdate=!0),ut?pt(C.depthTexture,0):q(C.depthTexture,0);let lt=Z.__webglTexture,j=_t(C),rt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,vt=C.depthTexture.format===xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===di)et(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,rt,lt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,vt,rt,lt,0);else if(C.depthTexture.format===xi)et(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,rt,lt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,vt,rt,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(F){let C=i.get(F),$=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let ut=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ut){let Z=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ut.removeEventListener("dispose",Z)};ut.addEventListener("dispose",Z),C.__depthDisposeCallback=Z}C.__boundDepthTexture=ut}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if($)for(let ut=0;ut<6;ut++)Nt(C.__webglFramebuffer[ut],F,ut);else F.texture.mipmaps.length>0?Nt(C.__webglFramebuffer[0],F,0):Nt(C.__webglFramebuffer,F,0);else if($){C.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ut]),C.__webglDepthbuffer[ut]===void 0)C.__webglDepthbuffer[ut]=n.createRenderbuffer(),Ct(C.__webglDepthbuffer[ut],F,!1);else{let Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,K)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ct(C.__webglDepthbuffer,F,!1);else{let Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(F,C,$){let ut=i.get(F);C!==void 0&&Dt(ut.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ht(F)}function re(F){let C=F.texture,$=i.get(F),ut=i.get(C);F.addEventListener("dispose",L),E(F);let Z=F.textures,K=F.isWebGLCubeRenderTarget===!0,lt=Z.length>1;if(lt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=C.version,o.memory.textures++),K){$.__webglFramebuffer=[];for(let j=0;j<6;j++)if(C.mipmaps.length>0){$.__webglFramebuffer[j]=[];for(let rt=0;rt<C.mipmaps.length;rt++)$.__webglFramebuffer[j][rt]=n.createFramebuffer()}else $.__webglFramebuffer[j]=n.createFramebuffer()}else{if(C.mipmaps.length>0){$.__webglFramebuffer=[];for(let j=0;j<C.mipmaps.length;j++)$.__webglFramebuffer[j]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(lt)for(let j=0,rt=Z.length;j<rt;j++){let vt=i.get(Z[j]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&et(F)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){let rt=Z[j];$.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[j]);let vt=r.convert(rt.format,rt.colorSpace),W=r.convert(rt.type),it=w(rt.internalFormat,vt,W,rt.normalized,rt.colorSpace,F.isXRRenderTarget===!0),tt=_t(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,it,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,$.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct($.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,C);for(let j=0;j<6;j++)if(C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)Dt($.__webglFramebuffer[j][rt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt);else Dt($.__webglFramebuffer[j],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(C)?x(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let j=0,rt=Z.length;j<rt;j++){let vt=Z[j],W=i.get(vt),it=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(it=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,W.__webglTexture),Rt(it,vt),Dt($.__webglFramebuffer,F,vt,n.COLOR_ATTACHMENT0+j,it,0),S(vt)&&x(it)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(j=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ut.__webglTexture),Rt(j,C),C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)Dt($.__webglFramebuffer[rt],F,C,n.COLOR_ATTACHMENT0,j,rt);else Dt($.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,j,0);S(C)?x(j):C.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Ht(F)}function k(F){let C=F.textures;for(let $=0,ut=C.length;$<ut;$++){let Z=C[$];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let K=y(F),lt=i.get(Z).__webglTexture;e.bindTexture(K,lt),x(K),e.unbindTexture()}}}let gt=[];function nt(F){if(F.samples>0){if(et(F)===!1){let C=F.textures,$=F.width,ut=F.height,Z=n.COLOR_BUFFER_BIT,K=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(F),j=C.length>1;if(j)for(let vt=0;vt<C.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let vt=0;vt<C.length;vt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[vt]);let W=i.get(C[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,$,ut,0,0,$,ut,Z,n.NEAREST),l===!0&&(gt.length=0,gt.push(n.COLOR_ATTACHMENT0+vt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gt.push(K),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<C.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[vt]);let W=i.get(C[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,W,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function _t(F){return Math.min(s.maxSamples,F.samples)}function et(F){let C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function xt(F,C){let $=F.colorSpace,ut=F.format,Z=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==pr&&$!==_i&&(Me.getTransfer($)===Ce?(ut!==Jn||Z!==yn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",$)),C}function at(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=G,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=q,this.setTexture2DArray=st,this.setTexture3D=ht,this.setTextureCube=pt,this.rebindTextures=Wt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=et,this.dispose=R}function W_(n,t){function e(i,s=_i){let r,o=Me.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Ha)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Ga)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===ah)return n.RGB;if(i===Jn)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===xi)return n.DEPTH_STENCIL;if(i===Bi)return n.RED;if(i===Xa)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===qa)return n.RG_INTEGER;if(i===Ya)return n.RGBA_INTEGER;if(i===Jr||i===jr||i===Kr||i===$r)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Za||i===Ja||i===ja||i===Ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Qa||i===tl||i===el||i===nl||i===Qr||i===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$a||i===Qa)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===yl||i===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===bl||i===to||i===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Hn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Rh,p={},v=e.getContextAttributes(),S=null,x=null,y=[],w=[],_=new It,M=null,E=null,A=new en;A.viewport=new Le;let P=new en;P.viewport=new Le;let L=[A,P],I=new Ua,T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=y[B];return q===void 0&&(q=new ks,y[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=y[B];return q===void 0&&(q=new ks,y[B]=q),q.getGripSpace()},this.getHand=function(B){let q=y[B];return q===void 0&&(q=new ks,y[B]=q),q.getHandSpace()};function O(B){let q=w.indexOf(B.inputSource);if(q===-1)return;let st=y[q];st!==void 0&&(st.update(B.inputSource,B.frame,c||o),st.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let B=0;B<y.length;B++){let q=w[B];q!==null&&(w[B]=null,y[B].disconnect(q))}T=null,R=null,m.reset();for(let B in p)delete p[B];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,x=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ht=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=v.stencil?xi:di,ht=v.stencil?cs:Yn);let Mt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new dn(u.textureWidth,u.textureHeight,{format:Jn,type:yn,depthTexture:new gi(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let st={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new dn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(B){for(let q=0;q<B.removed.length;q++){let st=B.removed[q],ht=w.indexOf(st);ht>=0&&(w[ht]=null,y[ht].disconnect(st))}for(let q=0;q<B.added.length;q++){let st=B.added[q],ht=w.indexOf(st);if(ht===-1){for(let Mt=0;Mt<y.length;Mt++)if(Mt>=w.length){w.push(st),ht=Mt;break}else if(w[Mt]===null){w[Mt]=st,ht=Mt;break}if(ht===-1)break}let pt=y[ht];pt&&pt.connect(st)}}function U(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,st=B.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(st=m.depthFar)),I.near=P.near=A.near=q,I.far=P.far=A.far=st,(T!==I.near||R!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),T=I.near,R=I.far),I.layers.mask=B.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let ht=B.parent,pt=I.cameras;U(I,ht);for(let Mt=0;Mt<pt.length;Mt++)U(pt[Mt],ht);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),G(B,I,ht)};function G(B,q,st){st===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(st.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Os*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(B){return p[B]};let V=null;function X(B,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ht=!1;st.length!==I.cameras.length&&(I.cameras.length=0,ht=!0);for(let Lt=0;Lt<st.length;Lt++){let Rt=st[Lt],yt=null;if(d!==null)yt=d.getViewport(Rt);else{let Et=f.getViewSubImage(u,Rt);yt=Et.viewport,Lt===0&&(t.setRenderTargetTextures(x,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(x))}let dt=L[Lt];dt===void 0&&(dt=new en,dt.layers.enable(Lt),dt.viewport=new Le,L[Lt]=dt),dt.matrix.fromArray(Rt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Rt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(yt.x,yt.y,yt.width,yt.height),Lt===0&&(I.matrix.copy(dt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ht===!0&&I.cameras.push(dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let Lt=f.getDepthInformation(st[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let Lt=0;Lt<st.length;Lt++){let Rt=st[Lt].camera;if(Rt){let yt=p[Rt];yt||(yt=new Tr,p[Rt]=yt);let dt=f.getCameraImage(Rt);yt.sourceTexture=dt}}}}for(let st=0;st<y.length;st++){let ht=w[st],pt=y[st];ht!==null&&pt!==void 0&&pt.update(ht,q,c||o)}V&&V(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let Y=new od;Y.setAnimationLoop(X),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}},Y_=new ue,gd=new de;gd.set(-1,0,0,0,1,0,0,0,1);function Z_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,x=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J_(n,t,e,i){let s={},r={};function o(v,S){let x=S.program;i.uniformBlockBinding(v,x,s[v.id])}function a(v,S){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let y=S.program;i.updateUBOMapping(v,y);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=n.createBuffer(),x=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],x=v.uniforms,y=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,_=x.length;w<_;w++){let M=x[w];if(Array.isArray(M))for(let E=0,A=M.length;E<A;E++)h(M[E],w,E,y);else h(M,w,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,x,y){if(u(v,S,x,y)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let E=0;E<_.length;E++){let A=_[E],P=b(A,!0);f(A,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function u(v,S,x,y){let w=v.value,_=S+"_"+x;if(Array.isArray(w)){y[_]===void 0&&(y[_]=[]);let M=y[_],E=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(E=!0);return E}return d(w,y,_)}function d(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let y=S[x];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function g(v){let S=v.uniforms,x=0,y=16;for(let _=0,M=S.length;_<M;_++){let E=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,P=E.length;A<P;A++){let L=E[A],I=Array.isArray(L.value)?L.value:[L.value],T=Array.isArray(S[_])||Array.isArray(L.value),R=x;for(let D=0,H=I.length;D<H;D++){let U=I[D],G=b(U,T),V=x%y,X=V%G.boundary,Y=V+X;x+=X,Y!==0&&y-Y<G.storage&&(x+=y-Y),D===0&&(R=x),x+=G.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((x-R)/Float32Array.BYTES_PER_ELEMENT),L.__offset=R}}let w=x%y;return w>0&&(x+=y-w),v.__size=x,v.__cache={},this}function b(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function K_(){return ei===null&&(ei=new Wn(j_,16,16,ki,Zn),ei.name="DFG_LUT",ei.minFilter=He,ei.magFilter=He,ei.wrapS=Kn,ei.wrapT=Kn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var El=class{constructor(t={}){let{canvas:e=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let b=d,m=new Set([Ya,qa,Xa]),p=new Set([yn,Yn,Js,cs,Ha,Wa]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,w=null,_=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,I=null,T=null,R=null;this._outputColorSpace=An;let O=0,D=0,H=null,U=-1,G=null,V=new Le,X=new Le,Y=null,B=new zt(0),q=0,st=e.width,ht=e.height,pt=1,Mt=null,Ot=null,Lt=new Le(0,0,st,ht),Rt=new Le(0,0,st,ht),yt=!1,dt=new un,Et=new ha,At=!1,Pt=!1,Dt=new ue,Ct=new z,Nt=new Le,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function re(){return H===null?pt:1}let k=i;function gt(N,J){return e.getContext(N,J)}let nt,_t,et,wt,xt,at,F,C,$,ut,Z,K,lt,j,rt,vt,W,it,tt,mt,Tt,bt,Vt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),k===null){let J="webgl2";if(k=gt(J,N),k===null)throw gt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(N){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),fe("WebGLRenderer: "+N.message),N}function Qt(){nt=new lx(k),nt.init(),Tt=new W_(k,nt),_t=new K1(k,nt,t,Tt),et=new G_(k,nt),_t.reversedDepthBuffer&&u&&et.buffers.depth.setReversed(!0),I=k.createFramebuffer(),T=k.createFramebuffer(),R=k.createFramebuffer(),wt=new ux(k),xt=new C_,at=new H_(k,nt,et,xt,_t,Tt,wt),F=new ax(A),C=new d0(k),bt=new J1(k,C),$=new cx(k,C,wt,bt),ut=new dx(k,$,C,bt,wt),it=new fx(k,_t,at),rt=new $1(xt),Z=new E_(A,F,nt,_t,bt,rt),K=new Z_(A,xt),lt=new P_,j=new F_(nt),W=new Z1(A,F,et,ut,g,l),vt=new V_(A,ut,_t),Vt=new J_(k,wt,_t,et),tt=new j1(k,nt,wt),mt=new hx(k,nt,wt),wt.programs=Z.programs,A.capabilities=_t,A.extensions=nt,A.properties=xt,A.renderLists=lt,A.shadowMap=vt,A.state=et,A.info=wt}b!==yn&&(E=new mx(b,e.width,e.height,a,s,r));let St=new Ph(A,k);this.xr=St,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=nt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=nt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(N){N!==void 0&&(pt=N,this.setSize(st,ht,!1))},this.getSize=function(N){return N.set(st,ht)},this.setSize=function(N,J,ot=!0){if(St.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}st=N,ht=J,e.width=Math.floor(N*pt),e.height=Math.floor(J*pt),ot===!0&&(e.style.width=N+"px",e.style.height=J+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,N,J)},this.getDrawingBufferSize=function(N){return N.set(st*pt,ht*pt).floor()},this.setDrawingBufferSize=function(N,J,ot){st=N,ht=J,pt=ot,e.width=Math.floor(N*ot),e.height=Math.floor(J*ot),this.setViewport(0,0,N,J)},this.setEffects=function(N){if(b===yn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let J=0;J<N.length;J++)if(N[J].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(V)},this.getViewport=function(N){return N.copy(Lt)},this.setViewport=function(N,J,ot,ct){N.isVector4?Lt.set(N.x,N.y,N.z,N.w):Lt.set(N,J,ot,ct),et.viewport(V.copy(Lt).multiplyScalar(re()).round())},this.getScissor=function(N){return N.copy(Rt)},this.setScissor=function(N,J,ot,ct){N.isVector4?Rt.set(N.x,N.y,N.z,N.w):Rt.set(N,J,ot,ct),et.scissor(X.copy(Rt).multiplyScalar(re()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(N){et.setScissorTest(yt=N)},this.setOpaqueSort=function(N){Mt=N},this.setTransparentSort=function(N){Ot=N},this.getClearColor=function(N){return N.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(N=!0,J=!0,ot=!0){let ct=0;if(N){let ft=!1;if(H!==null){let kt=H.texture.format;ft=m.has(kt)}if(ft){let kt=H.texture.type,qt=p.has(kt),Ft=W.getClearColor(),Gt=W.getClearAlpha(),ie=Ft.r,he=Ft.g,pe=Ft.b;qt?(v[0]=ie,v[1]=he,v[2]=pe,v[3]=Gt,k.clearBufferuiv(k.COLOR,0,v)):(S[0]=ie,S[1]=he,S[2]=pe,S[3]=Gt,k.clearBufferiv(k.COLOR,0,S))}else ct|=k.COLOR_BUFFER_BIT}J&&(ct|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(ct|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&k.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),L=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),W.dispose(),lt.dispose(),j.dispose(),at.dispose(),xt.dispose(),F.dispose(),ut.dispose(),$.dispose(),bt.dispose(),Vt.dispose(),Z.dispose(),St.dispose(),St.removeEventListener("sessionstart",bo),St.removeEventListener("sessionend",So),Q.stop()};function Ut(N){N.preventDefault(),fh("WebGLRenderer: Context Lost."),P=!0}function te(){fh("WebGLRenderer: Context Restored."),P=!1;let N=wt.autoReset,J=vt.enabled,ot=vt.autoUpdate,ct=vt.needsUpdate,ft=vt.type;Qt(),wt.autoReset=N,vt.enabled=J,vt.autoUpdate=ot,vt.needsUpdate=ct,vt.type=ft}function Bt(N){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function le(N){let J=N.target;J.removeEventListener("dispose",le),Ae(J)}function Ae(N){xn(N),xt.remove(N)}function xn(N){let J=xt.get(N).programs;J!==void 0&&(J.forEach(function(ot){Z.releaseProgram(ot)}),N.isShaderMaterial&&Z.releaseShaderCache(N))}this.renderBufferDirect=function(N,J,ot,ct,ft,kt){J===null&&(J=Ht);let qt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ft=bn(N,J,ot,ct,ft);et.setMaterial(ct,qt);let Gt=ot.index,ie=1;if(ct.wireframe===!0){if(Gt=$.getWireframeAttribute(ot),Gt===void 0)return;ie=2}let he=ot.drawRange,pe=ot.attributes.position,Kt=he.start*ie,xe=(he.start+he.count)*ie;kt!==null&&(Kt=Math.max(Kt,kt.start*ie),xe=Math.min(xe,(kt.start+kt.count)*ie)),Gt!==null?(Kt=Math.max(Kt,0),xe=Math.min(xe,Gt.count)):pe!=null&&(Kt=Math.max(Kt,0),xe=Math.min(xe,pe.count));let Ue=xe-Kt;if(Ue<0||Ue===1/0)return;bt.setup(ft,ct,Ft,ot,Gt);let Re,ve=tt;if(Gt!==null&&(Re=C.get(Gt),ve=mt,ve.setIndex(Re)),ft.isMesh)ct.wireframe===!0?(et.setLineWidth(ct.wireframeLinewidth*re()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(ft.isLine){let Oe=ct.linewidth;Oe===void 0&&(Oe=1),et.setLineWidth(Oe*re()),ft.isLineSegments?ve.setMode(k.LINES):ft.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else ft.isPoints?ve.setMode(k.POINTS):ft.isSprite&&ve.setMode(k.TRIANGLES);if(ft.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))ve.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Oe=ft._multiDrawStarts,ne=ft._multiDrawCounts,$e=ft._multiDrawCount,me=Gt?C.get(Gt).bytesPerElement:1,Sn=xt.get(ct).currentProgram.getUniforms();for(let ln=0;ln<$e;ln++)Sn.setValue(k,"_gl_DrawID",ln),ve.render(Oe[ln]/me,ne[ln])}else if(ft.isInstancedMesh)ve.renderInstances(Kt,Ue,ft.count);else if(ot.isInstancedBufferGeometry){let Oe=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ne=Math.min(ot.instanceCount,Oe);ve.renderInstances(Kt,Ue,ne)}else ve.render(Kt,Ue)};function Ln(N,J,ot,ct){L!==null&&N.isNodeMaterial&&L.setObject(ct,N),At===!0&&rt.setState(N,ot,!1),N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,we(N,J,ct),N.side=Oi,N.needsUpdate=!0,we(N,J,ct),N.side=Ne):we(N,J,ct)}this.compile=function(N,J,ot=null){ot===null&&(ot=N),L!==null&&L.renderStart(N,J,ot),w=j.get(ot),w.init(J),M.push(w),ot.traverseVisible(function(ft){ft.isLight&&ft.layers.test(J.layers)&&(w.pushLight(ft),ft.castShadow&&w.pushShadow(ft))}),N!==ot&&N.traverseVisible(function(ft){ft.isLight&&ft.layers.test(J.layers)&&(w.pushLight(ft),ft.castShadow&&w.pushShadow(ft))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,At=rt.init(this.clippingPlanes,Pt),At===!0&&rt.setGlobalState(this.clippingPlanes,J),L!==null&&vt.render(w.state.shadowsArray,ot,J);let ct=new Set;return N.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let kt=ft.material;if(kt)if(Array.isArray(kt))for(let qt=0;qt<kt.length;qt++){let Ft=kt[qt];Ln(Ft,ot,J,ft),ct.add(Ft)}else Ln(kt,ot,J,ft),ct.add(kt)}),w=M.pop(),L!==null&&L.renderEnd(),ct},this.compileAsync=function(N,J,ot=null){let ct=this.compile(N,J,ot);return new Promise(ft=>{function kt(){if(ct.forEach(function(qt){let Gt=xt.get(qt).currentProgram;(Gt===void 0||Gt.isReady())&&ct.delete(qt)}),ct.size===0){ft(N);return}setTimeout(kt,10)}nt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let ze=null;function lc(N){ze&&ze(N)}function bo(){Q.stop()}function So(){Q.start()}let Q=new od;Q.setAnimationLoop(lc),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(N){ze=N,St.setAnimationLoop(N),N===null?Q.stop():Q.start()},St.addEventListener("sessionstart",bo),St.addEventListener("sessionend",So),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(N,J);let ot=St.enabled===!0&&St.isPresenting===!0,ct=E!==null&&(H===null||ot)&&E.begin(A,H);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(J),J=St.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,J,H),w=j.get(N,M.length),w.init(J),w.state.textureUnits=at.getTextureUnits(),M.push(w),Dt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Et.setFromArrayCamera(J):dt.setFromProjectionMatrix(Dt,Nn,J.reversedDepth),Pt=this.localClippingEnabled,At=rt.init(this.clippingPlanes,Pt),y=lt.get(N,_.length),y.init(),_.push(y),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let qt=A.xr.getDepthSensingMesh();qt!==null&&Yt(qt,J,-1/0,A.sortObjects)}Yt(N,J,0,A.sortObjects),y.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&y.sort(Mt,Ot),Wt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Wt&&W.addToRenderList(y,N),this.info.autoReset===!0&&this.info.reset(),At===!0&&rt.beginShadows();let ft=w.state.shadowsArray;if(vt.render(ft,N,J),At===!0&&rt.endShadows(),(ct&&E.hasRenderPass())===!1){let qt=y.opaque,Ft=y.transmissive;if(w.setupLights(),J.isArrayCamera){let Gt=J.cameras;if(Ft.length>0)for(let ie=0,he=Gt.length;ie<he;ie++){let pe=Gt[ie];Xt(qt,Ft,N,pe)}Wt&&W.render(N);for(let ie=0,he=Gt.length;ie<he;ie++){let pe=Gt[ie];Zt(y,N,pe,pe.viewport)}}else Ft.length>0&&Xt(qt,Ft,N,J),Wt&&W.render(N),Zt(y,N,J)}H!==null&&D===0&&(at.updateMultisampleRenderTarget(H),at.updateRenderTargetMipmap(H)),ct&&E.end(A),N.isScene===!0&&N.onAfterRender(A,N,J),bt.resetDefaultState(),U=-1,G=null,M.pop(),M.length>0?(w=M[M.length-1],at.setTextureUnits(w.state.textureUnits),At===!0&&rt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,L!==null&&L.renderEnd()};function Yt(N,J,ot,ct){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let qt=J.isArrayCamera?Et:dt;if(!N.frustumCulled||N.intersectsFrustum(qt)){ct&&Nt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Dt);let Ft=ut.update(N),Gt=N.material;Gt.visible&&y.push(N,Ft,Gt,ot,Nt.z,null,J)}}else if(N.isMesh||N.isLine||N.isPoints){let qt=J.isArrayCamera?Et:dt;if(!N.frustumCulled||N.intersectsFrustum(qt)){let Ft=ut.update(N),Gt=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Nt.copy(N.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Nt.copy(Ft.boundingSphere.center)),Nt.applyMatrix4(N.matrixWorld).applyMatrix4(Dt)),Array.isArray(Gt)){let ie=Ft.groups;for(let he=0,pe=ie.length;he<pe;he++){let Kt=ie[he],xe=Gt[Kt.materialIndex];xe&&xe.visible&&y.push(N,Ft,xe,ot,Nt.z,Kt,J)}}else Gt.visible&&y.push(N,Ft,Gt,ot,Nt.z,null,J)}}}let kt=N.children;for(let qt=0,Ft=kt.length;qt<Ft;qt++)Yt(kt[qt],J,ot,ct)}function Zt(N,J,ot,ct){let{opaque:ft,transmissive:kt,transparent:qt}=N;w.setupLightsView(ot),At===!0&&rt.setGlobalState(A.clippingPlanes,ot),ct&&et.viewport(V.copy(ct)),ft.length>0&&ee(ft,J,ot),kt.length>0&&ee(kt,J,ot),qt.length>0&&ee(qt,J,ot),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Xt(N,J,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ct.id]===void 0){let Kt=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ct.id]=new dn(1,1,{generateMipmaps:!0,type:Kt?Zn:yn,minFilter:mn,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let kt=w.state.transmissionRenderTarget[ct.id],qt=ct.viewport||V;kt.setSize(qt.z*A.transmissionResolutionScale,qt.w*A.transmissionResolutionScale);let Ft=A.getRenderTarget(),Gt=A.getActiveCubeFace(),ie=A.getActiveMipmapLevel();A.setRenderTarget(kt),A.getClearColor(B),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),Wt&&W.render(ot);let he=A.toneMapping;A.toneMapping=ti;let pe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),w.setupLightsView(ct),At===!0&&rt.setGlobalState(A.clippingPlanes,ct),ee(N,ot,ct),at.updateMultisampleRenderTarget(kt),at.updateRenderTargetMipmap(kt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let xe=0,Ue=J.length;xe<Ue;xe++){let Re=J[xe],{object:ve,geometry:Oe,material:ne,group:$e}=Re;if(ne.side===Ne&&ve.layers.test(ct.layers)){let me=ne.side;ne.side=pn,ne.needsUpdate=!0,se(ve,ot,ct,Oe,ne,$e),ne.side=me,ne.needsUpdate=!0,Kt=!0}}Kt===!0&&(at.updateMultisampleRenderTarget(kt),at.updateRenderTargetMipmap(kt))}A.setRenderTarget(Ft,Gt,ie),A.setClearColor(B,q),pe!==void 0&&(ct.viewport=pe),A.toneMapping=he}function ee(N,J,ot){let ct=J.isScene===!0?J.overrideMaterial:null;for(let ft=0,kt=N.length;ft<kt;ft++){let qt=N[ft],{object:Ft,geometry:Gt,group:ie}=qt,he=qt.material;he.allowOverride===!0&&ct!==null&&(he=ct),Ft.layers.test(ot.layers)&&se(Ft,J,ot,Gt,he,ie)}}function se(N,J,ot,ct,ft,kt){L!==null&&ft.isNodeMaterial&&L.setObject(N,ft),N.onBeforeRender(A,J,ot,ct,ft,kt),N.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ft.onBeforeRender(A,J,ot,ct,N,kt),ft.transparent===!0&&ft.side===Ne&&ft.forceSinglePass===!1?(ft.side=pn,ft.needsUpdate=!0,A.renderBufferDirect(ot,J,ct,ft,N,kt),ft.side=Oi,ft.needsUpdate=!0,A.renderBufferDirect(ot,J,ct,ft,N,kt),ft.side=Ne):A.renderBufferDirect(ot,J,ct,ft,N,kt),N.onAfterRender(A,J,ot,ct,ft,kt)}function Se(N){let J=0;for(let ot of N)ot.texture!==null&&J++;return J}function we(N,J,ot){J.isScene!==!0&&(J=Ht);let ct=xt.get(N),ft=w.state.lights,kt=w.state.shadowsArray,qt=ft.state.version,Ft=Z.getParameters(N,ft.state,kt,J,ot,w.state.lightProbeGridArray),Gt=Z.getProgramCacheKey(Ft),ie=ct.programs;ct.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?J.environment:null,ct.fog=J.fog;let he=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ct.envMap=F.get(N.envMap||ct.environment,he),ct.envMapRotation=ct.environment!==null&&N.envMap===null?J.environmentRotation:N.envMapRotation,ie===void 0&&(N.addEventListener("dispose",le),ie=new Map,ct.programs=ie,ct.programVariants=new Map);let pe=ie.get(Gt);if(pe!==void 0){if(ct.currentProgram===pe&&ct.lightsStateVersion===qt)return Ge(N,Ft),pe}else Ft.uniforms=Z.getUniforms(N),L!==null&&N.isNodeMaterial&&L.build(N,ot,Ft),N.onBeforeCompile(Ft,A),pe=Z.acquireProgram(Ft,Gt),ie.set(Gt,pe),ct.uniforms=Ft.uniforms;let Kt=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Kt.clippingPlanes=rt.uniform),Ge(N,Ft),ct.needsLights=Jt(N),ct.lightsStateVersion=qt,ct.needsLights&&(Kt.ambientLightColor.value=ft.state.ambient,Kt.lightProbe.value=ft.state.probe,Kt.sunLights.value=ft.state.sun,Kt.sunLightShadows.value=ft.state.sunShadow,Kt.directionalLights.value=ft.state.directional,Kt.directionalLightShadows.value=ft.state.directionalShadow,Kt.spotLights.value=ft.state.spot,Kt.spotLightShadows.value=ft.state.spotShadow,Kt.rectAreaLights.value=ft.state.rectArea,Kt.ltc_1.value=ft.state.rectAreaLTC1,Kt.ltc_2.value=ft.state.rectAreaLTC2,Kt.pointLights.value=ft.state.point,Kt.pointLightShadows.value=ft.state.pointShadow,Kt.hemisphereLights.value=ft.state.hemi,Kt.sunShadowMatrix.value=ft.state.sunShadowMatrix,Kt.sunShadowCascade.value=ft.state.sunShadowCascade,Kt.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Kt.spotLightMatrix.value=ft.state.spotLightMatrix,Kt.spotLightMap.value=ft.state.spotLightMap,Kt.pointShadowMatrix.value=ft.state.pointShadowMatrix),ct.numLightProbeGrids=Se(w.state.lightProbeGridArray),ct.currentProgram=pe,ct.uniformsList=null,pe}function ce(N,J,ot,ct,ft){let kt=xt.get(N),qt=kt.currentProgram.id+","+ct+","+ft,Ft=kt.programVariants.get(qt);return Ft===void 0?(Ft=we(N,J,ot),kt.programVariants.set(qt,Ft)):(kt.currentProgram=Ft,kt.uniformsList=null,kt.outputColorSpace=ct,kt.toneMapping=ft),Ft}function Ie(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=js.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function Ge(N,J){let ot=xt.get(N);ot.outputColorSpace=J.outputColorSpace,ot.batching=J.batching,ot.batchingColor=J.batchingColor,ot.instancing=J.instancing,ot.instancingColor=J.instancingColor,ot.instancingMorph=J.instancingMorph,ot.skinning=J.skinning,ot.morphTargets=J.morphTargets,ot.morphNormals=J.morphNormals,ot.morphColors=J.morphColors,ot.morphTargetsCount=J.morphTargetsCount,ot.numClippingPlanes=J.numClippingPlanes,ot.numIntersection=J.numClipIntersection,ot.vertexAlphas=J.vertexAlphas,ot.vertexTangents=J.vertexTangents,ot.toneMapping=J.toneMapping}function bn(N,J,ot,ct,ft){J.isScene!==!0&&(J=Ht),at.resetTextureUnits();let kt=J.fog,qt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?J.environment:null,Ft=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Me.workingColorSpace,Gt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,ie=F.get(ct.envMap||qt,Gt),he=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pe=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Kt=!!ot.morphAttributes.position,xe=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color,Re=ti;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Re=A.toneMapping);let ve=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Oe=ve!==void 0?ve.length:0,ne=xt.get(ct),$e=w.state.lights;if(At===!0&&(Pt===!0||N!==G)){let Be=N===G&&ct.id===U;rt.setState(ct,N,Be)}let me=!1,Sn=!1;ct.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==$e.state.version||ft.isBatchedMesh&&ne.batching===!1||!ft.isBatchedMesh&&ne.batching===!0||ft.isBatchedMesh&&ne.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&ne.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&ne.instancing===!1||!ft.isInstancedMesh&&ne.instancing===!0||ft.isSkinnedMesh&&ne.skinning===!1||!ft.isSkinnedMesh&&ne.skinning===!0||ft.isInstancedMesh&&ne.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&ne.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&ne.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&ne.instancingMorph===!1&&ft.morphTexture!==null||ne.envMap!==ie||ct.fog===!0&&ne.fog!==kt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==rt.numPlanes||ne.numIntersection!==rt.numIntersection)||ne.vertexAlphas!==he||ne.vertexTangents!==pe||ne.morphTargets!==Kt||ne.morphNormals!==xe||ne.morphColors!==Ue||ne.morphTargetsCount!==Oe||ne.numLightProbeGrids!==Se(w.state.lightProbeGridArray)?me=!0:(ne.outputColorSpace!==Ft||ne.toneMapping!==Re)&&(Sn=!0):(me=!0,ne.__version=ct.version);let ln=ne.currentProgram;(me===!0||Sn===!0)&&(ln=Sn===!0?ce(ct,J,ft,Ft,Re):we(ct,J,ft),L&&ct.isNodeMaterial&&L.onUpdateProgram(ct,ln,ne));let wo=!1,bi=!1,qi=!1,Te=ln.getUniforms(),rn=ne.uniforms;if(et.useProgram(ln.program)&&(wo=!0,bi=!0,qi=!0),ct.id!==U&&(U=ct.id,bi=!0),wo||G!==N){et.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Te.setValue(k,"projectionMatrix",N.projectionMatrix),Te.setValue(k,"viewMatrix",N.matrixWorldInverse);let Qe=Te.map.cameraPosition;Qe!==void 0&&Qe.setValue(k,Ct.setFromMatrixPosition(N.matrixWorld)),_t.logarithmicDepthBuffer&&Te.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Te.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),G!==N&&(G=N,bi=!0,qi=!0)}if(ne.needsLights&&($e.state.sunShadowMap.length>0&&Te.setValue(k,"sunShadowMap",$e.state.sunShadowMap,at),$e.state.directionalShadowMap.length>0&&Te.setValue(k,"directionalShadowMap",$e.state.directionalShadowMap,at),$e.state.spotShadowMap.length>0&&Te.setValue(k,"spotShadowMap",$e.state.spotShadowMap,at),$e.state.pointShadowMap.length>0&&Te.setValue(k,"pointShadowMap",$e.state.pointShadowMap,at)),ft.isSkinnedMesh){Te.setOptional(k,ft,"bindMatrix"),Te.setOptional(k,ft,"bindMatrixInverse");let Be=ft.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Te.setValue(k,"boneTexture",Be.boneTexture,at))}ft.isBatchedMesh&&(Te.setOptional(k,ft,"batchingTexture"),Te.setValue(k,"batchingTexture",ft._matricesTexture,at),Te.setOptional(k,ft,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",ft._indirectTexture,at),Te.setOptional(k,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Te.setValue(k,"batchingColorTexture",ft._colorsTexture,at));let Bn=ot.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&it.update(ft,ot,ln),(bi||ne.receiveShadow!==ft.receiveShadow)&&(ne.receiveShadow=ft.receiveShadow,Te.setValue(k,"receiveShadow",ft.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&J.environment!==null&&(rn.envMapIntensity.value=J.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=K_()),bi){if(Te.setValue(k,"toneMappingExposure",A.toneMappingExposure),ne.needsLights&&ri(rn,qi),kt&&ct.fog===!0&&K.refreshFogUniforms(rn,kt),K.refreshMaterialUniforms(rn,ct,pt,ht,w.state.transmissionRenderTarget[N.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Be=x,Qe=0;for(let oi of w.state.lightProbeGridArray)oi.texture!==null&&(Be.textures[Qe]=oi.texture,Be.min[Qe]=oi.boundingBox.min,Be.max[Qe]=oi.boundingBox.max,Be.resolution[Qe]=oi.resolution,Qe++);for(let oi in Be)Be[oi].length=Qe;rn.probesSH.value=Be.textures,rn.probesMin.value=Be.min,rn.probesMax.value=Be.max,rn.probesResolution.value=Be.resolution}js.upload(k,Ie(ne),rn,at)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(js.upload(k,Ie(ne),rn,at),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Te.setValue(k,"center",ft.center),Te.setValue(k,"modelViewMatrix",ft.modelViewMatrix),Te.setValue(k,"normalMatrix",ft.normalMatrix),Te.setValue(k,"modelMatrix",ft.matrixWorld),ct.uniformsGroups!==void 0){let Be=ct.uniformsGroups;for(let Qe=0,oi=Be.length;Qe<oi;Qe++){let hu=Be[Qe];Vt.update(hu,ln),Vt.bind(hu,ln)}}return ln}function ri(N,J){N.ambientLightColor.needsUpdate=J,N.lightProbe.needsUpdate=J,N.sunLights.needsUpdate=J,N.sunLightShadows.needsUpdate=J,N.directionalLights.needsUpdate=J,N.directionalLightShadows.needsUpdate=J,N.pointLights.needsUpdate=J,N.pointLightShadows.needsUpdate=J,N.spotLights.needsUpdate=J,N.spotLightShadows.needsUpdate=J,N.rectAreaLights.needsUpdate=J,N.hemisphereLights.needsUpdate=J}function Jt(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,J,ot){let ct=xt.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),xt.get(N.texture).__webglTexture=J,xt.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ot,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,J){let ot=xt.get(N);ot.__webglFramebuffer=J,ot.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(N,J=0,ot=0){H=N,O=J,D=ot;let ct=null,ft=!1,kt=!1;if(N){let Ft=xt.get(N);if(Ft.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(k.FRAMEBUFFER,Ft.__webglFramebuffer),V.copy(N.viewport),X.copy(N.scissor),Y=N.scissorTest,et.viewport(V),et.scissor(X),et.setScissorTest(Y),U=-1;return}else if(Ft.__webglFramebuffer===void 0)at.setupRenderTarget(N);else if(Ft.__hasExternalTextures)at.rebindTextures(N,xt.get(N.texture).__webglTexture,xt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let he=N.depthTexture;if(Ft.__boundDepthTexture!==he){if(he!==null&&xt.has(he)&&(N.width!==he.image.width||N.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(N)}}let Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(kt=!0);let ie=xt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ie[J])?ct=ie[J][ot]:ct=ie[J],ft=!0):N.samples>0&&at.useMultisampledRTT(N)===!1?ct=xt.get(N).__webglMultisampledFramebuffer:Array.isArray(ie)?ct=ie[ot]:ct=ie,V.copy(N.viewport),X.copy(N.scissor),Y=N.scissorTest}else V.copy(Lt).multiplyScalar(pt).floor(),X.copy(Rt).multiplyScalar(pt).floor(),Y=yt;if(ot!==0&&(ct=I),et.bindFramebuffer(k.FRAMEBUFFER,ct)&&et.drawBuffers(N,ct),et.viewport(V),et.scissor(X),et.setScissorTest(Y),ft){let Ft=xt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ft.__webglTexture,ot)}else if(kt){let Ft=J;for(let Gt=0;Gt<N.textures.length;Gt++){let ie=xt.get(N.textures[Gt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Gt,ie.__webglTexture,ot,Ft)}}else if(N!==null&&ot!==0){let Ft=xt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,ot)}U=-1};function $t(N){let J=xt.get(N);return(J.__readFormat!==N.format||J.__readType!==N.type)&&(J.__readFormat=N.format,J.__readType=N.type,J.__formatReadable=_t.textureFormatReadable(N.format),J.__typeReadable=_t.textureTypeReadable(N.type)),J}this.readRenderTargetPixels=function(N,J,ot,ct,ft,kt,qt,Ft=0){if(!(N&&N.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=xt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(Gt=Gt[qt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){et.bindFramebuffer(k.FRAMEBUFFER,Gt);try{let ie=N.textures[Ft],he=ie.format,pe=ie.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ft);let Kt=$t(ie);if(Kt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=N.width-ct&&ot>=0&&ot<=N.height-ft&&k.readPixels(J,ot,ct,ft,Tt.convert(he),Tt.convert(pe),kt)}finally{let ie=H!==null?xt.get(H).__webglFramebuffer:null;et.bindFramebuffer(k.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(N,J,ot,ct,ft,kt,qt,Ft=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=xt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(Gt=Gt[qt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(J>=0&&J<=N.width-ct&&ot>=0&&ot<=N.height-ft){et.bindFramebuffer(k.FRAMEBUFFER,Gt);let ie=N.textures[Ft],he=ie.format,pe=ie.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ft);let Kt=$t(ie);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,xe),k.bufferData(k.PIXEL_PACK_BUFFER,kt.byteLength,k.STREAM_READ),k.readPixels(J,ot,ct,ft,Tt.convert(he),Tt.convert(pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ue=H!==null?xt.get(H).__webglFramebuffer:null;et.bindFramebuffer(k.FRAMEBUFFER,Ue);let Re=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ef(k,Re,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,xe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,kt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(xe),k.deleteSync(Re),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,J=null,ot=0){let ct=Math.pow(2,-ot),ft=Math.floor(N.image.width*ct),kt=Math.floor(N.image.height*ct),qt=J!==null?J.x:0,Ft=J!==null?J.y:0;at.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,qt,Ft,ft,kt),et.unbindTexture()},this.copyTextureToTexture=function(N,J,ot=null,ct=null,ft=0,kt=0){let qt,Ft,Gt,ie,he,pe,Kt,xe,Ue,Re=N.isCompressedTexture?N.mipmaps[kt]:N.image;if(ot!==null)qt=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,Gt=ot.isBox3?ot.max.z-ot.min.z:1,ie=ot.min.x,he=ot.min.y,pe=ot.isBox3?ot.min.z:0;else{let Te=Math.pow(2,-ft);qt=Math.floor(Re.width*Te),Ft=Math.floor(Re.height*Te),N.isDataArrayTexture?Gt=Re.depth:N.isData3DTexture?Gt=Math.floor(Re.depth*Te):Gt=1,ie=0,he=0,pe=0}ct!==null?(Kt=ct.x,xe=ct.y,Ue=ct.z):(Kt=0,xe=0,Ue=0);let ve=Tt.convert(J.format),Oe=Tt.convert(J.type),ne;J.isData3DTexture?(at.setTexture3D(J,0),ne=k.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(at.setTexture2DArray(J,0),ne=k.TEXTURE_2D_ARRAY):(at.setTexture2D(J,0),ne=k.TEXTURE_2D),et.activeTexture(k.TEXTURE0),et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,J.flipY),et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),et.pixelStorei(k.UNPACK_ALIGNMENT,J.unpackAlignment);let $e=et.getParameter(k.UNPACK_ROW_LENGTH),me=et.getParameter(k.UNPACK_IMAGE_HEIGHT),Sn=et.getParameter(k.UNPACK_SKIP_PIXELS),ln=et.getParameter(k.UNPACK_SKIP_ROWS),wo=et.getParameter(k.UNPACK_SKIP_IMAGES);et.pixelStorei(k.UNPACK_ROW_LENGTH,Re.width),et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Re.height),et.pixelStorei(k.UNPACK_SKIP_PIXELS,ie),et.pixelStorei(k.UNPACK_SKIP_ROWS,he),et.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let bi=N.isDataArrayTexture||N.isData3DTexture,qi=J.isDataArrayTexture||J.isData3DTexture;if(N.isDepthTexture){let Te=xt.get(N),rn=xt.get(J),Bn=xt.get(Te.__renderTarget),Be=xt.get(rn.__renderTarget);et.bindFramebuffer(k.READ_FRAMEBUFFER,Bn.__webglFramebuffer),et.bindFramebuffer(k.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Qe=0;Qe<Gt;Qe++)bi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,ft,pe+Qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.get(J).__webglTexture,kt,Ue+Qe)),k.blitFramebuffer(ie,he,ie+qt,he+Ft,Kt,xe,Kt+qt,xe+Ft,k.DEPTH_BUFFER_BIT,k.NEAREST);et.bindFramebuffer(k.READ_FRAMEBUFFER,null),et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ft!==0||N.isRenderTargetTexture||xt.has(N)){let Te=xt.get(N),rn=xt.get(J);et.bindFramebuffer(k.READ_FRAMEBUFFER,T),et.bindFramebuffer(k.DRAW_FRAMEBUFFER,R);for(let Bn=0;Bn<Gt;Bn++)bi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,ft,pe+Bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,ft),qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,kt,Ue+Bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,kt),ft!==0?k.blitFramebuffer(ie,he,ie+qt,he+Ft,Kt,xe,Kt+qt,xe+Ft,k.COLOR_BUFFER_BIT,k.NEAREST):qi?k.copyTexSubImage3D(ne,kt,Kt,xe,Ue+Bn,ie,he,qt,Ft):k.copyTexSubImage2D(ne,kt,Kt,xe,ie,he,qt,Ft);et.bindFramebuffer(k.READ_FRAMEBUFFER,null),et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else qi?N.isDataTexture||N.isData3DTexture?k.texSubImage3D(ne,kt,Kt,xe,Ue,qt,Ft,Gt,ve,Oe,Re.data):J.isCompressedArrayTexture?k.compressedTexSubImage3D(ne,kt,Kt,xe,Ue,qt,Ft,Gt,ve,Re.data):k.texSubImage3D(ne,kt,Kt,xe,Ue,qt,Ft,Gt,ve,Oe,Re):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,kt,Kt,xe,qt,Ft,ve,Oe,Re.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,kt,Kt,xe,Re.width,Re.height,ve,Re.data):k.texSubImage2D(k.TEXTURE_2D,kt,Kt,xe,qt,Ft,ve,Oe,Re);et.pixelStorei(k.UNPACK_ROW_LENGTH,$e),et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me),et.pixelStorei(k.UNPACK_SKIP_PIXELS,Sn),et.pixelStorei(k.UNPACK_SKIP_ROWS,ln),et.pixelStorei(k.UNPACK_SKIP_IMAGES,wo),kt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&k.generateMipmap(ne),et.unbindTexture()},this.initRenderTarget=function(N){xt.get(N).__webglFramebuffer===void 0&&at.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?at.setTextureCube(N,0):N.isData3DTexture?at.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?at.setTexture2DArray(N,0):at.setTexture2D(N,0),et.unbindTexture()},this.resetState=function(){O=0,D=0,H=null,et.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var oo=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],$_={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Pl(n,t){return $_[t]?.[n]??"#8b989d"}var ao=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function Q_(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var X2=Float32Array.from({length:65536},(n,t)=>Q_(t));var lo=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],ty=oo[0];function xd(){let n=[],t=[],e=new z,i=new on;function s(u,d,g,b="hull"){n.push(...u,...d,...g),t.push(b)}function r(u,d,g,b,m){s(u,d,g,m),s(u,g,b,m)}function o(u,d="hull"){let g=u[0].length;for(let b=1;b<u.length;b++)for(let m=0;m<g;m++){let p=(m+1)%g;r(u[b-1][m],u[b-1][p],u[b][p],u[b][m],typeof d=="function"?d(m,b):d)}for(let b of[u[0],u.at(-1)])for(let m=2;m<g;m++)s(b[0],b[m-1],b[m],typeof d=="function"?d(0,0):d)}function a(u,d,g,b,m,p,v="steel",S=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,w])=>[u+y*b*.5*(x?S:1),d+x*m,g+w*p*.5*(x?S:1)])),v)}function l(u,d,g,b="ink",m=4){e.set(...d).sub(new z(...u)).normalize(),i.setFromUnitVectors(new z(0,1,0),e),o([u,d].map(p=>Array.from({length:m},(v,S)=>{let x=(S+.5)*Math.PI*2/m;return new z(Math.cos(x)*g,0,Math.sin(x)*g).applyQuaternion(i).add(new z(...p)).toArray()})),b)}function c(u,d,g,b,m,p,v="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([S,x])=>Array.from({length:10},(y,w)=>{let _=w*Math.PI/5;return[u+b*x*Math.cos(_),d+m*x*Math.sin(_),g+S*p]})),v)}function h(u,d,g,b){a(u,d,g,.18*b,.13*b,1.4*b,"white"),a(u,d+.06*b,g-.14*b,1.4*b,.055*b,.28*b,"light"),a(u,d+.09*b,g+.55*b,.64*b,.06*b,.14*b,"mark"),a(u,d+.12*b,g-.27*b,.12*b,.035*b,.27*b,"ink")}function f(u=ty){let d=new be,g=[],b=new zt;for(let m of t){let p=lo.indexOf(m);b.set(p<0?m:u[p]);for(let v=0;v<3;v++)g.push(b.r,b.g,b.b)}return d.setAttribute("position",new ae(n,3)),d.setAttribute("color",new ae(g,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:h,geometry:f}}var j2=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Ve=[-1,1];function zi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var vn=(n,t)=>n-(t-1)/2,_d={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function ey(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(h,f,u,d,g,b)=>n.quad(t(h-d,u,f-g),t(h+d,u,f-g),t(h+d,u,f+g),t(h-d,u,f+g),b);for(let h=0;h<s;h++){let f=vn(h%r,r)*a,u=vn(Math.floor(h/r),o)*l;c(f,u,.163,.43*a,.42*l,"light"),s<=12&&(c(f,u,.166,.34*a,.32*l,"facet"),c(f,u-.31*l,.168,.19*a,.049*l,"steel"))}}function ny(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,h=(u,d,g)=>t(u,c+.54*g+d,g-.54*d),f=u=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>h(d*o*r*1.12,g*l*a*1.22,u));n.skin([f(-.42),f(.4),f(.49)],(u,d)=>d?d===2?"steel":u===2?"hull":"facet":"light");for(let u=0;u<i;u++){let d=vn(u%r,r)*o*2.15,g=vn(Math.floor(u/r),l)*a*2.36,b=(m,p)=>h(d+m*o*.76,g+p*a*.78,.496);n.quad(b(-1,-1),b(1,-1),b(1,1),b(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=vn(l%r,r)*o*2.15,h=.43+Math.floor(l/r)*a*2.36,f=(u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,b])=>t(c+g*o*d,h+.54*u+b*a*d,u-.54*b*a*d));n.skin([f(-.42,.9),f(-.36,1),f(.41,1),f(.49,1),f(.49,.72)],(u,d)=>d?d===1?"steel":d===2?u===2?"hull":"facet":"light":"ink")}}function iy(n,t,e,i,s){let r=(a,l,c,h)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,h-.12],[.61*l,h],[-.61*l,h],[-.86*l,h-.12],[-l,c+.19]].map(([f,u])=>t(f,a,u));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=vn(a,i)*o*2.24,c=(f,u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,b])=>t(l+g*o*u,.33+.12*f+b*d,f));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(f,u)=>u?f===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(f,u)=>u?u===1?"steel":u===3?"ink":f===2?"light":"facet":"ink");let h=(f,u)=>t(l+f*o*(.83-.32*u),.33+.12*(.52+.79*u)+.082-.027*u,.52+.79*u);n.quad(h(-.26,0),h(.26,0),h(.26,1),h(-.26,1),"glass")}}function Vi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:h}=t,f=(x,y,w)=>[e+r*(a*x+o*w),i+y*r,s+r*(a*w-o*x)],u=(x,y,w,_,M,E,A,P=1)=>n.box(...f(x,y,w),r*(o?E:_),r*M,r*(o?_:E),A,P),d=(x,y,w,_,M=5)=>n.tube(f(...x),f(...y),r*w,_,M),g=Math.min(8,c),b=(x,y)=>vn(x,y)*Math.min(.242,.728/y),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){u(0,0,0,.95,.025,.85,"steel");for(let x of Ve)u(.32*x,.024,0,.04,.013,.63,"white");u(0,.024,-.3,.65,.012,.046,"light");return}if(u(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){u(0,.11,0,.29,.16,.7,"steel");for(let x of Ve)u(.12*x,.26,.12,.07,.08,1.28,"light");u(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(u(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),u(0,.54,0,1.05,.28,.15,"light",.88),u(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(u(0,.1,0,.51,.24,1.18,"white",1.17),u(0,.34,0,.43,.02,.93,"deck")):(u(0,.11,0,.94,.46,.68,"facet",.92),u(0,.57,0,.88,.065,.64,"light"),u(0,.636,0,.26,.014,.63,_d[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&u(0,.637,0,.62,.015,.23,_d[l]));return}if(l==="computer")return ey(n,f,u,c);if(l==="radar")return ny(n,f,u,g,h);if(t.railgun)return iy(n,f,u,g,h);if(!h&&c>8){u(0,.11,0,.94,.29,.78,"facet",.9),u(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),y=Math.ceil(Math.sqrt(x)),w=Math.ceil(x/y);for(let _=0;_<x;_++){let M=vn(_%y,y)*.79/y,E=vn(Math.floor(_/y),w)*.65/w,A=.53/y,P=.43/w;n.quad(f(M-A/2,.438,E-P/2),f(M+A/2,.438,E-P/2),f(M+A/2,.438,E+P/2),f(M-A/2,.438,E+P/2),"light")}return}if(l==="inertial"){u(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,g),y=Math.min(4,x);for(let w=0;w<x;w++){let _=vn(w%y,y)*.81/y,M=.36+.15*Math.floor(w/y);d([_,M,-.4],[_,M+.24,.45],.072,"light",4),d([_,M+.24,.45],[_,M+.27,.55],.074,"facet",4)}return}if(l==="underwater"){u(0,.11,0,.9,.15,.59,"steel");let x=Math.min(g,4);for(let y=0;y<g;y++){let w=vn(y%x,x)*.78/x,_=.29+.19*Math.floor(y/x);d([w,_,-.5],[w,_,.49],.096,"light",6),d([w,_,.49],[w,_,.54],.075,"ink",6)}return}let v=(x,y,w)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([_,M])=>f(_*y,x,M*w)),S=m?.49:.37;if(n.skin([v(.1,.47,.38),v(.28,.46,.37),v(S,.4,.3)],(x,y)=>y?x===4?"ink":y===2?"hull":"facet":"light"),u(0,S+.002,-.12,.48,.015,.062,"facet"),h){u(0,S+.025,.14,.78,.11,.46,"steel");for(let x of Ve)d([.2*x,S,.18],[.2*x,S+.24,.9],.06,"ink");return}for(let x=0;x<g;x++){let y=b(x,g),w=m?.31:.2,_=Math.min(.054,.24/g),M=p?1.42:m?1.19:.96,E=A=>[y,w+A*(m?.3:.094),.2+(M-.2)*A];d(E(0),E(.31),_*1.24,"steel"),d(E(.3),E(1),_,p?"light":m?"facet":"ink",6),d(E(.83),E(.93),_*1.21,p?"glass":"white",5)}}var fs=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],sy={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Ih={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function ry(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",h=sy[s],f=fs.map((u,d)=>{let g=e*h[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),b=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let m=d===0?.48:d===1?.27:d===2?.095:0;return[[-g,i+b,u],[g,i+b,u],[g*1.035,i-.1,u+m*.23],[g*1.09,.092,u+m*.78],[g*.83,.015,u+m],[g*.6,-.15,u*.96+m],[-g*.6,-.15,u*.96+m],[-g*.83,.015,u+m],[-g*1.09,.092,u+m*.78],[-g*1.035,i-.1,u+m*.23]]}return[[-g,i+b,u],[g,i+b,u],[g*.97,i-.1,u],[g*.85,.092,u],[g*.73,.015,u],[g*.5,-.15,u*.96],[-g*.5,-.15,u*.96],[-g*.73,.015,u],[-g*.85,.092,u],[-g*.97,i-.1,u]]});n.skin(f,(u,d)=>d?u===0?o?"facet":"deck":u===1||u===9?"hull":u===3||u===7?"ink":u===2||u===8?a?"steel":"facet":"steel":"facet");for(let u=0;u<f.length-1;u++)for(let d of[0,1]){let[g,b,m]=f[u][d],[p,v,S]=f[u+1][d];n.quad([g,b+.005,m],[p,v+.005,S],[p*.955,v+.005,S],[g*.955,b+.005,m],"hull");let x=d?1:-1,y=(w,_)=>{let M=w[d?3:8],E=w[d?4:7];return[M[0]+(E[0]-M[0])*_+x*.003,.092-.077*_,M[2]+(E[2]-M[2])*_]};n.quad(y(f[u],.02),y(f[u+1],.02),y(f[u+1],.24),y(f[u],.24),"facet")}if(!c)for(let u of[2,3,5,6,7]){let[d,g,b]=f[u][1],m=d*.92;n.quad([-m,g+.004,b],[m,g+.004,b],[m,g+.004,b+.012],[-m,g+.004,b+.012],"facet")}for(let u of Ve){let d=u>0?1:0,g=(m,p)=>{let v=m+.056*p;return[(f[2][d][0]*(1-v)+f[3][d][0]*v)*(o?1.09-.055*p:.85+.12*p)+u*.009,.092+(i-.192)*p,fs[2]+v*(fs[3]-fs[2])]};if(t.domain!=="land")for(let[m,p]of[[.037,.146],[.191,.235]])n.quad(g(m,.05),g(p,.05),g(p,.98),g(m,.98),"mark");let b=(m,p)=>[(f[7][d][0]*(1-m)+f[8][d][0]*m)*(1+(o?.035:-.03)*p)+u*.004,i-.1*p,fs[7]+m*(fs[8]-fs[7])];for(let m of[.13,.32,.51,.7])n.quad(b(m,.28),b(m+.064,.28),b(m+.064,.64),b(m,.64),"steel");if(a&&!o){let m=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([p,v])=>[[v,.12],[v+.073,.19],[v+.078,i-.14],[v,i-.11]].map(([S,x])=>[S*e*u,x,p]));n.skin(m,(p,v)=>p===2?"light":v===2?"steel":"facet")}}}function yd(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ve)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ve){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function Lh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function oy(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,g)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([b,m])=>[e+b*a*g,i+d*l,-.15+m*.58*g]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,g)=>g?g===1?"steel":g===4?"glass":g===5?"light":d%2?"hull":"facet":"light");let h=c(.75,.895),f=c(.83,.915);for(let d=0;d<8;d++){let g=(b,m)=>b[d].map((p,v)=>p+(b[(d+1)%8][v]-p)*m);for(let b of[.31,.67])n.quad(g(h,b),g(h,b+.048),g(f,b+.048),g(f,b),"steel")}for(let d of Ve)for(let g of Ve)Lh(n,(b,m,p)=>{let v=.94-.077*m;return[e+d*(a*(.655+.31*b)*v+p),i+(.445+m*.195)*l,-.15+g*(.58*(.655-.31*b)*v+p)]});let u=i+.92*l;n.box(e,u,-.15,a,.39,.49,"hull",.5),n.box(e,u+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,u+.45,-.15],[e,u+.68,-.15],.026,"ink"),n.box(e,u+.49,-.15,a*1.48,.026,.056,"light");for(let d of Ve)n.box(e+d*a*.6,u+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,u,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,u+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Ve)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");zi(t.bridge,4).forEach((d,g)=>{let b=g%2?1:-1,m=i+.23,p=.05+Math.floor(g/2)*.4;n.box(e+b*a*.93,m-.072,p,a*.61,.072,.35,"steel"),Vi(n,d,e+b*a*.99,m,p,r?.205:.306,b,0)})}function ay(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",h=s==="combat",f=o?.793:0,u=o?-.23:-.32;if(t.modern)return oy(n,t,f,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,g=o?.99:1,b=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(y,w,_,M,E,A=1)=>n.box(f,e+y*b,u,d*w,M*b,g*_,E,A);n.box(f,e,0,d*1.26,.19,1.45,"facet",.91),n.box(f,e+.18,0,d*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let y=-1;y<=1;y++)n.box(f+y*.294*d,e+.92*b,u,.225*d,.039*b,.628,"glass");for(let y of Ve)n.box(f+y*.504*d,e+.92*b,u-.108,.018,.036*b,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let y of Ve)n.tube([f+y*.32,e+.43,u-.29],[f+y*.32,e+.93,u-.19],.034,"steel"),n.box(f+y*.37,e+.55,u-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*b,v=p+(a?.8:.43+r*.046),S=h?.25:.06;if(n.tube([f,p,u],[f,v,u+S],.038,"ink"),!l){for(let y of Ve)n.tube([f+d*y*.28,p-.08,u+.065],[f,v-.12,u+S-.02],.018,"light");n.box(f,v-.12,u+S-.02,a?1.22:.76,.041,.061,"steel"),n.box(f,v-.081,u+S-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(f,v+.15,u+.05,.3,.17,.289,"white"),n.box(f,v-.4,u,.91,.06,.14,"light")):n.box(f,v+.05,u+S,.05,.11,.055,"light")}if(l)for(let y of Ve){let w=[i*y*.62,e+.95,1];n.tube([.28*y,e,.34],w,.059,"hull"),n.tube([.28*y,e+.53,.34],w,.018,"ink"),n.tube(w,[w[0],e+.49,1],.015,"steel"),n.box(.28*y,e,.34,.15,.58,.22,"steel")}else{let y=(c||r===5&&!o)&&!a?2:1;for(let w=0;w<y;w++){let _=y===1?.36:.174+.354*w,M=o?.14:y===1?.2:.166;n.tube([f,e+.18,_],[f,e+.67,_+.079],M,"hull",7),n.tube([f,e+.54,_+.056],[f,e+.621,_+.071],M+.009,"facet",7),n.tube([f,e+.65,_+.079],[f,e+.758,_+.093],M+.017,"ink",7)}}zi(t.bridge,4).forEach((y,w)=>{let _=w%2?1:-1;Vi(n,y,f+_*d*.487,e+.235,.094+Math.floor(w/2)*.36,o?.205:.306,_,0)})}function vd(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,h,f,u,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[c].filter(y=>!o||!["parking-stand","preparation-area","runway"].includes(y.kind)),b=c==="mid"||c==="mid2",m=c==="tail",p=zi(g,b?4:6),v=p.length,S=b?Math.min(2,v):m?Math.min(3,v):Math.ceil(v/3);if(!v)continue;let x=Math.ceil(v/S);p.forEach((y,w)=>{let _=Math.floor(w/S),M=Math.min(v-_*S,S),E=w%S,A=b||m||o||a||y.kind==="computer"?0:(y.railgun?.32:.25)*_,P=x===1?(u+f)*.5:u-_*(u-f)/(x-1),L=m?e*1.29:b?e*1.58:s==="recon"&&h<0?e*1.025:1.54*e,I=Math.min(a&&!o?e*.96/S:1/0,d*(s==="combat"?.84:1),L/S,x===1?1:(u-f)/(x-1)*1.07),T=vn(E,M)*I*(o?1.26:1.07),R=h*P;A&&n.box(T,i,R,.8*I,A,.61*I,"facet",.9),Vi(n,y,T,i+A,R,I,0,h)})}let l=zi(t.beam,10);for(let[c,h]of l.entries()){let f=c%2?1:-1,u=Math.ceil((l.length-c%2)/2),d=vn(Math.floor(c/2),u)*Math.min(.79,3.16/Math.max(1,u-1)),g=f*(o?1.11:e*(s==="recon"?.8:.94)),b=o?.345:a?.235:.354;n.box(g,i-.16,d,.39,.16,.487,"facet",1.06),n.box(g,i-.061,d,.421,.06,.51,"hull"),Vi(n,h,g,i,d,b,f,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let h=o?-.53+.78*(c%2):c%2?-.37:.37,f=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(h,i,f,.44,.01,.48,"shadow");let u=i+(o?.018:.2),d=o?.37:.235;n.box(h,u,f,.18*d,.13*d,1.4*d,"hull"),n.box(h,u+.06*d,f-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(h,u+.09*d,f+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(h,u+.12*d,f-.27*d,.12*d,.035*d,.27*d,"ink")}}function ly(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let h=Math.PI*c/6;return[Math.cos(h)*e*a,i+Math.sin(h)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ve){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ve)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Ve){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])Lh(n,(l,c,h)=>[o*(.48+h),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=zi(o,3);l.forEach((c,h)=>Vi(n,c,vn(h,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])zi(o,4).forEach((c,h)=>Vi(n,c,h%2?.47:-.47,-.33,a+(h>=2?.44:0),.3,h%2?1:-1,0));zi(t.bridge,2).forEach((o,a)=>Vi(n,o,0,i+e,a*.44,.39))}function cy(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Ih[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,h=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,p])=>Array.from({length:10},(v,S)=>{let x=S*Math.PI/5;return[r*p*Math.cos(x),a+o*p*Math.sin(x),m]}));n.skin(h,(m,p)=>p?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let f=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(f.map(([m,p])=>[[-p*r,l,m],[p*r,l,m],[p*r*1.17,a+.13,m],[-p*r*1.17,a+.13,m]]),(m,p)=>p&&m===0?"steel":"facet");for(let m of Ve){let p=(S,x)=>[m*(r*(1-.191*x)+.003),a+o*.588*x,S+.065*x];for(let[S,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(p(S,.15),p(x,.15),p(x,.99),p(S,.99),"mark");for(let[S,x]of[[-2.95,.43],[3.05,.45]]){let y=m*(r+x);n.quad([0,a,S-.14],[y,a+.041,S+.08],[y,a+.041,S+.29],[0,a,S+.31],"facet"),n.quad([0,a,S-.14],[y,a+.041,S+.08],[y,a+.055,S+.115],[0,a,S-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let v=m*r*.72;n.tube([v,a-.082,2.6],[v,a-.12,3.83],.049,"steel",5);for(let S=0;S<3;S++){let x=(w,_,M)=>[v+Math.sin(w)*_,a-.12+Math.cos(w)*_,M],y=S*2*Math.PI/3;n.quad(x(y,.02,3.8),x(y+.38,.142,3.76),x(y+.93,.146,3.8),x(y+1.1,.024,3.84),"facet")}}for(let m of Ve){let p=m<0?t.fore:[...t.aft,...t.tail],v=Math.min(8,p.reduce((S,x)=>S+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let S=0;S<v;S++){let x=(S%2?1:-1)*r*(m<0?.23:.28),y=m<0?-4.006:3.86,w=a+(.5*(Math.ceil(v/2)-1)-Math.floor(S/2))*.073;n.tube([x,w,y-m*.22],[x,w,y],.041,"facet",6),n.tube([x,w,y],[x,w,y+m*.009],.032,"ink",6)}}let u=s?yd(n,l,t):l,d=s?.793:0,g=(m,p,v,S)=>[[-.43,v],[.43,v],[1,v+.18],[1,S-.28],[.24,S],[-.24,S],[-1,S-.28],[-1,v+.18]].map(([x,y])=>[d+x*p,u+m,y]);if(n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,p)=>p?p===1?"facet":p===2?m<=2||m===7?"glass":"ink":"hull":"steel"),t.modern)for(let m of Ve)for(let p of[-.29,.12])Lh(n,(v,S,x)=>[d+m*(r*(.518-.04*S)+x),u+.21+.16*S,p+.178*v]);for(let m of[-.24,.021]){let p=u+(m<0?1.04:.93);n.tube([d,u+.55,m],[d,p,m],.034,"steel"),n.box(d,p-.048,m-.038,.068,.056,.144,"light")}zi(t.bridge,4).forEach((m,p)=>Vi(n,m,d+(p%2?1:-1)*r*.29,u+.58,p<2?-.48:.21,r*.54));let b=m=>m.filter(p=>p.kind!=="underwater");vd(n,{...t,fore:b(t.fore),aft:b(t.aft),tail:b(t.tail)},s?Ih.carrier:r,u)}function hy(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Ve)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,h,f=0)=>[r+e*f,h,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([h,f])=>o(h,f,c));n.skin([l(-.497),l(0)],(c,h)=>h&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let h=(f,u,d)=>o(c*.548+Math.cos(f*Math.PI/4)*u,.27+Math.sin(f*Math.PI/4)*u,d);for(let f=0;f<8;f++)n.quad(h(f,.223,.003),h(f+1,.223,.003),h(f+1,.168,.025),h(f,.168,.025),"steel"),n.tri(h(f,.168,.025),h(f+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let h=c*.159;n.quad(o(h-.033,.013,.002),o(h+.033,.013,.002),o(h+.033,.068,.002),o(h-.033,.068,.002),"steel")}for(let c of Ve)for(let[h,f,u,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(b,m,p)=>o(c*(b+.005),m,p);n.quad(g(h,f,-.488),g(u,d,-.488),g(u,d,.01),g(h,f,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(h,f)=>o(h+.082*f,.4+.208*f,.039-.01*f);for(let[h,f]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(h,0),c(f,0),c(f,1),c(h,1),"mark")}}}function Md(n,t){if(!t)return;if(t.domain==="air")return ly(n,t);if(t.domain==="submarine")return cy(n,t);let e=t.domain==="land",i=n.positions.length,s=Ih[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(ry(n,t,s,r),t.hull==="carrier"&&(r=yd(n,r,t)),ay(n,t,r,s),vd(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;hy(n,s)}}var co=[-1,1];function bd(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:h,defense:f,stores:u,pods:d,bay:g}=t,b=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,v=a==="carrier"||a==="drone",S=!!t.stealth,x=!l&&!S&&t.forwardSwept,y=Math.min(16,t.engines),w=l?2.55+(c-4)*.048:p?.94:S?1.25+c*.034:(v?1.43:1.67)+c*.044,_=l?.32:p?.265:S?.302:.184+.014*c;function M(T,R,O,D){o(O.map(([H,U,G,V=0])=>[[T-U,R+V,H],[T-U*.56,R+V+G,H],[T+U*.56,R+V+G,H],[T+U,R+V,H],[T+U*.64,R+V-G,H],[T-U*.64,R+V-G,H]]),D)}let E=(T,R)=>R?T<=2?"hull":T===4?"steel":"facet":"steel";l?M(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],E):S&&p?M(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],E):S?M(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,_,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],E):p?M(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],E):M(0,0,[[-1.38,.026,.038],[-1.06,_*.78,.14],[-.62,_,.2],[.06,_,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],E),b?(M(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):M(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(R,O)=>O?R<=2?"glass":"steel":"ink");let A=p?.96:l?.958:v?.9:.88,P=S&&l?[[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],[.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:x?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[A,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:S&&p?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:S?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.4,.026,.068],[.62,-.145,.548,.023,.047],[A,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:v?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function L(T){let R=Math.max(1,P.findIndex(U=>U[0]>=T)),O=P[R-1],D=P[R],H=(T-O[0])/(D[0]-O[0]);return O.map((U,G)=>U+(D[G]-U)*H)}for(let T of co){let R=function([U,G,V,X,Y]){let B=T*w*U,q=V-G;return[[B,X,G],[B,X+Y*.75,G+q*.115],[B,X+Y,G+q*.43],[B,X+Y*.37,V-q*.17],[B,X,V],[B,X-Y*.72,G+q*.55],[B,X-Y*.49,G+q*.12]]},O=A-(p?.075:l?.041:.047),D=[...P,L(O),...p&&!x?[L(A)]:[]].sort((U,G)=>U[0]-G[0]),H=D.map(R);if(o(H,(U,G)=>{if(!G)return"steel";let V=D[G][0];return V>O&&V<=A?"mark":V>A&&U===0?"light":S?["facet","steel","hull","steel","facet","steel","facet"][U]:["light","hull","hull","facet","facet","steel","steel"][U]}),!p)for(let U=1;U<H.length;U++){if(D[U-1][0]<(l?.42:.41)||D[U][0]>O)continue;let G=(Y,B)=>{let q=Y[3],st=Y[4];return[q[0],q[1]+.002+B*(st[1]-q[1]),q[2]+B*(st[2]-q[2])]},V=H[U-1],X=H[U];i(G(V,0),G(X,0),G(X,.055),G(V,.055),"steel")}if(S&&!l&&!p){let U=[T*.114,.06,.614],G=[T*.671,.079,1.057],V=[T*.589,.071,1.319],X=[T*.112,.065,1.136];e(U,G,X,"facet"),e(G,V,X,"steel");let Y=[T*.29,-.047,-.734],B=[T*.39,.055,-.41];i([T*.063,.022,-1.21],Y,B,[T*.09,.034,-.61],"facet"),i(Y,[T*.398,.06,-.443],[T*.33,-.099,-.4],[T*.148,-.11,-.629],"ink")}else if(!l){x&&!p&&(i([T*.09,.064,-.94],[T*.53,.081,-.69],[T*.53,.08,-.61],[T*.09,.057,-.58],"hull"),e([T*.09,.064,-.94],[T*.53,.081,-.69],[T*.17,.098,-.77],"light"));let U=p?.39:v?.59:.705;i([0,.1,.73],[T*U,.148,1.04],[T*U,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[T*U,.149,1.04],[T*U*.56,.169,1.003],"facet")}if(m){let U=T*.51;M(U,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],G=>G===1?"hull":"steel"),r([U,-.39,-.52],[U*.72,-.01,-.34],.03,"steel"),r([U,-.39,.23],[U*.74,0,.13],.03,"steel")}}if(S&&!l)for(let T of co){let R=(H,U)=>[T*((p?.031:.181)+H*.63),(p?.223:.076)+H,U+(p?.34:0)],O=R(.337,.884),D=R(.337,1.14);e(R(0,.34),O,D,"steel"),e(R(0,.34),D,R(0,1.041),"facet"),i(O,R(.382,.958),R(.382,1.153),D,"mark")}else if(!l){let T=p?1.69:1.31,R=p?.19:.077,O=v?.11:.014;for(let D of v?co:[1]){let H=(X,Y)=>[D*(O+X*(v?.36:0)),R+X,Y],G=H(.421,T-.61+.322468085106383),V=H(.421,T+.028-.421*.078/.47);i(H(0,T-.61),G,V,H(0,T+.028),"hull"),i(G,H(.47,T-.25),H(.47,T-.05),V,"mark")}}for(let T=0;T<y;T++){let R=Math.floor(y/2),O=y%2===1&&T===y-1;if(S){let st=O?0:(l?.136:p?.235:.195)+(T>>1)*(l?.072:p?.285:.183),[,ht,pt,Mt,Ot]=L(st),Lt=(T%2?-1:1)*st*w,Rt=O?.139:l?.087:p?.115:.114,yt=O?l?.153:p?.245:.033:Mt+Ot*.71,dt=O?p?-.37:l?-.12:.11:ht+(pt-ht)*.124,Et=O?l?.875:p?.513:1.294:pt+(l?.036:p?.174:st<.24?.541:.138);M(Lt,yt,[[dt,Rt*.84,Rt*.48],[dt+.074,Rt,Rt*.8],[Et-.138,Rt*.86,Rt*.58],[Et,Rt*.8,Rt*.32]],(At,Pt)=>Pt?Pt===1?"facet":At===1?"steel":"facet":"ink"),s(Lt,yt-Rt*.11,Et+.002,Rt*1.27,Rt*.22,.01,"tip");continue}let D=O?0:(l?.18:.246)+(T>>1)*(l?.51:.37)/Math.max(1,R-1),[,H,,U,G]=L(D),V=(T%2?-1:1)*D*w,X=l?Math.min(.118,.745/Math.max(1,R)):O?.145:.122,Y=O?l?.08:p?-.08:x?.32:-1.32:H-.12,B=O&&l?.221:O&&p?.301:O?0:l?U+G+X*.42:U+.022,q=x&&!p?O?.96:.6-D*.7-Y:X*(l?5.6:3.95);M(V,B,[[Y,X*.84,X*.83],[Y+.045,X,X],[Y+q*.62,X,X*.88],[Y+q,X*.67,X*.59]],(st,ht)=>ht?ht===1?"light":st===1?"facet":st<3?"steel":"ink":"ink"),M(V,B,[[Y-.009,X*.57,X*.56],[Y-.004,X*.57,X*.56]],"ink"),s(V,B-X*.22,Y+q,X*.72,X*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let T=0;T<4;T++){let R=T*Math.PI/2+.33,O=(D,H)=>[Math.cos(R)*D-Math.sin(R)*H,.555,-.1+Math.sin(R)*D+Math.cos(R)*H];i(O(0,-.056),O(1.39,-.04),O(1.39,.045),O(0,.056),"steel"),i(O(1.39,-.04),O(1.55,-.04),O(1.55,.045),O(1.39,.045),"mark")}}for(let[T,R]of h.entries()){let O=T===0&&h.length%2===1,D=T-h.length%2,H=O?0:(l?.285:.42)+Math.floor(D/2)*(l?.165:.119),U=(D%2?-1:1)*H*w,[,G,,V,X]=L(H),Y=O?l?-1.31:p?-1.18:-1.38:G,B=O?-.066:V-X*.4;s(U,B-.04,Y-.045,.14,.082,.254,"steel",.82);for(let q=0;q<R;q++){let st=U+(q-(R-1)*.5)*.033;r([st,B,Y-.126],[st,B,Y-.365],.016,"steel"),r([st,B,Y-.33],[st,B,Y-.373],.019,"light")}}for(let[T,R]of f.entries()){let O=T===0,D=O?0:T%2?1:-1,H=D*_*.97,U=O?p?.305:.183:.058,G=O?l?.31:.25:-.32+Math.floor((T-1)/2)*.285;s(H,U-.066,G,.158,.14,.16,"facet",.74),s(H,U+.07,G,.095,.015,.09,"light");for(let V=0;V<R;V++){let X=(V-(R-1)*.5)*.033,Y=[H+(O?X:0),U+.033,G+(O?0:X)],B=[H+D*.325+(O?X:0),U+.127,G+(O?.36:.156)+(O?0:X)];r(Y,B,.016,"steel"),r(Y.map((q,st)=>q*.12+B[st]*.88),B,.019,"light")}}if(g){let T=l?.226:.146,R=l?-.226:p?-.341:-.243;s(0,R,-.114,T*2,.124,1.154,"ink");for(let O of co){s(O*T,R-.005,-.114,.05,.099,1.166,"steel");let D=O*(g==="closed"?.006:T*.76),H=R-(g==="closed"?.009:T*1.04);i([O*T,R,-.691],[D,H,-.691],[D,H,.462],[O*T,R,.462],g==="closed"?"facet":"hull"),g==="open"&&s(O*T*.78,R-.013,-.106,.016,.012,.876,"tip")}}let I=[...u,...d];for(let T=0;T<I.length;T++){let R=I[T],O=!g&&I.length%2===1&&T===0,D=T-(g?0:I.length%2),H=D%2?-1:1,U=O?0:(l?.233:.281)+Math.floor(D/2)*.139,G=U*w*H,[,V,X,Y]=L(U),B=O?-.126:V+(X-V)*.42,q=O?p?-.52:-.366:Y-(p?.244:.223),st=R==="torpedo"?.485:R==="tank"?.383:R==="pod"?.251:.285;if(r([G,Y,B],[G,q,B],.027,"steel"),M(G,q,[[B-st,.019,.019],[B-st*.67,.067,.067],[B+st*.61,.06,.06],[B+st,.03,.03]],(ht,pt)=>pt===1&&R==="pod"?"glass":pt===1&&ht===1?"tip":R==="tank"?"hull":R==="pod"?"steel":"facet"),R!=="pod"&&R!=="tank")for(let ht of co)e([G,q,B+st],[G+ht*.109,q,B+st],[G,q,B+st*.44],"steel")}}function Sd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,h,f,u,d]}=t,g=[-1,1];function b(y,w,_){for(let M of g)for(let E of[-.41,.29,.59])i([y+M*.23,.135,w+E],[y+M*.4,.135,w+E],.143,"ink",6);e(y,.17,w,.72,.18,1.54,"steel"),e(y,.32,w-.44,.71,.41,.55,"hull",.87),e(y,.49,w-.45,.72,.137,.54,"ink",.89),e(y,.625,w-.45,.68,.062,.51,"hull"),e(y-.148,.687,w-.45,.092,.012,.47,"mark");for(let M of g)e(y+.25*M,.33,w-.72,.105,.08,.024,"glass");if(_==="supply"){e(y,.33,w+.29,.69,.44,.92,"deck",.82);for(let M of g)e(y,.34,w+.28+.28*M,.71,.46,.075,"steel",.85)}else if(_==="command"||_==="signal")e(y,.33,w+.29,.68,.39,.87,"facet"),e(y,.7,w+.29,.71,.056,.87,"light"),e(y,.75,w+.29,.15,.24,.15,"ink"),i([y-.25,.56,w+.42],[y-.25,1.56,w+.52],.018,"steel"),i([y-.25,1.54,w+.52],[y-.25,1.59,w+.52],.032,"tip"),e(y,1,w+.29,.8,.17,.11,"facet",.87),_==="signal"&&i([y,1.06,w+.29],[y,1.25,w+.24],.41,"light",8);else if(_==="medic")e(y,.32,w+.23,.75,.54,1,"white",.95),e(y,.861,w+.23,.18,.017,.59,"tip"),e(y,.862,w+.23,.55,.017,.18,"tip");else if(_==="drone"){e(y,.35,w+.28,.71,.11,.9,"steel");for(let M of g)for(let E of g)i([y,1.33,w+.25],[y+M*.45,1.37,w+.25+E*.36],.04,"hull"),e(y+M*.45,1.4,w+.25+E*.36,.48,.02,.054,"ink");e(y,1.3,w+.25,.34,.18,.46,"light",.55)}else{let M=_==="sam";e(y,.32,w+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let A=[y+E*.209,.57,w+.64],P=[y+E*.209,M?1.54:1.02,w-(M?.015:.37)];i(A,P,.137,"hull",4),i(P,[P[0],P[1]+.06,P[2]-.06],.119,E?"steel":"light",4)}}}function m(y,w,_){let M=_==="heavy"?1.33:_==="cruiser"?.88:1,E=_==="spg",A=M*.5;for(let T of g){s([.65,1.08].map(R=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([O,D])=>[y+R*T*A,D,w+O])),R=>R===4?"facet":"ink");for(let R=-1;R<=1;R++)e(y+T*A*.88,.245,w+.51*R,A*.49,.19,.49,R?"steel":"facet",.88);e(y+T*A*1.117,.26,w,.013,.116,.209,"mark")}e(y,.21,w,A*2,.325,1.71,"facet",.84),e(y,.48,w,A*1.76,.079,1.61,"hull",.95);for(let T of g)e(y+T*A*.65,.49,w-.799,.1,.05,.055,"glass");for(let T=0;T<3;T++)e(y,.56,w+.46+.09*T,A*.94,.014,.059,"ink");let P=E?.26:-.065;e(y,.55,w+P,A*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([T,R])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([O,D])=>[y+O*A*R*.89,T,w+P+D*R*(E?.57:.49)])),(T,R)=>R===2?"light":T===0?"steel":"hull"),e(y+.095,.92,w+P,.29,.1,.23,"steel",.87),e(y+.095,1.02,w+P,.24,.025,.14,"facet");let L=E?-1.67:-1.46,I=E?1.38:.9;i([y,.74,w+P-.24],[y,I,w+L],.065,"steel",6),i([y,I-(E?.07:.016),w+L+.13],[y,I,w+L],.092,"ink",6),i([y,I,w+L],[y,I+.004,w+L-.038],.079,"shadow",6),e(y-A*.42,.892,w+P+.05,.087,.043,.34,"mark",.96)}function p(y,w){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([M,E,A,P,L,I,T])=>[[-A,E],[A,E],[L,P],[L,I-.09],[T,I],[-T,I],[-L,I-.09],[-L,P]].map(([R,O])=>[y+R,O,w+M])),M=>M===4?"hull":M===3||M===5?"light":"facet"),e(y,.594,w-1.12,.69,.06,.063,"hull",.84);for(let M of g){let E=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(A=>E.map(([P,L])=>[y+A*M,L,w+P])),"ink");for(let A=-3;A<=3;A++){let P=w+A*.252,L=Math.abs(A)===3?.253:.15,I=T=>[y+M*.493,L+.11*Math.sin(T*Math.PI/4),P+.11*Math.cos(T*Math.PI/4)];for(let T=0;T<8;T++)r(I(T),I(T+1),[y+M*.515,L,P],"steel")}e(y+M*.493,.33,w,.079,.085,1.69,"hull"),e(y+M*.52,.424,w-.3,.012,.118,.186,"mark"),e(y+M*.35,.56,w-.91,.093,.048,.066,"glass"),i([y+M*.389,.408,w+.96],[y+M*.389,.408,w+1.03],.082,"ink",6),e(y+M*.166,.666,w+.397,.314,.034,.71,"facet",.93),e(y+M*.166,.698,w+.397,.27,.019,.645,"hull"),e(y+M*.079,.717,w+.397,.033,.021,.164,"steel")}e(y,.218,w+.99,.574,.395,.042,"ink"),e(y,.235,w+1.01,.535,.353,.036,"hull",.96),e(y,.242,w+1.03,.594,.055,.058,"steel"),e(y,.497,w+1.045,.19,.031,.027,"steel"),i([y+.18,.66,w-.297],[y+.18,.739,w-.297],.208,"ink",8),e(y+.18,.724,w-.297,.39,.176,.409,"hull",.68),e(y+.18,.9,w-.238,.21,.033,.129,"light"),i([y+.18,.815,w-.43],[y+.18,.895,w-.953],.034,"steel",6),i([y-.231,.66,w-.452],[y-.231,.748,w-.452],.142,"steel",8),e(y-.231,.731,w-.452,.193,.04,.16,"light",.89),e(y-.231,.694,w-.579,.149,.037,.036,"glass");for(let M=0;M<3;M++)e(y-.222,.67,w-.241+.076*M,.265,.013,.039,"ink")}function v(y,w,_){for(let M of g)i([y+.23*M,.17,w],[y+.44*M,.17,w],.189,"ink",7),i([y,.32,w],[y+M*.54,.04,w+.78],.074,"steel");if(e(y,.27,w,.62,.15,.56,"facet",.85),e(y,.41,w-.12,.74,.42,.095,"hull",.65),_)for(let M of g)i([y+M*.16,.44,w],[y+M*.16,1.29,w-.74],.064,"mark");else i([y,.47,w],[y,.86,w-1.13],.078,"ink",6)}function S(y,w,_){for(let M=-1;M<=1;M++){let E=y+M*.32,A=w+Math.abs(M)*.21;for(let P of g)i([E+P*.075,.01,A+.06*P],[E+P*.043,.29,A],.055,"ink");if(e(E,.27,A,.21,.31,.168,"hull",.83),e(E,.52,A,.235,.055,.2,"mark"),e(E,.56,A,.148,.15,.15,"ink"),e(E,.66,A,.193,.1,.208,_==="engineer"?"light":"steel",.7),_==="engineer"){e(E,.303,A+.13,.201,.252,.134,"deck",.88),e(E,.383,A+.13,.21,.046,.15,"steel"),i([E-.095,.5,A],[E-.122,.293,A-.044],.05,"facet"),i([E+.095,.5,A],[E+.125,.372,A],.05,"facet"),i([E+.125,.372,A],[E+.15,.369,A-.12],.047,"hull"),i([E+.15,.116,A-.188],[E+.15,.698,A-.035],.025,"deck"),M?(e(E+.15,.058,A-.19,.13,.153,.042,"steel",.7),e(E+.15,.672,A-.035,.112,.033,.04,"steel")):i([E+.15,.73,A-.203],[E+.15,.659,A+.128],.045,"steel");continue}i([E+.109,.371,A+.15],[E+.11,.51,A-.427],.027,"steel"),(_==="mountain"||_==="assault")&&e(E,.32,A+.13,.204,.32,.118,"deck"),_==="sof"&&e(E,.6,A-.072,.142,.052,.04,"glass")}}function x(y,w){if(["tank","heavy","cruiser","spg"].includes(o))m(y,w,o);else if(o==="marine")p(y,w);else if(["at","artillery"].includes(o))v(y,w,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))b(y,w,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let _ of g){e(y+_*.31,.28,w,.31,.33,.82,"deck"),e(y+_*.31,.57,w-.32,.205,.35,.31,"steel"),e(y+_*.31,.61,w,.23,.42,.26,"hull");for(let M of g)e(y+_*.31,0,w+M*.26,.166,.32,.088,"ink")}else S(y,w,o)}if(l)for(let y=0;y<a;y++)x([0,-1.46,1.46][y],y?-.96:-1.82);c&&v(-2.29,.94,!1),u&&b(0,.38,"command"),h&&b(-1.02,1.92,"ssm"),f&&b(1.82,1.22,"sam"),d&&b(.38,2.28,"supply")}var wd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],uy=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Td(n,t,e=0){let i=oo[e].map(ao);if(n==="army")for(let s=0;s<3;s++)i[s]=ao(wd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=ao(n==="army"&&s<3?wd[1][s]:oo[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*uy[s]))}return i[7]=ao(Pl(e,t)),i}var Ad=n=>Pl(0,n)??"#8b989d";function fy({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var dy={navy:Md,air:bd,army:Sd,ballistic:fy};function Il(n){let t=xd(),e=dy[n.branch];if(!e)return;e(t,n);let i=Td(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(lo.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new vr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Dh(n,t=!1){let e=new is({vertexColors:!0,flatShading:!0,side:Ne,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}var py=n=>n.branch==="army"?["side","top","angle"]:["side","top"],my={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};function gy(n,t){let e=Il(n.plan);if(!e)return null;try{let i=e.getAttribute("position").array,s=e.getAttribute("paintRole").array,r={};for(let o of py(n.plan)){let a=xy(i,s,n,o);if(!a)return null;let{width:l,height:c,pixels:h}=a;r[o]={width:l,height:c,faces:i.length/9,src:t(l,c,h)}}return r}finally{e.dispose()}}function xy(n,t,e,i){let s=new Float64Array(n.length);if(!s.length)return null;let r=e.plan.branch==="navy",o=e.length,a=1/0,l=-1/0,c=1/0,h=-1/0,f=i==="angle"?Math.PI*35/180:0,u=i==="angle"?Math.PI*27/180:0,d=Math.cos(f),g=Math.sin(f),b=Math.cos(u),m=Math.sin(u);for(let _=0;_<s.length;_+=3){let M=n[_]*(r?1:o),E=n[_+1]*(r?Math.sqrt(o):o),A=n[_+2]*o,P=A*d-M*g,L=-M*d-A*g,I=i==="top"?-M:-E*b+L*m,T=i==="top"?E:L*b+E*m;s[_]=P,s[_+1]=I,s[_+2]=T,a=Math.min(a,P),l=Math.max(l,P),c=Math.min(c,I),h=Math.max(h,I)}if(!(l>a&&h>c))return null;let p=Math.min(1056/(l-a),(r?440:558)/(h-c)),v=Math.ceil((l-a)*p)+10,S=Math.ceil((h-c)*p)+10,x=new Float32Array(v*S).fill(-1/0),y=new Uint8Array(v*S);for(let _=0;_<s.length;_+=3)s[_]=(s[_]-a)*p+4.5,s[_+1]=(s[_+1]-c)*p+4.5,s[_+2]*=p;for(let _=0;_<s.length;_+=9){let M=s[_],E=s[_+1],A=s[_+2],P=s[_+3],L=s[_+4],I=s[_+5],T=s[_+6],R=s[_+7],O=s[_+8],D=P-M,H=L-E,U=I-A,G=T-M,V=R-E,X=O-A,Y=D*V-G*H;if(Math.abs(Y)<1e-7)continue;let B=1/Y,q=Math.ceil(Math.min(M,P,T)),st=Math.floor(Math.max(M,P,T)),ht=Math.ceil(Math.min(E,L,R)),pt=Math.floor(Math.max(E,L,R)),Mt=(U*V-H*X)*B,Ot=(D*X-U*G)*B,Lt=(.43*Mt+.72*Ot+.52)/Math.hypot(1,Mt,Ot),Rt=Math.min(244,Math.max(52,Math.round(43+(my[lo[t[_/3]]]??.58)*160+51*Lt)));for(let yt=ht;yt<=pt;yt++)for(let dt=q;dt<=st;dt++){let Et=((dt-M)*V-(yt-E)*G)*B,At=(D*(yt-E)-H*(dt-M))*B;if(Et<-1e-5||At<-1e-5||Et+At>1.00001)continue;let Pt=yt*v+dt,Dt=A+Et*U+At*X;Dt<x[Pt]-1e-5||(x[Pt]=Dt,y[Pt]=Rt)}}let w=new Uint8ClampedArray(v*S*4);for(let _=v;_<y.length-v;_++){if(!y[_])continue;let M=x[_],E=!y[_-1]||!y[_+1]||!y[_-v]||!y[_+v],A=M-Math.min(x[_-1],x[_+1],x[_-v],x[_+v])>2.3,P=Math.abs(2*M-x[_-1]-x[_+1])+Math.abs(2*M-x[_-v]-x[_+v])>1.2,L=E?254:A?235:P?214:y[_],I=_*4;w[I]=Math.max(3,L-20),w[I+1]=L+7,w[I+2]=L+23,w[I+3]=255}return{width:v,height:S,pixels:w}}var Nh=Math.PI*2,_y=[16774316,16765529,16751150,16145444,14629908],yy=[3157298,4012352,5261386,6641755,7694699];function Ed(n,t,e,i){let s=t.point,r=t.form?.layout?.plan;if(!t.form?.ship||t.far||!r||t.extent<16){n.damage(s,t.size,e,t.heavy,t.fire,t.air?t.heading??0:null);return}let o=(t.heading||0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=t.form.length,h=Math.sqrt(c)*t.size,f=c*t.size,u=r.domain==="land"?.59:r.hull==="carrier"?.145:r.hull==="auxiliary"?.105:0,d=r.domain==="air"?.72:r.domain==="submarine"?.32:(.318+r.size*.043+u)*.47,g=t.flood?.18:0,b=f*(.37*Math.cos(g)+d*Math.sin(g)),m=s.x-a*b,p=s.y+h*(d*Math.cos(g)-.37*Math.sin(g)),v=s.z+l*b,S=h*(.86+.14*Math.min(2,50/t.extent)),x=Math.sin(t.x*.71+t.y*.97)*.5+.5,y=Math.ceil((t.heavy?16:10)*i);for(let _=0;_<y&&!n.full;_++){let M=(x+e*(t.heavy?.32:.54)+_/y)%1,E=.036+M*.095,A=M*M*(t.heavy?1.12:.58),P=S*(.065+.142*M)*(1-M**5)*(t.heavy?1.45:.89),L=(t.fire?.41:.09)+M*(t.heavy?2.05:1.12),I=Nh*(x+.31*_+.17*M);n.puff(m+S*(E*Math.cos(I)+A),p+S*L,v+S*(E*Math.sin(I)+.3*A),P,yy[Math.min(4,Math.floor(M*3)+_%2)],1.28)}if(!t.fire)return;let w=Math.ceil(i*25);for(let _=0;_<w&&!n.full;_++){let M=(x+e*(1.07+.11*(_%4))+_/w)%1,E=Nh*(x+.382*_+.018*Math.sin(M*Nh)),A=(.073+.04*(_%3))*(1-.4*M),P=(1-M*.89)*(.086+.018*(_%3))*S,L=A*Math.cos(E),I=A*Math.sin(E);n.puff(m+S*(L*l-I*a+M*M*.14),p+S*(.092+M*(.53+.1*(_%3))),v+S*(L*a+I*l),P,_y[Math.min(4,Math.floor(M*5))],1.8+.52*Math.sin(_))}}var vy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],ho=new Map;for(let n of vy)for(let[t,e]of n.options)ho.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function My(){return{day:1,time:"12:00",weather:"clear"}}function by(n){if(n===void 0)return My();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!ho.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...Ay(n.climate)}}var Rd=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Pd(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Id(n){return by({time:n,weather:"clear"}),Pd(Rd(n))}function Uh(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Pd((Rd(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function Ld(n,t){let e=ho.get(Uh(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var Sy=["white","blue","yellow","orange","red"],wy=24;function Ty(n){if(!n||typeof n!="object"||Array.isArray(n)||!ho.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function Ay(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>wy||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(Ty)}}}function Ey(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Uh(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function Cd(n){return n==="high-temperature"||n==="icing"?0:Sy.indexOf(ho.get(n)?.level)}function Dd(n,t,e=t,i=Ey(n)){let s=Uh(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Cd(l.weather)>=Cd(s)&&(s=l.weather)}return s}var Ll=n=>globalThis.amaTranslate?.(n)??n,Nd={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},Cy='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Ud={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Dl=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function Ry(n,t,e){let i=Dl(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Ud[o]??Ud[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+Cy;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Fh(n,t,e,i,s=!1){let r=Ry(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=Dl(o+20,a+20),c=l.getContext("2d"),h=r.getContext("2d");h.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function f(u,d,g,b,m,p){h.fillStyle=u,h.fillRect(0,0,r.width,r.height),c.globalAlpha=b,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+d,10+g,o,a)}return f("#0c0619",0,1,1,"#090417",5),f("#140822",0,1,.9,"#100916",3),f("#d560bc",-1,0,.46,"#be86f0",9),f("#65a3db",1,0,.44,"#6daedc",4),f(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var Py=n=>String(n).padStart(2,"0"),Oh=(n,t,e)=>Math.max(t,Math.min(n,e));function Nl(n,t=!1){let e=Dl(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let x=document.getElementById("gazeExit");if(x){let y=Fh(Ll("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),w=Fh("<","#f3daff",0,2,!0),_=Dl(y.w+38,Math.max(26,y.h+18)),M=_.getContext("2d");M.drawImage(w.sprite,0,Math.round((_.height-14)/2)-10),M.drawImage(y.sprite,19,-1),x.replaceChildren(_)}}n.append(e);let r=[],o=[],a=0,l=!1,c,h,f,u,d,g;function b(x,y,w=15,_=1,M=!1){let E=[x,y,w,_,M].join("|"),A=s.get(E);return A||(A=Fh(x,y,w,_,M),s.size>=280&&s.delete(s.keys().next().value),s.set(E,A)),A}function m(x,y,w){if(y=Math.round(y)-10,w=Math.round(w)-10,!t){i.drawImage(x.sprite,y,w);return}let _=o[a++]??={};_.sprite===x.sprite&&_.x===y&&_.y===w||(l=!0,_.sprite=x.sprite,_.x=y,_.y=w)}function p(x,y,w,_,M){if(c=x,h=y,u=M,d=M*2,f=0,g=c<670||h<410,a=0,l=e.width!==c||e.height!==h,l?(e.width=c,e.height=h):t||i.clearRect(0,0,c,h),r.length=0,t||r.push([c-181,0,c,Math.max(70,h*.05+48)]),!w?.time||c<235||h<135)return;let E=Math.round(Oh(c*.04,16,70)),A=Math.round(Oh(h*.06,15,68)),P=Dd({weather:w.base},_,_,w.fronts??[]),L=Id(w.time).label,I=Ld(P).label,T="DAY "+Py(w.day??1),R=t||g,O=b(w.time,"#fff4ff",0,R?3:4,!0),D=b(T,"#eedaff",0,R?1.55:2,!0),H=b(Ll(I)+"  /  "+Ll(L),"#f6e8ff",15,R?1:1.2),U=A+D.h+(R?7:11);m(D,E,A),m(O,E,U),m(H,E-1,U+O.h+(R?4:10));let G=T+" "+w.time+" "+I+" "+L;e.dataset.weather!==G&&(e.dataset.weather=G),r.push([0,0,E+Math.max(O.w,H.w)+20,U+O.h+H.h+17])}function v(x,y,w,_,M=20,E=!1){if(!w||f>=u||x<0||y<0||x>c||y>h||d--<=0)return;let A=Nd[_]??Nd.unknown,P=Math.max(5,Math.min(32,Math.floor((c-28)/18)));w=Ll(w);let L=w.length>P?Array.from(w).slice(0,P-1).join("")+"\u2026":w,I=b(L,A,16,t||g?1:1.17),T=t?12:16,R=E?[[x-I.w/2,h-49]]:[[x+T,y-M-I.h],[x-T-I.w,y-M-I.h],[x+T,y+M],[x-T-I.w,y+M],[x-I.w/2,y-M-I.h-20],[x-I.w/2,y+M+20]];for(let[O,D]of R){let H=Math.round(O),U=Math.round(D);if(!(H<8||U<9||H+I.w>c-7||U+I.h>h-8)&&!r.some(G=>H<G[2]+6&&H+I.w>G[0]-6&&U<G[3]+2&&U+I.h>G[1]-2)){if(r.push([H,U,H+I.w,U+I.h]),!t&&!E){let G=U>y,V=G?1:-1,X=Oh(x,H+2,H+I.w-2),Y=G?U-2:U+I.h+1;i.fillStyle=A,i.globalAlpha=.6;let B=Math.max(1,Math.abs(Y-y));for(let q=5;q<B;q++)i.fillRect(Math.round(x+(X-x)*q/B),Math.round(y+V*q),1,1);i.globalAlpha=1}m(I,H,U),f++;break}}}function S(){if(t&&(l||a!==o.length)){o.length=a,i.clearRect(0,0,c,h);for(let y of o)i.drawImage(y.sprite,y.x,y.y)}let x=String(f);e.dataset.labels!==x&&(e.dataset.labels=x)}return{start:p,caption:v,finish:S,dispose(){s.clear(),e.remove()}}}var Iy=2*Math.PI,Bh=n=>n-Math.floor(n),On=n=>Bh(Math.sin(n*47.175+6.198)*7153.791),Ly=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function kh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Ul(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function Dy(n,t,e,i){Ul(n,t,e,i*5.5,"128,173,238",.38),Ul(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,Iy),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=On(r),a=On(r+250);Ul(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+On(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function Ny(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+On(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=Bh(a);if(c>.36)continue;let h=c/.36,f=Math.sin(Math.PI*h),u=t*(.17+.8*On(l+83)-s*.03)-r*.18*h,d=e*(.025+On(l+89)*.32+.46*h),g=r*(.043+.084*On(l+55))*(.31+f),b=-g*(.29+On(l+67)*.26),m=n.createLinearGradient(u,d,u+g,d+b);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(u,d),n.lineTo(u+g,d+b),n.globalAlpha=f*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=f,n.lineWidth=1.1,n.stroke(),Ul(n,u,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(u-1,d-1,2.2,2)}n.globalAlpha=1}function Uy(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,h=c*8+r*4.5,f=h+.5*Math.sin(h*1.8+i*.29)+.16*Math.sin(4*h-i*.21)+i*.1,u=e*(.54-.14*r+.125*Math.sin(f)+.045*Math.cos(f*3+i*.24)+.036*Math.sin(h*3.7+i*.5)),d=.68+.12*Math.sin(h*62+i)+.14*Math.sin(h*183-i*.71)+.06*Math.sin(h*29+i*.34),g=e*(.58+.22*Math.sin(f*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(f*1.5)),n.setTransform(1,0,(l/t-.5)*g*.44,g,l,u),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function Fd(n){let t,e,i="";function s(r,o,a,l,c,h){let f=r.weather;if(!Ly(f)||!l||!c){t&&(t.hidden=!0),i="";return}let u=o.matrixWorld.elements,d=u[0]-u[2],g=kh(r.solar,o),b=f==="aurora"?h==="low"?7:15:30,m=!r.motion||f==="full-moon"?0:Math.floor(a*b),p=[f,l,c,m,d.toFixed(3),g.toFixed(4),r.night.toFixed(3),h].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=f;let v=Math.min(1,(h==="low"?750:h==="high"?1920:1320)/l);l=Math.ceil(l*v),c=Math.ceil(c*v*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let S=e.createLinearGradient(0,0,0,c);S.addColorStop(0,"#060a21e0"),S.addColorStop(.35,"#10162e99"),S.addColorStop(.74,"#20254424"),S.addColorStop(1,"#21274700"),e.fillStyle=S,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let y=On(x+601),w=.55+1.2*On(x+150);e.globalAlpha=(1-y)*(.32+.62*On(x)),e.fillRect(l*Bh(On(x+66)-d*.09),c*y*.85,w,w)}e.globalAlpha=1,f==="full-moon"&&Dy(e,g*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),f==="aurora"&&Uy(e,l,c,m/b,d),f==="meteor-shower"&&Ny(e,l,c,m/b,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Fl=`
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
 // Outside the sun lane the strongest possible response is below
 // 2.3 * exp2(-.30 * 76). Sample derivatives before diverging.
 float align = dot(-normalize(eye.xz + vec2(.00001)),axis);
 if(align < .70)return vec3(0.);
 float swell = iceCrest(q * vec2(.31,1.16) + time*vec2(.14,.28));
 float vein = swell;
 if(width<.32){
  float facet = iceCrest(q * vec2(1.14,6.4) + vec2(swell*1.7-time*.33,time*.67));
  vein = mix(swell, mix(swell,facet,.66), 1.-smoothstep(.04,.32,width));
 }
 float column = exp2(-max(0.,1.-align) * (76.+86.*vein));
 float tilt = exp(-abs(eye.y-sun.y)*2.75);
 float glitter = smoothstep(.63,.89,vein) * (1.-smoothstep(.52,1.7,width));
 float sky = (1.-cover)*(.12+.88*tilt);
 return tint * column * sky * (.018+.135*vein+2.1*glitter);
}
`;function $s(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var Fy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Od=new Map;for(let n of Fy)for(let[t,e]of n.options)Od.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var Oy=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function By(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function uo(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=By((Oy(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var ky=["white","blue","yellow","orange","red"],Ol=24;function zy(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||uo(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function ds(n){return n==="high-temperature"||n==="icing"?0:ky.indexOf(Od.get(n)?.level)}function Bd(n,t,e=t,i=zy(n)){let s=uo(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&ds(l.weather)>=ds(s)&&(s=l.weather)}return s}var zh=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],Bl=(n,t,e)=>n+(t-n)*e;function Vy(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(Bl(n>>s&255,t>>s&255,e))<<s;return i}function Gy(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=zh.findIndex(f=>f[0]>e),s=zh[i-1],r=zh[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((f,u)=>(u<4?Vy:Bl)(f,r[u+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],h=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*h,c,-Math.sin(l)*h],night:Bl(s[7],r[7],o),dusk:Bl(s[8],r[8],o)}}var Hy={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},kd=new Map(Object.entries(Hy).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function vi(n){return kd.get(n)??kd.get("clear")}function kl(n){if(!n?.time)return n;let t=uo(n.base,n.time),e=i=>uo(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Vh(n,t){return n=kl(n),n?.showEffects===!1?"clear":Bd({weather:n?.base??"clear"},t,t,n?.fronts??[])}function zl(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=kl(n),r=ds(t),o=s.filter(a=>a.radius>0&&ds(a.weather)>=r).sort((a,l)=>ds(a.weather)-ds(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Gi(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function zd(n,t={x:0,y:0},e=0){let i=Vh(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=Gy(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...vi(i),weather:i,bearing:r,flash:i==="thunderstorm"?Gi(e):0}}var ps=4200,fo=n=>n-Math.floor(n),po=yi.clamp;function Vl(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var Vd={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function Wy(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...vi(t.weather)}})}function Gd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?po(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Gh(){let n=new sn,t=new un,e=new ue,i=[],s=[],r=0,o=0,a=0;function l(h,f=ps,u){if(r=po(Math.floor(f),0,ps),i=[],s=[],!(!h||!r)){o=h.width/2,a=h.height/2,i=Wy(u??zl(h));for(let d of i)!Vd[d.weather]||d.blockers.some(g=>Math.hypot(g.x-d.x,g.y-d.y)+d.radius<=g.radius)||s.push({...d,rate:Vd[d.weather],weight:0})}}function c(h,f,u,d,g,b){if(!s.length||!(u>0))return 0;b?.motion===!1&&(h=0);let m=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let p=Gi(h),v=0,S=0;for(let x of s){let y=x.global?1:Math.min(1,x.radius/u),w=x.global||Math.hypot(f.x-x.x,f.y-x.y)<=u+x.radius;x.weight=w?x.rate*Math.max(.025,y*y):0,v+=x.weight}for(let x of s){if(!x.weight||S>=r)continue;let y=x.weather,w=x.snow,_=y==="typhoon",M=Math.min(u,500),E=x.global?u:Math.min(x.radius,u),A=x.global?f.x:po(f.x,x.x-x.radius+E,x.x+x.radius-E),P=x.global?f.y:po(f.y,x.y-x.radius+E,x.y+x.radius-E),L=Math.min(160,u*.38);if(y==="thunderstorm"&&p>.16&&S+16<=r){let D=Math.floor(h/6),H=Math.min(E*.14,L*.18),U=A+Math.sin(D*7.7)*H,G=P+Math.cos(D*1.7)*H,V=U,X=G,Y=L;for(let B=1;B<=16;B++){let q=U+Math.sin(B*3.91+D)*H*.17+Math.sin(B*.56)*H*.4,st=G+Math.cos(B*2.4+D)*H*.21,ht=L*(1-B/16);Math.abs(q)<=o&&Math.abs(st)<=a&&Math.abs(V)<=o&&Math.abs(X)<=a&&Gd(x,V,X,q,st)&&(g(V,Y,X,q,ht,st,y,p,!0),S++),V=q,X=st,Y=ht}}let I=Math.min(r-S,Math.ceil(r*x.weight/Math.max(1,v))),T=Math.max(.035,M*(w?.0014+.0014*x.wind:.011+x.wind*.009)),R=(w?.45:.18)+x.wind*(w?1.7:.64),O=h*(w?.1+x.wind*.08:.56+x.wind*.36);n.radius=T*(2+R);for(let D=0;D<I;D++){let H=Vl(D+ps+1),U=fo(Vl(D+1)+O*(.83+.34*H)),G=(1-U)*L,V=x.dx,X=x.dy,Y,B,q=Vl(D+2*ps+1),st=Vl(D+3*ps+1),ht=(U-.5)*R*L;if(_){let Rt=A+(2*fo(q-A/(2*E))-1)*E-x.x,yt=P+(2*fo(st-P/(2*E))-1)*E-x.y,dt=Math.hypot(Rt,yt),Et=ht/(dt+L*.12);if(dt<.06*E)continue;let At=Math.sin(Et),Pt=Math.cos(Et);Y=x.x+Rt*Pt-yt*At,B=x.y+Rt*At+yt*Pt,V=(x.y-B)/dt,X=(Y-x.x)/dt}else{let Rt=w?Math.sin(D+h*2.9)*T*3.7:0;Y=A+(2*fo(q+(ht*V+Rt*X-A)/(2*E))-1)*E,B=P+(2*fo(st+(ht*X-Rt*V-P)/(2*E))-1)*E}if(Math.abs(Y)>o||Math.abs(B)>a||(n.center.set(Y,G,B),d&&!t.intersectsSphere(n)))continue;let pt=m?po(.5+((Y-f.x)*m[8]+(B-f.y)*m[10])/u,0,1):.5,Mt=T*(.44+.58*pt+.54*H),Ot=Y-Mt*R*V,Lt=B-Mt*R*X;Math.abs(Ot)>o||Math.abs(Lt)>a||!Gd(x,Y,B,Ot,Lt)||(g(Y,G,B,Ot,G+Mt,Lt,y,.25+.34*pt+.4*H,!1),S++)}}return S}return{configure:l,paint:c,get fields(){return i}}}var mo={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function Xy(){let n=new Wn($s(),128,128,Bi);n.wrapS=n.wrapT=Ri,n.minFilter=mn,n.magFilter=He,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new ss,e=new qn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=Ol+1;function s(m){let p=new Xn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new It},extent:{value:new It},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new zt},flash:{value:0}},h=new qe({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),f=new Fe(t,h);f.frustumCulled=!1,f.renderOrder=2;let u=new zt,d=new zt;function g(m,p,v){c.extent.value.set(m.width*.5,m.height*.5);let S=v<=640?1:v<=2400?2:3,x=0;for(let[y,w]of p.entries()){c.cuts.value.set([w.x,w.y,w.radius*w.radius],3*y);let _=mo[w.weather];if(!_)continue;let[M,E,A,P]=_,L=P===4?1:S,I=1-(1-E)**(1/L);u.set(M);for(let T=0;T<L;T++){let R=.18+w.wind;r.setXYZW(x,w.x,w.y,w.radius,+!!w.global),o.setXYZW(x,w.dx*R,w.dy*R,w.first,w.last),a.setXYZW(x,u.r,u.g,u.b,I),l.setXYZW(x,A*(T+.23)/L,P,T,+!!w.global),x++}}t.instanceCount=x;for(let y of[r,o,a,l])y.needsUpdate=!0}function b(m,p,v,S){S?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,v),c.focus.value.set(p.x,p.y),c.flash.value=Gi(m),c.light.value.set(16777215).lerp(d.set(S?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(S?.night??0))}return{mesh:f,configure:g,paint:b,dispose(){h.dispose(),t.dispose(),n.dispose()}}}function Hh(n){let t=Gh(),e,i,s="",r=0,o=0,a=!1,l=new zt(9816550),c=new zt(16120319),h=new zt(14085119);function f(){let m=new be;for(let p of["position","color"])m.setAttribute(p,new Xe(new Float32Array(ps*6),3).setUsage(Fn));e=new Pi(m,new mi({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=Xy(),n.add(e,i.mesh)}function u(m,p=ps){let v=p+"|"+JSON.stringify(m);v!==s&&(s=v,t.configure(m,p),a=t.fields.some(S=>mo[S.weather]),a&&(e||f(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(m,p,v,S,x,y,w,_,M){let{position:E,color:A}=e.geometry.attributes,P=2*r++;E.setXYZ(P,m,p,v),E.setXYZ(P+1,S,x,y);let L=M?h:w.includes("snow")||w==="blizzard"?c:l,I=M?_*1.8:_*(1-o*.53)*(L===c?1.32:1),T=L===l?I*.28:I;A.setXYZ(P,L.r*I,L.g*I,L.b*I),A.setXYZ(P+1,L.r*T,L.g*T,L.b*T)}function g(m,p,v,S,x){if(!a)return;o=x?.night??0,r=0,i.paint(m,p,v,x),t.paint(m,p,v,S,d,x);let y=e.geometry;if(e.visible=r>0,y.setDrawRange(0,r*2),r)for(let w of[y.attributes.position,y.attributes.color])w.clearUpdateRanges(),w.addUpdateRange(0,r*6),w.needsUpdate=!0}function b(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:u,paint:g,get count(){return r},active:()=>a,dispose:b}}function Wh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,h=e-s,f=c*c*(3-2*c),u=h*h*(3-2*h);return((n[a+r]*(1-f)+n[a+o]*f)*(1-u)+(n[l+r]*(1-f)+n[l+o]*f)*u)/255-.5}function Hd(){let n=Gh(),t=new ue,e=$s(),i=new z,s=new z,r=new z,o=Array.from({length:5},()=>[]),a,l,c,h,f,u,d=0,g,b,m,p;function v(A,P,L,I,T,R){(A!==a||l!==R)&&(l=R,a=A,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=P,h=Math.max(1,L),u=T,f=u.motion===!1?0:I,p=Gi(f)}function S(A,P){let L=n.fields;for(let I=L.length-1;I>=0;I--){let T=L[I];if(T.global||(A-T.x)**2+(P-T.y)**2<=T.radius**2)return T}}function x(A,P,L,I,T){if(!(!n.fields.length||T===2))return i.set(2*(A+.5)/L-1,1-2*(P+.5)/I,T).applyMatrix4(t),S(i.x,i.z)}function y(A){if(A.global)return 1;let P=((i.x-A.x)**2+(i.z-A.y)**2)/(A.radius*A.radius);return 1-yi.smoothstep(P,.47,1)}function w(A,P,L,I,T,R,O){if(!n.fields.length)return;t.copy(T).invert();let D=T.elements;for(let H=0,U=Math.min(2600,Math.floor(L*I/300));H<U;H++){let G=H*6,V=Math.floor((R[G]*256+R[G+1])*L/65536),X=Math.floor((R[G+2]*256+R[G+3])*I/65536),Y=x(V,X,L,I,P[X*L+V]);if(!Y||Y.wind<.2||R[G+4]>255*Y.wind)continue;let B=-Y.dy,q=Y.dx;Y.weather==="typhoon"&&(B=i.x-Y.x,q=i.z-Y.y);let st=(B*D[0]+q*D[8])*L,ht=-(B*D[1]+q*D[9])*I,pt=Math.hypot(st,ht)||1,Mt=Math.max(0,Math.sin(H*1.53+f*(.7+Y.wind*2))),Ot=(69+52*(Y.weather==="sea-tide"))*y(Y)*Mt*Y.wind*(1-u.night*.68);if(!(Ot<2))for(let Lt=0;Lt<2+Y.wind*R[G+5]/34;Lt++){let Rt=V+Math.round(Lt*st/pt),yt=X+Math.round(Lt*ht/pt);if(Rt<0||Rt>=L||yt<0||yt>=I||P[yt*L+Rt]===2)break;if(O?.[yt*L+Rt])continue;let dt=(yt*L+Rt)*4;A[dt]+=Ot*.7,A[dt+1]+=Ot*.91,A[dt+2]+=Ot}}}function _(A,P,L){let I=Math.min(144,Math.ceil(P/9)),T=Math.min(88,Math.ceil(L/9));g||(g=document.createElement("canvas"),b=g.getContext("2d")),(!m||g.width!==I||g.height!==T)&&(g.width=I,g.height=T,m=b.createImageData(I,T));let R=m.data;R.fill(0);for(let O=0;O<T;O++)for(let D=0;D<I;D++){let H=Math.floor((D+.5)*P/I),U=Math.floor((O+.5)*L/T),G=x(H,U,P,L,A[U*P+H]);if(!G||!mo[G.weather])continue;let[V,X,Y,B]=mo[G.weather],q=(i.x-G.x)/h,st=(i.z-G.y)/h,ht=(q*G.dx+st*G.dy)*8-f*(.18+G.wind*.7),pt=(q*G.dy-st*G.dx)*5,Mt=Wh(e,ht,pt),Ot=1+.54*Mt+.31*Wh(e,ht*3.3,pt*2.4+Mt)+.15*Wh(e,pt*6,ht*7)+(B===3?.18*Math.sin(Math.atan2(st,q)*4-Math.hypot(q,st)*44-f*2):0),Lt=Math.max(.18,1-i.y/(Y*h+1)),Rt=B===2?p:0,yt=1-.64*u.night+.45*Rt,dt=(O*I+D)*4;R[dt]=(V>>16)*yt,R[dt+1]=(V>>8&255)*(yt-.1*u.dusk),R[dt+2]=(V&255)*(yt+.13*u.night-.19*u.dusk),R[dt+3]=255*y(G)*Math.min(.86,(X*Ot+Rt*.2)*Math.min(1,Lt))}b.putImageData(m,0,0)}function M(A,P,L,I,T){d=0;for(let R of o)R.length=0;n.fields.length&&(t.copy(I).invert(),_(A,P,L),n.paint(f,c,h,T,(R,O,D,H,U,G,V,X,Y)=>{if(s.set(R,O,D).applyMatrix4(I),r.set(H,U,G).applyMatrix4(I),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let B=(1+s.x)*P/2,q=(1-s.y)*L/2;if(B<0||B>=P||q<0||q>=L||s.z>A[Math.floor(q)*P+Math.floor(B)]+1e-6)return;let st=Y?4:(vi(V).snow?2:0)+(X>.58?1:0);o[st].push(B,q,(1+r.x)*P/2,(1-r.y)*L/2),d++},u))}function E(A,P,L){if(n.fields.length){A.save(),A.drawImage(g,0,0,P,L),A.lineCap="round";for(let I=0;I<o.length;I++){let T=o[I];if(T.length){A.beginPath();for(let R=0;R<T.length;R+=4)A.moveTo(T[R],T[R+1]),A.lineTo(T[R+2],T[R+3]);I===4&&(A.strokeStyle="#8cbffa",A.lineWidth=7,A.globalAlpha=.34*p,A.stroke()),A.strokeStyle=I<2?"#c1dbf2":"#f4faff",A.lineWidth=[.8,1,1.4,2,1.8][I],A.globalAlpha=I===4?p:[.24,.48,.54,.84][I]*(1-.37*u.night),A.stroke()}}A.restore()}}return{set:v,waves:w,prepare:M,draw:E,at:S,sample:x,get count(){return d},get flash(){return p}}}var Hl,Qs,qy=n=>Math.max(0,Math.min(1,n)),je=n=>(n=qy(n),n*n*(3-2*n)),Xh=(n,t,e)=>n+(t-n)*e;function _o(n,t){let e=Math.imul(n+187,374761393)+Math.imul(t-357,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function go(n,t){let e=Math.floor(n),i=Math.floor(t),s=je(n-e),r=je(t-i);return Xh(Xh(_o(e,i),_o(e+1,i),s),Xh(_o(e,i+1),_o(e+1,i+1),s),r)}function Yy(n,t,e){for(let i=0;i<96;i++){let s=(i+.5)/96*2-1,r=(e+.5)/96,o=r*2-1,a=37*t,l=go(s*5+a,o*4),c=go(s*11+a,o*9),h=go(s*23+a,o*16),f=_o(i+a,e),u=h*.3+l*.37+f*.12+c*.21,d,g;if(t===3){let m=Math.sqrt(s*s+o*o)+(u-.5)*.16;d=(.75*(1-je(m/.49))+.35*(1-je(Math.abs(m-.69)/.18))+.41*(1-je(Math.abs(m-.79)/.043))+.25*(1-je(Math.abs(m-.5)/.09)))*(.3+.85*je((u-.23)/.52)),g=.42+.52*u}else{let m=go(s*13+a,r*4)*.39+go(s*27+a,r*8)*.23+u*.38,p=Math.abs(s+.14*r*Math.sin(6*r+a)+.07*(l-.5)),v=(t===2?.84-.24*r:.72-.45*r)+.34*(m-.5),S=1-je((p-v*.38)/(.67*v+.13)),x=1-je((r-.61-(m-.52)*.63-(l-.5)*.13+p*.12)/.32),y=(1-je(p/.99))*(1-je((r-.53)/.46))*je((u-.5)/.25);d=(S*x*(.67+.26*m+.18*u)+.45*y)*je(r/.065),g=.3+.33*m+.3*u+.15*r+.092*s}let b=4*((e+(t>>1)*96)*192+i+(t&1)*96);n[b]=135+138*g,n[b+1]=169+99*g,n[b+2]=191+78*g,n[b+3]=255*d*je((1-Math.abs(s))/.08)*je((1-Math.abs(o))/.08)}}var Gl,xo=0;function qh(n){if(!Hl){for(Gl??=new Uint8ClampedArray(36864*4);xo<384;){if(n&&xo%4===0&&n.timeRemaining()<2){requestIdleCallback(qh);return}Yy(Gl,Math.floor(xo/96),xo%96),xo++}Hl=new Uint8Array(Gl.buffer),Gl=null}}typeof globalThis.requestIdleCallback=="function"&&requestIdleCallback(qh);function Yh(){return Hl||qh(),Hl}function Zh(){if(!Qs){Qs=document.createElement("canvas"),Qs.width=Qs.height=192;let n=Qs.getContext("2d"),t=n.createImageData(192,192);t.data.set(Yh()),n.putImageData(t,0,0)}return Qs}var yo=96;function Wd(n,t,e,i,s,r){return function(a,l,c,h,f=!1,u=1){if(l>=1.7)return;let d=l/(f?1.13:1),g=.5+.5*Math.sin(61.93*h+.72),b=c*(f?1.42:.79+.33*g),m=1-Math.exp(-8.7*d),p=1-je((d-.34)/.79),v=b*(.46+.65*m+d*.42),S=b*(.33+4.61*m)*p,x=1-je((l-.44)/1.26),y=b*(.96+3.88*(1-Math.exp(-1.66*l))+.93*l);if(n(12,a,i,y,16777215,x*.61,3),d<1.07&&n(12,a,i,b*(.68+1.01*m+d*.52),16777215,.82*p,3),f&&l<.31&&n(1,a,null,c*(4.3+3*m),11591153,.82*(1-l/.31)),S>.04*b&&r()){let _=b*(g-.5)*m*1.02;e.set(a.x+_,a.y+S,a.z+_*.63),n(11,a,e,v,16777215,p*.9,h%2);let M=u<.5?2:4;for(let E=0;E<M&&r();E++){let A=h*1.74+E*2.4,P=.5+.5*Math.sin(E*1.8+3.24*h+.4),L=d-.018*(E+1),I=.64+.31*P,T=L/I;if(T<0||T>=1)continue;let R=(1-Math.exp(-8*T))*(1-je((T-.23)/.77)),O=b*(.29+(1-P)*2.7+1.09*m)*(1-Math.exp(-4*T)),D=Math.cos(A),H=Math.sin(A);t.set(a.x+O*D*.23,a.y,a.z+O*H*.23),e.set(a.x+O*D+_*.38,a.y+b*(1.88+2.42*P)*R,a.z+O*H),n(11,t,e,v*(E===2?.98:.69),16777215,.74*(1-T*T),E%3)}r()&&(e.set(a.x+_*.8,a.y+S*.56,a.z),n(11,a,e,b*(1.28+1.04*m+d),16777215,p*.5,2))}if(u<.45||d<.07||d>1.26)return;let w=Math.ceil(s.density*u*21);for(let _=0;_<w&&r();_++){let M=2.39996*_+1.52*h,E=.5+.5*Math.sin(h*2.93+_*77.6),A=.5+.5*Math.sin(M*6.275+.2),P=(d-.042*(_%5))/(.53+.55*E);if(P<0||P>=1)continue;let L=b*(.37+(.8+3.89*A)*(1.23-.58*E)*P);t.set(a.x+L*Math.cos(M),a.y+b*(.76+4.18*E)*4*P*(1-P),a.z+L*Math.sin(M)),n(13,t,null,b*(.019+.047*A),15923711,.78*(1-P*P)*je(P*4),0)}}}var Zy=n=>Math.min(1,Math.max(0,n)),Jy=[4185343,12255231,3179007,8385279],jy=[16744992,16768116,16732180,16757281],Xd=(n,t)=>t||n==="ray"||n==="computer",Wl=n=>1-Math.exp(-Math.max(0,n+.009)*17);function qd(n,t,e,i,s,r){if(t<0||t>.96||s<1)return;let o=e?Jy:jy;for(let a=0;a<s;a++){let l=a+n*31,c=(a/3|0)+n*17,h=.5+.5*Math.sin(l*4.33+1),f=.5+.5*Math.cos(l*3.11+1),u=a%3===0,d=a%6===1,g=d?.84+.116*f:u?.26+.14*h:.37+.25*f,b=t/g;if(b>=1)continue;let m=c*2.399963+.27*Math.sin(c*8.25)+(u?0:.41*(f-.5)),p=i?.94*Math.sin(l*8.17+.27):Math.min(.985,.23+.64*Math.sin(c*8.17+.27)+(u?0:(h-.5)*.29)),v=Math.sqrt(1-p*p),S=Math.cos(m)*v,x=Math.sin(m)*v,w=(u?6.3+9.3*h:d?8.4+10*f:4.1+9.9*h)*(d?.4*(1-Math.exp(-t*10))+.6*b:.63*(1-Math.exp(-t*13))+.37*b),_=w*(1-(d?.085+.33*Math.exp(-t*13):(u?.94:.42)*(1-b*b)*(1-.78*b))),M=(u?.85+.42*f:d?.27:.24+.22*h)*(1-.68*b),E=(d?.93:u?1.34:1.08)*(1-b*b)*(1-.45*b);r(S*_,p*_,x*_,S*w,p*w,x*w,M,o[a%4],E)}}function Yd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,h=Math.hypot(l,c);if(h<.4||a<.004)return;let f=-c/h,u=l/h;function d(g,b,m){let p=l*.16,v=c*.16,S=f*g,x=u*g;n.globalAlpha=Zy(b),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+S,e+v+x),n.lineTo(i,s),n.lineTo(t+p-S,e+v-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var Jd=n=>Math.max(0,Math.min(1,n)),Hi=n=>(n=Jd(n),n*n*(3-2*n)),Zd={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function jd(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function Kd(n,t,e,i,s){if(!n||t<=0||t>=Zd[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,h=a?2304825:o?9747666:10389875;for(let f=0;f<l;f++){let u=f*2.399963+e*.92,d=.5+.5*Math.sin(u*6.2),g=.5+.5*Math.cos(u*2.86),b=.025+f%3*.076+d*.06,m=t-b;if(m<=0)continue;let p=Zd[n]*(f%3===1?.75:.87+.13*g)-b,v=Hi(m/.24)*(1-Hi((m/p-.28)/.72));if(v<.004)continue;let S=1-Math.exp(-m*1.56),x=u+m*(f%2?-.56:.66),y=.32+S*(.98+1.56*d)+m*.54,w=y*Math.cos(x),_=y*Math.sin(x);if(r){s(w,.4+m*(4+3*g),_,.32+.37*d,8642047,.58*v,u);continue}let M=f%3!==1,E=a?1.8+S*(M?3+3*g:1.5)+m*(M?1.6:.92):o?1.1+S*(2+g*3)-m*.66:.9+m*(1.25+g),A=m*(a?2.92:1.9)*(.77+.41*g),P=(.64+S*(1.15+1.39*d)+m*.64)*(a?1.19:1),L=f%4===2,I=L?c:a&&f%4===3?5464177:h,T=(L?.32:a?.68:.43)*v;s(w+A,E+Math.sin(x)*S*.63,_+A*.27,P,I,T,u+m*.31)}}var vo=new Map,ii=64,Ky;function $y(){let n=new Float64Array(ii*ii*3),t=(s,r)=>{let o=Math.imul(s+71,374761393)+Math.imul(r+13,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},e=(s,r,o)=>s+(r-s)*o,i=(s,r)=>{let o=Math.floor(s),a=Math.floor(r),l=Hi(s-o),c=Hi(r-a);return e(e(t(o,a),t(o+1,a),l),e(t(o,a+1),t(o+1,a+1),l),c)};for(let s=0;s<ii;s++)for(let r=0;r<ii;r++){let o=(r+.5)/ii*2-1,a=(s+.5)/ii*2-1,l=Math.hypot(o,a),c=.54*i(o*3,a*3)+.28*i(o*6,a*6)+.18*i(o*13,a*13),h=(1-Hi((l-.15+.78*(c-.5))/.7))*(1-Hi((l-.85)/.15)),f=.7+.54*c,u=47*Hi((.12-a)*1.44)*Hi(l*2.1)*c*1.8,d=(s*ii+r)*3;n[d]=f,n[d+1]=u,n[d+2]=255*h*(.57+c*.52)}return n}function Qy(n){let t=document.createElement("canvas");t.width=t.height=ii;let e=t.getContext("2d"),i=e.createImageData(ii,ii),s=i.data,r=Ky??=$y();for(let o=0,a=0;o<s.length;o+=4,a+=3){let l=r[a],c=r[a+1];s[o]=(n>>16)*l+c,s[o+1]=(n>>8&255)*l+c,s[o+2]=(n&255)*l+c,s[o+3]=r[a+2]}return e.putImageData(i,0,0),t}function $d(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=vo.get(s);a||(vo.size>=16&&vo.delete(vo.keys().next().value),vo.set(s,a=Qy(s))),n.save(),n.globalAlpha=Jd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var Qd=new z,ge=new z,ms=new z,Xl=new z,Wi=new z,tp=new z,tv=new z(0,1,0),ev=new z(1,0,0),Jh=new zt,gs=n=>Math.max(0,Math.min(1,n)),nv=Float64Array.from({length:33},(n,t)=>Math.cos(t*Math.PI/16)),iv=Float64Array.from({length:33},(n,t)=>Math.sin(t*Math.PI/16));function ep(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let h=c>1152?Math.ceil(c/960):1,f=1152,u=48;function d(m){m.applyMatrix4(e.matrixWorldInverse);let p=e.isPerspectiveCamera?-m.z:1;return p<=0||(m.applyMatrix4(e.projectionMatrix),Math.abs(m.z)>1)?0:(m.x=i*(1+m.x)*.5,m.y=s*(1-m.y)*.5,s*.5*e.projectionMatrix.elements[5]/p)}function g(m,p,v,S,x,y,w){n.beginPath(),n.moveTo(m,p),n.lineTo(v,S),n.strokeStyle=y,n.lineWidth=x,n.globalAlpha=gs(w),n.stroke()}function b(m,p,v,S,x,y,w){let _=v-m,M=S-p,E=Math.hypot(_,M);if(E<.25)return;let A=-M*x/E,P=_*x/E,L=n.createLinearGradient(m-A,p-P,m+A,p+P);for(let I of[-.5,.5])L.addColorStop(.5+I,y+"00"),L.addColorStop(.5+I*.6,y+"0b"),L.addColorStop(.5+I*.39,y+"19"),L.addColorStop(.5+I*.29,"#ff380955"),L.addColorStop(.5+I*.18,"#ff4c0d89"),L.addColorStop(.5+I*.128,"#ff9c30ac"),L.addColorStop(.5+I*.095,"#ffc73fcc"),L.addColorStop(.5+I*.066,"#ffda7de0"),L.addColorStop(.5+I*.042,"#fffffc");n.lineCap="butt",g(m,p,v,S,x*2,L,w),g(m,p,v,S,Math.max(.7,x*.104),"#fffde8",w*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let m=0;m<c&&f;m++){let p=l.getY(m),v=l.getZ(m),S=l.getX(m);if(h>1&&m%h&&p!==1&&p!==7&&p!==11)continue;ms.fromBufferAttribute(r,m);let x=d(Qd.copy(ms));if(!x)continue;let y=Math.min(Math.max(i,s),S*x);if(y<.25)continue;let{x:w,y:_}=Qd,M=p===11||p===0||p>=5&&p<=8;if(!M&&(w<-y||w>i+y||_<-y||_>s+y))continue;if(f--,p===11||p===12||p===13){if(n.globalCompositeOperation="source-over",n.globalAlpha=gs(v),p===13)n.fillStyle="#ebfaff",n.fillRect(w-y*.6,_-y,.99*y,1.48*y);else if(n.drawImage){let A=l.getW(m),P=yo;n.save(),p===11?(ge.fromBufferAttribute(o,m).add(ms),d(ge)&&(n.transform(y,0,ge.x-w,ge.y-_,w,_),n.drawImage(Zh(),(A&1)*P,(A>>1)*P,P,P,-1,0,2,1))):(ge.copy(ms),ge.x+=S,d(ge)&&(Wi.copy(ms),Wi.z+=S,d(Wi)&&(n.transform(ge.x-w,ge.y-_,Wi.x-w,Wi.y-_,w,_),n.drawImage(Zh(),P,P,P,P,-1,-1,2,2)))),n.restore()}continue}if(Jh.fromBufferAttribute(a,m),n.globalCompositeOperation=p===4?"source-over":"lighter",n.drawImage&&(p===4||p===2&&l.getW(m)!==0)){$d(n,w,_,y,Jh.getHex(),v,l.getW(m));continue}let E="#"+Jh.getHexString();if(p===10){let A=n.createRadialGradient(w,_,0,w,_,y);A.addColorStop(0,"#fff1b8"),A.addColorStop(.16,E+"bb"),A.addColorStop(.35,E+"32"),A.addColorStop(1,E+"00"),n.globalAlpha=gs(v),n.fillStyle=A,n.fillRect(w-y,_-y,2*y,2*y);continue}if(M){ge.fromBufferAttribute(o,m).add(ms);let A=d(ge);if(!A)continue;if(p===7){let P=(y+Math.min(Math.max(i,s),S*A))*.5;u>0&&n.createLinearGradient?(u--,b(w,_,ge.x,ge.y,P,E,v)):(g(w,_,ge.x,ge.y,Math.max(1,P*.56),E,v*.36),g(w,_,ge.x,ge.y,Math.max(.9,P*.26),"#ffb93c",v*.54),g(w,_,ge.x,ge.y,Math.max(.7,P*.11),"#fffffc",v));continue}if(p===8){g(w,_,ge.x,ge.y,Math.max(1,y*.93),E,v*.21),g(w,_,ge.x,ge.y,Math.max(.8,y*.39),E,v*.58),g(w,_,ge.x,ge.y,Math.max(.6,y*.14),"#e7ffff",v);continue}if(p===6){g(w,_,ge.x,ge.y,Math.max(1,y*1.45),E,v*.21),g(w,_,ge.x,ge.y,Math.max(.65,y*.42),E,v*.54);continue}if(p===5&&n.fill){Yd(n,w,_,ge.x,ge.y,y,E,v);continue}g(w,_,ge.x,ge.y,Math.max(1,y*1.5),E,v*.14),g(w,_,ge.x,ge.y,Math.max(.75,y*.58),E,v*.55),g(w,_,ge.x,ge.y,Math.max(.54,y*.18),"#fffcf5",v*.87)}else if(p===3){Xl.fromBufferAttribute(o,m).normalize(),Wi.crossVectors(Xl,Math.abs(Xl.y)>.98?ev:tv).normalize(),tp.crossVectors(Xl,Wi),n.beginPath();let A=!0;for(let P=0;P<=32;P++){if(ge.copy(ms).addScaledVector(Wi,.91*S*nv[P]).addScaledVector(tp,.91*S*iv[P]),!d(ge)){A=!0;continue}A?n.moveTo(ge.x,ge.y):n.lineTo(ge.x,ge.y),A=!1}n.strokeStyle=E,l.getW(m)<-1?(c<=384&&(n.lineWidth=Math.max(2.4,y*.23),n.globalAlpha=gs(v*.17),n.stroke()),n.globalAlpha=gs(v*.94),n.lineWidth=Math.max(1.2,y*.075)):(n.globalAlpha=gs(v*.72),n.lineWidth=Math.max(.65,y*.028)),n.stroke()}else{let A=p===4,P=p===1,L=n.createRadialGradient(w,_,0,w,_,y);L.addColorStop(0,A?E:"#fffef2"),L.addColorStop(P?.14:.34,E+(A?"9a":P?"c0":"cb")),L.addColorStop(.64,E+(A?"43":"15")),L.addColorStop(1,E+"00"),n.globalAlpha=gs(v),n.fillStyle=L,n.fillRect(w-y,_-y,2*y,2*y),P&&y>3&&(g(w-y*.73,_,w+y*.73,_,.7,E,v*.28),g(w-y*.22,_,w+y*.22,_,.8,"#ffffff",v*.69))}}n.restore()}function ql(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new El({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return av(document.createElement("canvas"))}function ip(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function sv(n,t,e,i,s=!1){function r(o,a,l,c,h,f,u){if(f<=h)return;let d=o.z>=-1&&a.z>=-1&&l.z>=-1&&c.z>=-1&&o.z<=1&&a.z<=1&&l.z<=1&&c.z<=1,g=(a.x-o.x)/(a.y-o.y),b=(a.z-o.z)/(a.y-o.y),m=(c.x-l.x)/(c.y-l.y),p=(c.z-l.z)/(c.y-l.y);for(let v=h;v<f;v++){let S=v+.5-o.y,x=v+.5-l.y,y=o.x+S*g,w=l.x+x*m,_=o.z+S*b,M=l.z+x*p;if(w<y){let T=y,R=_;y=w,w=T,_=M,M=R}let E=Math.max(0,Math.ceil(y-.5)),A=Math.min(n,Math.ceil(w-.5));if(E>=A)continue;let P=(M-_)/(w-y),L=_+(E+.5-y)*P,I=v*n+A;if(d)for(let T=v*n+E;T<I;T++,L+=P)L<i[T]&&(i[T]=L,e[T]=u);else for(let T=v*n+E;T<I;T++,L+=P)L<i[T]&&L>=-1&&L<=1&&(i[T]=L,e[T]=u)}}return function(a,l,c,h){if(a.y>l.y){let g=a;a=l,l=g}if(l.y>c.y){let g=c;c=l,l=g}if(a.y>l.y){let g=a;a=l,l=g}let f=s?a.row:Math.max(0,Math.ceil(a.y-.5)),u=s?l.row:Math.ceil(l.y-.5),d=s?c.row:Math.min(t,Math.ceil(c.y-.5));f>=d||(u>f&&r(a,l,a,c,f,Math.min(u,d),h),u<d&&r(l,c,a,c,Math.max(u,f),d,h))}}var rv=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,np=new zt,xs;function jh(n){if(n<=0)return 0;if(n>=1)return 255;if(!xs){xs=new Uint8Array(16385);for(let e=0;e<xs.length;e++)xs[e]=np.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return xs[t]===xs[t+1]?xs[t]:np.setRGB(n,0,0).getHex()>>>16}function Kh(n,t){let e=jh(n.r)<<16|jh(n.g)<<8|jh(n.b),i=Math.round(t*255);return rv?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function ov(n,t,e,i,s,r,o,a,l=0,c,h,f=0){let u=Math.min(2048,Math.floor(e*i/350)),d=Math.min(e*.34,i*.58);for(let g=0;g<u;g++){let b=g*5,m=s[b]*i/256+s[b+1]*i/65536|0,p=(s[b+2]+s[b+3]-255)/255,v=r+d*p|0;if(v+6<0||v>=e)continue;let S=c?.(v,m,e,i,t[m*e+Math.max(0,v)]),x=1-Math.abs(p),y=s[b+4]/255,w=.72+.28*Math.cos(l*(1+3*(S?.wind??.13))+g*1.61),_=f?.5+.5*Math.sin(l*1.27+p*6.2+m*.041):0,M=(w+f*(.12+.75*_*_))*o*(1-.9*(S?.cover??0))*x*x*(1-.79*m/i)*(.17+.83*y*y);for(let E=Math.max(0,v),A=Math.min(e,v+1+y*5);E<A;E++){let P=m*e+E;t[P]===2||h?.[P]||(n[P*4]+=M*a.r,n[P*4+1]+=M*a.g,n[P*4+2]+=M*a.b)}}}function av(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new ue,i=new ue,s=new ue,r=new z,o=new z,a=new z,l=new z,c=new zt,h=new zt,f=new zt,u=new de,d=new z(-.46,.82,.34).normalize(),g=[],b=new un,m=new sn,p=1,v,S,x,y,w,_,M,E,A,P,L,I=!1,T=[];function R(Y){let B=T.length===Y.length;T.length=Y.length;for(let q=0;q<Y.length;q++){let st=Y[q],ht=T[q]??={},pt=st.instanceMatrix?.version,Mt=st.instanceColor?.version,Ot=st.count,Lt=st.material.opacity;(ht.mesh!==st||ht.matrix!==pt||ht.color!==Mt||ht.count!==Ot||ht.opacity!==Lt||!ht.world?.equals(st.matrixWorld))&&(B=!1,ht.mesh=st,ht.matrix=pt,ht.color=Mt,ht.count=Ot,ht.opacity=Lt,(ht.world??=new ue).copy(st.matrixWorld))}return B}function O(Y){return!Y||v*S>21e5?(I=!1,null):(P??={vp:new ue,color:new Uint32Array(v*S),water:new Float32Array(v*S),terrain:new Float32Array(v*S)},P)}function D(Y,B,q,st,ht){E!==ht&&(I=!1),E=ht,A=E.motion===!1?0:st,M??=Hd(),M.set(Y,B,q,A,E,n.dataset.quality),d.fromArray(E.solar),d.y=Math.max(.12,d.y),d.normalize()}function H(Y,B){P=null,I=!1,v=n.width=Math.max(1,Math.floor(Y*p)),S=n.height=Math.max(1,Math.floor(B*p)),x=t.createImageData(v,S),w=new Uint32Array(x.data.buffer),y=new Float32Array(v*S),_=sv(v,S,w,y,!0)}function U(Y){Y.row=Math.min(S,Math.max(0,Math.ceil(Y.y-.5))),Y.column=Math.min(v,Math.max(0,Math.ceil(Y.x-.5)))}function G(Y,B){let q=s.elements,st=v*.5,ht=S*.5;if(q[3]===0&&q[7]===0&&q[11]===0&&q[15]===1&&B)for(let pt=0,Mt=0;Mt<B.length;pt++,Mt+=3){let Ot=B[Mt],Lt=B[Mt+1],Rt=B[Mt+2],yt=g[pt]??=new z;yt.x=(1+(q[0]*Ot+q[4]*Lt+q[8]*Rt+q[12]))*st,yt.y=(1-(q[1]*Ot+q[5]*Lt+q[9]*Rt+q[13]))*ht,yt.z=q[2]*Ot+q[6]*Lt+q[10]*Rt+q[14],U(yt)}else{let pt=B?B.length/3:Y.count;for(let Mt=0;Mt<pt;Mt++){let Ot=g[Mt]??=new z;B?Ot.fromArray(B,Mt*3):Ot.fromBufferAttribute(Y,Mt),Ot.applyMatrix4(s),Ot.x=(1+Ot.x)*st,Ot.y=(1-Ot.y)*ht,U(Ot)}}}function V(Y,B){Y.save();for(let q of B){let st=q.geometry,ht=st.attributes.position,pt=st.attributes.color;s.multiplyMatrices(e,q.matrixWorld),Y.globalAlpha=q.material.opacity;for(let Mt=st.drawRange.start,Ot=Math.min(ht.count,Mt+st.drawRange.count,Mt+8e3);Mt+1<Ot;Mt+=2)o.fromBufferAttribute(ht,Mt).applyMatrix4(s),a.fromBufferAttribute(ht,Mt+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(Y.strokeStyle=(pt?f.fromBufferAttribute(pt,Mt):q.material.color).getStyle(),Y.beginPath(),Y.moveTo((1+o.x)*v/2,(1-o.y)*S/2),Y.lineTo((1+a.x)*v/2,(1-a.y)*S/2),Y.stroke())}Y.restore()}function X(Y,B,q=!1){if(!x)return;Y.updateMatrixWorld(),B.updateMatrixWorld(),e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse);let st=B.projectionMatrix.elements,ht=q==="duel"&&(st[8]||st[9]);I&&!ht&&!P.vp.equals(e)&&(I=!1),b.setFromProjectionMatrix(e);let pt=[],Mt=[],Ot=[],Lt=[],Rt=[],yt=ht?null:O(q),dt=!!yt&&q==="incident",Et=!!yt&&q==="duel";yt&&yt.duel!==Et&&(I=!1,yt.duel=Et),yt&&yt.incident!==dt&&(I=!1,yt.incident=dt),Y.traverseVisible(Ct=>{if(Ct.isLineSegments&&Ot.push(Ct),!Ct.isMesh)return;let Nt=Ct.geometry;dt&&Ct.parent?.userData.chartDamage?Rt.push(Ct):Ct.userData.surface?pt.push(Ct):Nt.isInstancedBufferGeometry&&Nt.attributes.style&&Nt.attributes.origin?Lt.push(Nt):Ct.material.isShaderMaterial||Mt.push(Ct)});let At=pt.find(Ct=>Ct.userData.surface==="water")?.material.uniforms;function Pt(Ct){let Nt=Ct.geometry,Ht=Ct.material,Wt=Nt.attributes.position,re=Nt.attributes.color;if(!Wt||!Wt.count||!Ht.visible)return;let k=Ct.userData.surface==="water",gt=Nt.attributes.paintRole,nt=gt&&Ht.userData.appearance.value,_t=E?.dusk??nt?.x??0,et=E?.night??nt?.y??0,wt=new z,xt=Nt.index?.array,at=Nt.drawRange.start,F=Math.min(at+Nt.drawRange.count,xt?.length??Wt.count),C=!Wt.isInterleavedBufferAttribute&&Wt.itemSize===3&&!Wt.normalized&&!Wt.isFloat16BufferAttribute?Wt.array:null,$=!k&&Ht.isMeshBasicMaterial&&!gt,ut;Ct.userData.fixedLight&&E&&((L?.geometry!==Nt||L.light!==E)&&(L={geometry:Nt,light:E,ink:new Uint32Array(F/3)}),ut=L.ink),Nt.boundingSphere||Nt.computeBoundingSphere();for(let Z=0,K=Ct.isInstancedMesh?Ct.count:1;Z<K;Z++){if(Ct.isInstancedMesh){if(Ct.getMatrixAt(Z,i),i.premultiply(Ct.matrixWorld),!b.intersectsSphere(m.copy(Nt.boundingSphere).applyMatrix4(i)))continue}else i.copy(Ct.matrixWorld);!$&&!k&&u.getNormalMatrix(i);let lt=$?null:M?.at(i.elements[12],i.elements[14]);gt&&wt.setFromMatrixPosition(i).sub(B.position).normalize(),s.multiplyMatrices(e,i),G(Wt,C),Ct.instanceColor?Ct.getColorAt(Z,h):h.copy(Ht.color??At.sea.value);for(let j=at;j+2<F;j+=3){let rt=xt?xt[j]:j,vt=xt?xt[j+1]:j+1,W=xt?xt[j+2]:j+2,it=g[rt],tt=g[vt],mt=g[W];if(Math.max(it.z,tt.z,mt.z)>1||it.row===tt.row&&tt.row===mt.row||it.column===tt.column&&tt.column===mt.column)continue;if(ut&&ut[j/3]){_(it,tt,mt,ut[j/3]);continue}if(f.copy(h),$){re&&Ht.vertexColors&&f.multiply(c.fromBufferAttribute(re,rt)),_(it,tt,mt,Kh(f,Ht.opacity));continue}let Tt=M&&Ct.userData.surface?M.at((Wt.getX(rt)+Wt.getX(vt)+Wt.getX(W))/3,(Wt.getZ(rt)+Wt.getZ(vt)+Wt.getZ(W))/3):lt,bt=M?Tt?.cover??0:nt?.z??0,Vt=Tt?.weather==="thunderstorm"?M.flash:0;if(k){let St=Wt.getY(rt)>0||Wt.getY(vt)>0||Wt.getY(W)>0;if(f.multiplyScalar(At.tint.value*(St?1.65:1)*(1-.32*bt)),Tt?.weather==="aurora"){let te=.5+.38*Math.sin((it.x+tt.x+mt.x)/v*2.7+A*.12);f.g+=te*.044,f.b+=te*.032}Vt&&f.lerp(At.haze.value,.34*Vt);let Ut=Math.min(1,Math.max(0,1-(it.y+tt.y+mt.y)/(3*S)));f.lerp(At.haze.value,(.17+.17*bt)*Ut**3)}else{if(gt){let St=gt.getX(rt);St!==7&&f.fromBufferAttribute(re,rt),o.fromBufferAttribute(Wt,rt),a.fromBufferAttribute(Wt,vt),l.fromBufferAttribute(Wt,W),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),r.dot(wt)>0&&r.negate();let Ut=.46+.31*r.y,te=Math.max(0,r.dot(d))*(1-.49*bt),Bt=.061*Math.pow(1+r.dot(wt),3),le=1-et*.65+Vt*.42,Ae=_t*(1-bt*.63);St!==7?(f.r=(f.r*(Ut*.92+te*(1+.56*Ae))+Bt)*le,f.g=(f.g*(Ut+te*(1-.32*Ae))+Bt)*le,f.b=(f.b*(Ut*1.13+te*(1-.71*Ae))+Bt)*le,St===6&&(f.r+=.094,f.g+=.049,f.b+=.04)):f.multiplyScalar(1-et*.37)}else re&&Ht.vertexColors&&f.multiply(c.fromBufferAttribute(re,rt));if(!gt&&!Ht.isMeshBasicMaterial)if(o.fromBufferAttribute(Wt,rt),a.fromBufferAttribute(Wt,vt),l.fromBufferAttribute(Wt,W),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),E){let St=(.21+.4*Math.max(0,r.y))*(1-.8*et)*(1-.23*bt)+Vt*.48,Ut=.56*E.palette[4]*Math.max(0,r.dot(d))*(1-.69*bt);f.r*=St*(.92-.19*et)+Ut*(1+.42*_t),f.g*=St+Ut*(1-.32*_t),f.b*=St*(1.13+.38*et)+Ut*(1-.66*_t)}else f.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}let Qt=Kh(f,k?At.alpha.value:Ht.opacity);ut&&(ut[j/3]=Qt),_(it,tt,mt,Qt)}}}function Dt(Ct,Nt){if(!At?.windField||At.alpha.value<=0)return;let Ht=r.copy(At.solar.value).transformDirection(B.matrixWorldInverse),Wt=E?.weather==="full-moon",re=v*(Wt?kh(E.solar,B):.5+Math.max(-.47,Math.min(.47,.285*Ht.x/Math.max(.46,-Ht.z)))),k=Wt?225:186*(1-.58*(E?.night??0))*(.21+.79*yi.smoothstep(-Ht.z,-.36,.65)),gt=At.windField.value.image.data;M?.waves(x.data,Ct,v,S,e,gt,Nt),ov(x.data,Ct,v,S,gt,re,k,At.lightTint.value,A,M?.sample,Nt,At.fineSun?.value||0)}if(yt&&(q==="replay"||q==="duel")&&!R(Mt)&&(I=!1),yt&&I)w.set(yt.color),dt&&y.set(yt.hulls),Dt(yt.water,Et?yt.covered:null),M?.prepare(yt.terrain,v,S,e,B);else{if(At){let Ct=At.high.value,Nt=At.haze.value;for(let Ht=0;Ht<64;Ht++)w.fill(Kh(f.copy(Ct).lerp(Nt,Math.min(1,Ht/28)),1),Math.floor(Ht*S/64)*v,Math.floor((Ht+1)*S/64)*v)}else w.fill(0);y.fill(2);for(let Ct of pt)Ct.userData.surface==="water"&&Pt(Ct);yt?yt.water.set(y):Dt(y);for(let Ct of pt)Ct.userData.surface!=="water"&&Pt(Ct);yt&&yt.terrain.set(y),M?.prepare(y,v,S,e,B),y.fill(2);for(let Ct of Mt)Pt(Ct);if(yt){if(Et){let Ct=yt.covered??=new Uint8Array(y.length);for(let Nt=0;Nt<y.length;Nt++)Ct[Nt]=y[Nt]!==2||yt.terrain[Nt]!==yt.water[Nt]}else for(let Ct=0;Ct<y.length;Ct++)(y[Ct]!==2||yt.terrain[Ct]!==yt.water[Ct])&&(yt.water[Ct]=2);dt&&(yt.hulls??=new Float32Array(y.length)).set(y),yt.vp.copy(e),yt.color.set(w),I=!0,Dt(yt.water,Et?yt.covered:null)}}for(let Ct of Rt)Pt(Ct);if(t.putImageData(x,0,0),M?.draw(t,v,S),yt&&q==="replay"&&Ot.length){if(!yt.lines){let Ht=document.createElement("canvas");Ht.width=v,Ht.height=S,yt.lines={vp:new ue,layer:Ht,ctx:Ht.getContext("2d")}}let Ct=yt.lines,Nt="";for(let Ht of Ot){let Wt=Ht.geometry.drawRange;Nt+=Ht.id+":"+Ht.material.opacity+":"+Wt.start+":"+Wt.count+"/"}(Ct.id!==Nt||!Ct.vp.equals(e))&&(Ct.ctx.clearRect(0,0,v,S),V(Ct.ctx,Ot),Ct.vp.copy(e),Ct.id=Nt),t.drawImage(Ct.layer,0,0)}else V(t,Ot);for(let Ct of Lt)ep(t,Ct,B,v,S)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(Y){p=Math.min(Y,1)},getPixelRatio(){return p},setSize:H,setClimate:D,get weatherCount(){return M?.count??0},render:X,forceContextLoss(){},resetReplay(){T.length=0,P=M=E=L=null,I=!1},dispose(){T.length=0,n.width=n.height=0,x=w=y=_=M=E=L=P=null,g.length=0}}}var si=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function sp(n){return Object.hasOwn(si,n)?si[n]:si.standard}function rp(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function op(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:h,up:f,down:u}=t,d=h*o,g=[],b=[],m=[];for(let x of n){let y=x.z*r,w=x.x-e.x,_=x.y-e.y,M=(w*c-_*l)*d,E=((w*l+_*c)*u-y*f)*d,A=Math.max(1,x.form?.length??1)*x.size*d,P=A*3+3;if(Math.abs(M)>i/2+P||Math.abs(E)>s/2+P)continue;let L=(x.selected?1e6:0)+A/(1+Math.abs(M)/i+Math.abs(E)/s),I={...x,px:M,py:E,worldY:y,lod:"far",extent:A,far:!0,rank:L};if(x.wreck){m.push(I);continue}g.push(I),x.form&&!x.symbol?.shadow&&(x.selected||A*2.8>=a.midPx)&&b.push(I)}b.sort((x,y)=>y.rank-x.rank);let p=0,v=0;for(let x of b){if(p>=a.detail&&v>=a.medium)break;let y=x.form.kind==="city";if(p<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!y||a.shadow===2))x.lod="near",p++;else if(v<a.medium&&(!y||a.shadow>0))x.lod="medium",v++;else continue;x.far=!1}let S=0;if(m.length){let x=new Set;m.sort((y,w)=>w.rank-y.rank);for(let y of m){let w=Math.floor(y.px/10)+":"+Math.floor(y.py/10);!y.selected&&(S>=a.wrecks||x.has(w))||(x.add(w),g.push(y),S++)}}return{visible:g,detailed:p,medium:v,wrecks:S,culled:n.length-g.length}}function ap(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,h)=>l[Math.round(h*(i-1)/(r||1))])})}function lp(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let h=n.keys().next().value;for(let f of n.get(h))f.dispose();n.delete(h)}return c}return{get:s,clear:i,get hits(){return e}}}var Yl=Ol+1;function cp(n){let t=new Float32Array(4*Yl),e=new Float32Array(4*Yl);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=zl(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=vi(o.weather),h=o.bearing*Math.PI/180,f=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,f],a*4),e.set([l,c,Math.sin(h),-Math.cos(h)],a*4)})}}var $h=`
uniform int zoneCount;
uniform vec4 zoneArea[${Yl}],zoneSea[${Yl}];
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
}`;var lv=0;function hp(n,t,e,i,s){let r=t.uniforms,o=cp(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new It},r.night={value:0};let a=new Wn($s(),128,128,Bi);a.wrapS=a.wrapT=Ri,a.minFilter=mn,a.magFilter=He,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let B of["high","haze","lightTint","sea"])r[B]={value:new zt};r.solar={value:new z},r.cover={value:0},r.range={value:1},r.focus={value:new z};let l=new Fe(new qn(2,2),new qe({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new yr;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let h=document.createElement("div");h.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(h);let f=h.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),u=document.createElement("canvas");u.width=u.height=96;let d=u.getContext("2d"),g=d.createImageData(96,96);for(let B=0;B<g.data.length;B+=4){let q=(Math.sin(B*91.13)*43133.46%1+1)*127;g.data.set([q,q,q,255],B)}d.putImageData(g,0,0);let b=document.createElement("div");b.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+u.toDataURL()+")",c.append(b),s.append(c);let m=b.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),v=!0,S=new zt(6648966),x=s.querySelector("canvas"),y="ama-rx-"+ ++lv,w="http://www.w3.org/2000/svg",_=document.createElementNS(w,"svg");_.setAttribute("width","0"),_.setAttribute("height","0"),_.style.cssText="position:absolute;pointer-events:none",_.setAttribute("aria-hidden","true"),s.append(_);function M(B,q,st){let ht=document.createElementNS(w,q);for(let[pt,Mt]of Object.entries(st))ht.setAttribute(pt,Mt);return B.append(ht),ht}let E=M(_,"filter",{id:y,x:0,y:0,width:1,height:1}),A=M(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),P=M(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});M(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),M(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let L=M(E,"feOffset",{in:"signal",result:"lag"});M(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),M(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),M(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let I=0,T=0,R=0,O="";function D(){if(!x||!v||!R||O==="low"||document.hidden){I=0;return}let B=++T;P.setAttribute("y",18+B*31%62+"%"),A.setAttribute("dx",R*(O==="high"?7:4)*(B%2?1:-1)),L.setAttribute("dx",R*(O==="high"?1.8:1)),x.style.filter="url(#"+y+")",I=setTimeout(()=>{x.style.filter="",I=setTimeout(D,3800+B*1571%4200)},O==="high"?112:78)}function H(B,q,st){let ht=Math.min(1,Math.max(0,Number(B)||0)),pt=!!(ht&&q&&!document.hidden);if(!(O===st&&R===ht&&v===pt&&(!pt||O==="low"||I))){if(O=st,R=ht,c.hidden=!R,c.style.opacity=String(R),v!==pt){v=pt;for(let Mt of[m,p,f])pt?Mt.play():(Mt.pause(),Mt.currentTime=0)}m.playbackRate=O==="low"?.35:O==="high"?1.2:.85,pt&&O!=="low"?I||(I=setTimeout(D,2600)):I&&(clearTimeout(I),I=0,x&&(x.style.filter=""))}}let U=new zt(12168663),G=new zt(6837355);function V(B,q,st,ht,pt,Mt){H(ht,pt,Mt),r.focus.value.set(B.x,0,B.y),r.range.value=Math.max(q,1),n.fog.density=(st.fog?1.32:.25+st.cover*.45)/r.range.value}function X(B,q,st,ht=!0,pt=!0,Mt="standard"){o(B);let Ot=zd(B,q),{palette:Lt,cover:Rt,storm:yt,snow:dt,night:Et,dusk:At,wind:Pt,bearing:Dt}=Ot,Ct=Dt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((Nt,Ht)=>r[Nt].value.set(Lt[Ht])),S.set(8556701).multiplyScalar(1-.89*Et-.26*At),r.haze.value.lerp(S,Rt*.86),r.high.value.lerp(S,Rt*.55),r.solar.value.fromArray(Ot.solar),r.cover.value=Rt,r.night.value=Et,r.skyFlow.value.set(Math.sin(Ct),-Math.cos(Ct)).multiplyScalar(.008+Pt*.087),V(q,st,Ot,ht,pt,Mt),n.fog.color.copy(r.haze.value),e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(U,At),i.groundColor.set(6452611).lerp(G,At),Ot.key=e.intensity=Lt[4]*(1-Rt*.78),Ot.fill=i.intensity=Lt[4]*(dt?1.29:yt?.67:1.01),Ot.motion=pt,Ot}function Y(B,q){r.flash.value=B.motion?Gi(q):0,r.stormLight.value=B.flash=B.weather==="thunderstorm"?r.flash.value:0,e.intensity=B.key+.81*B.flash,i.intensity=B.fill+1.02*B.flash,r.clock.value=q*.8}return{set:X,tick:Y,move:V,dispose(){clearTimeout(I),_.remove(),x&&(x.style.filter=""),m.cancel(),p.cancel(),f.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function up(n,t,e,i=!1){let s=n[0]?.length??0,r=n.length*s;function o(g){let b=new Uint32Array(r),m=[],p=[],v=[];function S(M){return m.push(M.x,g?Math.max(0,M.z):!i&&M.kind==="shallow"?.02:0,M.y),g&&(e.set(t?M.road?11573364:M.kind==="river"?4102328:M.z<=0?14073734:M.z>28?11318956:M.z>12?7898731:4618595:4217447),p.push(e.r,e.g,e.b)),m.length/3}function x(M){b[M]||(b[M]=S(n[Math.floor(M/s)][M%s])),v.push(b[M]-1)}function y(M){for(let E=2;E<M.length;E++)w(M[0]),w(M[E-1]),w(M[E])}function w(M){typeof M=="number"?x(M):v.push(g?M.dry:M.wet)}function _(){let M=Math.max(r,m.length/3)<=65535?Uint16Array:Uint32Array;return{position:new Float32Array(m),colors:new Float32Array(p),indices:new M(v)}}return{add:S,vertex:x,clipped:y,finish:_}}let a=o(!0),l=o(!1),c=i?new Map:null,h=[],f=[];function u(g,b,m,p){if(m.z>=0&&h.push(g),m.z<=0&&f.push(g),!(m.z>0&&p.z<0||m.z<0&&p.z>0))return;let v=Math.abs(g-b),S=3*Math.min(g,b)+(v===1?0:v===s?1:2),x=c.get(S);if(!x){let y=m.z/(m.z-p.z),w={x:m.x+(p.x-m.x)*y,y:m.y+(p.y-m.y)*y,z:0};x={dry:a.add(w)-1,wet:l.add(w)-1},c.set(S,x)}h.push(x),f.push(x)}function d(g,b,m,p,v,S){let x=p.z<=0&&v.z<=0&&S.z<=0;if(i&&!x&&(p.z<0||v.z<0||S.z<0)){h.length=f.length=0,u(g,b,p,v),u(b,m,v,S),u(m,g,S,p),a.clipped(h),l.clipped(f);return}let y=x?l:a;y.vertex(g),y.vertex(b),y.vertex(m)}for(let g=1;g<n.length;g++)for(let b=1;b<s;b++){let m=g*s+b,p=m-s-1,v=n[g-1][b-1],S=n[g][b];d(p,m,p+1,v,S,n[g-1][b]),d(p,m-1,m,v,n[g][b-1],S)}return[a.finish(),l.finish()]}var fp={type:"change"},tu={type:"start"},pp={type:"end"},Zl=new Qi,dp=new En,cv=Math.cos(70*yi.DEG2RAD),Ke=new z,Mn=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,Jl=class extends Xr{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new on,this._lastTargetPosition=new z,this._quat=new on().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new z,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new z,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uv.bind(this),this._onPointerDown=hv.bind(this),this._onPointerUp=fv.bind(this),this._onContextMenu=yv.bind(this),this._onMouseWheel=mv.bind(this),this._onKeyDown=gv.bind(this),this._onTouchStart=xv.bind(this),this._onTouchMove=_v.bind(this),this._onMouseDown=dv.bind(this),this._onMouseMove=pv.bind(this),this._interceptControlDown=vv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fp),this.update(),this.state=Ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ke.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<cv?this.object.lookAt(this.target):(dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(dp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(fp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ke.copy(s).sub(this.target);let r=Ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function hv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function uv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pp),this.state=Ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function dv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ee.DOLLY;break;case Ui.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}break;case Ui.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(tu)}function pv(n){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(n.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pp))}function gv(n){this.enabled!==!1&&this._handleKeyDown(n)}function xv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=Ee.NONE;break}this._handleTouchStartRotate(n),this.state=Ee.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=Ee.NONE;break}this._handleTouchStartPan(n),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ee.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(tu)}function _v(n){switch(this._trackPointer(n),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ee.NONE}}function yv(n){this.enabled!==!1&&n.preventDefault()}function vv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mp=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function gp(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+mp(t)}function xp(n,t={}){let e=gp(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function jl(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=gp(n,t),a=r?.22:.09,l=2370362,c=4739172,h=7107715,f=10066845,u=13882052,d=8939605,g=12015424,b=13208387,m=4553360,p=16761992,v=[],S=[],x=new zt;function y(T,R,O,D,H=1){v.push(...T,...R,...O),x.set(D),i?D===p&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*H);for(let U=0;U<3;U++)S.push(x.r,x.g,x.b)}function w(T,R,O,D,H,U){y(T,R,O,H,U),y(T,O,D,H,U)}function _(T,R,O,D,H){return[[T-O/2,H,R-D/2],[T-O/2,H,R+D/2],[T+O/2,H,R+D/2],[T+O/2,H,R-D/2]]}function M(T,R,O,D,H,U){w(..._(T,R,O,D,H),U)}function E(T,R,O){for(let D=2;D<R.length;D++)y(R[0],R[D-1],R[D],O);if(!s){for(let D=0;D<R.length;D++){let H=(D+1)%R.length;w(T[D],T[H],R[H],R[D],O,D%2?.44:.7)}if(i)for(let D=2;D<T.length;D++)y(T[0],T[D],T[D-1],O)}}function A(T,R,O,D,H,U,G=a,V=1){if(s&&G>=a)return M(T,R,O*V,D*V,a+.02+(G+H)*.025,U);E(_(T,R,O,D,G),_(T,R,O*V,D*V,G+H),U)}function P(T,R,O,D,H=a,U=i?10:6){let G=V=>Array.from({length:U},(X,Y)=>{let B=Y*2*Math.PI/U;return[T+Math.sin(B)*O,V,R+Math.cos(B)*O]});if(E(G(H),G(H+D),f),i){E(G(H+D),G(H+D+.045),g);let V=G(H+D+.045);for(let X=0;X<U;X++)y(V[X],V[(X+1)%U],[T,H+D+O*.46,R],u)}}function L(T,R,O,D,H,U){if(A(T,R,O,D,H,f),s)return;let[G,V,X,Y]=_(T,R,O*1.06,D*1.04,a+H),B=[T,a+H+O*.31,G[2]],q=[T,a+H+O*.31,V[2]];w(G,V,q,B,U,.67),w(B,q,X,Y,U),y(G,B,Y,f),y(V,X,q,f),i&&(A(T,R-D/2,O*.38,.025,H*.73,l),A(T+O/2,R,.025,D*.67,.06,p,a+H*.51))}if(r&&A(0,0,3.6,3.6,.135,f,0),A(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let T of[-1.68,1.68])for(let R of[-1.68,1.68])r?A(T,R,.22,.22,.15,h,.135):M(T,R,.17,.08,a+.01,b);if(n==="city")if(o==="town"){for(let T of[-.9,0,.9])for(let R of[-.69,.69])s&&R>0&&T===0||L(T,R,.61,.82,T===0?.53:.33,R<0==(T===0)?d:g);i&&A(.18,.89,.11,.15,.29,h,a+.58)}else if(o==="metro"){let T=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let R=0;R<9;R++){if(s&&R%2)continue;let O=(R%3-1)*.87,D=(Math.floor(R/3)-1)*.87,H=T[R];if(A(O,D,.64,.67,H,R%3?h:f),i){for(let U=.22;U<H-.08;U+=.28)A(O,D,.654,.684,.073,U>.62?m:l,a+U);A(O,D,.39,.4,.1,f,a+H)}}}else{for(let T of[-1,1])if(A(T*1,0,.28,2,.51,h),A(T*.63,-1,.74,.28,.51,h),!s)for(let R of[-1,1])A(T*1,R,.56,.56,.86,f,a,.85),i&&(A(T*1,R,.59,.59,.13,h,a+.86),A(T*1,R,.37,.37,.07,l,a+.99));if(A(0,1,1.9,.28,.51,h),A(0,0,.88,.85,1.15,f),i){A(0,-1,.64,.34,.12,f,a+.42),A(0,0,.98,.95,.14,h,a+1.15);for(let T of[-1,1])for(let R of[-.38,.38])A(T*.39,R,.19,.19,.15,f,a+1.29)}}else if(n==="port")if(M(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let T of[-.79,.79])L(T,.69,.72,1.01,.47,d),A(T,-.58,.32,1.3,.13,f);s||A(0,-.71,.55,1.54,.14,h),A(0,.35,.55,.62,1.07,f),i&&(A(0,.35,.57,.63,.13,p,a+.82),A(0,.35,.73,.78,.4,m,a+1.07,.19))}else if(o==="supply"){for(let T of[-.7,.7])A(T,-.72,.48,1.58,.13,h),s?A(T,.61,.83,.85,.7,u):(P(T,.64,.44,.71),A(T,-.66,.09,1.51,.12,b,a+.13),i&&A(T,-1.34,.25,.14,.26,b,a+.13));if(s)A(0,0,.41,.48,.91,f);else for(let T of[.29,.99])P(0,T,.21,.42)}else{for(let T of[-.83,.83])A(T,-.61,.55,1.37,.12,h),A(T,-.23,.22,.23,.99,b,a+.12),s||(A(T,-.51,.16,1.61,.13,b,a+1.11),i&&(A(T,.18,.33,.35,.22,l,a+1.12),A(T,-1.16,.03,.03,.49,l,a+.62),A(T,-1.16,.1,.12,.08,b,a+.56)));if(s)A(0,.69,2.2,.8,.4,f);else for(let T=0;T<3;T++)for(let R=0;R<2;R++){let O=(T-1)*.8,D=.43+R*.47;A(O,D,.71,.39,.29,[m,g,b][(T+R)%3]),i&&T!==R&&A(O,D,.71,.39,.28,[b,h,m][T],a+.29)}}else if(o==="airship"){if(s)A(0,.33,1.64,1.91,1.19,f);else{let T=i?10:4,R=(O,D=0)=>[[-.84-D,a,O],...Array.from({length:T+1},(H,U)=>{let G=U*Math.PI/T;return[-(.84+D)*Math.cos(G),a+.48+(.71+D)*Math.sin(G),O]}),[.84+D,a,O]];if(E(R(1.27),R(-.65),h),i){for(let O of[-.62,0,.62,1.22]){let D=R(O,.012),H=R(O+.042,.012);for(let U=0;U<=T+1;U++)w(D[U],H[U],H[U+1],D[U+1],f)}A(0,-.657,1.22,.04,.72,l),A(0,-.68,.037,.035,.72,f)}}A(0,-1.18,.32,.32,1.32,f,a,.32),A(0,-1.18,.34,.32,.12,b,a+1.32)}else{if(o==="anchorage"){M(0,-.52,1.72,1.95,a+.009,m);for(let T of[-.44,.44])if(A(T,-.31,.29,2.21,.105,f),i){A(T,.79,.49,.33,.13,d);for(let R of[-1.24,-.88,-.52])M(T,R,.19,.05,a+.114,u)}if(!s)for(let T of[-.58,0,.58])A(T,-1.45,.12,.12,.18,g)}else{let T=mp(t);for(let R=0;R<T;R++){let O=(R-(T-1)/2)*.56;if(A(O,0,.445,3.11,.04,i?l:f),i){for(let D=-3;D<=3;D++)M(O,D*.35,.042,.17,a+.05,u);for(let D of[-1.34,1.34])for(let H of[-.1,0,.1])M(O+H,D,.056,.21,a+.05,u)}}}if(A(-1.12,-.83,.27,.28,.67,f,a,.7),A(-1.12,-.83,.42,.41,.15,i?p:u,a+.67),i){A(-1.12,-.83,.46,.46,.06,h,a+.82);for(let T of[.05,.83])L(-1.1,T,.37,.64,.26,h)}}if(i){let T=0;for(let R of["repair","supply","control"])for(let O=0;O<Math.min(6,t[R]);O++,T++){let D=T%2?1.485:-1.485,H=1.32-Math.floor(T/2)*.33;R==="supply"?P(D,H,.124,.29,a,6):A(D,H,.245,.265,R==="repair"?.29:.56,R==="repair"?d:f,a,.83)}for(let R=0;R<Math.min(5,t.deck);R++){let O=n==="airport"?1.13:(R-2)*.44,D=n==="airport"?-1.16+R*.55:1.45;A(O,D,.056,.35,.04,u),A(O,D-.044,.335,.074,.03,f,a+.04),A(O,D+.127,.14,.043,.04,h,a+.04)}}let I=new be;return I.setAttribute("position",new ae(v,3)),I.setAttribute("color",new ae(S,3)),i&&I.computeVertexNormals(),I}function eu(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function nu(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function _p(n,t={}){if(["port","airport","city"].includes(n))return jl(n,t);let e=t?.plan??eu(n,t)??nu(n,t);if(e&&!n.startsWith("star")){let _=Il(e);if(_)return t?.plan||_.deleteAttribute("paintRole"),_}let i=[],s=[],r=new zt,o=new z,a=new on,l=2237750,c=5462119,h=9736596,f=9139044,u=16760692,d=1646122;function g(_,M,E,A){i.push(..._,...M,...E),r.set(A),A===u&&r.multiplyScalar(3.5);for(let P=0;P<3;P++)s.push(r.r,r.g,r.b)}function b(_,M,E,A,P){g(_,M,E,P),g(_,E,A,P)}function m(_,M){let E=_[0].length;for(let A=1;A<_.length;A++)for(let P=0;P<E;P++){let L=(P+1)%E;b(_[A-1][P],_[A-1][L],_[A][L],_[A][P],typeof M=="function"?M(P,A):M)}for(let A of[_[0],_.at(-1)])for(let P=2;P<E;P++)g(A[0],A[P-1],A[P],typeof M=="function"?M(0,0):M)}function p(_,M,E,A,P,L,I=c,T=1){m([0,1].map(R=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([O,D])=>[_+O*A*.5*(R?T:1),M+R*P,E+D*L*.5*(R?T:1)])),I)}function v(_,M,E,A=l,P=4){o.set(...M).sub(new z(..._)).normalize(),a.setFromUnitVectors(new z(0,1,0),o),m([_,M].map(L=>Array.from({length:P},(I,T)=>{let R=(T+.5)*Math.PI*2/P;return new z(Math.cos(R)*E,0,Math.sin(R)*E).applyQuaternion(a).add(new z(...L)).toArray()})),A)}function S(_,M,E,A,P,L,I){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([T,R])=>Array.from({length:10},(O,D)=>{let H=D*Math.PI/5;return[_+A*R*Math.cos(H),M+P*R*Math.sin(H),E+T*L]})),I)}function x(_,M,E,A){p(_,M,E,.18*A,.13*A,1.4*A,c),p(_,M+.06,E-.14*A,1.4*A,.055*A,.28*A,h),p(_,M+.09*A,E+.55*A,.64*A,.06*A,.14*A,c)}function y(_,M,E,A,P,L,I=0){L===1&&M>.24&&p(_,.23,E,.38,M-.23,.16,l),p(_,M,E,.45*L,.095*L,.18*L,l),p(_,M+.086*L,E,.44*L,.187*L,.19*L,c,.79),p(_,M+.27*L,E,.33*L,.016*L,.14*L,h);for(let T=0;T<P;T++){let R=(T-(P-1)/2)*.085*L;v([_+(I?0:R),M+.176*L,E+(I?R*.47:0)],[_+(I?I*.48*L:R),M+.31*L,E+(I?R*.47:.405*L*A)],.028*L,d)}}if(n==="skyship"){S(0,.62,0,.74,.73,1.4,_=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][_]);for(let _ of[-1,1])g([0,.62,.83],[0,.62+_*1.04,1.36],[0,.62,1.29],c),g([0,.62,.83],[_*1.06,.62,1.36],[0,.62,1.29],h),S(_*.65,.18,.45,.134,.114,.35,c),v([_*.65,.18,.77],[_*.65,.18,.86],.18,l,6);for(let _ of[-.43,.43])for(let M of[-1,1])v([M*.17,-.2,_],[M*.49,.17,_],.023,h);for(let _ of[-.36,.36])for(let M=0;M<10;M++){let E=A=>[.745*Math.cos(A*Math.PI/5),.62+.736*Math.sin(A*Math.PI/5),_];v(E(M),E(M+1),.013,c)}p(0,-.29,0,.43,.28,1.32,c,.78),p(0,-.18,0,.45,.04,1.22,u);for(let[_,M]of[[t.fore,-1],[t.aft,1]])_?.forEach((E,A)=>y(0,-.42,M*(.26+A*.17),M,E,.48))}else if(["wing","rotor"].includes(n)){let _=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;S(0,0,0,.195,.19,1.36,c),S(0,.16,-.48,.123,.096,.38,l);for(let E of[-1,1])b([0,0,-.58],[_*E,.095,-.2],[_*E,.1,.07],[0,0,.13],h),b([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(S(E*.45,-.44,-.14,.083,.105,.83,c),v([E*.45,-.4,0],[E*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&S(0,-.19,0,.21,.14,1.28,l);let M=t.engines||1;for(let E=0;E<M;E++){let A=(E-(M-1)/2)*_*1.54/Math.max(M,2),P=A===0?-1.12:-.41;v([A,0,P-.24],[A,0,P+.22],.146,c,7),v([A,0,P-.26],[A,0,P-.23],.136,d,7)}if(n==="rotor"){v([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])v([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,d)}t.stores?.forEach((E,A)=>{let P=t.stores.length===1?0:(A%2?1:-1)*(.43+.26*Math.floor(A/2));v([P,0,-.1],[P,-.31,-.1],.035),S(P,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?h:l)})}else if(["armor","column","battery"].includes(n)){let _=t.type??"infantry";for(let M=0;M<(t.rank??3);M++){let E=[0,-.78,.78][M],A=[-.65,.23,.23][M];if(["infantry","mountain","assault","sof","cavalry"].includes(_))for(let P=-1;P<=1;P++)p(E+P*.198,0,A,.115,.32,.12,l,.7),p(E+P*.198,.33,A,.098,.1,.097,h);else{let P=_==="heavy";p(E,0,A,P?.79:.58,P?.4:.286,.96,c,.83);for(let L of[-1,1])p(E+L*.27,0,A,.14,.16,1,d);if(["ssm","sam"].includes(_))for(let L=-1;L<=1;L++)v([E+L*.17,.34,A+.31],[E+L*.17,1,A-.53],.078,h);else if(_==="signal")v([E,.26,A],[E,1.38,A],.025);else if(_==="medic"){p(E,.27,A,.49,.25,.72,h);for(let L of[0,1])p(E,.53,A,L?.37:.1,.02,L?.1:.37,12203311)}else["motor","transport"].includes(_)?p(E,.28,A+.11,.53,.31,.63,f,.79):(_==="spg"&&p(E,.28,A+.1,.52,.21,.56,l,.8),y(E,_==="spg"?.47:P?.4:.28,A,-1,1,P?1.26:1))}}if(t.rank!==0){for(let M=0;M<t.rear;M++)v([-.5+.49*M,.14,1.18],[-.5+.49*M,.61,.62],.105,c);for(let M=0;M<t.aid;M++)p(1.23,.01,-.75+M*.54,.35,.34,.43,f,.46);for(let M=0;M<t.front;M++)p(-.6+M*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&v([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let _=Number(n.slice(4));for(let M=0;M<2;M++){let E=A=>{let P=A*Math.PI/_+M*Math.PI/_,L=(A%2?.76:1.66)*(1-M*.21);return[L*Math.sin(P),.65+M*.45+L*.31*Math.sin(P+M*3),-L*Math.cos(P)]};for(let A=0;A<2*_;A++)v(E(A),E(A+1),.052,M?u:h)}for(let M=0;M<_;M++)p(1.94*Math.sin(M*6.28/_),.75+.43*Math.sin(M),1.94*Math.cos(M*6.28/_),.11,.21,.11,h,.12)}else{let _=n==="carrier"||t.runway>0,M=_?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(E.map(([I,T,R])=>[[-T*M,R,I],[T*M,R,I],[T*M*.86,-.055,I],[-T*M*.86,-.055,I]]),I=>I===0?f:l),_?p(0,.26,0,1.63,.058,2.75,f):p(0,.23,0,M*1.46,.108,1.21,c);let A=_?.63:0,P=n==="armored"?4:2;for(let I=0;I<P;I++)p(A,.334+I*.125,-.24,.33-I*.037,.13,.21,c,.82),p(A,.447+I*.125,-.24,.39-I*.04,.023,.22,h);let L=.35+P*.125;v([A,.32,.53],[A,.91,.53],.016,l),v([A,L+.27,-.24],[A,.9,.53],.007,d),v([A-.21,.83,.53],[A+.21,.83,.53],.012,l);for(let I of[-1,1])v([I*M*.65,.25,-.49],[A,L+.05,-.24],.009,c);p(A,L,-.24,.32,.033,.14,u),v([A,L,-.24],[A,L+.375,-.24],.021);for(let I=0;I<(t.bridge||1);I++)p(A,L+.093+I*.078,-.24,.34-I*.04,.015,.018,d);for(let I=0;I<(n==="armored"?2:1);I++){let T=.078+I*.219;v([A,.31,T],[A,.731,T+.04],.086,c,8),v([A,.704,T+.04],[A,.77,T+.04],.093,d,8)}for(let[I,T]of[["fore",-1],["aft",1]])(t[I]??[]).forEach((R,O)=>y(0,.24+O*.105,T*(1.04-O*.245),T,R,1));t.mid?.forEach((I,T)=>y(-M*.61,.35,-.43+T*.31,-1,I,.51)),t.mid2?.forEach((I,T)=>y(M*.61,.35,-.26+T*.31,1,I,.51)),t.beam?.forEach((I,T)=>y((T%2?1:-1)*M,.23,-.51+Math.floor(T/2)*.32,0,I,.54,T%2?1:-1)),t.tail?.forEach((I,T)=>y((T-1)*.16,.26,1.23,1,I,.37));for(let I=0;I<t.catapult;I++)v([0,.29,1.08],[I?-.63:.63,.4,1.34],.048,h);for(let I=0;I<Math.min(t.deck,_?6:2);I++)x(I%2?-.29:.24,.41,_?-.97+Math.floor(I/2)*.74:1.19,.22);for(let I of[-1,1])for(let T=1;T<E.length;T++){let[R,O,D]=E[T-1],[H,U,G]=E[T];v([M*O*I,D,R],[M*U*I,G,H],.009,h),v([.9*M*O*I,.02,R],[.9*M*U*I,.02,H],.012,h)}for(let I of[-1,1])for(let T=-3;T<=3;T++)p(M*I,.145,T*.185,.017,.02,.021,T%3?d:u)}let w=new be;return w.setAttribute("position",new ae(i,3)),w.setAttribute("color",new ae(s,3)),w.computeVertexNormals(),w}function yp(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.stealth?t.wing?"stealth-flying-wing":n==="rotor"?"stealth-rotor":"stealth-wing":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function vp(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(h,f,u,d){i.push(...h,...f,...u);for(let g=0;g<3;g++)s.push(d,d,d)}function o(h,f,u,d=.8,g=.6){let b=h.length,m=h.reduce(([x,y],[w,_])=>[x+w/b,y+_/b],[0,0]),p=h.map(([x,y])=>[x,f,y]),v=h.map(([x,y])=>[m[0]+(x-m[0])*d,f+u,m[1]+(y-m[1])*d]),S=[m[0],f+u+.022,m[1]];for(let x=0;x<b;x++){let y=(x+1)%b,w=g*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([m[0],f,m[1]],p[x],p[y],.07),r(p[x],p[y],v[x],w),r(v[x],p[y],v[y],w)),r(v[x],v[y],S,g*(t?1:x%2?.48:.68)),!t&&u>.12){let _=[v[x][0],v[x][1]-.022,v[x][2]],M=[v[y][0],v[y][1]-.022,v[y][2]];r(_,M,v[x],.98),r(v[x],M,v[y],.98)}}}let a=(h,f,u,d,g,b,m=.62)=>o([[h-u,f-d],[h+u,f-d],[h+u,f+d],[h-u,f+d]],g,b,.82,m),l=(h,f,u=!1)=>Array.from({length:h},(d,g)=>{let b=g*2*Math.PI/h,m=u&&g%2?f*.46:f;return[Math.sin(b)*m,-Math.cos(b)*m]});if(n==="ballistic"){let h=l(t?3:8,t?.33:.23);for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length],g=f%2?.58:.88;r([0,0,-1.8],[...u,-1.1],[...d,-1.1],1),r([...u,-1.1],[...d,-1.1],[...d,1.8],g),r([...u,-1.1],[...d,1.8],[...u,1.8],g),f>=2&&r([...h[0],1.8],[...h[f-1],1.8],[...u,1.8],.16)}for(let[f,u]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[f*.6,u*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let h=n==="subdeck",f=h?.36:.26,u=e?.89:.75,d=[[0,-1.4],[f*u,-1.28],[f,-.89],[f,.52],[0,1.4],[-f,.52],[-f,-.89],[-f*u,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let g of[-1,1])r([0,0,-1.17],[g*.55,.02,-.95],[0,0,-.85],.81);h&&a(0,0,.66,1.35,.13,.07,.75),(!h||!t)&&a(h?.43:0,0,e?.15:.125,e?.32:.26,h?.2:.13,.27,.98),t||a(h?.43:0,-.09,.023,.026,h?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let h of[-1,1]){let f=h*.54;if(t)r([f-.17,.26,-1.06],[f+.17,.26,-1.06],[f+.17,.26,1.06],.45),r([f-.17,.26,-1.06],[f+.17,.26,1.06],[f-.17,.26,1.06],.45);else for(let u of[-.55,.55])a(f,u,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="stealth-flying-wing"){if(o([[0,-1.31],[2.53,.88],[2.53,1.08],[2.18,.77],[1.9,.92],[1.45,.59],[1.09,.86],[.57,.52],[0,.81],[-.57,.52],[-1.09,.86],[-1.45,.59],[-1.9,.92],[-2.18,.77],[-2.53,1.08],[-2.53,.88]],.01,.13,1,.87),!t)for(let h of[-1,1])a(h*.46,-.05,.12,.49,.12,.069,.77)}else if(n==="stealth-wing"||n==="stealth-rotor"){let h=n==="stealth-rotor",f=h?.94:1.33;o([[0,h?-1.2:-1.44],[.28,-.22],[0,h?1.53:1.23],[-.28,-.22]],-.065,.205,1,.86);for(let u of[-1,1])o([[u*.13,h?-.44:-.94],[u*f,h?.05:.4],[u*f,h?.24:.64],[u*.13,h?.13:.56]],0,.075,1,.81),r([u*.12,.08,.53],[u*.42,.47,1.15],[u*.14,.08,1.08],.64),h?r([0,.46,-.2],[u*1.54,.46,-.1],[0,.46,0],.97):r([0,.07,.55],[u*.67,.12,1.17],[0,.07,1.22],.86);t||a(0,-.47,.119,.29,.128,.12,.93)}else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let h of[-1,1])a(h*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let h=n==="forward-rotor",f=h?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let u of[-1,1])o([[u*.12,-.29],[u*f,-.98],[u*f,-.64],[u*.12,.67]],0,.068,1,.86),r([0,.07,.79],[u*.62,.12,1.17],[0,.07,1.3],.68),h?r([0,.35,-.14],[u*1.58,.35,-.18],[u*1.58,.35,-.09],.98):r([0,.05,-.93],[u*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let h of[-1,1])a(h*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let h of[-.5,0,.5])a(h,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let h=0;h<6;h++)a(h%3-1,h<3?-.6:.6,.37,.41,.16,.48+h*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let h=-1;h<=1;h++)a(h,1,.24,1,.16,.32,.93)}else{let h=n==="carrier",f=h?.94:n==="armored"?.85:n==="recon"?.5:.7,u=h?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let g=0;g<9;g++){let b=-1.4+g*.31,m=d*(f+.08)*Math.min(1,(b+1.57)*1.9);r([m,0,b],[m*1.15,.003,b+.28],[m*.8,0,b+.23],.034),r([m,.007,b],[m*1.09,.007,b+.16],[m,.007,b+.198],.66+.46*Math.sin(g*7))}if(o([[-u,-1.4],[u,-1.4],[f,-.68],[f,1.09],[f*.66,1.4],[-f*.66,1.4],[-f,1.09],[-f,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=h?.63:0,g=h?.18:f*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([b,m])=>[d+b*g,m]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,m])=>[d+b*g*.47,m*.15]),.73,n==="recon"?.5:.32,.36,.81),h&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let b of[-.74,.86])a(0,b,.25,.19,.32,.115,.88)}else if(!t){if(h&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(h?.62:0,.12,h?.14:f*.56,.42,.31,.35,.78),a(h?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new be;return c.setAttribute("position",new ae(i,3)),c.setAttribute("color",new ae(s,3)),c}function bv(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new It(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new ts(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function Mp(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Or(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of bv(o.d))if(a.closed&&o.fill==="currentColor")e.push(new es(a));else for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],f=new It(c.y-h.y,h.x-c.x).normalize().multiplyScalar(.85);e.push(new es([c.clone().add(f),h.clone().add(f),h.clone().sub(f),c.clone().sub(f)]))}let i=new Nr(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new z),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function Sv(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:h,itemSize:f})=>({data:h instanceof Float32Array?new Uint32Array(h.buffer,h.byteOffset,h.length):h,itemSize:f})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(h,f){for(let{data:u,itemSize:d}of o)for(let g=0;g<d;g++)if(u[h*d+g]!==u[f*d+g])return!1;return!0}for(let h=0,f=0;h<e;h++,f+=3){let u=Math.imul(a[f],73856093)^Math.imul(a[f+1],19349663)^Math.imul(a[f+2],83492791),d=r.get(u)??-1,g=d;for(;g>=0&&!c(h,i[g]);)g=l[g];g<0&&(g=i.length,l[g]=d,r.set(u,g),i.push(h)),s.push(g)}if(i.length===e)return n;for(let[h,f]of Object.entries(n.attributes)){let{array:u,itemSize:d}=f,g=new u.constructor(i.length*d);for(let b=0,m=0;b<i.length;b++)for(let p=0;p<d;p++)g[m++]=u[i[b]*d+p];n.setAttribute(h,new Xe(g,d,f.normalized))}return n.setIndex(s),n}var wv={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},su=new z;function iu(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(su.setScalar(i)).setPosition(t)}function ru(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function Kl(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),ru(i,t);return}}function bp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),ru(n.instanceColor,t))}function $l(n,t){let e=new Map,i=new ue,s=new ue,r=new Rn({transparent:!0,depthTest:!1,side:Ne});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new is({vertexColors:!0,flatShading:!0,side:Ne}),h=c.clone();h.transparent=!0,h.forceSinglePass=!0;let f={value:new z},u=Dh(f),d=Dh(f,!0),g=new zt("#ff635c"),b=new zt(16777215),m,p=.21,v=.26,S=new Rn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Ne});S.forceSinglePass=!0;let x=[],y=[],w=[],_,M,E;function A(T,R,O,D,H=6){let U=e.get(T);if(U&&e.delete(T),!U||U.instanceMatrix.count<R){let G=U?.geometry??Sv(O());U&&(n.remove(U),U.dispose());let V=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,R))));(D===u||D===d)&&G.setAttribute("amaCover",new Xn(new Float32Array(V),1).setUsage(Fn)),U=new pi(G,D,V),U.instanceMatrix.setUsage(Fn),U.frustumCulled=!1,U.renderOrder=H,n.add(U)}return U.visible=!0,U.count=R,e.set(T,U),y.push(U),U}let P,L;function I(T,R=0,O=null){O!==P&&(P=O,L=O?new WeakMap:null),E=R;for(let H of y)H.visible=!1;y.length=0,x.length=T.length;let D=new Map;for(let[H,U]of T.entries()){let G=U.status==="sunk"&&U.beforeStatus!=="sunk",V=U.symbol?.shadow||["classified","shadow"].includes(U.observationLevel),X=V?null:U.form,Y=V?{shadow:!0}:U.symbol,B=U.lod??(U.far?"far":"near");if(X&&!X.layout?.plan){let Rt=nu(X.kind,X.layout)??(B==="near"?eu(X.kind,X.layout,1+2*(X.length-1)):null);Rt&&(X={...X,layout:{...X.layout,plan:Rt}})}let q=X?.layout?.plan,st=B==="near"?X?.kind:yp(X?.kind,q),ht=B!=="near"&&xp(st,X?.layout),pt;if(st&&B!=="near")pt=B+":"+Number(G)+":"+(ht||st);else{let Rt=B==="near"?q??X?.layout:null,yt=Rt??Y,dt=L?.get(yt);dt&&dt.shape===st&&dt.fade===G&&dt.lod===B?pt=dt.key:(pt=JSON.stringify([st??Y,G,B,Rt]),L&&yt&&typeof yt=="object"&&!V&&L.set(yt,{key:pt,shape:st,fade:G,lod:B}))}let Mt=D.get(pt);Mt||(Mt={symbol:Y,count:0,fade:G,form:X,lod:B,shape:st,facility:ht},D.set(pt,Mt)),Mt.count++;let Ot=x[H]??={tint:new zt},Lt=Ot.tint.set(U.color??(U.side==="ally"?6864383:U.side==="enemy"?16751461:U.side==="neutral"?16769876:12041679));V?Lt.set(12041679):q&&B==="near"?Lt.set(Ad(U.side)):X&&B==="near"?Lt.lerp(b,.72):q&&B==="medium"&&Lt.lerp(b,.54),Ot.group=Mt,Ot.heading=U.heading,Ot.form=X}for(let[H,U]of D){let{form:G,lod:V,fade:X}=U,Y=G&&V==="near",B=Y&&G.layout?.plan?X?d:u:Y?X?h:c:G?X?l:a:X?o:r;U.mesh=A(H,U.count,()=>Y?_p(G.kind,G.layout):U.facility?jl(G.kind,G.layout,V):G?vp(U.shape,V==="far"):Mp(U.symbol),B),U.mesh.castShadow=U.mesh.receiveShadow=!!Y&&R===2}for(_=A("wrecks",T.length,()=>Mp(wv),r),_.count=0,M=R?A("shades",T.length,()=>new Ar(1,10).rotateX(-Math.PI/2),S,1):null,M&&(M.count=0);e.size>y.length+12;){let[H,U]=e.entries().next().value;e.delete(H),n.remove(U),U.geometry.dispose(),U.dispose()}}return I(t),{configure:I,lighting(T,R=0,O,D){m=D;let H=O?.night??+(T==="night");if(f.value.set(O?.dusk??+(T==="dusk"),H,R),S.opacity=.32*(1-.71*R)*(1-.48*H),O){let[U,G,V]=O.solar,X=.55-.34*G;p=-U*X,v=-V*X}},get models(){return y.reduce((T,R)=>T+(R.geometry.userData.fieldModel?R.count:0),0)},begin(T=1){w.length=0,d.opacity=h.opacity=l.opacity=o.opacity=T;for(let R of y)R.count=0},set(T,R,O,D=0,H=!1,U=0){if(!(O>0))return;if(H){let ht=_.count++;Kl(_,ht,iu(i,R,0,O)),bp(_,ht,g);return}let{group:G,heading:V,form:X,tint:Y}=x[T],B=G.mesh,q=B.count++;if(iu(i,R,V,O),X){let{length:ht,ship:pt}=X;i.scale(su.set(pt?1:ht,pt?Math.sqrt(ht):ht,ht))}D&&i.multiply(s.makeRotationX(D)),U&&i.multiply(s.makeRotationZ(U)),Kl(B,q,i),bp(B,q,Y);let st=B.geometry.attributes.amaCover;if(st){let ht=m?.fronts?.length?vi(Vh(m,{x:R.x,y:R.z})).cover:f.value.z;st.getX(q)!==Math.fround(ht)&&(st.setX(q,ht),ru(st,q))}X?.kind.startsWith("star")&&G.lod==="near"&&w.push({mesh:B,index:q,base:i.clone(),y:R.y}),M&&X&&G.lod!=="far"&&R.y>=0&&!["skyship","wing","rotor","ballistic"].includes(X.kind)&&!X.kind.startsWith("star")&&(E===1||R.y===0)&&(iu(i,R,V,O),i.scale(su.set(X.ship?.92:X.length,1,X.length*1.5)),i.elements[12]+=O*p,i.elements[13]+=.02,i.elements[14]+=O*v,Kl(M,M.count++,i))},animate(T){for(let R of w)i.copy(R.base).multiply(s.makeRotationY(T*.36)),i.elements[13]=R.y+Math.sin(T*1.31)*.25,Kl(R.mesh,R.index,i)},get moving(){return w.length>0},finish(){for(let T of y)T.visible=T.count>0},dispose(){for(let T of e.values())n.remove(T),T.geometry.dispose(),T.dispose();e.clear(),x.length=y.length=w.length=0,P=L=null,u.dispose(),d.dispose(),c.dispose(),h.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),S.dispose()}}}function Ql(n,t){let e=new Ur(1),i=new Rn({transparent:!0,opacity:.9,depthTest:!1}),s=new pi(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Ye,o=new zt;s.instanceMatrix.setUsage(Fn);let a=1,l=s.instanceMatrix.count;function c(f){!f||!s.count||(f.clearUpdateRanges(),f.addUpdateRange(0,f.itemSize*s.count),f.needsUpdate=!0)}function h(f,u,d,g,b,m=1){g<=0||s.count>=l||(r.position.set(f,u,d),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(b)))}return{begin(f=1,u=s.instanceMatrix.count){s.count=0,a=f,l=Math.min(s.instanceMatrix.count,u)},get count(){return s.count},get full(){return s.count>=l},damage(f,u,d,g,b,m=null){if(s.count>=l||!g&&!b)return;let p=(m??0)*Math.PI/180,v=Math.ceil(5*a),S=Math.ceil(9*a);if(g)for(let x=0;x<v;x++){let y=(d*.45+x/v)%1;h(f.x+(m==null?y*3:-Math.sin(p)*y*10)*u,f.y+(.7+y*(m==null?9:1.6))*u,f.z+(m==null?0:Math.cos(p)*y*10*u),u*(.6+1.35*y)*(1-y**8),x%2?2567219:3752010)}if(b)for(let x=0;x<S;x++){let y=(d*1.7+x/S)%1;h(f.x+Math.cos(x*17+y)*u*.75,f.y+(.6+y*2.9)*u,f.z+Math.sin(x*7)*u*.74,u*(1-y)*.7,y<.32?16772228:y<.62?16747798:15221012,2.3)}},launch(f,u,d,g){if(d<0||d>=.32||s.count>=l)return;let b=d/.32;!g&&b<.3&&h(f.x,f.y+u*.8,f.z,2.2*u*(1-b/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let v=b*(.5+p/(m*1.5));h(f.x+Math.cos(p*2.4)*u*v*2,f.y+u*v*4,f.z+Math.sin(p*2.4)*u*v*2,u*(1-b)*(g?.38:.52+b),g?10022399:9934488)}},puff:h,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var Tv=n=>n*n*(3-2*n);function Sp(n,t,e,i){if(n.branch!=="air"||n.observationLevel!=="identified"||n.symbol?.shadow||n.projectileState||n.beforeStatus==="destroyed"||!Number.isFinite(n.heading)||n.parked||!(t.y>(n.surface??0)))return;let s=0;for(let g of String(n.id))s=Math.imul(s,31)+g.charCodeAt(0)>>>0;let r=s*.61803398875%1*2*Math.PI,o=n.heading*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=n.form?.kind==="rotor"||n.snapshot?.aircraft?.type==="rotorcraft",h=Math.max(.035,Math.min(e,.85)),f=c?h*.24:h*2.12,u=Math.min((t.y-(n.surface??0))*.23,h*(c?.23:.19)),d=f;if(i)for(let g=1;g<=6;g++){let b=f*g/6;if([-1,0,1].some(p=>{let v=p*(c?f:h*.21),S=t.x+a*b+l*v,x=t.z-l*b+a*v;return i(S,x)>=t.y-u})){d=f*(g-1)/6;break}}return(g,b,m)=>{b.copy(t);let p=Math.max(0,(g-500)*.001);if(!Number.isFinite(p)||p===0)return m&&(m.bank=m.pitch=0),b;let v=Tv(Math.min(1,p/.82)),S=Math.sin(r+1.48*p),x=r+p*(c?2.51:1.87),y=c?.5+.5*Math.sin(r+1.16*p):1-Math.exp(-p*.37),w=d*v*y,_=d*v*S*(c?.62:.095);return b.x+=a*w+l*_,b.z+=a*_-l*w,b.y+=u*v*Math.sin(x),m&&(m.bank=v*(c?.044:.134)*S,m.pitch=v*(c?.025:.045)*Math.cos(x)),b}}var wp=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function tc(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var gn=n=>Math.min(1,Math.max(0,n));var Av=.9610000000000001;function Tp(n,t,e){return(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar")&&!t&&!e&&n.hits>0&&!n.underwater&&!n.ram&&!n.blast&&!n.large&&!n.pendingImpact&&n.cue!=="shatter"&&n.cue!=="equipment"}function Ap(n,t,e,i,s,r,o,a){return function(c,h,f){let{i:u,b:d,shot:g}=c,b=g.kind==="lobbed",m=b||g.kind==="radar",p=a(g),v=p?1.55:m?2.55:2.06;if(h<0||h>=v)return;let S=f*(p?.41:m?.79:.635),x=h/(p?.68:m?1.07:1),y=1-Math.exp(-16*x),w=1-Math.exp(-9*x),_=gn((v-h)/(v*.78))**1.78,M=gn(1-x/.14),E=gn(1-x/(b?.42:m?.63:.52)),A=gn(1-h/(p?.59:1.08)),P=(.28+2*y+1.19*w+1.56*x)*(b?1.19:1),L=u*2.41+(b?.9:m?.42:0),I=(u%2?-1:1)*(.9*x+.51*x*x);if(x<.26&&n(1,d,null,S*(7.45+y*6.17),16757329,2.3*M*M+.91*gn(1-x/.26)),E>0&&(t.set(d.x,d.y+.39*S*P,d.z),n(2,t,null,S*(2.86+4.21*y),16735514,.93*E**1.94,1.3+u+.63*x)),x<.45&&(n(3,d,i,S*(.45+8.28*y+6.2*x),16762742,.54*gn(1-x/.45)**1.92,L),n(3,d,s,S*(.3+6.84*y+5.2*x),16771794,.5*gn(1-x/.345)**1.72,L+.31)),!o())return;let T=gn((x-.032)*6.2),R=gn((x-.155)*2.75),O=.46*A**1.57,D=(.12+.57*R)*_,H=Math.ceil((p?8:14)*Math.min(1,r.density+.3));for(let V=0;T>0&&V<H&&o();V++){let X=V%3===0,Y=X?O:D;if(!Y)continue;let B=L+V*2.399963,q=.5+.5*Math.sin(V*17.07+u*.49),st=X?(2.73+q*3.52)*w+1.89*x:(1.05+2.1*q)*y+1.11*x,ht=X?.63*w+.68*x:P*(.45+.73*q)+.62*x,pt=B+(X?.09:-.23)*x;t.set(d.x+S*(I*(X?.2:1)+Math.cos(pt)*st),d.y+S*ht,d.z+S*(Math.sin(pt)*st+.35*x));let Mt=S*(X?.51+1.97*y+.68*x:.6+3.37*y+1.75*x)*(.83+.41*q);n(4,t,null,Mt,V%3===1?3357006:V%3===2?4739688:8025217,Y*T,L+V*4.2+x*.68)}if(x>.27){let V=gn((x-.27)*2.6)*_;for(let X=0;X<(p?2:4)&&o();X++){let Y=L+X*2.399963+.48*x,B=(1.45+1.61*x)*w;t.set(d.x+S*(I+Math.cos(Y)*B),d.y+S*P*(.89+.12*X),d.z+S*Math.sin(Y)*B),n(4,t,null,S*(2.54+1.61*x),X===3?10593724:3159371,V*(X===3?.39:.59),X*1.7+L+.45*x)}}if(!o())return;if(E>0){t.set(d.x+S*I,d.y+S*.49*P,d.z),n(2,t,null,S*(6+8.28*y),16731405,.325*E**1.25,.82+L);let V=p?4:m?7:6;for(let X=0;X<V&&o();X++){let Y=x-.017*X;if(Y<=0)break;let B=L+X*2.399963,q=X%3===1,st=.5+.5*Math.cos(4.65*X+u),ht=1-Math.exp(-18*Y),pt=B+(.19*w+.38*x)*(X%2?-1:1),Mt=(X===0?.31:2.21+st*1.45)*ht+1.29*x,Ot=(q?.94+st*.31:X%3===2?.12:.39)*P+.35*ht,Lt=(b?.42:m?.63:.52)*(q?1.07:.75+.29*st),Rt=gn(1-Y/Lt),yt=gn(Y/.044)*gn(E*6),dt=(.69+2.93*ht+.47*Y)*(.76+.51*st)*(1-.39*(1-Rt));t.set(d.x+S*(Math.cos(pt)*Mt+I),d.y+S*Ot,d.z+S*(Math.sin(pt)*Mt+.28*x)),n(2,t,null,S*dt,X%2?16751125:16734481,(X%3===2?1.21:1.51)*yt*Rt**1.46,L+1.75*X+.82*Y)}}if(x<=0||x>=Av||!o())return;let U=x<.74?Math.ceil((p?21:m?65:54)*r.density):0;for(let V=0;V<U&&o();V++){let X=Math.floor(V/3),Y=V%3,B=u*73+V,q=.5+.5*Math.sin(34.11*B+1.72),st=.5+.5*Math.sin(5.863*B+.3),ht=Y===2,pt=Y===0,Mt=pt?.006*(X%6):ht?.058+st*.096:.013+st*.042,Ot=x-Mt,Lt=pt?.247+.153*st:ht?.359+.227*q:.318+.151*q;if(Ot<=0||Ot>=Lt)continue;let Rt=Ot/Lt,yt=L+X*2.399963+.24*Math.sin(X*3.241)+(pt?0:.55*(st-.5)),dt=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(X*4.198+.46)+(pt?0:.54*(q-.5)))),Et=Math.sqrt(1-dt*dt),At=Math.cos(yt)*Et,Pt=Math.sin(yt)*Et,Ct=(pt?9.44+q*6.09:ht?7.46+q*7.11:8.01+q*5.18)*(p?.9:1)*(.69*(1-Math.exp(-Ot*16.8))+.31*Rt),Ht=Ct*(1-(pt?.79:ht?.29:.49)*(1-.74*Rt)*(1-Rt**1.38)),Wt=(pt?.46+.37*st:ht?.19+.18*st:.23+.19*st)*(1-.63*Rt),re=(pt?1.44:ht?.92:1.22)*gn(Ot/.022)*(1-Rt**2)*(1-.39*Rt),k=Y===1?16746019:X%4===0?16738119:X%4===2?16767847:16756276,gt=S*.4*w;t.set(d.x+At*Ht*S,d.y+dt*Ht*S+gt,d.z+Pt*Ht*S),e.set(d.x+At*Ct*S,d.y+dt*Ct*S+gt,d.z+Pt*Ct*S),n(5,t,e,S*Wt,k,re)}if(x<=.071)return;let G=p?8:m?23:19;for(let V=0;V<G&&o();V++){let X=x-(.071+V%6*.038);if(X<=0)continue;let Y=.5+.5*Math.sin(V*17.24+u*35.1+1.9),B=.38+Y*.32;if(X>=B)continue;let q=.5+.5*Math.cos(V*71.36+u*25.33),st=(1.89+4.57*q)*(1-Math.exp(-X*9))+(2.89+4.22*q)*X,ht=L+V*2.39996+.28,pt=(.73+4.52*Y)*(1-Math.exp(-X*8))+(1.47+3.93*Y)*X-2.91*X*X;t.set(d.x+S*Math.cos(ht)*st,d.y+S*pt,d.z+S*Math.sin(ht)*st),n(10,t,null,S*(.23+.185*q),V%3?16761942:16749129,gn(X/.058)*(1-(X/B)**2)*(1.26+.25*Y))}}}var nc=[.28,.57,.8],ic=[.23],ec=[0,...nc,1],ou=[0,.063,-.038,.024,0],Ep=n=>n<.12?n*n/.24:n-.06;function Ev(n){let t=0;for(;t<3&&n>ec[t+1];)t++;let e=(n-ec[t])/(ec[t+1]-ec[t]),i=e<.5?Ep(e)/.88:1-Ep(1-e)/.88;return ou[t]+(ou[t+1]-ou[t])*i}function Cv(n,t,e,i,s){let r=ic[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,h=t.z-n.z,f=Math.hypot(s,h),u=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,g=n.z+h*l;if(e.airLaunch||e.underwater){let b=(e.releaseSide||1)*f*.205*c;return{x:u+(s?(n.y-t.y)/s:1)*b,y:d+(s?(t.x-n.x)/s:0)*b,z:g}}return{x:u,y:d,z:g+(.265*f+Math.max(0,h)*.85)*c}}function Cp(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,h;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=Ev(i),l=.025*a;break;case"computer":if(h=Cv(n,t,e,i,o),!e.underwater)return h;break}let f=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let u=Math.min(n.z,t.z,0)-Math.min(6,o*.035);f=u+(n.z-u)*Math.max(0,1-4*i)**2+(t.z-u)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(f=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(f+=Math.min(3,o*.012)*a)}return{x:h?.x??n.x+s*i-r*c,y:h?.y??n.y+r*i+s*c,z:f}}var Rv=n=>Math.max(0,Math.min(1,n)),Mi=650*.7/1242;function Xi(n,t){if(t?.kind==="ray")return n<Mi?0:1;let e=Rv((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function au(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,h=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(f,u=new z){if(f<=0)return u.copy(n);if(f>=1)return u.copy(t);if(o){let g=e.reentry?f*(2-f):f*f;return u.lerpVectors(n,t,g).setY(n.y+(t.y-n.y)*(e.reentry?f*f:f*(2-f)))}let d=Cp(i,s,r,f);if(u.set(d.x,d.z,d.y),!e.underwater){let g=(e.deflection||0)*4*f*(1-f);return e.kind==="lobbed"&&(u.y+=a*.059*g,u.z+=(t.x-n.x)*g*.023),e.kind==="radar"&&(u.z+=(t.x-n.x)*g*.042,u.x-=(t.z-n.z)*g*.042,u.y+=a*.018*g),u}if(f<l)u.y=n.y*(1-(f/l)**2);else if(f>c)u.y=t.y*((f-c)/(1-c))**2;else{let g=(f-l)/(c-l);u.y=h+(Math.min(0,n.y)-h)*Math.max(0,1-4*g)**2+(Math.min(0,t.y)-h)*Math.max(0,4*g-3)**2,r.id==="lobbed"&&(u.y=Math.min(0,u.y+Math.min(3,a*.012)*4*g*(1-g))),r.id==="inertial"&&(u.y=Math.min(0,n.y)*(1-g*g)+Math.min(0,t.y)*g*g-Math.min(3,.021*a)*4*g*(1-g))}return u}}}var Pv=[0,.006,.012,.021];function Rp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let h=c-(o.kind==="ray"?Mi:.04);if(h<0||h>=.11||o.reentry||a.y<0||!s(a,0))continue;let f=Pv[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,f*(1-h/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function lu(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}var Iv=`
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
 }`,Lv=`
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
       // Outside both bands the pressure front contributes zero. Skip
       // procedural noise for the empty interior of every expanding ring.
       if(r<=.56||r>=1.006)discard;
       float rim=1.-smoothstep(.014,.049+aa,lip);
       float haze=smoothstep(.56,.83,r)*(1.-smoothstep(.84,.97,r));
       amp=(.79*rim+.32*haze)*(.78+.22*noise(p*5.+v.w));
       c=mix(c,vec3(1.),rim*.38);
     }else{
       amp=(.55*exp(-wave*30.)+.45*(1.-smoothstep(.003,.024,wave)))*(.66+.34*noise(p*8.+v.w));
     }
   }else{
     // Even the lowest noise value leaves the smoke outside its envelope.
     if(mode==4.&&r>=1.13)discard;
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
 }`,O3=Math.PI*2,Pe=n=>Math.min(1,Math.max(0,n));var Dv={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205},sc=n=>n.hotRay===!0&&n.kind==="ray"&&!n.skipFlash&&!n.underwater,rc=n=>n.railgun===!0&&n.kind==="direct"&&!n.skipFlash&&!n.underwater,oc=n=>n.burst3===!0&&!n.skipFlash&&!n.large&&!n.ram&&!n.reentry&&(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar"||n.kind==="computer"),Mo=.044,Nv=.615/(.615-2*Mo);function Pp(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=Math.min(t.trails,s+Math.min(24,e*2)),o=new ss;o.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);function a(k,gt){let nt=new Xn(new Float32Array(r*gt),gt);return nt.setUsage(Fn),o.setAttribute(k,nt),nt}let l=a("origin",3),c=a("delta",3),h=a("hue",3),f=a("style",4),u=new Wn(Yh(),yo*2,yo*2);u.magFilter=He,u.minFilter=mn,u.generateMipmaps=!0,u.needsUpdate=!0;let d=new qe({vertexShader:Iv,fragmentShader:Lv,uniforms:{waterSheet:{value:u},mirrorPass:{value:!1}},transparent:!0,side:Ne,depthTest:!0,depthWrite:!1,blending:Fa,blendSrc:Oa,blendDst:Yr});d.addEventListener("dispose",()=>u.dispose()),d.forceSinglePass=!0;let g=new Fe(o,d);g.onBeforeRender=(k,gt,nt)=>{d.uniforms.mirrorPass.value=!!nt.userData.reflection,d.uniformsNeedUpdate=!0},g.frustumCulled=!1,g.renderOrder=12,g.visible=!1,g.name="replay-attack-batch",n.add(g);let b=new zt,m=new z(0,1,0),p=new z,v=new z,S=new z,x=new z,y=new z,w=new z(.23,.91,.34).normalize(),_=new Set,M=new Set,E=new Set,A=new Map,P=new Map,L=0,I=s,T=1,R=Wd(D,S,x,m,t,()=>L<I),O=Ap(D,S,x,m,w,t,()=>L<I,oc);function D(k,gt,nt,_t,et,wt,xt=0){if(wt*=i*T,L>=I||wt<.004||_t<=0)return;l.setXYZ(L,gt.x,gt.y,gt.z),k===0||k===11||k>=5&&k<=8?c.setXYZ(L,nt.x-gt.x,nt.y-gt.y,nt.z-gt.z):(k===3||k===12)&&c.setXYZ(L,nt.x,nt.y,nt.z);let at=P.get(et);at||(typeof et=="number"&&P.size<96?(at=new zt(et),P.set(et,at)):at=b.set(et)),h.setXYZ(L,at.r,at.g,at.b),f.setXYZW(L,_t,k,wt,xt),L++}let H=new z,U=new z;function G(){p.normalize(),v.crossVectors(p,m),v.lengthSq()<.001?v.set(1,0,0):v.normalize(),H.crossVectors(v,p).normalize()}let V=k=>k.kind==="inertial"&&k.large&&!k.underwater&&!k.reentry&&!k.ram&&!k.skipFlash,X=new Set;function Y(k,gt,nt){let _t=(gt-.04)/.54;if(_t<0||_t>=1)return;let{a:et,i:wt}=k,xt=1-Math.exp(-7*_t),at=(1-_t)**1.55,F=Math.min(32,Math.ceil(25*t.density),I-L);if(!(F<1)){D(1,et,null,nt*(5+xt*3),16756824,1.35*at*at);for(let C=0;C<F&&L<I;C++){let $=C*2.39996+wt*1.73,ut=.5+.5*Math.sin(7.7*C+wt),Z=nt*xt*(1.65+6.9*ut);S.set(et.x+Z*Math.cos($),et.y+nt*(.15+_t*(.84+2.1*(1-ut))+.52*xt*Math.sin(2*$+_t*5)),et.z+Z*Math.sin($)),D(4,S,null,nt*(.82+xt*(1.9+1.55*(1-ut))+_t),C%3?15987175:12832475,.85*at,$+_t*.64)}_t<.43&&(D(3,et,m,nt*(.64+xt*9.5),16775130,.55*(1-_t/.43),wt),x.copy(et),x.y+=nt*(2+xt*2),D(5,et,x,nt*1.25,16759366,1.18*at))}}function B(k,gt,nt,_t){let{curve:et,i:wt,shot:xt}=k,at=(xt.pendingImpact?1-Pe((gt-.86)/.14):1-Pe((gt-.68)/.32))*(.92+.08*Math.sin(gt*103+wt));if(D(1,y,null,nt*(1.25+at*1.65),16757852,_t?.34:1.27),_t||at<.01||L>=I)return;let F=Math.min(gt,.15)*at;if(et.getPoint(gt-F*.8,U),p.subVectors(U,y),p.lengthSq()<1e-9)return;G(),D(5,y,U,nt*1.52,16734231,1.36*at),et.getPoint(gt-F*.44,S),D(0,y,S,nt*1.03,16772508,1.65*at);let C=Math.min(I-L,Math.ceil(t.density*12));for(let $=0;$<C;$++){let ut=($+.5)/C,Z=(gt-F*ut)*97+wt;et.getPoint(gt-F*ut,x),x.addScaledVector(v,nt*.28*ut*Math.sin(Z)).addScaledVector(H,nt*ut*.22*Math.cos(Z*1.65)),D(2,x,null,nt*(.93-.59*ut)*(.91+.16*Math.cos(Z)),ut<.29?16760631:16731665,at*(1-ut)*.94,Z*.1+.14)}}let q=new WeakMap,st=Math.min(t.trails*2,24576);function ht(k,gt,nt,_t,et=0){let{curve:wt,shot:xt,i:at}=k,C=(xt.kind==="radar"?.4:.46)*(_t?.55:1),$=I-L;if($<2||gt<=0||et>=1)return;let ut=Math.ceil((_t?11:30)*t.density),Z=Math.min($,ut),K=C/Z,lt=Math.floor(gt/K),j;if(Z===ut&&Z>=5){let vt=q.get(k);if(!vt&&!et){let W=1+Math.floor(1/K);W<=st&&(st-=W,vt={curve:wt,step:K,i:at,data:new Float64Array(W*8)},q.set(k,vt))}vt&&vt.curve===wt&&vt.step===K&&vt.i===at&&(j=vt.data)}let rt=Math.max(0,lt-Z+1);for(let vt=lt;vt>=rt&&L<I;vt--){let W=vt*K,it=(gt-W)/C+et;if(it>=1)break;let tt=W*98+at*1.73,mt=vt*8,Tt,bt,Vt,Qt;j&&j[mt+7]?(S.set(j[mt],j[mt+1],j[mt+2]),Tt=j[mt+3],bt=j[mt+4],Vt=j[mt+5],Qt=j[mt+6]):(wt.getPoint(W,S),Tt=Math.cos(tt*1.7),bt=.6+.23*Math.sin(tt*1.29),Vt=Math.sin(tt),Qt=1+.15*Math.cos(tt),j&&(j[mt]=S.x,j[mt+1]=S.y,j[mt+2]=S.z,j[mt+3]=Tt,j[mt+4]=bt,j[mt+5]=Vt,j[mt+6]=Qt,j[mt+7]=1));let St=it*nt*(_t?.54:1);S.x+=St*.22*Tt,S.y+=St*bt,S.z+=St*.29*Vt;let Ut=(_t?.5:.84)+it*(_t?.69:1.24);D(4,S,null,nt*Ut*Qt,vt%4?15857663:14280432,(_t?.46:.69)*(1-it)**1.42*Pe((gt-W)/K),tt*.32+it*.39)}}function pt(k,gt,nt,_t,et){let{curve:wt,shot:xt}=k;if(!et){let at=Math.min(gt,(xt.kind==="lobbed"?.178:.122)*(_t?.48:1)),F=Math.min(I-L,_t?3:Math.ceil(6*t.density));S.copy(y);for(let C=1;C<=F&&L<I;C++){let $=C/F;wt.getPoint(gt-at*$,x),D(0,S,x,nt*(_t?.25:.44)*(1-.63*$),16055039,1.12*(1-.91*$)),S.copy(x)}return}wt.getPoint(Math.max(0,gt-(_t?.024:.043)),S),D(0,y,S,nt*(_t?.39:.75),16774367,1.31),_t||D(5,y,S,nt*.75,16753226,.88),ht(k,gt,nt,_t)}function Mt(k,gt,nt,_t){if(L>=I||gt<=.048||gt>=.948+(_t?.63:.42))return;let{a:et,b:wt,i:xt,shot:at}=k;if(p.subVectors(wt,et),p.lengthSq()<1e-9||at.skipFlash||at.ram||at.underwater)return;p.normalize();let F=_t?at.hotRay?16767386:14272255:10087167,C=_t?at.hotRay?16774351:15986175:14285311,$=!!at.timing?.mass&&!at.featured,ut=_t?.63:.42;for(let Z=6;Z>=0&&L<I;Z--){let K=.048+Z*.15,lt=(gt-K)/ut;if(lt<0)continue;if(lt>=1)break;let j=Pe((lt-.105)/.895),rt=(1-j*j*(3-2*j))*Pe(lt/.055)*($?.69:1),vt=nt*((_t?1.67:1.15)+(_t?5.14:4.46)*Math.sqrt(lt)),W=-2-(xt+Z)%79;S.lerpVectors(et,wt,K+.032*lt),D(3,S,p,vt,F,1.07*rt,W),!$&&t.density>.7&&lt<.78&&L<I&&(x.copy(S).addScaledVector(p,-nt*(.42+.68*lt)),D(3,x,p,vt*.82,C,.48*rt*Pe((.78-lt)/.24),W-.6))}}function Ot(k,gt,nt){let _t=Pe((gt-.04)/.22);if(_t>=1)return;let et=1-Pe((gt-.085)/.175),wt=1-Math.exp(-12*_t);y.copy(k.a),D(1,y,null,nt*5.8,3181311,et*et*1.54),U.copy(y).addScaledVector(p,nt*(1.2+wt*7.4)),D(5,y,U,nt*.98,8973311,1.54*et*et),S.copy(y).addScaledVector(p,nt*(.55+_t*6)),D(3,S,p,nt*(.48+wt*1.2+_t*.88),6545151,et*.97,k.i);let xt=Math.min(8,Math.floor((I-L)/2));if(!(xt<3))for(let at of[-1,1]){S.copy(y);for(let F=1;F<=xt;F++){let C=F/xt,$=k.i*7+at*F*4.3+_t*19,ut=nt*wt*Math.sin(Math.PI*C);x.copy(y).lerp(U,C),x.addScaledVector(H,at*ut*(1.12+.69*Math.cos($))),x.addScaledVector(v,ut*(1.1*Math.sin($*1.7)+at*.64)),D(8,S,x,nt*.39,3317247,et*1.12),S.copy(x)}}}function Lt(k,gt,nt,_t,et){let wt=gt-.065;if(wt<0||wt>=3*Mo||k.shot.underwater&&k.a.y>0)return;let xt=wt%Mo/Mo,at=1-Pe(xt*1.26)**2;!at||k.curve.getPoint(.025,p).sub(k.a).lengthSq()<1e-9||(p.normalize(),y.copy(k.a),et||(y.y+=nt*.28),S.copy(y).addScaledVector(p,nt*(1.3+xt*1.28)),D(1,y,null,nt*(et?1.4:2.3),_t,(et?.47:1.27)*at),D(et?6:5,y,S,nt*.54,et?9031642:_t,at))}function Rt(k,gt,nt,_t,et){let{a:wt,curve:xt,i:at,shot:F}=k;if(F.reentry||F.kind==="ray"||F.underwater&&wt.y>0||xt.getPoint(.04,p).sub(wt).lengthSq()<1e-9)return;G();let C=Pe((gt-.04)/.27),$=1-C;if(et){D(3,wt,p,nt*(.3+C*3.4),6735572,$*.35,at);for(let j=0;j<12&&L<I;j++){let rt=j*2.4+at;S.copy(wt).addScaledVector(p,nt*C*(j*.32+.35)).addScaledVector(v,nt*.56*Math.sin(rt)),S.y+=nt*(.45*Math.cos(rt)+C*C),D(1,S,null,nt*(.26+j*.044),9031642,.27*$)}return}if(rc(F)){Ot(k,gt,nt);return}let ut=F.kind==="lobbed"||F.kind==="direct",Z=(1-Pe((gt-.072)/(ut?.13:.18)))**2;if(!Z)return;let K=nt*(F.kind==="direct"?.84:ut?1:.61);y.copy(wt),y.y+=nt*.54;let lt=1-Math.exp(-.45-16*C);if(D(1,y,null,K*(ut?9.2:6),_t,Z*(ut?2.32:1.35)),S.copy(y).addScaledVector(p,K*(ut?9.6:5)*lt),D(5,y,S,1.65*K,_t,1.65*Z),ut){U.copy(y).addScaledVector(p,K*(.8+C*9)),D(3,U,p,K*(.28+lt*2.7+C*4.2),16766614,.76*Z,at);for(let j of[-1,1])x.copy(y).addScaledVector(v,j*K*(2+lt*4)).addScaledVector(p,K*.68),D(5,y,x,K*1.24,16747310,Z*1.24);for(let j=0;j<14&&L<I;j++){let rt=j*2.4+at;S.copy(y).addScaledVector(p,K*lt*(3+6*(.5+.5*Math.sin(j*49)))),S.addScaledVector(v,K*lt*Math.cos(rt)*3).addScaledVector(H,K*lt*Math.sin(rt)*2.6),x.copy(y).lerp(S,.18+.63*C),D(5,x,S,K*(j%4?.19:.52),j%3?_t:16767878,Z)}}for(let j=0;j<6&&L<I;j++)S.copy(y).addScaledVector(p,K*lt*(1.7+j*.84)),S.addScaledVector(v,(j%2?-1:1)*K*(.28+.19*j)),S.y+=K*.58*Math.sin(j*7.5),D(2,S,null,K*(2.1-j*.17),_t,Z*.91,at+j*.72+C)}function yt(k,gt,nt,_t){let et=(gt-.04)/.6;if(et>=1||_t||k.shot.kind==="ray"||k.shot.reentry||k.shot.underwater||rc(k.shot))return;let wt=.57*Pe(et*6.8)*(1-et**2),xt=Math.ceil(7*t.density);k.curve.getPoint(.04,p).sub(k.a),G();for(let at=0;at<xt&&L<I;at++){let F=k.i+at*2.39996,C=Math.sqrt(et)*(1+at/xt)*nt*2;S.copy(k.a).addScaledVector(p,C*(.35+.8*Math.sin(F*4))),S.addScaledVector(v,C*Math.cos(F)),S.x+=C*.38,S.y+=et*nt*(1.2+3.6*at/xt),D(4,S,null,nt*(1.15+Math.sqrt(et)*2.9),at%2?9474455:6448756,wt,F+et*.9)}}function dt(k,gt,nt){let _t=jd(k.shot,k.b.y),et=Math.min(I-L,Math.ceil(16*t.density));Kd(_t,gt,k.i,et,(wt,xt,at,F,C,$,ut)=>{S.set(k.b.x+wt*nt,k.b.y+xt*nt,k.b.z+at*nt),D(_t==="bubbles"?1:4,S,null,F*nt*1.24,C,_t==="bubbles"?$*.48:$,ut)})}let Et=k=>(k=Pe(k),k*k*(3-2*k));function At(k,gt,nt,_t,et){let{a:wt,b:xt,shot:at}=k,F=sc(at),C=!!at.timing?.mass&&!at.featured,$=.085,ut=gt-Mi;if(ut<0){if(et||at.skipFlash||at.underwater||gt<=$)return;let it=Pe((gt-$)/(Mi-$));if(p.subVectors(xt,wt),p.lengthSq()<1e-9)return;G();let tt=Et(it/.47),mt=Et((it-.66)/.34),Tt=nt*(.5+5.5*tt)*(1-.86*mt),bt=Et(it/.65)*(.94-.39*mt),Vt=F?16760680:13091071;if(D(1,wt,null,nt*(.85+4.8*tt-3.45*mt),_t,bt),C)return;D(3,wt,p,Tt,Vt,bt*.95,k.i),D(1,wt,null,nt*(.75+1.52*tt-.91*mt),Vt,bt*1.12),it>.28&&D(3,wt,m,Tt*.81,_t,bt*.55,k.i+.31);let Qt=Math.ceil(13*t.density);for(let St=0;St<Qt&&L<I;St++){let Ut=St*2.39996+k.i+.46*it,te=Pe((it-.24*(St%5)/4)/.75);if(te<=0||te>=1)continue;let Bt=nt*(1-Et(te))*(5.8+1.6*Math.cos(St*3.7));S.copy(wt).addScaledVector(v,Bt*Math.cos(Ut)).addScaledVector(H,Bt*Math.sin(Ut)),S.addScaledVector(p,Bt*.44*Math.sin(Ut*5.2)),x.copy(S).lerp(wt,.12+.52*te),D(5,S,x,nt*(.21+.27*te),St%4?_t:Vt,.91*Math.sin(te*Math.PI),St+.3)}return}let Z=Pe(ut/(.7-Mi)),K=1-Et(Z/.18),lt=Et((Z-.58)/.42),j=.79+.21*K+.085*lt+.026*Math.sin(Z*5*Math.PI)*Math.sin(Z*Math.PI);if(F?D(7,wt,xt,nt*(et?1.6:3.12+.91*K+.24*lt),16721417,(et?.29:1.36)*j):D(0,wt,xt,nt*(et?.78:1.24+.62*K+.16*lt),_t,(et?.26:1.66)*j),et||at.skipFlash||at.underwater||L>=I)return;let rt=F?16760930:13878783,vt=Et(Z/.14),W=at.hits>0||at.blast?lt:0;if(D(1,wt,null,nt*(F?5.7+3.2*K:3.5+2.9*K),_t,.88+.8*K),D(1,xt,null,nt*(3.2+1.2*vt+2.1*W),_t,.7+.38*vt+.46*W),F||D(0,wt,xt,nt*(3.25+1.64*K),_t,.32+.14*K),!(C||L>=I)&&(D(1,wt,null,nt*(F?3.05:2.1),rt,.97+.4*K),D(1,xt,null,nt*(1.62+1.15*W),rt,.84+.5*W),Mt(k,Z*1.74,nt,!0),!(L>=I||p.subVectors(xt,wt).lengthSq()<1e-9))){if(G(),K>0)for(let it=0;it<8&&L<I;it++){let tt=it*2.4+k.i,mt=nt*(.6+3.2*(1-K));S.copy(wt).addScaledVector(p,nt*(1.7+4.2*(1-K))),S.addScaledVector(v,mt*Math.cos(tt)).addScaledVector(H,mt*Math.sin(tt)),x.copy(wt).lerp(S,.28+.55*(1-K)),D(5,x,S,nt*.23,it%2?_t:rt,K*.9,it)}if(!(!at.hits&&!at.blast))for(let it=0;it<6&&L<I;it++){let tt=Z*2.15+it/6,mt=tt-Math.floor(tt),Tt=it*2.4+k.i+Math.floor(tt)*1.7,bt=nt*(.38+mt*(1.35+1.15*W));S.copy(xt).addScaledVector(p,-nt*mt*1.55),S.addScaledVector(v,bt*Math.cos(Tt)).addScaledVector(H,bt*Math.sin(Tt)),x.copy(xt).lerp(S,.33+.45*mt),D(5,x,S,nt*.24,rt,.86*vt*Math.sin(mt*Math.PI),Tt)}}}let Pt=[];function Dt(k,gt,nt,_t){let{a:et,b:wt,shot:xt}=k,at=sc(xt),F=Pe(gt/.328),C=Et(gt/.108),$=(1-.57*C)*(1-F);T=_t,at?D(7,et,wt,nt*(3.36-2.22*C-.8*F),16721417,1.19*$):D(0,et,wt,nt*(1.4-.77*C-.39*F),11241727,1.4525*$),(!xt.timing?.mass||xt.featured)&&L<I&&gt<.145&&D(1,et,null,nt*(at?5.7:3.5)*(1-.78*C),at?16732693:11241727,.86*(1-Et(gt/.145)))}function Ct(k,gt,nt,_t){let{curve:et,i:wt,shot:xt}=k,at=et.entry||0,F=_t?3:Math.ceil(t.density*19),C=Math.min(gt-at,.34);if(C<.001)return;D(1,y,null,nt*1.42,8440791,_t?.19:.46);for(let ut of[-1,1]){S.copy(y);for(let Z=1;Z<=F&&L<I;Z++){let K=Z/F,lt=gt-C*K;et.getPoint(lt,x),p.subVectors(y,x),p.y=0,G();let j=wt+ut*3+lt*126;x.addScaledVector(v,ut*nt*(.1+K*.77+.09*Math.cos(j))),x.y+=nt*K*(.3+.18*Math.cos(j*2)),D(6,S,x,nt*(.18+.39*K),8635852,(_t?.18:.54)*(1-K*.94),j),S.copy(x),!_t&&Z%2&&(x.addScaledVector(v,nt*.43*Math.sin(j)),x.y+=nt*K*(.55+.4*Math.sin(j)),D(1,x,null,nt*(.26+.17*Math.cos(j)),9557471,.41*(1-K)))}}let $=gt-at;if(!_t&&at>0&&$<.26){et.getPoint(at,U);let ut=$/.26;D(3,U,m,nt*(.42+ut**.6*4.8),9687521,.66*(1-ut),wt);let Z=T;T*=.56,R(U,ut*.87,nt*.68,wt,!1,.31),T=Z}if(!_t&&(xt.kind==="radar"||xt.kind==="computer"))for(let ut of xt.kind==="radar"?nc:ic){let Z=(gt-ut)/.16;ut<=at||Z<0||Z>=1||(et.getPoint(ut,S),D(3,S,m,nt*(.48+Z*1.42),9689821,.32*(1-Z),wt))}!_t&&xt.kind==="radar"&&D(3,y,m,nt*(.5+2*(gt*4%1)),8837861,.25*(1-gt*4%1),wt)}function Nt(k,gt,nt,_t,et){let{shot:wt,curve:xt}=k,at=wt.kind==="radar"||wt.kind==="computer",F=I;for(let C=0;C<3&&L<F;C++){let $=.085+(gt-.085-C*Mo)*Nv;if($<=.085)break;if($>=.7)continue;let ut=Xi($,wt),Z=wt.underwater&&ut>=(xt.entry||0)&&ut<=(xt.exit??1),K=wt.underwater,lt=K?9887467:_t;if(xt.getPoint(ut,y),I=F,D(1,y,null,nt*(K?.72:1.05),lt,et?.29:K?.68:1.33),I=F-(2-C),!et&&L<I)if(K)xt.getPoint(ut-Math.min(ut,Z?.054:at?.035:.029),S),D(6,y,S,nt*(Z?.22:.32),lt,.61);else{let j=I;I=Math.min(j,L+Math.ceil((j-L)/(3-C))),pt(k,ut,nt,!0,at),I=j}}I=F}function Ht(k,gt,nt,_t,et){if(gt<=0)return;let{shot:wt,curve:xt,i:at}=k;if(xt.getPoint(gt,y),wt.underwater&&gt>=(xt.entry||0)&&gt<=(xt.exit??1)){Ct(k,gt,nt,et);return}if(wt.underwater){xt.getPoint(Math.max(0,gt-.029),S),D(6,S,y,nt*.24,13361384,.78),D(1,y,null,nt*.96,12376558,et?.26:.65);return}if(wt.ram||wt.skipFlash){D(1,y,null,nt*1.5,15002609,et?.27:.88);return}if(V(wt)){B(k,gt,nt,et);return}if(wt.large&&wt.reentry){xt.getPoint(Math.max(0,gt-.008),p).sub(y).normalize();let Z=Pe((gt-.25)*1.5);if(S.copy(y).addScaledVector(p,-nt*.96),D(1,S,null,nt*(1+3.4*Z),16730140,Z*(et?.28:1.31)),et)return;G();for(let K of[-1,1])x.copy(S).addScaledVector(p,nt*3.42).addScaledVector(v,K*nt*.67),D(5,S,x,nt*.42,16739121,Z);return}if(wt.kind==="inertial"){D(1,y,null,nt*2.82,16726093,et?.42:1.52),et||D(1,y,null,nt*1.1,16766412,1);return}let C=wt.kind==="radar",$=wt.kind==="computer",ut=C||$;if(D(1,y,null,nt*(ut?2.24:2.7),_t,et?.27:1.48),!(et||L>=I)){if(rc(wt)){xt.getPoint(Math.max(0,gt-.057),S),D(5,y,S,nt*.68,11135999,1.38),Mt(k,gt,nt,!1);return}if(pt(k,gt,nt,!1,ut),!(!ut||L>=I)){if(C&&!wt.pendingImpact&&gt>.36){let Z=(gt-.36)/.64;D(3,k.b,m,nt*(1.26+6*(1-Z)**2),16741719,.68*Math.sin(Math.PI*Z),at)}for(let Z of C?nc:ic){let K=(gt-Z)/.16;if(!(K<-1e-8||K>1)){xt.getPoint(Z,U),xt.getPoint(Z+.03,p).sub(U),G();for(let lt of[-1,1])S.copy(U).addScaledVector(v,lt*nt*(.55+Math.abs(K))),x.copy(S).addScaledVector(v,lt*nt*1.6),D(0,S,x,nt*.42,_t,1.1*(1-Math.abs(K)))}}}}}function Wt(k,gt,nt,_t,et,wt,xt){let{b:at,i:F,shot:C}=k,$=1-gt,ut=sc(C)&&!_t,Z=!ut&&Xd(C.kind,_t),K=et&&!C.blast&&(C.cue==="shatter"||C.cue==="equipment"),lt=_t?7199487:et?Z?5758207:16746011:13809311,j=!C.timing||C.timing.mass&&(C.large||!xt)?1-Pe((gt-.09)/.31):e>6?1-Pe((gt-.021)/.069):1-Pe((gt-.034)/.117);if(wt){D(1,at,null,nt*(et?2:1.3),lt,.33*$);return}if(_t){et&&D(1,at,null,nt*(3+gt*4),9562879,j*1.44),D(3,at,m,nt*(.41+Math.sqrt(gt)*5.9),7782608,$*$*.75,F);return}if(K){k.curve.getPoint(.96,p).sub(at),p.y=0,p.lengthSq()<1e-4&&p.set(0,0,1),p.normalize(),v.crossVectors(p,m).normalize();for(let it=0;it<15&&L<I;it++){let tt=Pe(gt/(.24+.36*(it*31%17)/17)),mt=(3+5*(it%7)/7)*(.63*Wl(gt)+.37*tt)*nt;S.copy(at).addScaledVector(p,-mt).addScaledVector(v,mt*.57*Math.cos(it*7)),S.y+=nt*(.3+(1.5+1.2*Math.sin(it*11))*Wl(gt)-.29*tt*tt),x.copy(at).lerp(S,.24+.66*tt),D(5,x,S,nt*(it%3?.22:.44),Z?8646399:it%3?16762480:14021887,(1-tt)*1.3)}return}let rt=et&&!_t&&C.kind==="inertial",vt=Wl(gt);if(rt&&C.large)for(let it=0;it<2&&L<I;it++){let tt=gt-it*.075;if(tt<0||tt>.85)continue;let mt=nt*((1-Math.exp(-4.2*tt))*22+tt*4);D(3,at,m,mt,it?16764061:16743485,(1-tt/.85)**2*(it?.61:1.08),F+it),D(3,at,m,mt*.936,16772044,(1-tt/.85)**3*.42,F+it)}if(et){let it=Pe(1-gt/.16);D(1,at,null,nt*(5+7*vt+gt*2),lt,j*(1.26+it*1.26))}if(C.blast||(D(3,at,m,nt*(et?vt*8+gt*4:.42+Math.sqrt(gt)*7.2),lt,et?.54*Pe(1-gt/.48)**2:.62*$*$,F),et&&D(3,at,w,nt*(vt*5.6+gt*5.1),Z?13565951:16766873,.48*Pe(1-gt/.36)**2,F+.38)),et){let it=Math.min(Math.ceil((rt?94:Z?83:65)*t.density),Math.floor((I-L)*.65)),tt=nt*(rt?C.large?1.59:1.34:1);qd(F,gt*1.058,Z,_t,it,(mt,Tt,bt,Vt,Qt,St,Ut,te,Bt)=>{S.set(at.x+mt*tt,at.y+Tt*tt,at.z+bt*tt),x.set(at.x+Vt*tt,at.y+Qt*tt,at.z+St*tt),D(5,S,x,nt*Ut*(rt?1.25:1),te,Bt*(rt?1.22:1))})}if(et&&!Z&&!ut&&gt<.77){let it=nt*(oc(C)?.74:rt?1.28:1);for(let tt=0;tt<8&&L<I;tt++){let mt=F*1.61+tt*2.39996,Tt=.5+.5*Math.sin(mt*4.9),bt=(gt-tt%4*.023)/(.4+.29*Tt);if(bt<=0||bt>=1)continue;let Vt=1-Math.exp(-7*bt),Qt=it*Vt,St=(1.15+2.9*Tt)*Qt;S.set(at.x+St*Math.cos(mt),at.y+Qt*(.31+bt*(3.2+4.6*Tt)),at.z+St*Math.sin(mt));let Ut=(1-bt*bt)*(1-.38*bt);D(2,S,null,it*(1.38+2.59*Vt+.92*bt)*(1.16-.48*Tt),bt>.56?14891788:tt%3?16733971:16756285,Ut*(tt%2?.67:.88),F+tt+bt*.63)}}let W=Math.ceil((et?27:14)*t.density);for(let it=0;it<W&&L<I;it++){let tt=F*1.84+it*2.39996,mt=.5+.5*Math.sin(it*93.1+F),Tt=et,bt=.32+.43*mt;if(Tt&&gt>=bt)continue;let Vt=(et?17.2:4.2)*(.41+.85*mt)*nt,Qt=(et?8.1:3.4)*nt*(.47+.55*Math.cos(it*4.14+F)),St=Math.min(gt,Tt?.022+.034*mt:.018+.094*mt),Ut=(Tt?1.12:6.3)*nt,te=(Bt,le)=>{let Ae=Vt*(rt?.93*(1-Math.exp(-4.6*le))+.49*le:Tt?le*(1-.13*le):le*(1-.31*le));Bt.set(at.x+Ae*Math.cos(tt),at.y+Qt*le-Ut*le*le,at.z+Ae*Math.sin(tt))};te(S,gt),te(x,Math.max(0,gt-St)),D(0,S,x,nt*(it%4?.37:.66),it%4?lt:Z?14024703:16772564,Tt?1.37*(1-(gt/bt)**2):$*1.63)}}function re(k,gt,nt,_t,et,wt=1/0,xt=0){L=0,Pt.length=0,X.clear(),_.clear(),M.clear(),E.clear(),A.clear();let at=0,F=0,C=!1;for(let Z of k)if(Z.shot.timing?.mass){C=!0;break}if(C)for(let Z of k){let K=Z.time??gt;Z.weight=K<.7?K<.18?6:2:K<.76?Z.shot.hits||Z.shot.blast?14:4:K<.9?3:K<1?1.5:.65,Z.shot.featured&&(Z.weight*=4),F+=Z.weight}for(let Z of k){if((Z.time??gt)<.7){at++;continue}if(Z.shot.pendingImpact)continue;let K=Z.shot.timing?Z:Z.b,lt=A.get(K);(!lt||Z.shot.hits>lt.shot.hits)&&A.set(K,Z)}let $=(s-k.length)/Math.max(1,F),ut=Math.max(1,Math.floor(s/Math.max(1,at+A.size)));for(let Z of k){if(L>=s||!i)break;let{shot:K,a:lt,b:j,time:rt=gt}=Z;if(rt<.04||rt>=1&&(!Number.isFinite(wt)||et))continue;let vt=C?Math.max(1,1+Math.floor($*Z.weight)):ut,W=Pe((rt-.7)/.3),it=rt<.7?Xi(rt,K):1,tt=rt<.7?K.underwater&&lt.y<=0:j.y<0||K.underwater&&j.y===0,mt=Z.overlap??1,Tt=rt>=.7&&tt?.41:1;T=Tt*mt;let bt=rc(K),Vt=rt<.7&&oc(K),Qt=tt?3464447:sc(K)?16732693:bt?5885951:K.large?16736807:Dv[K.kind]??16749101,St=K.timing?.mass&&!K.large&&!K.featured,Ut=K.timing?.mass?nt*(St?1.24*(1-.28*xt)*(.7+.3*mt):1.49):nt*(K.timing?e<=6?1.4:1.08:(K.large?1.49:1.24)*(k.length<=6?1.3:1)),te=j,Bt=K.hits>0||!!K.blast,le=L;I=Math.min(s,le+vt);let Ae=Vt?E:bt?M:V(K)?X:_;if(!et&&rt<.64&&!K.skipFlash&&K.kind!=="ray"&&(K.timing||!Ae.has(lt))&&_t(lt,9*Ut)){Ae.add(lt);let ze=I;Vt?(I=it===0?ze:ze-3,Lt(Z,rt,Ut,Qt,tt)):V(K)?(I=it===0?ze:Math.min(ze-1,le+Math.floor(vt*.55)),Y(Z,rt,Ut)):(I=le+Math.floor(vt*.18),(!K.timing||K.timing.mass||K.slot===0&&K.kind==="lobbed")&&yt(Z,rt,Ut,tt),I=it===0?ze:Math.min(ze-1,le+Math.floor(vt*.44)),Rt(Z,rt,Ut*(K.timing&&!K.timing.mass?K.slot>0?.56:.87:1),Qt,tt)),I=ze}if(rt<.7){K.kind==="ray"?At(Z,rt,Ut,Qt,et):Vt?Nt(Z,rt,Ut,Qt,et):Ht(Z,it,Ut,Qt,et);continue}if(!et&&!K.skipFlash&&!K.pendingImpact&&!K.ram&&!K.underwater&&K.kind==="ray"&&rt<.794&&_t(te,12*Ut)){let ze=(rt-.7)*1.058/.3;ze<.328&&Pt.push(Z,ze,Ut,T*(K.timing&&e>6?K.timing.mass?1-xt*.5:.48:1))}let xn=K.timing?Z:te;if(A.get(xn)!==Z||!_t(te,(K.large?25:12)*Ut))continue;A.delete(xn),K.timing&&e>6&&(T*=K.timing.mass?1-xt*.5:.48);let Ln=K.timing?(rt-.7)*1.058/.3:W*1.058+(rt>=1?wt:0);if(!et&&!tt&&!K.skipFlash&&!K.ram&&!K.underwater&&(!K.timing?.mass||K.featured)&&Ln<.38&&vt>=48&&(K.kind==="radar"||K.kind==="computer")){let ze=I;I=Math.min(ze,L+Math.min(24,Math.floor(vt*.16))),ht(Z,1,Ut,oc(K),Ln/.38),I=ze}if(!et&&Math.abs(j.y)<.01&&(!Bt||tt)&&Z.seaContact!==!1){T=mt*(1-xt*.38),R(j,Ln,Ut*(K.timing?.mass?1:.78),Z.i,tt&&Bt,1-xt*.7);continue}if(Tp(K,tt,et))O(Z,Ln,Ut);else{if(I=Math.min(s,le+(C&&rt>=1?vt:Math.floor(vt*.24))),et||dt(Z,Ln,Ut*.8),K.timing?.mass?T=Tt*mt*(1-xt*.66*Pe((W-.065)/.32)):K.timing&&e>6&&(T=1-.66*Pe((W-.065)/.32)),rt>=1)continue;I=Math.min(s,le+vt),Wt(Z,W,Ut,tt,Bt,et,xt)}if(!et&&!tt&&!K.skipFlash&&!K.ram&&!K.underwater&&(!K.timing?.mass||K.featured)&&Ln<.18&&vt>=64&&L<I&&bt){let ze=I;I=Math.min(ze,L+Math.min(10,Math.floor(vt*.1))),Mt(Z,1+Ln/.44,Ut,!1),I=ze}}I=r;for(let Z=0;Z<Pt.length&&L<I;Z+=4)Dt(Pt[Z],Pt[Z+1],Pt[Z+2],Pt[Z+3]);if(Pt.length=0,o.instanceCount=L,g.visible=L>0,L)for(let Z of[l,c,h,f])Z.clearUpdateRanges(),Z.addUpdateRange(0,L*Z.itemSize),Z.needsUpdate=!0}return{paint:re,get count(){return L}}}function Ip(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",h=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",f=Math.floor(a.x/i),u=Math.floor(a.z/i),d;for(let g=f-1;g<=f+1&&!d;g++)for(let b=u-1;b<=u+1&&!d;b++){let m=e.get(h+g+","+b);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(d=m)}d?r.sharedImpact=d:e.set(h+f+","+u,r)}}function Lp(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function Dp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function Np(n,t,e,i=1/0){let s=t.filter(p=>p.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(p,v)=>{let S=new Rn({transparent:!0,depthTest:!1,depthWrite:!1,side:Ne,blending:qr}),x=new pi(p,S,r);return x.count=0,x.instanceMatrix.setUsage(Fn),x.frustumCulled=!1,x.renderOrder=v,n.add(x),x},a=o(new Fr(.94,1,64).rotateX(-Math.PI/2),10),l=o(new Hs(1,20,12),9),c=o(new Hs(1,12,8),11),h=new ue,f=new sn,u=[5696255,2528767,11270911].map(p=>new zt(p)),d=[16764800,16751680,16772522].map(p=>new zt(p)),g=(p,v,S,x,y)=>{p.setMatrixAt(v,h.makeScale(x,x,x).setPosition(S)),p.setColorAt(v,y)},b=s.some(p=>p.shot.timing?.mass),m=new zt;return(p,v,S,x=!1)=>{let y=1-p;a.material.opacity=y**.55,l.material.opacity=.19*y,c.material.opacity=Math.max(0,1-p*2.7),b&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let w=0,_=p;if(!x&&(b||p>0&&p<1))for(let{shot:M,b:E}of s){let A=b&&M.timing?(S-M.timing.arrival)/1058:_;if(M.pendingImpact||!(A>0&&A<1))continue;let P=M.blast.radius*Math.sqrt(Math.min(1,A*1.35)),L=Math.max(e*.012,M.blast.radius*.26)*(1+A);if(v&&!v.intersectsSphere(f.set(E,Math.max(P,L))))continue;let I=M.underwater||M.blast.center.z<0?u:d;if(b){let T=1-A;g(a,w,E,P,m.copy(I[0]).multiplyScalar(T**.55)),g(l,w,E,P,m.copy(I[1]).multiplyScalar(.19*T));let R=Math.max(0,1-A*2.7);g(c,w,E,R?L:0,m.copy(I[2]).multiplyScalar(R))}else g(a,w,E,P,I[0]),g(l,w,E,P,I[1]),g(c,w,E,L,I[2]);if(++w===r)break}for(let M of[a,l,c])M.count=w,M.visible=w>0&&M.material.opacity>0,M.visible&&(M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}}function Up({scene:n,camera:t,controls:e,view:i,viewport:s=i,renderer:r,schedule:o,units:a,shots:l,reflections:c,weather:h,grid:f,strength:u=.7,profile:d=si.standard}){let g=i.dataset?.directed==="1",b=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),m=new Set(a.filter(Q=>Q.symbol?.shadow||["shadow","classified"].includes(Q.observationLevel)).map(Q=>Q.id)),p=new Map(a.map(Q=>[Q.id,new z(Q.x,Q.z,Q.y)])),v=new Cn().setFromPoints([...p.values()]),S=({x:Q,y:Yt,z:Zt})=>new z(Q,Zt,Yt);for(let{blast:Q}of l)if(Q){let Yt=S(Q.center);v.expandByPoint(Yt.clone().addScalar(Q.radius)),v.expandByPoint(Yt.clone().subScalar(Q.radius))}let x=Math.max(6,v.getSize(new z).length()),y=new Gn;n.add(y);let w=[],_=[],M=[],E=[],A=new Map;function P(Q,Yt,Zt){w.push(Q.x,Q.y,Q.z,Yt.x,Yt.y,Yt.z),_.push(Zt.r,Zt.g,Zt.b,Zt.r,Zt.g,Zt.b)}let L=a.some(Q=>Q.form&&!Q.projectileState&&Q.beforeLayout&&JSON.stringify(Q.form.layout)!==JSON.stringify(Q.beforeLayout)),I=L?a.map(Q=>Q.form&&!Q.projectileState&&Q.beforeLayout?{...Q,form:{...Q.form,layout:Q.beforeLayout}}:Q):a,T=0,R=!0,O=0,D=1/0,H=$l(y,[]),U=Ql(y,d.puffs),G=a.length>50,V=x*(G?.0085:.013),X=l.some(Q=>Q.timing?.mass),Y=new Map,B=Lp(),q=1,st=1,ht=0;a.forEach(Q=>{let Yt=p.get(Q.id),Zt=!Q.symbol?.shadow&&!["shadow","classified"].includes(Q.observationLevel),Xt=Q.surface??0;if(!g&&Zt&&!Q.projectileState&&Yt.y!==Xt){let se=new z(Yt.x,Xt,Yt.z);P(Yt,se,new zt(8302525)),v.expandByPoint(se)}let ee={p:Yt.clone(),origin:Yt,u:Q,known:Zt,visible:!1,index:M.length,priority:0};g&&Zt&&(ee.flight=Sp(Q,Yt,V,f?.surfaceAt)),M.push(ee),Y.set(Q.id,ee)});function pt(Q){if(g&&f?.waterAt)return f.waterAt(Q.x,Q.z);if(!f?.length||!f[0]?.length)return!0;let Yt=(se,Se,we)=>{let ce=we(0)<=we(Se)?1:-1,Ie=0,Ge=Se;for(;Ge-Ie>1;){let bn=Ie+Ge>>1;ce*we(bn)<ce*se?Ie=bn:Ge=bn}return Math.abs(we(Ie)-se)<Math.abs(we(Ge)-se)?Ie:Ge},Zt=Yt(Q.z,f.length-1,se=>f[se][0].y),Xt=Yt(Q.x,f[Zt].length-1,se=>f[Zt][se].x),ee=f[Zt][Xt];return ee.z<=0&&ee.kind!=="land"}let Mt=new Map,Ot=new Map,Lt=()=>g&&i.dataset.chartLocked!=="1"&&(!b?.matches||i.dataset.allowFx==="1"),Rt=l.map((Q,Yt)=>{let Zt=p.get(Q.actorId),Xt=Q.blast?S(Q.blast.center):p.get(Q.targetId);if(Q.blast&&!Q.reentry){let Jt=new zt(16763761),$t=x*.018;for(let N of[new z($t,0,0),new z(0,$t,0),new z(0,0,$t)])P(Xt.clone().sub(N),Xt.clone().add(N),Jt)}if(m.has(Q.actorId)&&(Q={...Q,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),Q.kind==="computer"&&Y.get(Q.actorId)?.u.branch==="air"){let Jt=-(Ot.get(Q.actorId)??-1);Ot.set(Q.actorId,Jt),Q={...Q,airLaunch:!0,releaseSide:Jt}}m.has(Q.targetId)&&!Q.blast&&(Q={...Q,pendingImpact:!0});let ee=Y.get(Q.targetId)?.u,Se=ee?.branch==="navy"&&!ee.projectileState&&ee.navalKind!=="land"&&ee.navalKind!=="air"&&Math.abs(Xt.y)<.01;if(!Q.hits&&!Q.blast&&!Q.ram&&!Q.pendingImpact&&Se){let Jt=Number.isFinite(Q.spread)?Q:Xt;if(!Mt.has(Jt)){let $t=new z(Zt.z-Xt.z,0,Xt.x-Zt.x);$t.lengthSq()||($t.x=1),Mt.set(Jt,Xt.clone().addScaledVector($t.normalize(),x*(Number.isFinite(Q.spread)?.095*Q.spread:.079)))}Xt=Mt.get(Jt),Se=pt(Xt)}else if(Se&&Q.underwater&&Q.hits&&!Q.blast&&!Q.pendingImpact){let Jt=(ee.heading||0)*Math.PI/180,$t=new z(Zt.x-Xt.x,0,Zt.z-Xt.z).normalize(),N=$t.x*Math.cos(Jt)+$t.z*Math.sin(Jt),J=Math.min(V*2.65,V*.67/Math.max(.01,Math.abs(N)),Xt.distanceTo(Zt)*.36);Xt=Xt.clone().addScaledVector($t,J)}let we=au(Zt,Xt,Q),ce=new Cn,Ie=new z;for(let Jt=0;Jt<=d.segments;Jt++)we.getPoint(Jt/d.segments,Ie),ce.expandByPoint(Ie),E.push(Ie.x,Ie.y,Ie.z);v.union(ce);let Ge={curve:we,shot:Q,a:Zt,b:Xt,i:Yt,seaContact:Se,box:ce.expandByScalar(x*.1)},bn=Y.get(Q.actorId)?.flight,ri=!Q.blast&&Y.get(Q.targetId)?.flight;if((bn||ri)&&Q.timing){let Jt=bn?bn(Q.timing.start,Zt.clone()):Zt,$t=ri?ri(Q.timing.arrival,Xt.clone()):Xt,N=Q.kind==="ray",J=N?{getPoint:(ot,ct=new z)=>ct.lerpVectors(Jt,$t,ot)}:au(Jt,$t,Q);Ge.poses={fixed:{a:Zt,b:Xt,curve:we},mobile:{a:Jt,b:$t,curve:J},launch:bn,receive:ri,beam:N},Ge.box.expandByScalar(Math.min(2,V*2.5))}return Q.large&&(Q.pendingImpact||Q.reentry)&&A.set(Q.reentry?Q.actorId:Q.targetId,Ge),Ge});for(let Q of M)Q.known&&Q.u.projectileState&&(Q.leg=A.get(Q.u.id));X&&Ip(Rt,V);let yt=new Map;for(let{shot:Q}of Rt)Q.timing&&Q.hits>0&&!Q.pendingImpact&&yt.set(Q.targetId,Math.max(yt.get(Q.targetId)??0,Q.timing.arrival));for(let{shot:Q}of Rt)!Q.timing&&Q.hits>0&&yt.has(Q.targetId)&&yt.set(Q.targetId,Math.max(yt.get(Q.targetId),1242));let dt=new Map;if(X){for(let Q of a)Number.isFinite(Q.replayHitMs)&&yt.set(Q.id,Q.replayHitMs);for(let{shot:Q}of Rt)if(Q.timing?.mass&&!Q.skipFlash){let{start:Yt,arrival:Zt}=Q.timing,Xt=Q.kind==="ray"?Yt+(Mi-.085)*(Zt-Yt)/.615:Yt;dt.set(Q.actorId,Math.max(dt.get(Q.actorId)??0,Xt))}for(let Q of a)["sunk","destroyed","rebuilding"].includes(Q.status)&&dt.has(Q.id)&&yt.set(Q.id,Math.max(yt.get(Q.id)??1242,dt.get(Q.id)))}let Et=Np(y,Rt,x,d.waves);function At(Q,Yt){let Zt=new be;return Zt.setAttribute("position",new ae(Q,3)),Zt.setAttribute("color",new ae(Yt,3)),Zt}let Pt=new Pi(At(w,_),new mi({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));Pt.renderOrder=5,y.add(Pt);let Dt=Math.min(1,Math.max(0,u))/.7,Ct=Pp(y,d,Rt.length,Dt),Nt=v.getCenter(new z),Ht=v.getBoundingSphere(new sn).radius,Wt=Rt.length===1&&A.size===1?M.find(Q=>Q.leg):null,re=new z,k=new z,gt=!1;function nt(){gt=!1}e.addEventListener?.("start",nt);function _t(){if(!Wt||!gt||g||b?.matches)return;let{curve:Q,shot:Yt}=Wt.leg,Zt=Xi(O,Yt);Q.getPoint(Zt,k);let Xt=Yt.reentry?1-Zt*Zt:Zt*(2-Zt),ee=Xt*Xt*(3-2*Xt);k.y+=x*(Yt.reentry?-.082*Math.sin(Math.PI*Zt):.105*(1-Xt));let se=x*((Yt.reentry?1.26:.91)*(1-ee)+.51*ee);e.target.copy(k),t.position.copy(k).addScaledVector(re,se/Math.min(1,t.aspect)),t.lookAt(k)}function et(){wt=null,Pt.material.opacity=.34;let Q=new z(.5,.65,1).normalize();if(a.length===2){let ce=M[1].origin.clone().sub(M[0].origin);ce.y=0,ce.lengthSq()>.01&&(ce.normalize(),Q.set(-ce.z,0,ce.x),Q.z<0&&Q.negate(),Q.addScaledVector(ce,-.32),Q.y=.61,Q.normalize())}let Yt=new z().crossVectors(t.up,Q).normalize(),Zt=new z().crossVectors(Q,Yt),Xt=Math.tan(t.fov*Math.PI/360),ee=new z,se=Math.max(1.2,x*(a.length===2?.151:.105)),Se=Math.max(6,Ht*1.26);function we(ce,Ie,Ge){ee.set(ce,Ie,Ge).sub(Nt),Se=Math.max(Se,ee.dot(Q)+Math.max((Math.abs(ee.dot(Yt))+se)/(.89*Xt*t.aspect),(Math.abs(ee.dot(Zt))+se)/(.85*Xt)))}for(let ce=0;ce<w.length;ce+=3)we(w[ce],w[ce+1],w[ce+2]);for(let ce=0;ce<E.length;ce+=3)we(E[ce],E[ce+1],E[ce+2]);for(let{origin:ce}of M)we(ce.x,ce.y,ce.z);if(l.some(ce=>ce.blast)&&(Se=Math.max(Se,1.12*Ht/Math.sin(Math.atan(Xt*Math.min(1,t.aspect))))),q=Se,e.target.copy(Nt),t.position.copy(Nt).addScaledVector(Q,Se),e.minDistance=.8,e.maxDistance=Math.max(Se*5,200),t.far=Math.max(1e4,Se*12),t.updateProjectionMatrix(),Wt){gt=!0;let{a:ce,b:Ie}=Wt.leg;re.set(ce.z-Ie.z,0,Ie.x-ce.x),re.z<0&&re.negate(),re.lengthSq()||(re.z=1),re.normalize(),re.y=.88,re.normalize(),_t()}e.update(),o()}let wt=null;function xt(Q){let Yt=M.find(Ie=>Ie.u.id===Q);if(!Yt?.known||!Yt.u.form?.layout?.plan)return;let{p:Zt,u:Xt}=Yt;nt(),wt=Q,Pt.material.opacity=.06;let ee=V*Math.max(1,Xt.form.length),se=2.1-(Xt.heading||0)*Math.PI/180,Se=new z(Math.sin(se),.68,Math.cos(se)).normalize(),we=Yt.leg?Yt.leg.shot.reentry?66:23:Xt.branch==="army"?4.9:3.65,ce=Math.max(1.2,ee*we/Math.min(1,t.aspect*.73));e.target.copy(Zt),Xt.branch!=="air"&&(e.target.y+=V*.34),t.position.copy(e.target).addScaledVector(Se,ce),e.update(),o()}et();let at=new z,F=new z,C=0,$=new ue,ut=new ue,Z=new sn,K=new un,lt=new z,j=[],rt,vt,W=[],it={point:new z,tile(Q){return lt.copy(Q).applyMatrix4(ut),Math.floor((1+lt.x)*rt/112)+4096*Math.floor((1-lt.y)*vt/112)}},tt;function mt(Q,Yt){return K.intersectsSphere(Z.set(Q,Yt))}let Tt=[];if(X&&L)for(let[Q,Yt]of a.entries()){if(!Yt.beforeLayout||!Yt.form||JSON.stringify(Yt.form.layout)===JSON.stringify(Yt.beforeLayout))continue;let Zt=Yt.branch==="air"?dt.get(Yt.id)??568:yt.get(Yt.id)??1242;Tt.push({i:Q,at:Zt})}let bt=Tt.length?I.slice():null,Vt=a.map((Q,Yt)=>({i:Yt,extent:0,source:null,lod:"far",next:"far"})),Qt=[],St=new Array(a.length),Ut=G?Math.min(d.detail,r?.software?7:d.name==="high"?48:26):d.detail,te=G?Math.min(d.medium,r?.software?42:d.medium):d.medium;function Bt(){let Q=bt??(T===2?a:I);Qt.length=0;let Yt=(s.clientHeight||1)*t.projectionMatrix.elements[5]/2,Zt=!1;for(let se=0;se<Q.length;se++){let Se=Q[se],we=!X&&T===1&&Se.branch==="air"?a[se]:Se,ce=Vt[se];if(ce.next="far",ce.source!==we&&(ce.source=we,Zt=!0,St[se]={...we,lod:"far"}),!we.form||we.symbol?.shadow)continue;let Ie=M[se].p,Ge=V*Math.max(1,we.form.length??1);mt(Ie,Ge*3)&&(lt.copy(Ie).applyMatrix4(t.matrixWorldInverse),ce.extent=2.8*Ge*Yt/Math.max(.1,-lt.z),ce.extent>=d.midPx&&Qt.push(ce))}Qt.sort((se,Se)=>Se.extent-se.extent);let Xt=0,ee=0;for(let se of Qt){let Se=se.source.form.kind==="city";if(Xt<Ut&&se.extent>=d.nearPx*(G?1.92:1)&&(!Se||d.shadow===2)?(se.next="near",Xt++):ee<te&&(!Se||d.shadow>0)&&(se.next="medium",ee++),Xt>=Ut&&ee>=te)break}R=!1;for(let se of Vt)se.next!==se.lod&&(se.lod=se.next,Zt=!0),St[se.i].lod=se.lod,M[se.i].far=se.lod==="far";Zt&&H.configure(St,d.shadow,a)}function le(Q,Yt,Zt){let Xt=Y.get(Q);if(!Xt?.flight||!Lt())return;let ee=Xt.u.status==="destroyed"?yt.get(Q)??1242:1/0;return Xt.flight(Math.min(Zt,ee),Yt)}function Ae(Q,Yt,Zt){let Xt=Q.poses;if(!Xt)return;let ee=Zt?Xt.mobile:Xt.fixed;if(Q.a=ee.a,Q.b=ee.b,Q.curve=ee.curve,Zt&&Xt.beam){let se=Math.min(Yt,Q.shot.timing.arrival);Xt.launch&&Xt.launch(se,Q.a),Xt.receive&&Xt.receive(se,Q.b)}}function xn(Q,Yt=!0,Zt=1/0){O=Q,D=Zt,ht=wp(Q,Zt);let Xt=Lt();if(st=t.position.distanceTo(e.target)/q,!g)for(let Jt of M)Jt.priority=Jt.u.id===wt?100:0;for(let Jt of M)if(Jt.leg){Jt.leg.poses&&Ae(Jt.leg,ht,Xt);let{curve:$t,shot:N}=Jt.leg,J=N.timing?tc(ht,N):Q,ot=Xi(J,N);Jt.legTime=J,Jt.hidden=N.reentry?J>=.7:ot<=0,$t.getPoint(ot,at),wt===Jt.u.id&&(F.subVectors(at,Jt.p),t.position.add(F),e.target.add(F)),Jt.p.copy(at),$t.getPoint(Math.min(1,ot+.002),F).sub($t.getPoint(Math.max(0,ot-.002),at)),Jt.pitch=Math.atan2(F.y,Math.hypot(F.x,F.z))}_t(),t.updateMatrixWorld();let ee=$;ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ee.equals(ut)||(R=!0,ee.copy(ut)),K.setFromProjectionMatrix(ut);let se=!!b?.matches&&i.dataset?.allowFx!=="1",Se=Math.max(0,(Q-.7)/.3);Et(se||!Dt?0:Se,K,ht,se||!Dt);let we=Math.min(1,Se/.91),ce=Q>=.7?2:Q>=.32?1:0;if(X)for(let{i:Jt,at:$t}of Tt){let N=ht>=$t?a[Jt]:I[Jt];bt[Jt]!==N&&(bt[Jt]=N,R=!0)}else L&&T!==ce&&(T=ce,R=!0);R&&Bt(),H.begin(X?1:1-we*we*(3-2*we)),U.begin(d.density);let Ie=0;for(let[Jt,$t]of M.entries()){let{p:N,origin:J,u:ot,known:ct}=$t;if($t.hidden){$t.visible=!1;continue}$t.leg||N.copy(J);let ft=yt.get(ot.id),kt=ft===void 0?Q<.7:ht<ft,qt=ft===void 0?we:Math.min(1,Math.max(0,(ht-ft)/963)),Ft=qt*qt*(3-2*qt),Gt=ct?kt?ot.beforeStatus:ot.status:void 0,ie=ct&&(kt?ot.beforeFire:ot.fire),he=V*(g?ot.branch==="air"?.64:ot.branch==="army"?.74:1:1),pe=0,Kt=!1,xe=Gt==="sunk"&&ot.navalKind==="air",Ue=0;if(Xt&&$t.flight){let ve=ot.status==="destroyed"?Math.min(ht,ft??1242):ht;$t.flight(ve,N,$t),pe=$t.pitch,Ue=$t.bank}if($t.leg)pe=$t.pitch,he*=1.46;else if(Gt==="destroyed"&&ot.projectileState){$t.visible=!1;continue}else if(Gt==="destroyed"&&ot.branch!=="air"||Gt==="rebuilding")he*=1-Ft,Kt=qt>=1,Kt&&(he=V);else if(Gt==="sunk"&&ot.navalKind==="land")Kt=!0;else if(Gt==="sunk"&&!xe)Kt=qt>=1||ot.beforeStatus==="sunk",Kt||(N.y-=Ft*V*5,he*=1-Ft*.35,pe=-.9*Ft);else if(xe||Gt==="destroyed"&&ot.branch==="air"){let ve=Xt&&$t.flight,Oe=ve?$t.hit??=N.clone():J;if(ve&&$t.hitSurface===void 0){let me=f?.surfaceAt?.(Oe.x,Oe.z);$t.hitSurface=Number.isFinite(me)?me:ot.surface??0}let ne=ve?$t.hitSurface:ot.surface??0;Ue*=1-Ft;let $e=(me,Sn)=>{me.copy(Oe),me.y+=(ne-Oe.y)*Sn*Sn};if($e(N,qt),pe=-1.25*qt,mt(N,V*12))for(let me=1;me<=10;me++){let Sn=qt-me*.054;if(Sn<0)break;$e(at,Sn),U.puff(at.x,at.y,at.z,V*(.34+me*.055)*(1-(X?qt:Se)),me%2?3422528:5329753)}qt>=1&&(Kt=!0,pe=0)}else if(N.y>=0&&mt(N,V*12)){let ve=Number.isFinite(ht)?ht*.001:Q*6,Oe=$t.far?Math.floor(ve*d.farHz)/d.farHz:ve;U.damage(N,V*(G?.44:1),Oe,Gt==="heavy",ie,ot.branch==="air"?ot.heading??0:null)}if(g&&Kt){$t.visible=!1;continue}if($t.visible=mt(N,V*3*Math.max(1,ot.form?.length??1)),!$t.visible||((!Kt||Ie++<d.wrecks)&&H.set(Jt,N,he,pe,Kt,Ue),g))continue;let Re=xe||ot.branch==="air"?"\u589C\u843D":Gt==="sunk"&&ot.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";$t.caption=!$t.leg||$t.legTime>=.7||$t.legTime<.085||wt===ot.id,$t.text=ct?ot.name+"  \xB7  "+(Kt?Re:N.y===J.y?ot.level:(N.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(N.y).toFixed(1)):ot.name}H.finish(),H.animate(Number.isFinite(ht)?ht*.001:Q*6),r?.domElement&&r.domElement.dataset.fieldModels!==String(H.models)&&(r.domElement.dataset.fieldModels=H.models),j.length=0;function Ge(Jt,$t){let N=Y.get(Jt);N?.known&&$t>N.priority&&(N.priority=$t)}let bn=X&&wt===null&&st>.56,ri=bn?Math.min(1,(st-.56)/.34):0;for(let Jt of Rt){let $t=Jt.time=Jt.shot.timing?tc(ht,Jt.shot):O;$t<.04||$t>1.57||$t>=1&&(se||!Number.isFinite(Zt))||K.intersectsBox(Jt.box)&&(Jt.poses&&Ae(Jt,ht,Xt),!($t>=.7&&(Jt.shot.pendingImpact||!mt(Jt.b,x*(Jt.shot.large?.68:.18))))&&($t<.7&&(Jt.progress=Xi($t,Jt.shot)),!($t<.7&&Jt.shot.kind!=="ray"&&!mt(Jt.curve.getPoint(Jt.progress,at),x*.23)&&($t>=.47||!mt(Jt.a,x*.13)))&&(!g&&$t<.7&&!Jt.shot.skipFlash&&Ge(Jt.shot.actorId,$t<.3?5:2),!g&&!Jt.shot.pendingImpact&&$t>=.38&&$t<.88&&Ge(Jt.shot.targetId,$t<.7?3:Jt.shot.hits?8:4),!(!Jt.shot.featured&&bn&&$t>=.7&&Jt.sharedImpact&&mt(Jt.sharedImpact.b,0))&&j.push(Jt))))}if(X&&(rt=s.clientWidth,vt=s.clientHeight,B(j,it,ri)),Ct.paint(j,Q,V*(G?.43:1),mt,se,Zt,ri),C=Rp(Q,j,Dt,se,mt),c){let Jt=0;if(!se&&Dt)for(let{a:$t,b:N,shot:J,time:ot}of j){let ct=ot<.7,ft=ct?J.kind==="ray"?Math.max(0,1-Math.abs(ot-Mi)*12):Math.max(0,1-Math.max(0,ot-.08)/.14):Math.max(0,1-(ot-.7)/(J.timing?.045:.13));if(!ft||ct&&J.reentry)continue;let kt=ct?$t:N;if(J.underwater||Math.abs(kt.y)>.02||!mt(kt,V*10)||(ct?J.skipFlash:!J.hits&&!J.blast||J.pendingImpact))continue;let qt=!1;for(let Ft=0;Ft<Jt;Ft++)if(c[Ft].x===kt.x&&c[Ft].y===kt.z){c[Ft].w=Math.max(c[Ft].w,ft*Dt),qt=!0;break}if(!qt&&(c[Jt++].set(kt.x,kt.z,V*(ct?9:13),ft*Dt),Jt>=c.length))break}for(;Jt<c.length;Jt++)c[Jt].w=0}U.finish(),Yt&&o()}function Ln(){let Q=s.clientWidth,Yt=s.clientHeight;tt??=Nl(i,!0);let Zt=Dp(M.length,d.labels,Q,Yt,st);tt.start(Q,Yt,h,{x:e.target.x,y:e.target.z},Zt),W.length=0;for(let ee of M)!ee.visible||!ee.caption||(at.copy(ee.p).project(t),!(Math.abs(at.x)>1||Math.abs(at.y)>1||Math.abs(at.z)>1)&&(ee.px=(1+at.x)*Q/2,ee.py=(1-at.y)*Yt/2,ee.rank=ee.priority*2+1-at.z,W.push(ee)));(M.length>18||wt!==null)&&W.sort((ee,se)=>se.rank-ee.rank||ee.index-se.index);let Xt=M.length<=8?Math.min(71,Yt*.125):24;for(let ee of W){let se=M.length>18&&st>.68&&ee.priority<8?ee.u.name:ee.text;tt.caption(ee.px,ee.py,se,ee.known?ee.u.side:"unknown",Xt,wt===ee.u.id)}tt.finish()}function ze(){xn(O,!1,D)}function lc(Q){let Yt=X&&Number.isFinite(ht)&&ht>2300?1+(ht-2300)*.3/1058:O,Zt=r?.domElement;return X&&r?.software&&Zt?.style?(lu(t,Yt,C,()=>{let Xt=t.projectionMatrix.elements,ee=C?-Xt[8]*s.clientWidth*.5+"px "+Xt[9]*s.clientHeight*.5+"px":"";Zt.style.translate!==ee&&(Zt.style.translate=ee)}),Q()):lu(t,Yt,C,Q)}function bo(Q,Yt){let Zt=Y.get(Q);return Zt?.visible&&Yt.copy(Zt.p)}function So(Q,Yt,Zt=ht){let Xt=Rt[Q];if(!Xt||!Number.isFinite(Zt))return;Xt.poses&&Ae(Xt,Zt,Lt());let ee=Xt.shot.timing?tc(Zt,Xt.shot):O;return Xt.curve.getPoint(Xi(ee,Xt.shot),Yt)}return{paint:xn,names:Ln,home:et,inspect:xt,refresh:ze,draw:lc,modelPosition:bo,airPosition:le,trackShot:So,modelScale:V,lighting:H.lighting,dispose(){e.removeEventListener?.("start",nt),U.dispose(),H.dispose(),e.dispose(),tt?.dispose(),y.traverse(Q=>{Q.geometry?.dispose(),Q.material?.dispose(),Q.isInstancedMesh&&Q.dispose()}),n.remove(y)}}}var cu=new WeakMap;function Fp(n,t,e,i,s,r){let o=n&&cu.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(cu.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(cu.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var ac=40,_s=236,Op=22,Uv=.055,Fv=n=>Math.max(0,Math.min(n,1));function Ov(n){return n=Fv(n),n*n*(3-2*n)}function Bv(n){let t=Ov(n),e=_s*Math.pow(Op/_s,t);return{x:ac*(1-e/_s)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Bp(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function kp(){let n=[],t=[],e=new zt;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let h=0;h<3;h++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,h){i(o,a,l,h),i(o,l,c,h)}function r(){let o=new be;return o.setAttribute("position",new ae(n,3)),o.setAttribute("color",new ae(t,3)),new Fe(o,new Rn({vertexColors:!0,side:Ne}))}return{tri:i,quad:s,mesh:r}}function kv(n){let t=kp(),e=Bp(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=_s-r,a=ac*(o/_s)+Math.sin(2*Math.PI*Math.log(r/_s)/Math.log(Op/_s))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),h=.04+(.06+.095*e())*l,f=e(),u=f<.37?8885164:f<.7?11318728:12634841,d=[],g=(e()-.5)*.08;for(let b=0;b<7;b++){let m=b*2*Math.PI/7,p=l*(.56+.44*e()),v=p*Math.cos(m);d.push([c+v,h+g*v,r+p*Math.sin(m)*.68])}for(let b=0;b<7;b++){let m=d[b],p=d[(b+1)%7],v=[m[0],0,m[2]],S=[p[0],0,p[2]];t.tri([c,h,r],m,p,u),t.quad(m,p,S,v,i[b%3]);let x=[v[0]-.14,0,v[2]+h*.81];t.quad(v,S,[S[0]-.14,0,S[2]+h*.81],x,2568521),b<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function zv(){let n=kp(),t=2371652,e=1186861,i=6186877,s=Bp(1401);function r(c,h,f,u=8,d=t){for(let g=0;g<u;g++){let b=(g-.5)*Math.PI*2/u,m=(g+.5)*Math.PI*2/u,p=[h*Math.cos(b),c,h*Math.sin(b)],v=[h*Math.cos(m),c,h*Math.sin(m)],S=[p[0],c+f,p[2]],x=[v[0],c+f,v[2]];n.quad(p,v,x,S,g%3===0?i:g%3===1?d:e),n.tri([0,c+f,0],S,x,10265523)}}function o(c,h,f,u=t){let d=new z(...c),g=new z(...h),b=g.clone().sub(d).normalize(),p=(Math.abs(b.y)>.95?new z(1,0,0):new z(0,1,0)).cross(b).normalize().multiplyScalar(f),v=b.cross(p).normalize().multiplyScalar(f),S=p;for(let x of[v,p.clone().negate(),v.clone().negate(),p])n.quad(d.clone().add(S).toArray(),d.clone().add(x).toArray(),g.clone().add(x).toArray(),g.clone().add(S).toArray(),u),S=x}function a(c,h,f,u,d){for(let g=0;g<d;g++){let b=(m,p)=>{let v=Math.PI*(.5+m)/2,S=(g+p)/d,x=f+(u-f)*S;return[Math.cos(v)*x,c+S*h,Math.sin(v)*x]};for(let m=0;m<4;m++){let p=b(m,0),v=b(m+1,0);o(p,b(m,1),.076,m<2?e:t),o(p,v,.044),o(p,b(m+1,1),.03),o(v,b(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let h=c*2*Math.PI/17,f=Math.cos(h),u=Math.sin(h);o([1.32*f,5.32,1.32*u],[1.32*f,5.42,1.32*u],.061,s()<.77?16765850:e),o([1.78*f,4.7,1.78*u],[1.78*f,4.99,1.78*u],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let h=11.53-c*.49,f=.38+c*.19;o([-f,h,0],[f,h,0],.034);for(let u of[-1,1])o([u*f,h,0],[u*f,h+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,h,f,u]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(g,b)=>{let m=g*Math.PI/7,p=f*b*Math.cos(m),v=f*b*Math.sin(m),S=f*b*b*.35;return[c+u*(.71*S-.47*p-.51*v),h+.5*S+.86*p,.31+.5*S-.32*p+.79*v]};for(let g=0;g<14;g++)n.tri(d(g,.54),d(g+1,.54),d(0,0),t),n.quad(d(g,.54),d(g+1,.54),d(g+1,1),d(g,1),g%3===1?i:t),g%5===0&&o(d(g,1),[c+u*f*.81,h+f*.58,.31+f*.56],.015);o([0,h-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=ac,l}function Vv(n){let t=new qn(1500,1500);t.rotateX(-Math.PI/2);let e=new qe({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Fl}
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
    }`}),i=new Fe(t,e);return i.position.y=-Uv,i}function Gv(n="standard",t=!1){let e=ql({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new en(47,16/9,.09,850),r=new $i,o={value:0},a=n==="low"||e.software,l=kv(a?280:n==="high"?720:510),c=zv();r.add(l,c),e.software||r.add(Vv(o));let h=e.software?null:e.getContext(),f,u=new z;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,p){if(f){if(h.clientWaitSync(f,0,0)===h.TIMEOUT_EXPIRED)return null;h.deleteSync(f),f=null}let v=Bv(m);return s.position.set(v.x,v.y,v.z),o.value=p,e.render(r,s),h&&i.isConnected&&(f=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0)),u.set(ac,13,0).project(s),{x:(u.x+1)*.5,y:(1-u.y)*.5}}function b(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();f&&h.deleteSync(f),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:d,dispose:b,canvas:i,software:!!e.software}}function zp(n,t=!1){let e=ql({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new $i,r=new Hr(16773331,2);r.position.set(-5,8,3);let o=new Vr(14085631,6452611,1.7);s.add(r,o);let a=new Br({vertexColors:!0,flatShading:!0,roughness:.88,side:Ne}),l=new Fe(new be,a),c=new en,h=new Ni,f=new dn(512,288),u=Array.from({length:4},()=>new Le(0,0,1,0)),d=new qe({uniforms:{flashes:{value:u},glare:{value:1},fineSun:{value:0},refl:{value:f.texture},reflecting:{value:!1},resolution:{value:new It},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Fl}
${$h}
uniform sampler2D windField;
float windAt(vec2 p){return texture2D(windField,p/128.).r;}
uniform vec4 flashes[4];uniform sampler2D refl;uniform vec2 resolution;uniform bool reflecting;varying vec3 p;uniform float fineSun,glare,clock,tint,alpha,flash,night,range;uniform vec3 solar,haze,sea,lightTint,focus;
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
    // Only the observer's sea receives these slow, narrow specular highlights.
    // Reuse wind and glare samples; no extra passes or textures.
    if(fineSun>.5){
     float flick=.5+.5*sin(clock*1.26+25.*clip.x+38.*clip.y+2.*swell);
     float glint=smoothstep(.51,.88,facets+.12*swell)*(.24+.76*flick);
     ridge+=glint*(.42+.31*distanceBand)*(1.-.74*cover);
    }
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
  }`,side:Ne}),g=new Fe(new be,d);g.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",g.userData.surface="water",s.add(l,g);let b=hp(s,d,r,o,n),m=Fd(n);a.onBeforeCompile=T=>{for(let R of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])T.uniforms[R]=d.uniforms[R];T.vertexShader=`varying vec3 groundPoint;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),T.fragmentShader=$h+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let p=lp(),v=new z,S=new z,x=si.standard;s.add(r.target),e.shadowMap.type=rs,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function y(T){x=sp(T),e.software&&(x=ip(x));let R=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==R&&e.setPixelRatio(R),f.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}y();function w(T,R=!0,O=T,D="grid",H=!1){let U=p.get(O,JSON.stringify([x.name,D,R,H]),x.terrainSlots,()=>up(ap(typeof T=="function"?T():T,x.terrain),R,new zt,H).map((G,V)=>{let X=new be;return X.setAttribute("position",new Xe(G.position,3)),X.setIndex(new Xe(G.indices,1)),V===0&&X.setAttribute("color",new Xe(G.colors,3)),X}));for(let[G,V]of[l,g].entries())V.geometry=U[G],V.visible=V.geometry.index.count>0;i.dataset.terrainHits=p.hits}let _=new un,M=new ue;function E(T){let R=g.geometry;return R.boundingBox||R.computeBoundingBox(),M.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),_.setFromProjectionMatrix(M).intersectsBox(R.boundingBox)}let A=-1/0;function P(T,R=!0,O=!1){let D=R&&x.reflection>0&&(T.isPerspectiveCamera||x.shadow===2)&&T.position.y>0&&g.visible&&E(T);if(d.uniforms.reflecting.value=!!D,r.castShadow){let U=d.uniforms.range.value,G=r.shadow.camera;S.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(U*2).add(r.target.position),Object.assign(G,{left:-U,right:U,top:U,bottom:-U,near:.1,far:4*U}),G.updateProjectionMatrix(),e.shadowMap.needsUpdate=!O}d.uniforms.resolution.value.set(i.width,i.height);let H=d.uniforms.clock.value;if(D&&(!O||H<A||H-A>=.8/x.farHz)){A=H;let U=T.isPerspectiveCamera?c:h;U.copy(T,!1),U.layers.disable(1),U.userData.reflection=!0,U.position.y*=-1,T.getWorldDirection(v),v.y*=-1,U.lookAt(v.add(U.position)),g.visible=!1,e.setRenderTarget(f);try{e.render(s,U)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,T,O):e.render(s,T),r.castShadow&&r.position.copy(S)}function L(){i.style.visibility="hidden",i.style.translate="";for(let T of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[T];m.dispose();for(let T of u)T.w=0;A=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function I(){p.clear(),f.dispose(),m.dispose(),b.dispose(),r.shadow.dispose();for(let T of[l,g])T.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:P,target:f,world:b,stars:m,reflections:u,renderer:e,canvas:i,scene:s,ground:l,ocean:g,terrain:w,configure:y,seaInFrame:E,resetReplay:L,dispose:I}}function Vp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:kl(n)}function Gp(n,t,e,i,s,r,o,a,l=!1){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),l||n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function Hp(n,t,e){let i=n.dataset,s=t?.period??"day",r=t?.time??"",o=String(e.wind),a=e.solar.join(",");i.period!==s&&(i.period=s),i.time!==r&&(i.time=r),i.weather!==e.weather&&(i.weather=e.weather),i.wind!==o&&(i.wind=o),i.solar!==a&&(i.solar=a)}function _w(n,t=!1,e=!1){let i=zp(n,t),{scene:s,renderer:r,canvas:o,ground:a,ocean:l}=i,c=e?null:Nl(n),h=new Ni(-1,1,1,-1,.1,1e5),f=new z,u=$l(s,[]),d=Hh(s),g,b,m,p,v=si.standard,S=[],x,y=[],w,_=!1,M=-1/0,E=!1,A=!1,P=1,L=rp(),I=0,T=0,R=0;function O(V){if(!I){w=requestAnimationFrame(H);return}T+=(1+Math.floor((V+.5-T)/I))*I,R=setTimeout(()=>{R=0,w=requestAnimationFrame(H)},Math.max(1,T-performance.now()-8))}function D(){clearTimeout(R),R=0,cancelAnimationFrame(w),w=0}function H(V){if(I?V+.5<T:!L.due(V)){w=requestAnimationFrame(H);return}U(V,A)}function U(V,X=!1){if(w=0,Gp(i,d,m,g,b,h,p,V/1e3,e),u.animate(V*.001),x&&(E||V-M>=1e3/v.farHz)){M=V,x.begin(P,v.puffs);for(let B of y){if(x.full)break;let q=B.far?Math.floor(V*v.farHz/1e3)/v.farHz:V/1e3;Ed(x,B,q,P)}x.finish()}i.render(h,!0,X);let Y=String((x?.count??0)+d.count+(r.weatherCount??0));o.dataset.particles!==Y&&(o.dataset.particles=Y),_&&O(V)}function G({weather:V,basis:X,center:Y,width:B,height:q,zoom:st,vertical:ht,grid:pt,colored:Mt,items:Ot,opacity:Lt,submerged:Rt,motion:yt,crt:dt,quality:Et,frameRate:At,terrainSource:Pt,terrainKey:Dt,reveal:Ct=1,glint:Nt=!1}){v=i.configure(Et),m=Vp(V),d.configure(m,v.weather),g=Y,b=Math.hypot(B,q)/(st*X.k*X.down)/2,p=i.world.set(m,Y,b,e?0:dt,yt,v.name),Hp(o,m,p);let Ht=Nt&&!e&&yt&&!Rt&&v.name!=="low"&&p.cover<.7&&(p.night<.8||p.weather==="full-moon");l.material.uniforms.fineSun.value=Number(Ht),u.lighting(m?.period,p.cover,p,m),s.fog.density=0,pt&&i.terrain(pt,Mt,Dt==null?pt:Pt,Dt),a.scale.y=ht,a.material.transparent=Lt<1,a.material.opacity=Lt,l.material.transparent=Lt<1||Rt,l.material.opacity=Lt,l.material.uniforms.tint.value=Rt?.38:Mt?1:.55,l.material.uniforms.alpha.value=Lt*(Rt?.54:1);let{c:Wt,s:re,k,down:gt,up:nt}=X;(o.width!==Math.floor(B*r.getPixelRatio())||o.height!==Math.floor(q*r.getPixelRatio()))&&r.setSize(B,q,!1),h.right=B/(2*st*k),h.left=-h.right,h.top=q/(2*st*k),h.bottom=-h.top,h.position.set(Y.x+re*nt*5e4,gt*5e4,Y.y+Wt*nt*5e4),h.lookAt(Y.x,0,Y.y),h.updateProjectionMatrix(),h.updateMatrixWorld(),Ot&&(S=Ot);let{visible:_t,detailed:et,medium:wt,wrecks:xt,culled:at}=op(S,{basis:X,center:Y,width:B,height:q,vertical:ht,zoom:st},v);if(Ct<.42)for(let lt of _t)lt.form=null,lt.lod="far";if(c?.start(B,q,V,Y,v.labels),c&&Ct>.8)for(let lt of _t)c.caption(B/2+lt.px,q/2+lt.py,lt.name,lt.side,Math.min(q*.26,Math.max(14,lt.extent*.68+6)));c?.finish(),u.configure(_t,v.shadow,S),u.begin(),y=[],M=-1/0,_t.forEach((lt,j)=>{f.set(lt.x,lt.worldY,lt.y),u.set(j,f,lt.size*(lt.form?.kind?Math.min(1,.52+Ct*.55):1),lt.flood?.18:0,lt.wreck),!lt.wreck&&(lt.heavy||lt.fire)&&y.push({...lt,point:f.clone()})}),u.finish(),E=y.some(lt=>!lt.far);let F=y.reduce((lt,j)=>lt+(j.form?.ship&&!j.far&&j.extent>=16?(j.heavy?16:10)+(j.fire?25:0):(j.heavy?5:0)+(j.fire?9:0)),0);if(P=Math.max(.01,Math.min(v.density,(v.puffs-y.length*2)/Math.max(1,F))),!x&&y.length){let lt=new Gn;lt.userData.chartDamage=!0,s.add(lt),x=Ql(lt,r.software?v.puffs:e?si.standard.puffs:si.high.puffs)}Object.assign(o.dataset,{fieldModels:u.models,units:S.length,visibleUnits:_t.length,detailed:et,medium:wt,culled:at,wrecks:xt,smoke:y.filter(lt=>lt.heavy).length,fires:y.filter(lt=>lt.fire).length,flooding:_t.filter(lt=>lt.flood).length});let C=lt=>lt==="aurora"||lt==="thunderstorm";A=!u.moving&&!C(m?.base)&&!m?.fronts?.some(lt=>C(lt.weather))&&(!y.length||r.software&&"incident"),_=yt&&(!r.software&&l.visible||u.moving||y.length>0||d.active()||r.software&&(p.weather!=="clear"||m?.fronts?.length>0)),D();let ut=document.timeline?.currentTime??performance.now(),Z=!e&&yt&&A===!0&&!d.active()&&!y.length&&!m?.fronts?.length&&p.weather==="clear";Z&&(_=(!r.software||Ht&&o.width*o.height<=21e5)&&l.visible&&i.seaInFrame(h)),I=Z&&_&&(r.software||At==="auto")?1e3/(r.software?12:18):0,T=ut;let K=String(_?I?Math.round(1e3/I):"live":"rest");o.dataset.seaRate!==K&&(o.dataset.seaRate=K),L.reset(At,ut),U(ut)}return{update:G,suspend:D,dispose(){c?.dispose(),d.dispose(),_=!1,D(),u.dispose(),x?.dispose(),i.dispose()}}}function yw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return Fp(c,n,o,a,zp,h=>Hv(h,n,t,e,i,s,r,o,l))}function Hv(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:h,canvas:f}=n,u=n.configure(a),d=Vp(r),g=t.dataset?.directed==="1";typeof e=="function"&&(e=e(u.terrain)),n.terrain(e,!0,e,"grid",g);let b=i.length>50;function m(Y,B){let q=h.software?b?47e4:74e4:u.name==="high"?35e5:u.name==="low"?11e5:21e5;return Math.min(devicePixelRatio,u.dpr,Math.sqrt(q/Math.max(1,Y*B)))}let p=new en(42,1,.1,1e5),v=new Jl(p,f),S=Y=>Y==="aurora"||Y==="thunderstorm";n.ground.userData.fixedLight=g&&h.software&&!d?.fronts?.length&&!S(d?.base)&&d?.base!=="typhoon";let x=h.software&&!S(d?.base)&&!d?.fronts?.some(Y=>S(Y.weather))?s.some(Y=>Y.timing?.mass)?"replay":"duel":!1,y=Hh(c);y.configure(d,u.weather);let w=new Wr(1e3,100,5806509,4884377);w.visible=!1,w.position.set(i[0].x,.05,i[0].y),c.add(w);let _=matchMedia("(prefers-reduced-motion: reduce)"),M,E,A=!1,P=!1,L=!1,I=0,T,R,O;function D(){!E&&!A&&(E=requestAnimationFrame(H))}function H(){if(E=0,A)return;let Y={x:v.target.x,y:v.target.z},B=p.position.distanceTo(v.target),q=!_.matches;(!T||Y.x!==R.x||Y.y!==R.y||B!==O||T.motion!==q)&&(T&&!d?.fronts?.length&&T.motion===q&&T.weather!=="typhoon"?n.world.move(Y,B,T,o,q,u.name):(T=n.world.set(d,Y,B,o,q,u.name),Hp(f,d,T),M?.lighting(d?.period,T.cover,T,d)),O=B,R=Y),(P||!L)&&(M?.refresh(),P=!1,L=!0),Gp(n,y,d,Y,B,p,T,f.episodeTime??I*6),M.draw(()=>n.render(p,i.length<=u.medium,g?!1:x)),g||M.names(),f.style.visibility&&(f.style.visibility="");let st=String(y.count+(h.weatherCount??0));f.dataset.particles!==st&&(f.dataset.particles=st)}function U(){P=!0,D()}function G(){if(A)return;let Y=t.clientWidth||1,B=t.clientHeight||1;if(Y===V.clientWidth&&B===V.clientHeight)return;V.clientWidth=Y,V.clientHeight=B;let q=m(Y,B);h.getPixelRatio()!==q&&h.setPixelRatio(q),h.setSize(Y,B,!1),p.aspect=Y/B,p.updateProjectionMatrix(),U()}let V={clientWidth:0,clientHeight:0};G();let X=new ResizeObserver(G);X.observe(t),v.addEventListener("change",U);try{M=Up({scene:c,camera:p,controls:v,view:t,viewport:V,renderer:h,schedule:D,units:i,shots:s,grid:e,profile:u,strength:l,weather:r,reflections:h.software?null:n.reflections})}catch(Y){throw X.disconnect(),cancelAnimationFrame(E),v.dispose(),y.dispose(),c.remove(w),w.dispose(),Y}return{...M,camera:p,controls:v,paint(Y,B){A||(I=Y+(Y>=1&&Number.isFinite(B)?B/6:0),P=!1,M.paint(Y,!g,B),g&&(E&&cancelAnimationFrame(E),L=!0,H()))},grid(){w.visible=!w.visible,D()},dispose(){A=!0,X.disconnect(),cancelAnimationFrame(E),v.removeEventListener("change",U),c.remove(w),w.dispose(),y.dispose(),M.dispose()}}}export{_w as chart,Gv as makePassage,gy as makePlates,yw as play,zp as stage};
